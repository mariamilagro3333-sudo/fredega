import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  activateHotmartLifetimeAccess,
  revokeHotmartAccess,
} from '@/lib/hotmart-access';
import { MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface HotmartWebhookBody {
  id?: string;
  creation_date?: number;
  version?: string;
  hottok?: string;
  event?: string;
  email?: string;
  name?: string;
  transaction?: string;
  data?: {
    buyer?: {
      email?: string;
      name?: string;
      first_name?: string;
      last_name?: string;
    };
    purchase?: {
      transaction?: string;
      status?: string;
      offer?: {
        code?: string;
      };
    };
    product?: {
      id?: string | number;
      ucode?: string;
      code?: string;
      name?: string;
    };
  };
}

const APPROVED_EVENTS = new Set(['PURCHASE_APPROVED', 'PURCHASE_COMPLETE']);
const REVOKED_EVENTS = new Set([
  'PURCHASE_REFUNDED',
  'PURCHASE_CHARGEBACK',
  'PURCHASE_CANCELED',
  'PURCHASE_PROTEST',
]);

function constantTimeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function isSupportedProductOrOffer(params: {
  productId?: string | number | null;
  productCode?: string | null;
  offerCode?: string | null;
  isTestPayload: boolean;
}): boolean {
  if (params.isTestPayload) return true;

  const normalizedProductId =
    params.productId !== undefined && params.productId !== null
      ? String(params.productId).trim()
      : '';
  const normalizedProductCode = String(params.productCode ?? '')
    .trim()
    .toUpperCase();
  const normalizedOfferCode = String(params.offerCode ?? '')
    .trim()
    .toLowerCase();

  const hasIdentifier =
    !!normalizedProductId || !!normalizedProductCode || !!normalizedOfferCode;
  if (!hasIdentifier) return false;

  return (
    normalizedProductId === MEMBERSHIP_PAYMENT_CONFIG.hotmart.productId ||
    normalizedProductCode === MEMBERSHIP_PAYMENT_CONFIG.hotmart.productCode ||
    normalizedOfferCode === MEMBERSHIP_PAYMENT_CONFIG.hotmart.offerCode
  );
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: '/api/webhooks/hotmart',
    supportedVersion: '2.0.0',
    productId: MEMBERSHIP_PAYMENT_CONFIG.hotmart.productId,
    productCode: MEMBERSHIP_PAYMENT_CONFIG.hotmart.productCode,
    offerCode: MEMBERSHIP_PAYMENT_CONFIG.hotmart.offerCode,
    message: 'Webhook de Hotmart v2.0.0 listo para recibir eventos POST.',
  });
}

export async function POST(req: NextRequest) {
  let rawText = '';
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  let payload: HotmartWebhookBody;
  try {
    payload = rawText ? JSON.parse(rawText) : {};
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const secret = process.env.HOTMART_WEBHOOK_SECRET?.trim();
  const headerHottok = (
    req.headers.get('x-hotmart-hottok') ||
    req.headers.get('hottok') ||
    req.headers.get('Hottok') ||
    payload.hottok ||
    ''
  ).trim();

  const isTestPayload = rawText.includes('testeComprador');

  if (!secret) {
    console.error('[hotmart-webhook] HOTMART_WEBHOOK_SECRET no está configurado.');
    return NextResponse.json(
      { error: 'Webhook secret not configured on server' },
      { status: 500 }
    );
  }

  if (!headerHottok || !constantTimeEqual(headerHottok, secret)) {
    console.warn('[hotmart-webhook] Hottok inválido o ausente.');
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const eventName = (payload.event || '').toUpperCase().trim();
  const buyerEmail = payload.data?.buyer?.email || payload.email;
  const buyerName =
    payload.data?.buyer?.name ||
    [payload.data?.buyer?.first_name, payload.data?.buyer?.last_name].filter(Boolean).join(' ') ||
    payload.name ||
    null;
  const transaction = payload.data?.purchase?.transaction || payload.transaction || null;
  const productId = payload.data?.product?.id ?? null;
  const productCode = payload.data?.product?.ucode || payload.data?.product?.code || null;
  const offerCode = payload.data?.purchase?.offer?.code || null;
  const webhookVersion = payload.version || null;

  if (
    !isSupportedProductOrOffer({
      productId,
      productCode,
      offerCode,
      isTestPayload,
    })
  ) {
    return NextResponse.json({
      ok: true,
      ignored: true,
      reason: 'Unrelated product or offer',
      event: eventName || 'UNKNOWN',
      productId,
      offerCode,
    });
  }

  if (APPROVED_EVENTS.has(eventName)) {
    if (!buyerEmail) {
      return NextResponse.json(
        { error: 'Buyer email not found in payload' },
        { status: 400 }
      );
    }

    const result = await activateHotmartLifetimeAccess({
      email: buyerEmail,
      buyerName,
      transaction,
      event: eventName,
      productId,
      productCode,
      offerCode,
      webhookVersion,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: 'No se pudo procesar la activación', details: result },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      event: eventName,
      email: buyerEmail.trim().toLowerCase(),
      productId,
      offerCode,
      activatedInSupabase: result.activatedInSupabase,
      pendingSignup: result.pendingSignup,
      syncedToFirebase: result.syncedToFirebase,
    });
  }

  if (REVOKED_EVENTS.has(eventName)) {
    if (!buyerEmail) {
      return NextResponse.json(
        { error: 'Buyer email not found in payload' },
        { status: 400 }
      );
    }

    await revokeHotmartAccess({
      email: buyerEmail,
      transaction,
      event: eventName,
    });

    return NextResponse.json({
      success: true,
      event: eventName,
      email: buyerEmail.trim().toLowerCase(),
      action: 'revoked',
    });
  }

  return NextResponse.json({
    ok: true,
    ignored: true,
    event: eventName || 'UNKNOWN',
  });
}
