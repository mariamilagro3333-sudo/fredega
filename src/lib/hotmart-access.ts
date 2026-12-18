import { getAdminFirestore } from '@/lib/firebase-admin';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { sendMembershipEmail } from '@/ai/flows/membership-email-flow';

export const LIFETIME_MEMBERSHIP_END_DATE = '2099-12-31T23:59:59.000Z';

export function isLifetimeMembershipDate(dateString?: string | null): boolean {
  if (!dateString) return false;
  const parsed = new Date(dateString);
  return !Number.isNaN(parsed.getTime()) && parsed.getUTCFullYear() >= 2090;
}

export interface HotmartActivationInput {
  email: string;
  buyerName?: string | null;
  transaction?: string | null;
  event?: string | null;
  productId?: string | number | null;
  productCode?: string | null;
  offerCode?: string | null;
  webhookVersion?: string | null;
}

export async function activateHotmartLifetimeAccess(input: HotmartActivationInput): Promise<{
  success: boolean;
  activatedInSupabase: boolean;
  pendingSignup: boolean;
  syncedToFirebase: boolean;
  userId?: string;
  error?: string;
}> {
  const email = input.email.trim().toLowerCase();
  if (!email) {
    return {
      success: false,
      activatedInSupabase: false,
      pendingSignup: false,
      syncedToFirebase: false,
      error: 'Email vacío',
    };
  }

  const nowISO = new Date().toISOString();
  const transactionId = input.transaction ? String(input.transaction).trim() : `hotmart-${Date.now()}`;

  let activatedInSupabase = false;
  let pendingSignup = false;
  let syncedToFirebase = false;
  let userId: string | undefined;

  // 1. Intentar activar directamente al usuario existente en Supabase (usuarios actuales siguen conectados)
  try {
    const supabaseAdmin = createServiceRoleClient();
    const { data: existingUser, error: findError } = await supabaseAdmin
      .from('usuarios')
      .select('id, email, role, membership_start_date')
      .ilike('email', email)
      .maybeSingle();

    if (findError) {
      console.error('[hotmart-access] Error buscando usuario en Supabase:', findError.message);
    } else if (existingUser) {
      userId = existingUser.id;
      const shouldSendWelcome = existingUser.role !== 'miembro' && existingUser.role !== 'admin';
      const nextRole = existingUser.role === 'admin' ? 'admin' : 'miembro';
      const startDate =
        existingUser.role === 'miembro' && existingUser.membership_start_date
          ? existingUser.membership_start_date
          : nowISO;

      const { error: updateError } = await supabaseAdmin
        .from('usuarios')
        .update({
          role: nextRole,
          membership_start_date: startDate,
          membership_end_date: null,
        })
        .eq('id', existingUser.id);

      if (updateError) {
        console.error('[hotmart-access] Error actualizando usuario en Supabase:', updateError.message);
      } else {
        activatedInSupabase = true;
        if (shouldSendWelcome) {
          sendMembershipEmail({ email }).catch((err) =>
            console.error('[hotmart-access] Error enviando correo de activación:', err)
          );
        }
      }
    } else {
      pendingSignup = true;
    }
  } catch (err) {
    console.error('[hotmart-access] Error de conexión con Supabase:', err);
  }

  // 2. Guardar/sincronizar en Firebase Firestore (respaldo + activación diferida si aún no se registra)
  const db = getAdminFirestore();
  if (db) {
    try {
      await db
        .collection('course_access')
        .doc(email)
        .set(
          {
            email,
            buyerName: input.buyerName || null,
            role: 'miembro',
            paymentChannel: 'hotmart',
            lifetime: true,
            membershipStartDate: nowISO,
            membershipEndDate: null,
            lastTransaction: transactionId,
            productId: input.productId ?? null,
            productCode: input.productCode ?? null,
            offerCode: input.offerCode ?? null,
            webhookVersion: input.webhookVersion ?? null,
            event: input.event || 'PURCHASE_APPROVED',
            claimedInSupabase: activatedInSupabase,
            supabaseUserId: userId || null,
            updatedAt: nowISO,
          },
          { merge: true }
        );

      await db
        .collection('hotmart_orders')
        .doc(transactionId)
        .set(
          {
            email,
            buyerName: input.buyerName || null,
            transaction: transactionId,
            productId: input.productId ?? null,
            productCode: input.productCode ?? null,
            offerCode: input.offerCode ?? null,
            webhookVersion: input.webhookVersion ?? null,
            status: 'approved',
            event: input.event || 'PURCHASE_APPROVED',
            lifetime: true,
            claimed: activatedInSupabase,
            createdAt: nowISO,
            updatedAt: nowISO,
          },
          { merge: true }
        );

      syncedToFirebase = true;
    } catch (firebaseErr) {
      console.error('[hotmart-access] Error sincronizando con Firestore:', firebaseErr);
    }
  }

  return {
    success: activatedInSupabase || syncedToFirebase,
    activatedInSupabase,
    pendingSignup,
    syncedToFirebase,
    userId,
  };
}

