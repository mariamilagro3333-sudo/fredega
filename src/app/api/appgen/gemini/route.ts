import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const PROJECT_ID =
  process.env.GOOGLE_CLOUD_PROJECT ||
  process.env.GCLOUD_PROJECT ||
  'studio-4965149336-13332';

const LOCATION = process.env.GOOGLE_CLOUD_LOCATION || 'global';

const DEFAULT_MODELS = [
  'gemini-4-hydrogen',
  'gemini-4-neon',
  'gemini-3.5-flash-lite',
] as const;

interface ModelAttemptError {
  model: string;
  status: number;
  code: string;
  message: string;
}

function getModelsToTry(): string[] {
  const configured = process.env.GEMINI_MODEL?.trim();
  const list: string[] = [];
  if (configured) {
    list.push(configured);
  }
  for (const model of DEFAULT_MODELS) {
    if (!list.includes(model)) {
      list.push(model);
    }
  }
  return list;
}

function extractErrorInfo(err: unknown): {
  status: number;
  code: string;
  message: string;
} {
  let status = 502;
  let code = 'UPSTREAM_ERROR';
  let message =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : 'Error desconocido al llamar a Vertex AI.';

  if (err && typeof err === 'object') {
    const record = err as Record<string, unknown>;
    if (typeof record.status === 'number' && record.status >= 400 && record.status < 600) {
      status = record.status;
    } else if (
      typeof record.statusCode === 'number' &&
      record.statusCode >= 400 &&
      record.statusCode < 600
    ) {
      status = record.statusCode;
    }
    if (typeof record.code === 'string' && record.code.trim()) {
      code = record.code.trim();
    }
  }

  const jsonStart = message.indexOf('{');
  const jsonEnd = message.lastIndexOf('}');
  if (jsonStart !== -1 && jsonEnd > jsonStart) {
    try {
      const parsed = JSON.parse(message.slice(jsonStart, jsonEnd + 1));
      const nested = parsed?.error || parsed;
      if (typeof nested?.code === 'number' && nested.code >= 400 && nested.code < 600) {
        status = nested.code;
      }
      if (typeof nested?.status === 'string' && nested.status.trim()) {
        code = nested.status.trim();
      }
      if (typeof nested?.message === 'string' && nested.message.trim()) {
        message = nested.message.trim();
      }
    } catch {
      // Keep original message if embedded JSON is not parseable
    }
  }

  const upper = `${code} ${message}`.toUpperCase();
  if (upper.includes('PERMISSION_DENIED')) {
    status = 403;
    code = 'PERMISSION_DENIED';
  } else if (upper.includes('UNAUTHENTICATED')) {
    status = 401;
    code = 'UNAUTHENTICATED';
  } else if (upper.includes('RESOURCE_EXHAUSTED') || status === 429) {
    status = 429;
    code = 'RESOURCE_EXHAUSTED';
  } else if (upper.includes('NOT_FOUND') || status === 404) {
    status = 404;
    code = 'MODEL_NOT_FOUND';
  }

  return { status, code, message };
}

function buildUserFriendlyMessage(info: {
  status: number;
  code: string;
  message: string;
}): string {
  if (info.code === 'PERMISSION_DENIED' || info.code === 'UNAUTHENTICATED') {
    return `Permiso denegado en Vertex AI (HTTP ${info.status}). Verifica que Vertex AI API esté habilitada en el proyecto ${PROJECT_ID} y que la cuenta de servicio de App Hosting tenga el rol "Usuario de Agent Platform / Vertex AI". Detalle: ${info.message}`;
  }
  if (info.code === 'RESOURCE_EXHAUSTED') {
    return `Cuota agotada o límite de solicitudes alcanzado en Vertex AI (HTTP 429). Detalle: ${info.message}`;
  }
  if (info.code === 'MODEL_NOT_FOUND') {
    return `El modelo configurado no está disponible en Vertex AI en la región ${LOCATION} (HTTP 404). Detalle: ${info.message}`;
  }
  return `Error de Vertex AI (HTTP ${info.status} · ${info.code}): ${info.message}`;
}

function isFatalAuthError(info: { status: number; code: string }): boolean {
  return (
    info.status === 401 ||
    info.status === 403 ||
    info.code === 'PERMISSION_DENIED' ||
    info.code === 'UNAUTHENTICATED'
  );
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    const expectJson = Boolean(body?.expectJson);

    if (!prompt) {
      return NextResponse.json(
        {
          error: 'El prompt es obligatorio.',
          code: 'INVALID_REQUEST',
          status: 400,
        },
        { status: 400 }
      );
    }

    if (prompt.length > 60000) {
      return NextResponse.json(
        {
          error: 'El prompt excede la longitud máxima permitida (60.000 caracteres).',
          code: 'PROMPT_TOO_LONG',
          status: 400,
        },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      vertexai: true,
      project: PROJECT_ID,
      location: LOCATION,
    });

    const models = getModelsToTry();
    const attempts: ModelAttemptError[] = [];

    for (let i = 0; i < models.length; i++) {
      const model = models[i];
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: expectJson
            ? { responseMimeType: 'application/json' }
            : undefined,
        });

        const text = (response.text ?? '').trim();
        if (text) {
          return NextResponse.json({ text, model });
        }

        attempts.push({
          model,
          status: 502,
          code: 'EMPTY_RESPONSE',
          message: 'El modelo devolvió una respuesta vacía.',
        });
      } catch (err) {
        const info = extractErrorInfo(err);
        attempts.push({
          model,
          status: info.status,
          code: info.code,
          message: info.message,
        });

        if (isFatalAuthError(info)) {
          return NextResponse.json(
            {
              error: buildUserFriendlyMessage(info),
              code: info.code,
              status: info.status,
              details: info.message,
              attempts,
            },
            { status: info.status }
          );
        }

        if (i < models.length - 1 && (info.status === 429 || info.status >= 500)) {
          await delay(400);
        }
      }
    }

    const lastAttempt = attempts[attempts.length - 1] ?? {
      model: models[0] ?? 'unknown',
      status: 502,
      code: 'UPSTREAM_ERROR',
      message: 'No se pudo obtener respuesta de Vertex AI.',
    };

    const httpStatus =
      lastAttempt.status >= 400 && lastAttempt.status < 600
        ? lastAttempt.status
        : 502;

    return NextResponse.json(
      {
        error: buildUserFriendlyMessage(lastAttempt),
        code: lastAttempt.code,
        status: httpStatus,
        details: lastAttempt.message,
        attempts,
      },
      { status: httpStatus }
    );
  } catch (err) {
    const info = extractErrorInfo(err);
    return NextResponse.json(
      {
        error: `Error interno procesando la solicitud: ${info.message}`,
        code: info.code || 'INTERNAL_ERROR',
        status: 500,
        details: info.message,
      },
      { status: 500 }
    );
  }
}
