'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { entries } from '@/lib/entries';
import { youtubeVideos, type YouTubeVideo } from '@/lib/youtube-videos';
import { ProductCard } from '@/components/product-card';
import type { Entry, Course } from '@/types';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { EntryDetailDialog } from '@/components/entry-detail-dialog';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { BookOpen, Film, Scan, PictureInPicture, Youtube, Download, Play, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CourseDetailDialog } from '@/components/course-detail-dialog';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { VideoPlayer } from '@/components/video-player';
import { IaCourseSpotlight } from '@/components/ia-course-spotlight';
import { Badge } from '@/components/ui/badge';

const INITIAL_LOAD_COUNT = 12;
const LOAD_MORE_COUNT = 8;

const courses: Course[] = [
  {
    id: 'ae',
    logo: 'Ae',
    title: 'Curso de After Effects',
    description:
      'Aprende After Effects desde cero gratuitamente: animación, gráficos, cámaras 3D, rotoscopia y VFX.',
    modules: [
      {
        title: 'Módulo 1: Primeros Pasos',
        lessons: ['Usar After Effects por primera vez', 'Recomendaciones y Espacios de Trabajo', 'Crear una Historia de Instagram'],
      },
      {
        title: 'Módulo 2: Animación y Efectos Fundamentales',
        lessons: ['Animar con el Editor de Gráficos', 'Animar Textos y Formas', 'Máscaras y Máscaras Alfa', 'Efectos y Sólidos', 'Animación de Recorridos'],
      },
      {
        title: 'Módulo 3: El Espacio 3D',
        lessons: ['Cámaras 3D', 'Profundidad de Campo', 'Integrar Objetos 3D', 'Rotoscopia', 'Seguimiento y Cámaras de dos Nodos'],
      },
      {
        title: 'Módulo 4: Expresiones y Exportación',
        lessons: ['Usar Expresiones por Primera Vez', 'Exportar con y sin Transparencia'],
      },
    ],
    isFree: true,
    youtubePlaylistUrl: 'https://youtube.com/playlist?list=PLc5Uz6xFaHDxyWWhdCURlBFhOWxKUjoQQ&si=3jPFrmD6lGtbsjRc',
  },
  {
    id: 'pr',
    icon: Film,
    title: 'Curso Adobe Premiere',
    description:
      'Edición de vídeo profesional al alcance de todos. Curso gratuito desde fundamentos hasta técnicas avanzadas.',
    modules: [
      {
        title: 'Módulo 1: Fundamentos Esenciales',
        lessons: ['Usar Premiere por primera vez', 'Crear una Secuencia', 'Panel de Propiedades'],
      },
      {
        title: 'Módulo 2: Edición y Flujo de Trabajo',
        lessons: ['Editar rápidamente en Premiere', 'Keyframes en Premiere', 'Editar 4K fluido'],
      },
      {
        title: 'Módulo 3: Gráficos, Audio y Color',
        lessons: ['Textos y Plantillas de Gráficos', 'Editar audio y mezclas'],
      },
      {
        title: 'Módulo 4: Técnicas Avanzadas y Exportación',
        lessons: ['Multicámara y Autoreframe', 'Subtítulos en tendencia', 'Exportar con máxima calidad'],
      },
    ],
    isFree: true,
    youtubePlaylistUrl: 'https://youtube.com/playlist?list=PLc5Uz6xFaHDxyWWhdCURlBFhOWxKUjoQQ&si=3jPFrmD6lGtbsjRc',
  },
  {
    id: 'ai',
    logo: 'Ai',
    title: 'Curso Adobe Illustrator',
    description: 'Aprende a crear gráficos vectoriales y preparar ilustraciones para animación gratis.',
    modules: [
      { title: 'Módulo 1: Fundamentos del Vector', lessons: ['Herramienta Pluma', 'Pinceles y trazos'] },
      { title: 'Módulo 2: Color y Apariencia', lessons: ['Luces, sombras y degradados', 'Herramienta Malla', 'Texturas'] },
      { title: 'Módulo 3: Flujo de Trabajo', lessons: ['Calco de imagen', 'Mesas de trabajo'] },
      { title: 'Módulo 4: Animación con After Effects', lessons: ['Plugin Overlord', 'Rigging con Duik Bassel'] },
    ],
    isFree: true,
  },
  {
    id: 'mocha',
    icon: Scan,
    title: 'Curso Mocha Pro',
    description: 'Trackeo planar, rotoscopia e inserción VFX profesional completamente gratis.',
    modules: [
      { title: 'Módulo 1: Introducción al Trackeo Planar', lessons: ['Interfaz y herramientas básicas', 'Primer trackeo'] },
      { title: 'Módulo 2: Técnicas Avanzadas', lessons: ['Superficies difíciles', 'Exportación a After Effects'] },
      { title: 'Módulo 3: Rotoscopia y Limpieza', lessons: ['Máquinas magnéticas', 'Módulo Remove'] },
      { title: 'Módulo 4: Inserción y VFX', lessons: ['Pantallas y estabilización', 'Proyecto final VFX'] },
    ],
    isFree: true,
  },
  {
    id: 'parallax',
    icon: PictureInPicture,
    title: 'Curso Efecto Parallax',
    description: 'Combina Photoshop y After Effects para dar profundidad 3D y movimiento a tus fotografías gratis.',
    modules: [
      { title: 'Módulo 1: Preparación en Photoshop', lessons: ['Punto de fuga y recorte'] },
      { title: 'Módulo 2: Composición 3D en After Effects', lessons: ['Cámaras 3D y Puppet'] },
      { title: 'Módulo 3: Efectos y Partículas', lessons: ['Trapcode Particular, Shine y Optical Flares'] },
      { title: 'Módulo 4: Proyectos Finales', lessons: ['Profundidad de campo', 'Animación de rostros'] },
    ],
    isFree: true,
  },
];

