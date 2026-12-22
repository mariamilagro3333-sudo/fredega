'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  Sparkles,
  Terminal,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const MASTER_PROMPT = `Actúa como un director creativo, realizador audiovisual y experto en animación mediante código, especialmente con Three.js y HyperFrames, además de automatización profesional en Adobe After Effects.

Necesito que configures TODO el entorno en este computador desde cero y luego me guíes para analizar referencias, crear un sistema reutilizable y producir videos profesionales directamente en After Effects.

======================================================================
FASE 1: INSTALACIÓN DE HERRAMIENTAS, PLUGINS Y CONECTORES
======================================================================
Verifica e instala en orden los siguientes componentes (pidiéndome confirmación cuando sea necesario):

1. Requisitos base del sistema:
   - Verifica si tengo instalados Node.js (v20+), Python (3.10+), FFmpeg y yt-dlp.
   - Si falta alguno, instálalo o indícame el comando exacto para mi sistema operativo.

2. Plugins y Skills de análisis de video, dirección, Motion Graphics y 3D:
   - claude-video (/watch): https://github.com/bradautomates/claude-video (para descargar/analizar videos de YouTube con yt-dlp y extraer fotogramas con FFmpeg).
   - rea-video (/rea-video): https://github.com/JuneYaooo/rea-video (para ingeniería inversa de ritmo, planos, subtítulos y transiciones).
   - cinematic-skills: https://github.com/AustinZ21/cinematic-skills (dirección cinematográfica, cámara y ritmo).
   - hyperframes: https://github.com/heygen-com/hyperframes (creación y animación de motion graphics por código).
   - threejs-skills: https://github.com/CloudAI-X/threejs-skills (escenas, perspectivas 3D, iluminación y shaders).
   - remotion-skills: https://github.com/remotion-dev/skills (recursos y composición programática).
   - webapp-testing: https://github.com/anthropics/skills (verificación visual con Playwright).

3. Plugin / Servidor MCP de Adobe After Effects:
   - Instala @kumoproductions/mcp-aftereffects (https://github.com/kumoproductions/mcp-aftereffects), regístralo en mcp_config.json como servidor "aftereffects" y ejecuta install-agent para conectar con mi versión de After Effects (2024–2027).
   - Recuérdame activar manualmente en After Effects: Edición > Preferencias > Scripting y Expresiones > "Permitir que los scripts escriban archivos y accedan a la red".

4. Material de stock (SIN API de Pexels):
   - NO uses ni pidas ninguna API key de Pexels ni de Pixabay.
   - Cuando necesitemos clips reales para un video, entra directamente al navegador en https://www.pexels.com/videos/ , busca los videos necesarios y justos según la temática del guion y descárgalos en buena calidad.

======================================================================
FASE 2: METODOLOGÍA DE ANÁLISIS, REFERENCIAS Y HABILIDAD (SKILL.md)
======================================================================
Cuando te comparta videos de referencia o enlaces de YouTube, sigue estrictamente estas 4 etapas:

1. Análisis de los vídeos:
   Analiza exhaustivamente los vídeos de referencia que te comparta. Si son enlaces, utiliza yt-dlp para descargar aquellos cuyo acceso y descarga estén autorizados y FFmpeg para extraer sus fotogramas.
   El objetivo es reproducir su estilo audiovisual con la máxima fidelidad posible y poder aplicarlo a cualquier nueva historia o temática original.
   Estudia en profundidad:
   - Narrativa: construcción del guion, estructura, ritmo y retención.
   - Dirección artística: estética, composición, colores, tipografías, texturas, materiales, fondos y profundidad.
   - Iluminación: dirección, intensidad, temperatura, sombras, reflejos y contraste.
   - Cámara: encuadres, perspectivas, trayectorias, zooms, enfoque, velocidades y curvas de aceleración.
   - Animaciones: aparición y desaparición de elementos, movimientos, efectos y transiciones.
   - Edición: duración de los planos, ritmo y sincronización con la narración.
   - Sonido: narración, música, efectos sonoros y silencios.
   - Implementación técnica: cómo reproducir cada recurso mediante código con Three.js, HyperFrames, FFmpeg y After Effects.

2. Extracción de referencias visuales:
   Selecciona y extrae entre 20 y 30 capturas clave de los vídeos originales, priorizando:
   - Composiciones y encuadres característicos.
   - Iluminación, texturas y detalles visuales.
   - Diferentes fases de una misma animación.
   - Inicio, desarrollo y final de movimientos de cámara.
   - Transiciones y aparición de elementos.
   - Recursos gráficos y efectos distintivos.
   No extraigas fotogramas a intervalos arbitrarios: selecciona aquellos que realmente aporten información para reproducir el estilo.
   Guárdalos en una carpeta llamada "referencias", con su resolución original y nombres descriptivos que incluyan el vídeo de origen y el timestamp.
   Crea también un archivo "indice.md" que explique qué representa cada captura y qué aspectos deben reproducirse.

3. Creación de la habilidad:
   Una vez completado el análisis, crea una habilidad reutilizable en formato "SKILL.md" que recoja todas las instrucciones, parámetros técnicos, reglas visuales y procedimientos necesarios para producir nuevos vídeos con este estilo.
   Incluye valores concretos de duración, colores, velocidades, iluminación, posiciones, movimientos y curvas de animación siempre que puedan medirse o estimarse razonablemente a partir de las referencias. Distingue claramente las mediciones de las estimaciones.
   La habilidad debe estar vinculada mediante rutas relativas a la carpeta "referencias" y establecer como requisito consultar visualmente sus capturas antes de crear cualquier nuevo vídeo.

4. Resultado esperado y Producción en After Effects:
   Quiero un sistema de producción audiovisual lo suficientemente preciso como para que, posteriormente, solo tenga que proporcionarte una nueva idea y puedas desarrollar automáticamente el guion, dirigir las escenas, buscar y descargar los clips justos en Pexels desde el navegador, generar las animaciones en código o capas reales, montar todo en Adobe After Effects (vía MCP "aftereffects") y exportar el vídeo final.
   - Antes de producir un video nuevo, pregúntame: 1) Tema o idea del video, 2) Duración aproximada en segundos, 3) Resolución y formato (ej. 1920x1080 o 1080x1920).
   - Prioriza la fidelidad visual frente a la simplicidad técnica. Compara los resultados con las referencias originales y corrige las diferencias antes de finalizar.
   - No inventes características que no hayas podido observar ni reutilices directamente los recursos originales como parte del nuevo vídeo.`;

