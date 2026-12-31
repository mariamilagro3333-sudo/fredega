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
  durationLabel?: string;
  modalTitle?: string;
  modalDescription?: string;
  isVertical?: boolean;
}

export function IaModuleDemoPreview({
  badgeLabel = 'Video demo · Resultado del Módulo 1',
  title = 'Mira el antes y después real (10 s)',
  description = 'Haz clic en la miniatura para reproducir en ventana emergente el resultado que lograrás al completar este módulo.',
  thumbnailUrl = '/ia-lessons/modulo-01-resultado-thumb.jpg',
  videoUrl = '/ia-lessons/modulo-01-resultado.mp4',
  durationLabel = '0:10',
  modalTitle = 'Resultado del Módulo 1 · Antes y después',
  modalDescription = 'Escenario con iluminación realista, voz limpia y subtítulos dinámicos.',
  isVertical = false,
}: IaModuleDemoPreviewProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="rounded-2xl border border-cyan-400/35 bg-gradient-to-b sm:bg-gradient-to-r from-[#071225] via-[#061020] to-[#0a0f24] p-4 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 shadow-lg shadow-cyan-500/10">
        {/* Miniatura cuadrada responsive: grande y centrada en móvil, compacta al lado en escritorio */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Ver video demo: ${title}`}
          className="group relative w-full max-w-[300px] mx-auto sm:mx-0 sm:w-32 sm:h-32 md:w-36 md:h-36 aspect-square shrink-0 rounded-2xl overflow-hidden border-2 border-cyan-400/60 bg-[#060912] shadow-[0_0_24px_rgba(0,240,255,0.22)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <img
            src={thumbnailUrl}
            alt={`Miniatura de ${modalTitle}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
            <span className="flex h-14 w-14 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-cyan-400 text-[#020617] shadow-[0_0_20px_rgba(0,240,255,0.55)] ring-4 ring-white/20 transition-transform duration-300 group-hover:scale-110">
              <Play className="h-6 w-6 sm:h-5 sm:w-5 fill-current ml-0.5" />
            </span>
          </div>
          <span className="sm:hidden absolute bottom-2.5 right-2.5 rounded-md bg-black/80 backdrop-blur-sm border border-white/15 px-2 py-0.5 text-[10px] font-mono font-bold text-white">
            {durationLabel}
          </span>
        </button>

        {/* Texto breve descriptivo */}
        <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <Badge className="bg-cyan-400 text-[#020617] border-none font-black text-[10px] uppercase tracking-wider px-2.5 py-0.5">
              <Sparkles className="mr-1 h-3 w-3" />
              {badgeLabel}
            </Badge>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="block w-full text-center sm:text-left text-sm sm:text-base font-black text-white hover:text-cyan-300 transition-colors leading-snug cursor-pointer"
          >
            {title}
          </button>
          <p className="text-xs sm:text-[13px] text-gray-300 leading-relaxed max-w-xl mx-auto sm:mx-0">
            {description}
          </p>
          <div className="pt-0.5 flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#020617] px-4 py-2 text-[11px] font-black uppercase tracking-wider shadow-md transition-colors cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Ver video completo
            </button>
          </div>
        </div>
      </div>

      {/* Pop-up completo cuadrado */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className={`max-w-[94vw] ${isVertical ? 'sm:max-w-md' : 'sm:max-w-xl'} bg-[#020617] border border-cyan-400/40 text-white p-0 overflow-hidden rounded-2xl shadow-2xl`}>
          <DialogHeader className="px-4 py-3.5 sm:px-5 pr-12 border-b border-white/10 text-left space-y-0.5">
            <DialogTitle className="text-sm sm:text-base font-black text-white leading-snug">
              {modalTitle}
            </DialogTitle>
            <DialogDescription className="text-xs text-gray-400">
              {modalDescription}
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
                className={`w-full max-h-[75vh] ${isVertical ? 'aspect-[9/16]' : 'aspect-square'} object-contain bg-black`}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
