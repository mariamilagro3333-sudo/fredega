import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const MODELS = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'] as const;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
    const expectJson = Boolean(body?.expectJson);

    if (!prompt) {
      return NextResponse.json(
        { error: 'El prompt es obligatorio.' },
        { status: 400 }
      );
    }

    if (prompt.length > 60000) {
      return NextResponse.json(
        { error: 'El prompt excede la longitud máxima permitida.' },
        { status: 400 }
      );
    }

    const ai = getGeminiClient();
    if (!ai) {
      return NextResponse.json(
        { error: 'Falta configurar la clave de Gemini en el servidor (GEMINI_API_KEY).' },
        { status: 500 }
      );
    }

    let lastError: unknown = null;

    for (const model of MODELS) {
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
      } catch (err) {
        lastError = err;
      }
    }

    const message =
      lastError instanceof Error
        ? lastError.message
        : 'No se pudo obtener respuesta del servicio de IA.';

    return NextResponse.json({ error: message }, { status: 502 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Error interno procesando la solicitud.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
