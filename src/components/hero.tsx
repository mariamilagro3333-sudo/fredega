'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Download, Play } from 'lucide-react';
import { Button } from './ui/button';
import { useInscribe } from './inscribe-context';
import { cn } from '@/lib/utils';

export function Hero() {
  const { handleInscribe, isMember } = useInscribe();

  return (
    <section className="relative w-full py-12 md:py-20 overflow-hidden bg-[#020617] border-b border-white/5">
      <div className="container max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Columna de texto y CTA */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <p className="text-[11px] md:text-xs font-black uppercase tracking-[0.24em] text-primary">
              Google Antigravity · Google Flow · Kling
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-black uppercase tracking-tighter text-white leading-[0.98] font-headline">
              Domina la IA para <span className="text-primary">video, reels y marketing</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
              Crea edición de video, reels virales, motion graphics, presentaciones y un plan completo de marketing y publicidad. Te registras, compras el acceso una sola vez y descargas los módulos al instante.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <Button
                onClick={handleInscribe}
                size="lg"
                className={cn(
                  'h-13 py-3.5 px-7 w-full sm:w-auto rounded-2xl text-white font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-[1.02] transition-all',
                  isMember
                    ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25'
                    : 'bg-primary hover:bg-primary/90 shadow-primary/35'
                )}
              >
                {isMember ? (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Descargar Módulos
                  </>
                ) : (
                  <>
                    Comprar Acceso ($18 USD)
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 py-3.5 px-6 w-full sm:w-auto rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs"
              >
                <Link href="#demos">
                  <Play className="mr-2 h-3.5 w-3.5 fill-current text-primary" />
                  Ver Demos
                </Link>
              </Button>
            </div>

            <p className="text-xs text-gray-400 font-medium">
              Pago único vitalicio (<span className="text-white font-bold">$18 USD</span> / <span className="text-emerald-400 font-bold">$50.000 COP</span>) · Todo lo demás en la web es gratis
            </p>
          </div>

          {/* Columna visual impactante generada con Nano Banana */}
          <div className="lg:col-span-6">
            <Link
              href="#demos"
              className="group relative block rounded-3xl overflow-hidden border border-white/15 bg-[#070d1d] shadow-[0_25px_70px_rgba(30,144,255,0.18)]"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src="/01/ia/antigravity-studio.jpg"
                  alt="Estudio de producción con Google Antigravity e IA"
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
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                      Mira los demos reales
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white">
                      Flujos completos en Google Antigravity, Flow y Kling
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}