function CourseSection({ course, onCourseClick }: { course: Course; onCourseClick: (course: Course) => void }) {
  return (
    <section
      id={course.id}
      className="w-full overflow-hidden border border-white/10 rounded-3xl bg-[#070d1d] p-6 sm:p-8 md:p-10 scroll-mt-24"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              {course.icon ? (
                <course.icon className="h-5 w-5" />
              ) : (
                <span className="text-sm font-black">{course.logo}</span>
              )}
            </div>
            <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight font-headline">
              {course.title}
            </h2>
          </div>
          <Badge className="bg-emerald-500 text-black px-3 py-0.5 text-[10px] font-black uppercase tracking-widest border-none">
            100% GRATUITO
          </Badge>
        </div>

        <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-3xl">
          {course.description}
        </p>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="modules" className="border-white/10">
            <AccordionTrigger className="text-xs font-black text-primary uppercase tracking-widest hover:no-underline py-3">
              Ver Módulos y Lecciones
            </AccordionTrigger>
            <AccordionContent className="pt-3">
              <div className="grid md:grid-cols-2 gap-5">
                {course.modules.map((module, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <ChevronRight className="h-3.5 w-3.5 text-primary" /> {module.title}
                    </h4>
                    <ul className="space-y-1 pl-5">
                      {module.lessons.map((lesson, lIdx) => (
                        <li key={lIdx} className="text-gray-400 text-xs list-disc">
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            onClick={() => onCourseClick(course)}
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-6 h-11 font-black uppercase tracking-wider text-xs"
          >
            Ver Curso Gratis
          </Button>
          {course.youtubePlaylistUrl && (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 rounded-xl h-11 font-bold uppercase tracking-wider text-xs"
            >
              <a href={course.youtubePlaylistUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Youtube className="h-4 w-4 text-red-500" /> Ver en YouTube
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function CoursesPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const entryParam = searchParams.get('entry');
  const courseParam = searchParams.get('course');

  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedYoutubeVideo, setSelectedYoutubeVideo] = useState<YouTubeVideo | null>(null);
  const [visibleEntriesCount, setVisibleEntriesCount] = useState(INITIAL_LOAD_COUNT);

  useEffect(() => {
    if (pathname === '/cursos' && entryParam) {
      const entry = entries.find((p) => p.slug === entryParam);
      if (entry) setSelectedEntry(entry);
    } else {
      setSelectedEntry(null);
    }
  }, [entryParam, pathname]);

  useEffect(() => {
    if (pathname === '/cursos' && courseParam) {
      const course = courses.find((c) => c.id === courseParam);
      if (course) {
        if (course.id === 'ae') router.push('/cursoae');
        else if (course.id === 'pr') router.push('/cursopremiere');
        else setSelectedCourse(course);
      }
    } else {
      setSelectedCourse(null);
    }
  }, [courseParam, pathname, router]);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 350);
      }
    }
  }, [pathname]);

  const handleEntryClick = (entry: Entry) => {
    if (entry.slug === 'halloween') {
      router.push('/contenidos?category=halloween');
      return;
    }
    const params = new URLSearchParams(window.location.search);
    params.set('entry', entry.slug);
    router.push(`/cursos?${params.toString()}`, { scroll: false });
  };

  const handleDialogClose = () => {
    const params = new URLSearchParams(window.location.search);
    params.delete('entry');
    router.push(`/cursos?${params.toString()}`, { scroll: false });
  };

  const handleCourseClick = (course: Course) => {
    if (course.id === 'ae') {
      router.push('/cursoae');
      return;
    }
    if (course.id === 'pr') {
      router.push('/cursopremiere');
      return;
    }
    const params = new URLSearchParams(window.location.search);
    params.set('course', course.id);
    router.push(`/cursos?${params.toString()}`, { scroll: false });
  };

  const handleCourseDialogClose = () => {
    const params = new URLSearchParams(window.location.search);
    params.delete('course');
    router.push(`/cursos?${params.toString()}`, { scroll: false });
  };

  const allEntriesToDisplay = useMemo(() => {
    return [...entries].sort((a, b) => b.id - a.id);
  }, []);

  const featuredYoutubeVideos = useMemo(() => {
    return [...youtubeVideos]
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 6);
  }, []);

  const entriesToDisplay = useMemo(() => {
    return allEntriesToDisplay.slice(0, visibleEntriesCount);
  }, [allEntriesToDisplay, visibleEntriesCount]);

  return (
    <div className="flex flex-col min-h-screen bg-[#020617] text-white">
      <main className="flex-1 container max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-14 space-y-14">
        {/* ENCABEZADO LIMPIO */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <Badge className="bg-emerald-500 text-black px-4 py-1 text-[10px] font-black uppercase tracking-widest">
            Cursos Clásicos 100% Gratuitos
          </Badge>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white font-headline">
            Aprende Edición Clásica Gratis
          </h1>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed">
            Todos nuestros cursos completos de After Effects, Premiere, Illustrator, Mocha Pro y Parallax ahora están abiertos sin costo. ¿Quieres pasar a producir con Inteligencia Artificial?
          </p>
          <div className="pt-1">
            <Button asChild size="lg" className="h-11 px-6 rounded-xl bg-primary hover:bg-primary/90 font-black uppercase tracking-wider text-xs">
              <Link href="/ia">
                <Sparkles className="mr-2 h-4 w-4" />
                Ir al Curso de IA en Antigravity
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* SPOTLIGHT COMPACTO */}
        <IaCourseSpotlight variant="compact" />

        {/* CURSOS GRATUITOS */}
        <section className="space-y-6">
          {courses.map((course) => (
            <CourseSection key={course.id} course={course} onCourseClick={handleCourseClick} />
          ))}
        </section>

        {/* TUTORIALES DESTACADOS DE YOUTUBE */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                Tutoriales Recientes en Video
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">
                Haz clic para ver la lección y descargar su material gratis.
              </p>
            </div>
            <Link href="/aprende" className="text-xs font-bold uppercase tracking-wider text-primary hover:underline">
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredYoutubeVideos.map((video) => (
              <button
                key={video.id}
                onClick={() => setSelectedYoutubeVideo(video)}
                className="group text-left space-y-2"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black">
                  <Image src={video.thumbnail} alt={video.title} fill className="object-cover opacity-85 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="h-6 w-6 text-white fill-white" />
                  </div>
                </div>
                <p className="text-[11px] font-semibold line-clamp-2 text-gray-300 group-hover:text-white leading-snug">
                  {video.title}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* ARCHIVO DE TUTORIALES */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary/15 p-3 rounded-xl text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                Biblioteca Completa de Guías Gratis ({allEntriesToDisplay.length})
              </h3>
              <p className="text-xs sm:text-sm text-gray-400">
                Todos los tutoriales y materiales disponibles para descarga gratuita.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {entriesToDisplay.map((entry) => (
              <ProductCard key={entry.id} product={entry} onProductClick={handleEntryClick} />
            ))}
          </div>

          {entriesToDisplay.length < allEntriesToDisplay.length && (
            <div className="pt-6 text-center">
              <Button
                onClick={() => setVisibleEntriesCount((prev) => prev + LOAD_MORE_COUNT)}
                size="lg"
                variant="outline"
                className="border-white/15 hover:bg-white/5 px-10 h-11 rounded-full font-bold uppercase tracking-widest text-xs"
              >
                Cargar más tutoriales gratis
              </Button>
            </div>
          )}
        </section>
      </main>

      <EntryDetailDialog
        entry={selectedEntry}
        isOpen={!!selectedEntry}
        onOpenChange={(open) => {
          if (!open) handleDialogClose();
        }}
      />

      <CourseDetailDialog
        course={selectedCourse}
        isOpen={!!selectedCourse}
        onOpenChange={(open) => {
          if (!open) handleCourseDialogClose();
        }}
      />

      <Dialog open={!!selectedYoutubeVideo} onOpenChange={(open) => !open && setSelectedYoutubeVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-none bg-transparent shadow-none">
          <div className="flex flex-col gap-4">
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-2xl border border-white/10">
              {selectedYoutubeVideo && <VideoPlayer src={selectedYoutubeVideo.url} />}
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-[#020617]/95 rounded-xl border border-white/10 text-white gap-4">
              <div className="flex-grow">
                <h3 className="text-lg font-bold uppercase">{selectedYoutubeVideo?.title}</h3>
                <p className="text-xs text-gray-400 mt-1">{selectedYoutubeVideo?.category}</p>
              </div>
              <div className="flex gap-2">
                {selectedYoutubeVideo?.downloadUrl && (
                  <Button asChild className="bg-emerald-600 hover:bg-emerald-700 font-bold uppercase text-xs">
                    <a href={selectedYoutubeVideo.downloadUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" /> Material Gratis
                    </a>
                  </Button>
                )}
                <Button asChild className="bg-primary hover:bg-primary/90 font-bold uppercase text-xs">
                  <a href={selectedYoutubeVideo?.url} target="_blank" rel="noopener noreferrer">
                    <Youtube className="mr-2 h-4 w-4" /> Ver en YouTube
                  </a>
                </Button>
              </div>
            </div>
            <IaCourseSpotlight variant="compact" onNavigate={() => setSelectedYoutubeVideo(null)} />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center bg-[#020617]">
          <Spinner className="h-10 w-10 text-primary" />
        </div>
      }
    >
      <CoursesPageContent />
    </Suspense>
  );
}
