'use client';

import Link from 'next/link';
import { ArrowRight, Download, Play } from 'lucide-react';
import { Button } from './ui/button';
import { useInscribe } from './inscribe-context';
import { cn } from '@/lib/utils';

export function Hero() {
  const { handleInscribe, isMember } = useInscribe();

  return (
    <section className="relative w-full min-h-[76vh] py-20 md:py-28 overflow-hidden flex items-center justify-center bg-[#020617] border-b border-white/5">
      {/* Fondo cinematográfico sutil */}
      <video
        src="/01/catalogo/PANORAMICO2.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-[#020617]/70 to-[#020617]" />

      <div className="container relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center space-y-7">
        <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.28em] text-primary">
          Antigravity · Google Flow · Kling · Acceso de por Vida
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[0.98] font-headline">
          Edita video, reels y{' '}
          <span className="text-primary">marketing con IA</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Aprende desde Antigravity a crear edición de video profesional, reels virales, motion graphics, presentaciones y un plan completo de marketing y publicidad con Google Flow, Kling y más.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Button
            onClick={handleInscribe}
            size="lg"
            className={cn(
              'h-13 py-3.5 px-8 w-full sm:w-auto rounded-2xl text-white font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-[1.02] transition-all',
              isMember
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25'
                : 'bg-primary hover:bg-primary/90 shadow-primary/30'
            )}
          >
            {isMember ? (
              <>
                <Download className="mr-2 h-4 w-4" />
                Ir al Curso de IA
              </>
            ) : (
              <>
                Acceder al Curso de IA
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-13 py-3.5 px-7 w-full sm:w-auto rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs backdrop-blur-md"
          >
            <Link href="#demos">
              <Play className="mr-2 h-3.5 w-3.5 fill-current" />
              Ver Demos Reales
            </Link>
          </Button>
        </div>

        <p className="text-xs sm:text-sm text-gray-400 font-medium pt-1">
          Computador y móvil · Pago único vitalicio (<span className="text-white font-bold">$18 USD</span> / <span className="text-emerald-400 font-bold">$50.000 COP</span>) · Sin mensualidades
        </p>
      </div>
    </section>
  );
}