'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Sparkles } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface IaDemoVideo {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  isSquare?: boolean;
}

export const IA_DEMO_VIDEOS: IaDemoVideo[] = [
  {
    id: 'efectos-visuales-con-videos',
    title: 'Hacer efectos visuales con tus videos',
    description: 'Integra efectos visuales cinematográficos de alto impacto con IA.',
    thumbnailUrl: '/01/ia/campobatalla.jpg',
    videoUrl: '/campobatalla.mp4',
  },
  {
    id: 'motion-graphics-informativo',
    title: 'Hacer motion graphics informativo',
    description: 'Crea animaciones informativas dinámicas y profesionales con IA.',
    thumbnailUrl: '/01/ia/ramon.jpg',
    videoUrl: '/01/videos/info1/PRD-102453-KwoXixbI4o5sjoiI-original_1080p_1711150547.mp4',
  },
  {
    id: 'tomas-drone-timelapse-ia',
    title: 'Tomas de drones y timelapse en lugares reales con IA',
    description: 'Crea tomas aéreas de drones y timelapses en lugares reales a partir de imágenes con IA.',
    thumbnailUrl: '/01/ia/drone.jpg',
    videoUrl: '/drone.mp4',
  },
  {
    id: 'videos-cinematograficos-ia',
    title: 'Videos cinematográficos con IA',
    description: 'Produce escenas con estética de cine y movimientos avanzados con IA.',
    thumbnailUrl: '/01/ia/super.jpg',
    videoUrl: '/super.mp4',
  },
  {
    id: 'resultado-modulo-01',
    title: 'Resultado del Módulo 1',
    description: 'Antes y después real: nuevo escenario, iluminación realista, voz limpia y subtítulos dinámicos.',
    thumbnailUrl: '/ia-lessons/modulo-01-resultado-thumb.jpg',
    videoUrl: '/ia-lessons/modulo-01-resultado.mp4',
    isSquare: true,
  },
  {
    id: 'resultado-modulo-02',
    title: 'Resultado del Módulo 2',
    description: 'Cortometraje vertical «El Guardián del Barrio Abajo» con personajes 100 % ficticios y remate en corte negro.',
    thumbnailUrl: '/ia-lessons/modulo-02-resultado-thumb.jpg',
    videoUrl: '/ia-lessons/modulo-02-resultado.mp4',
  },
  {
    id: 'montajes-con-videos',
    title: 'Hacer montajes con videos',
    description: 'Realiza montajes visuales y composiciones impactantes con IA.',
    thumbnailUrl: '/01/ia/montaje.jpg',
    videoUrl: '/01/catalogo/PANORAMICO2.mp4',
  },
  {
    id: 'publicidad-de-productos',
    title: 'Publicidad de productos',
    description: 'Crea anuncios y comerciales llamativos de productos con IA.',
    thumbnailUrl: '/01/ia/publicidad.jpg',
    videoUrl: '/01/videos/corpo1/PRD-104096-rvXyLSKZOABZ76Lk-original_1080p_1711311429.mp4',
  },
  {
    id: 'transiciones-con-ia',
    title: 'Hacer transiciones con IA',
    description: 'Genera transiciones fluidas y creativas entre escenas con IA.',
    thumbnailUrl: '/01/ia/transiciones.jpg',
    videoUrl: '/transiciones.mp4',
  },
  {
    id: 'personajes-consistentes-extender',
    title: 'Personajes consistentes, extender videos y otras funciones',
    description: 'Mantén personajes coherentes, extiende tomas y domina herramientas clave.',
    thumbnailUrl: '/01/ia/personajes.jpg',
    videoUrl: '/funciones.mp4',
  },
  {
    id: 'filtros-con-ia',
    title: 'Filtros con IA',
    description: 'Transforma el estilo visual de tus grabaciones con filtros inteligentes.',
    thumbnailUrl: '/01/ia/filtro.jpg',
    videoUrl: '/filtro.mp4',
  },
  {
    id: 'subtitulos-dinamicos-ia',
    title: 'Generar subtítulos dinámicos con IA',
    description: 'Crea subtítulos animados en tendencia de forma rápida y automática.',
    thumbnailUrl: '/01/ia/subtitulos.jpg',
    videoUrl: '/subtitulos.mp4',
  },
  {
    id: 'beneficios-del-curso',
    title: 'Beneficios del curso',
    description: 'Conoce todo lo que lograrás y las ventajas de formarte en este curso.',
    thumbnailUrl: '/01/ia/beneficios.jpg',
    videoUrl: '/beneficios.mp4',
  },
  {
    id: 'grafico-presentacion-informativa',
    title: 'Gráfico y presentación informativa',
    description: 'Crea gráficos animados y presentaciones informativas con IA.',
    thumbnailUrl: '/01/ia/informativo.jpg',
    videoUrl: '/01/videos/info1/PRD-1077297-3w19zXVUL93XSsz8-original_1080p_1711269863.mp4',
  },
];

