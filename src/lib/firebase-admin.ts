import fs from 'node:fs';
import path from 'node:path';
import { applicationDefault, cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

function initFirebaseAdminApp(): App | null {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  try {
    const envJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY?.trim();
    if (envJson) {
      const parsed = JSON.parse(envJson);
      return initializeApp({ credential: cert(parsed) });
    }

    const serviceAccountPath = path.join(process.cwd(), 'firebase-service-account.json');
    if (fs.existsSync(serviceAccountPath)) {
      const fileContent = fs.readFileSync(serviceAccountPath, 'utf8');
      const parsed = JSON.parse(fileContent);
      if (parsed?.private_key && parsed?.client_email) {
        return initializeApp({ credential: cert(parsed) });
      }
    }

    return initializeApp({ credential: applicationDefault() });
  } catch (error) {
    console.warn('[firebase-admin] No se pudo inicializar Firebase Admin:', error);
    return null;
  }
}

export function getAdminFirestore(): Firestore | null {
  const app = initFirebaseAdminApp();
  if (!app) return null;
  try {
    return getFirestore(app);
  } catch (error) {
    console.warn('[firebase-admin] Error al obtener instancia de Firestore:', error);
    return null;
  }
}
