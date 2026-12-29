'use client';

import { useState } from 'react';
import { Play, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface IaModuleDemoPreviewProps {
  badgeLabel?: string;
  title?: string;
  description?: string;
  thumbnailUrl?: string;
  videoUrl?: string;
}

export function IaModuleDemoPreview({
  badgeLabel = 'Video demo · Resultado del Módulo 1',
  title = 'Mira el antes y después real (10 s)',
  description = 'Haz clic en la miniatura para reproducir en ventana emergente el resultado que lograrás al completar este módulo.',
  thumbnailUrl = '/ia-lessons/modulo-01-resultado-thumb.jpg',
  videoUrl = '/ia-lessons/modulo-01-resultado.mp4',
}: IaModuleDemoPreviewProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="rounded-2xl border border-cyan-400/35 bg-gradient-to-r from-[#071225] via-[#061020] to-[#0a0f24] p-3 sm:p-3.5 flex items-center gap-3.5 sm:gap-4 shadow-lg shadow-cyan-500/10">
        {/* Miniatura cuadrada pequeña clicable */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Ver video demo: ${title}`}
          className="group relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-xl overflow-hidden border-2 border-cyan-400/60 bg-[#060912] shadow-[0_0_18px_rgba(0,240,255,0.2)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <img
            src={thumbnailUrl}
            alt="Miniatura del resultado del Módulo 1"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-cyan-400 text-[#020617] shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current ml-0.5" />
            </span>
          </div>
        </button>

        {/* Texto breve descriptivo */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge className="bg-cyan-400 text-[#020617] border-none font-black text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5">
              <Sparkles className="mr-1 h-2.5 w-2.5" />
              {badgeLabel}
            </Badge>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="block text-left text-xs sm:text-sm font-black text-white hover:text-cyan-300 transition-colors leading-snug cursor-pointer"
          >
            {title}
          </button>
          <p className="text-[11px] sm:text-xs text-gray-300 leading-snug">
            {description}
          </p>
        </div>
      </div>

      {/* Pop-up completo cuadrado */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[94vw] sm:max-w-xl bg-[#020617] border border-cyan-400/40 text-white p-0 overflow-hidden rounded-2xl shadow-2xl">
          <DialogHeader className="px-4 py-3.5 sm:px-5 pr-12 border-b border-white/10 text-left space-y-0.5">
            <DialogTitle className="text-sm sm:text-base font-black text-white leading-snug">
              Resultado del Módulo 1 · Antes y después
            </DialogTitle>
            <DialogDescription className="text-xs text-gray-400">
              Escenario con iluminación realista, voz limpia y subtítulos dinámicos.
            </DialogDescription>
          </DialogHeader>

          <div className="relative w-full bg-black flex items-center justify-center">
            {open && (
              <video
                src={videoUrl}
                poster={thumbnailUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full max-h-[75vh] aspect-square object-contain bg-black"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