interface IaDemosCarouselProps {
  className?: string;
  variant?: 'default' | 'compact' | 'hero';
  heading?: string;
  subheading?: string;
  limit?: number;
  moreHref?: string;
  moreLabel?: string;
}

export function IaDemosCarousel({
  className,
  variant = 'default',
  heading = 'Demos: Lo que podrás hacer',
  subheading = 'Toca cualquier video para verlo en grande.',
  limit,
  moreHref,
  moreLabel = 'Ver todos los demos del curso',
}: IaDemosCarouselProps) {
  const [selectedDemo, setSelectedDemo] = useState<IaDemoVideo | null>(null);

  const isHero = variant === 'hero';
  const isCompact = variant === 'compact';

  const visibleDemos = typeof limit === 'number' && limit > 0
    ? IA_DEMO_VIDEOS.slice(0, limit)
    : IA_DEMO_VIDEOS;

  const selectedIndex = selectedDemo
    ? visibleDemos.findIndex((d) => d.id === selectedDemo.id)
    : -1;

  const handlePrevDemo = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + visibleDemos.length) % visibleDemos.length;
    setSelectedDemo(visibleDemos[prevIdx]);
  };

  const handleNextDemo = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % visibleDemos.length;
    setSelectedDemo(visibleDemos[nextIdx]);
  };

  return (
    <div
      className={cn('w-full', isHero ? 'space-y-3' : 'space-y-4 md:space-y-5', className)}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Cabecera */}
      <div className={cn('flex flex-col sm:flex-row sm:items-end justify-between gap-3', isHero ? 'text-center sm:text-left' : 'text-left')}>
        <div className="space-y-0.5">
          {!isHero && (
            <div className="inline-flex items-center gap-1.5 text-primary text-[10px] font-black uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ejemplos Reales del Curso</span>
            </div>
          )}
          <h3
            className={cn(
              'font-black uppercase tracking-tight text-white font-headline leading-tight',
              isHero
                ? 'text-xs sm:text-sm tracking-widest text-gray-200'
                : isCompact
                ? 'text-base sm:text-lg md:text-xl'
                : 'text-lg sm:text-xl md:text-2xl'
            )}
          >
            {isHero ? 'Demos de lo que aprenderás' : heading}
          </h3>
          {!isHero && subheading && (
            <p className="text-xs md:text-sm text-gray-400 font-medium">
              {subheading}
            </p>
          )}
        </div>

        {moreHref && visibleDemos.length < IA_DEMO_VIDEOS.length && (
          <Link
            href={moreHref}
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline shrink-0"
          >
            <span>{moreLabel} ({IA_DEMO_VIDEOS.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {/* Cuadrícula limpia de demos */}
      <div
        className={cn(
          'grid gap-3 sm:gap-4',
          isHero ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-3'
        )}
      >
        {visibleDemos.map((demo) => (
          <button
            key={demo.id}
            type="button"
            onClick={() => setSelectedDemo(demo)}
            aria-label={`Ver demo: ${demo.title}`}
            className={cn(
              'group/card w-full text-left rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 hover:border-primary/60 transition-all shadow-xl flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              isHero ? 'bg-[#070d1f]/85 backdrop-blur-xl' : 'bg-[#070d1f]'
            )}
          >
            {/* Título limpio y legible en móvil y escritorio */}
            <div
              className={cn(
                'px-2.5 py-2 sm:px-4 sm:py-3 border-b border-white/10 min-h-[2.75rem] sm:min-h-0 flex items-center',
                isHero ? 'bg-white/[0.04]' : 'bg-white/[0.03]'
              )}
            >
              <h4 className="text-[11px] sm:text-sm font-bold text-white leading-snug tracking-normal line-clamp-2">
                {demo.title}
              </h4>
            </div>

            {/* Miniatura personalizada del video */}
            <div className="relative aspect-video w-full bg-[#0a1326] overflow-hidden">
              <Image
                src={demo.thumbnailUrl}
                alt={demo.title}
                fill
                loading="eager"
                referrerPolicy="no-referrer"
                sizes="(max-width: 640px) 48vw, 450px"
                className={cn(
                  'opacity-95 group-hover/card:opacity-100 group-hover/card:scale-[1.04] transition-all duration-500',
                  demo.isSquare ? 'object-contain bg-[#060912]' : 'object-cover'
                )}
              />

              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/65 via-black/20 to-transparent group-hover/card:via-black/10 transition-colors">
                <span
                  className={cn(
                    'rounded-full bg-primary/95 text-white flex items-center justify-center shadow-[0_0_24px_rgba(30,144,255,0.65)] transition-transform duration-300 group-hover/card:scale-110',
                    isHero ? 'h-9 w-9 sm:h-12 sm:w-12' : 'h-10 w-10 sm:h-14 sm:w-14'
                  )}
                >
                  <Play className={cn('fill-current ml-0.5', isHero ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-4 w-4 sm:h-6 sm:w-6')} />
                </span>
              </div>
            </div>

            {/* Descripción breve (visible en escritorio fuera del Hero) */}
            {!isHero && (
              <div className="hidden sm:block px-4 py-2.5 bg-[#050a18]">
                <p className="text-xs text-gray-400 font-medium leading-snug">
                  {demo.description}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>

      {moreHref && visibleDemos.length < IA_DEMO_VIDEOS.length && (
        <div className="flex justify-center pt-2">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-auto min-h-11 py-2.5 px-6 rounded-xl border-primary/40 bg-primary/10 hover:bg-primary/20 text-white font-black uppercase tracking-wider text-xs"
          >
            <Link href={moreHref}>
              <span>{moreLabel} ({IA_DEMO_VIDEOS.length})</span>
              <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </div>
      )}

      {/* Reproductor Pop-Up Grande */}
      <Dialog open={!!selectedDemo} onOpenChange={(open) => !open && setSelectedDemo(null)}>
        <DialogContent className="max-w-[96vw] sm:max-w-3xl lg:max-w-5xl bg-[#020617] border border-white/15 text-white p-0 overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl">
          {selectedDemo && (
            <div className="flex flex-col">
              {/* Cabecera limpia del pop-up */}
              <DialogHeader className="px-4 py-3.5 sm:px-6 sm:py-4 pr-12 border-b border-white/10 text-left space-y-1">
                <DialogTitle className="text-sm sm:text-lg font-bold text-white leading-snug">
                  {selectedDemo.title}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-gray-400 font-normal">
                  {selectedDemo.description}
                </DialogDescription>
              </DialogHeader>

              {/* Video en grande sin recortes (soporta vertical y horizontal) */}
              <div className="relative w-full bg-black flex items-center justify-center">
                <video
                  key={selectedDemo.id}
                  src={selectedDemo.videoUrl}
                  poster={selectedDemo.thumbnailUrl}
                  controls
                  autoPlay
                  playsInline
                  onError={(e) => {
                    console.error(`Error reproduciendo demo en pop-up (${selectedDemo.videoUrl}):`, e);
                  }}
                  className="w-full max-h-[70vh] sm:max-h-[74vh] object-contain bg-black"
                />
              </div>

              {/* Barra inferior para cambiar rápidamente entre los demos */}
              {visibleDemos.length > 1 && (
                <div className="px-4 py-3 sm:px-6 bg-[#050a18] border-t border-white/10 flex items-center justify-between gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handlePrevDemo}
                    className="h-9 px-3 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Anterior
                  </Button>

                  <span className="text-xs font-semibold text-gray-400">
                    {selectedIndex + 1} / {visibleDemos.length}
                  </span>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleNextDemo}
                    className="h-9 px-3 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold"
                  >
                    Siguiente
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
