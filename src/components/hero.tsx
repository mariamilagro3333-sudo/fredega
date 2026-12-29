'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Download, Play } from 'lucide-react';
import { Button } from './ui/button';
import { useInscribe } from './inscribe-context';
import { cn } from '@/lib/utils';

export function Hero() {
  const { handleInscribe, isMember } = useInscribe();

  return (
    <section className="relative w-full py-14 md:py-22 overflow-hidden bg-[#020617] border-b border-white/5">
      {/* Video de fondo del curso */}
      <video
        src="/01/catalogo/PANORAMICO2.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105 pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-[#020617]/65 to-[#020617]" />

      <div className="container relative z-10 max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna de texto y CTA (sin precio de entrada) */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <p className="text-[11px] md:text-xs font-black uppercase tracking-[0.24em] text-primary">
              Google Antigravity · Todo Automatizado
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-[3.2rem] font-black uppercase tracking-tighter text-white leading-[0.98] font-headline">
              Crea videos, marketing y gestiona datos <span className="text-primary">sin prompts</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-200 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
              Domina Google Antigravity para{' '}
              <strong className="text-white">
                creación de videos, marketing, publicidad, edición, motion graphics, efectos visuales, viralización, análisis de redes sociales y gestión de datos
              </strong>{' '}
              todo automatizado, sin pensar mucho y aunque no tengas experiencia.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Button
                onClick={handleInscribe}
                size="lg"
                className={cn(
                  'h-auto min-h-12 py-3.5 px-7 w-full sm:w-auto rounded-2xl text-white font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-[1.02] transition-all whitespace-normal text-center leading-snug',
                  isMember
                    ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25'
                    : 'bg-primary hover:bg-primary/90 shadow-primary/35'
                )}
              >
                {isMember ? (
                  <>
                    <Download className="mr-2 h-4 w-4 shrink-0" />
                    <span>Descargar Módulos</span>
                  </>
                ) : (
                  <>
                    <span>Información de Acceso</span>
                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                  </>
                )}
              </Button>

              {!isMember && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-auto min-h-12 py-3.5 px-6 w-full sm:w-auto rounded-2xl border-emerald-400/50 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-black uppercase tracking-widest text-xs backdrop-blur-md whitespace-normal text-center"
                >
                  <Link href="/ia">
                    <BookOpen className="mr-2 h-4 w-4 shrink-0" />
                    <span>Más información</span>
                  </Link>
                </Button>
              )}

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-auto min-h-12 py-3.5 px-6 w-full sm:w-auto rounded-2xl border-white/25 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs backdrop-blur-md whitespace-normal text-center"
              >
                <Link href="#demos">
                  <Play className="mr-2 h-3.5 w-3.5 fill-current text-primary shrink-0" />
                  <span>Ver Demos Reales</span>
                </Link>
              </Button>
            </div>

            <p className="text-xs text-gray-300 font-medium leading-relaxed">
              Un solo pago único incluye <strong className="text-emerald-300">actualizaciones ilimitadas de por vida</strong>. Todo automatizado por Antigravity, sin saber de IA ni edición.
            </p>
          </div>

          {/* Columna visual con preview real de demo */}
          <div className="lg:col-span-6">
            <Link
              href="#demos"
              className="group relative block rounded-3xl overflow-hidden border border-white/15 bg-[#070d1d]/90 shadow-[0_25px_70px_rgba(30,144,255,0.2)]"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src="/01/ia/super.jpg"
                  alt="Demo real de videos cinematográficos y automatización con Google Antigravity"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="h-14 w-14 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-[0_0_35px_rgba(30,144,255,0.7)] group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                    Explora los demos del curso
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Automatización total con Google Antigravity, Flow y Kling
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}