const DOWNLOAD_TOOLS = [
  {
    name: 'Google Antigravity',
    desc: 'Entorno principal del agente IA',
    href: 'https://antigravity.google/',
  },
  {
    name: 'Node.js (LTS)',
    desc: 'Requisito base para MCP y HyperFrames',
    href: 'https://nodejs.org/',
  },
  {
    name: 'FFmpeg',
    desc: 'Procesamiento de video y fotogramas',
    href: 'https://ffmpeg.org/download.html',
  },
  {
    name: 'Pexels Videos',
    desc: 'Stock gratuito (el agente entra por navegador)',
    href: 'https://www.pexels.com/videos/',
  },
];

export default function FredegagentePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = MASTER_PROMPT;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col selection:bg-primary/30 overflow-x-hidden">
      <main className="container max-w-5xl mx-auto py-10 md:py-16 px-4 md:px-6 space-y-8">
        {/* Encabezado */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <Badge className="bg-primary/20 text-primary border border-primary/40 font-bold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1">
            RECURSO OFICIAL DEL TUTORIAL · AFTER EFFECTS + IA
          </Badge>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight font-headline">
            Prompt Maestro para <span className="text-primary">After Effects con Antigravity</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Copia este prompt y pégalo en una conversación nueva de <strong>Google Antigravity</strong> para instalar
            todos los plugins, analizar videos de YouTube cuadro por cuadro, buscar clips reales en Pexels y construir
            composiciones editables en After Effects.
          </p>
        </section>

        {/* Descargas rápidas */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DOWNLOAD_TOOLS.map((tool) => (
            <a
              key={tool.name}
              href={tool.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-primary/50 p-4 transition-all flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-white group-hover:text-primary transition-colors">
                  {tool.name}
                </span>
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-primary shrink-0" />
              </div>
              <p className="text-xs text-gray-400">{tool.desc}</p>
            </a>
          ))}
        </section>

        {/* Tarjeta del Prompt Copiable */}
        <Card className="border-primary/30 bg-[#070d1f] shadow-2xl overflow-hidden rounded-3xl">
          <CardHeader className="border-b border-white/10 bg-white/[0.02] px-5 py-4 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-5 w-5 text-primary shrink-0" />
              <CardTitle className="text-sm sm:text-base font-bold uppercase tracking-wider text-white">
                Texto listo para copiar y pegar en Antigravity
              </CardTitle>
            </div>
            <Button
              onClick={handleCopy}
              size="lg"
              className="h-10 px-5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-wider text-xs shrink-0"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  ¡Prompt Copiado!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar Prompt
                </>
              )}
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <pre className="p-5 sm:p-7 text-xs sm:text-sm text-gray-200 font-mono whitespace-pre-wrap break-words leading-relaxed max-h-[600px] overflow-y-auto selection:bg-primary/40">
              {MASTER_PROMPT}
            </pre>
          </CardContent>
        </Card>

        {/* Recordatorio clave de After Effects */}
        <section className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
          <AlertCircle className="h-6 w-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-xs sm:text-sm text-gray-200 leading-relaxed">
            <p className="font-bold text-amber-300 uppercase tracking-wide">
              Paso obligatorio dentro de Adobe After Effects
            </p>
            <p>
              Para que Antigravity pueda crear composiciones, importar videos y animar capas en tu proyecto, abre
              After Effects y activa:
            </p>
            <p className="font-mono text-xs bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white inline-block">
              Edición → Preferencias → Scripting y Expresiones → ✔ Permitir que los scripts escriban archivos y accedan a la red
            </p>
          </div>
        </section>

        {/* Enlace sutil al curso completo */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="h-4 w-4" />
              Aprende el flujo completo paso a paso
            </div>
            <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
              ¿Quieres dominar Antigravity, Flow, Kling y After Effects sin programar?
            </h2>
            <p className="text-xs sm:text-sm text-gray-300">
              Mira el temario completo y demos reales del Curso de IA Automatizada.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-11 px-6 rounded-xl border-primary/50 bg-primary/15 hover:bg-primary/25 text-white font-bold uppercase tracking-wider text-xs shrink-0"
          >
            <Link href="/ia">
              <Film className="mr-2 h-4 w-4 text-primary" />
              Ver Curso de IA
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </main>
    </div>
  );
}