export async function revokeHotmartAccess(input: {
  email: string;
  transaction?: string | null;
  event?: string | null;
}): Promise<void> {
  const email = input.email.trim().toLowerCase();
  if (!email) return;

  const nowISO = new Date().toISOString();

  try {
    const supabaseAdmin = createServiceRoleClient();
    const { data: existingUser } = await supabaseAdmin
      .from('usuarios')
      .select('id, role')
      .ilike('email', email)
      .maybeSingle();

    if (existingUser && existingUser.role === 'miembro') {
      await supabaseAdmin
        .from('usuarios')
        .update({
          role: 'expirado',
          membership_end_date: nowISO,
        })
        .eq('id', existingUser.id);
    }
  } catch (err) {
    console.error('[hotmart-access] Error revocando acceso en Supabase:', err);
  }

  const db = getAdminFirestore();
  if (db) {
    try {
      await db.collection('course_access').doc(email).set(
        {
          role: 'expirado',
          lifetime: false,
          membershipEndDate: nowISO,
          event: input.event || 'PURCHASE_REFUNDED',
          updatedAt: nowISO,
        },
        { merge: true }
      );
      if (input.transaction) {
        await db.collection('hotmart_orders').doc(String(input.transaction)).set(
          {
            status: 'revoked',
            event: input.event || 'PURCHASE_REFUNDED',
            updatedAt: nowISO,
          },
          { merge: true }
        );
      }
    } catch (err) {
      console.error('[hotmart-access] Error revocando acceso en Firestore:', err);
    }
  }
}

export async function claimPendingHotmartAccess(
  userId: string,
  rawEmail?: string | null
): Promise<{ claimed: boolean; role?: string }> {
  if (!userId || !rawEmail) return { claimed: false };

  const email = rawEmail.trim().toLowerCase();
  const db = getAdminFirestore();
  if (!db) return { claimed: false };

  try {
    const accessDoc = await db.collection('course_access').doc(email).get();
    if (!accessDoc.exists) return { claimed: false };

    const data = accessDoc.data();
    if (
      !data ||
      data.paymentChannel !== 'hotmart' ||
      data.role !== 'miembro' ||
      data.lifetime !== true
    ) {
      return { claimed: false };
    }

    const supabaseAdmin = createServiceRoleClient();
    const nowISO = new Date().toISOString();

    const { data: userRow } = await supabaseAdmin
      .from('usuarios')
      .select('id, role')
      .eq('id', userId)
      .maybeSingle();

    if (!userRow || userRow.role === 'miembro' || userRow.role === 'admin') {
      return { claimed: false };
    }

    const { error: updateError } = await supabaseAdmin
      .from('usuarios')
      .update({
        role: 'miembro',
        membership_start_date: data.membershipStartDate || nowISO,
        membership_end_date: null,
      })
      .eq('id', userId);

    if (updateError) {
      console.error('[hotmart-access] Error reclamando acceso en Supabase:', updateError.message);
      return { claimed: false };
    }

    await db.collection('course_access').doc(email).set(
      {
        claimedInSupabase: true,
        supabaseUserId: userId,
        claimedAt: nowISO,
        updatedAt: nowISO,
      },
      { merge: true }
    );

    sendMembershipEmail({ email }).catch((err) =>
      console.error('[hotmart-access] Error enviando email tras reclamar acceso:', err)
    );

    return { claimed: true, role: 'miembro' };
  } catch (err) {
    console.error('[hotmart-access] Error verificando acceso pendiente en Firestore:', err);
    return { claimed: false };
  }
}
