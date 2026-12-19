'use client';

import { Sparkles, Clapperboard, Bot, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function IaNanoBananaAndAppHighlight({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-sky-400/35 bg-gradient-to-br from-sky-500/10 via-blue-950/30 to-[#0a1229] shadow-xl',
        compact ? 'p-4 sm:p-5 space-y-4' : 'max-w-6xl mx-auto p-6 md:p-8 space-y-6'
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="bg-amber-400 text-black font-black uppercase tracking-widest text-[10px] px-3 py-1">
          <Sparkles className="mr-1.5 h-3 w-3" />
          GOOGLE ANTIGRAVITY · FLOW · KLING
        </Badge>
        <Badge className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 font-black uppercase tracking-widest text-[10px] px-3 py-1">
          <Bot className="mr-1.5 h-3 w-3" />
          TODO AUTOMATIZADO · SIN PROMPTS
        </Badge>
      </div>

      <div className={cn('grid gap-4 md:gap-5', compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2')}>
        <div className="rounded-2xl border border-amber-400/25 bg-amber-500/[0.06] p-4 sm:p-5 space-y-2.5 text-left">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
              <Clapperboard className="h-5 w-5" />
            </div>
            <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white">
              Producción audiovisual y viralización con IA
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            Aprende a crear{' '}
            <strong className="text-amber-200">
              edición de video, motion graphics, efectos visuales (VFX), presentaciones y contenido viral
            </strong>{' '}
            con Google Flow, Kling y Nano Banana 3, de forma guiada y sin experiencia previa.
          </p>
        </div>

        <div className="rounded-2xl border border-sky-400/30 bg-sky-500/[0.07] p-4 sm:p-5 space-y-3 text-left">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 shrink-0">
              <Bot className="h-5 w-5" />
            </div>
            <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white">
              Marketing, análisis de redes, presentaciones y datos automatizados
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            Con Google Antigravity automatizas todo el proceso{' '}
            <strong className="text-white">sin prompts complejos y sin pensar de más</strong>:
          </p>
          <div className="grid grid-cols-2 gap-2 pt-0.5">
            {[
              'Marketing y publicidad',
              'Análisis de redes sociales',
              'Presentaciones con IA',
              'Gestión de datos con IA',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-gray-200"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
