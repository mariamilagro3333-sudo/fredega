'use client';

import { Suspense, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  Download,
  Film,
  Layers,
  Laptop,
  PlayCircle,
  Smartphone,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { Hero } from '@/components/hero';
import { IaDemosCarousel } from '@/components/ia-demos-carousel';
import { useRegional } from '@/components/regional-context';
import { useInscribe } from '@/components/inscribe-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';

const accessSteps = [
  {
    step: '01',
    title: 'Te registras gratis',
    description: 'Creas tu cuenta en segundos con tu correo y contraseña.',
  },
  {
    step: '02',
    title: 'Compras el acceso único',
    description: 'Pagas una sola vez y obtienes actualizaciones ilimitadas de por vida, sin mensualidades.',
  },
  {
    step: '03',
    title: 'Se habilitan los módulos',
    description: 'Descargas todas las clases y cada nueva actualización, ya que la IA se actualiza mucho.',
  },
];

const visualHighlights = [
  {
    image: '/01/ia/antigravity-reels.jpg',
    tag: 'Viralización & Video',
    title: 'Edición, motion graphics, VFX y contenido viral en redes sociales',
  },
  {
    image: '/01/ia/antigravity-marketing.jpg',
    tag: 'Automatización Total',
    title: 'Marketing, publicidad, análisis de redes, diseño web y datos sin prompts',
  },
];

const capabilities = [
  {
    icon: BarChart3,
    title: 'Marketing, Publicidad y Viralización',
    description:
      'Campañas de publicidad, contenido diseñado para viralizarse y análisis inteligente de tus redes sociales.',
  },
  {
    icon: Film,
    title: 'Edición, Motion Graphics y VFX',
    description:
      'Edición de video, gráficos animados, presentaciones y efectos visuales profesionales con Google Flow y Kling.',
  },
  {
    icon: Database,
    title: 'Diseño Web y Gestión de Datos',
    description:
      'Sitios web modernos, bases de datos y automatizaciones empresariales listas desde Google Antigravity.',
  },
  {
    icon: Bot,
    title: 'Todo Automatizado y Sin Prompts',
    description:
      'Sin pensar mucho, sin prompts complicados y sin experiencia previa: todo paso a paso.',
  },
];

const freeResources = [
  {
    icon: Download,
    title: 'Plantillas y Packs Drive',
    description: 'Miles de recursos de Premiere, After Effects y DaVinci abiertos gratis.',
    href: '/contenidos',
    cta: 'Descargar Gratis',
  },
  {
    icon: Layers,
    title: 'Cursos Clásicos Gratis',
    description: 'After Effects, Premiere, Illustrator, Mocha Pro y Parallax sin costo.',
    href: '/cursos',
    cta: 'Ver Cursos Gratis',
  },
  {
    icon: PlayCircle,
    title: 'Tutoriales Paso a Paso',
    description: 'Lecciones en video gratuitas listas para ver y practicar.',
    href: '/aprende',
    cta: 'Ver Tutoriales',
  },
];

function HomePageContent() {
  const { isCheckingLocation } = useRegional();
  const { isMember } = useInscribe();

  useEffect(() => {
    if (!isCheckingLocation) {
      sessionStorage.setItem('enteredMainSite', 'true');
      window.dispatchEvent(new Event('enteredMainSite'));
    }
  }, [isCheckingLocation]);

  if (isCheckingLocation) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-[#020617] gap-4">
        <Spinner className="h-10 w-10 text-primary" />
        <p className="text-xs text-gray-500 uppercase tracking-widest animate-pulse">
          Iniciando plataforma...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-[#020617] text-white">
      {/* 1. HERO CON VIDEO DE FONDO E IMAGEN NANO BANANA */}
      <Hero />

      {/* 2. CÓMO FUNCIONA + GALERÍA VISUAL ANTIGRAVITY */}
      <section className="container max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {accessSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-white/10 bg-[#070d1d] p-5 flex items-start gap-4"
            >
              <span className="text-lg font-black text-primary bg-primary/15 border border-primary/30 rounded-xl h-10 w-10 flex items-center justify-center shrink-0">
                {item.step}
              </span>
              <div className="space-y-1">
                <h2 className="text-sm font-black uppercase tracking-tight text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visualHighlights.map((item) => (
            <Link
              key={item.title}
              href="/ia"
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#070d1d] block"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/35 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 space-y-1">
                  <Badge className="bg-primary/90 text-white text-[9px] font-black uppercase tracking-widest border-none">
                    {item.tag}
                  </Badge>
                  <p className="text-sm sm:text-base font-black text-white leading-snug">
                    {item.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. DEMOS REALES DEL CURSO */}
      <section
        id="demos"
        className="container max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16 scroll-mt-20"
      >
        <IaDemosCarousel
          heading="Demos de lo que lograrás"
          subheading="Toca cualquier demo para reproducirlo en pantalla completa."
        />
      </section>

      {/* 4. TODO LO QUE PUEDES HACER CON ANTIGRAVITY + REQUISITOS */}
      <section className="border-y border-white/5 bg-white/[0.02] py-14 md:py-20">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
              Todo Automatizado · Así no tengas experiencia
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter">
              Qué lograrás con Google Antigravity
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Sin prompts complicados y sin pensar mucho: marketing, publicidad, edición, motion graphics, efectos visuales, viralización, análisis de redes sociales, diseño web y gestión de datos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((item) => (
              <Card
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#070d1d] p-6 space-y-3 hover:border-primary/40 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-black uppercase tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>

          {/* ¿QUÉ SE NECESITA PARA EL CURSO? */}
          <div className="rounded-3xl border border-white/10 bg-[#070d1d] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 space-y-1.5">
              <p className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
                ¿Qué necesitas para el curso?
              </p>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                Cero experiencia previa y equipo básico
              </h3>
            </div>
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Laptop className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Ordenador o laptop
                  </p>
                  <p className="text-xs text-gray-400">
                    No importa que sea de baja capacidad.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Smartphone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-bold text-white">
                    Teléfono o tablet
                  </p>
                  <p className="text-xs text-gray-400">
                    Para grabar, revisar o gestionar desde cualquier lugar.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INFORMACIÓN DEL ACCESO AL CURSO (EL PRECIO SE MUESTRA EN LA PÁGINA DE ACCESO) */}
      <section className="container max-w-4xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <Card className="rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/12 via-[#071126] to-[#040915] p-6 sm:p-10 text-center space-y-5 shadow-2xl">
          <div className="flex justify-center">
            <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px] px-3.5 py-1">
              <Unlock className="mr-1.5 h-3.5 w-3.5" />
              Acceso Único al Curso · De por Vida
            </Badge>
          </div>

          <div className="space-y-2.5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">
              Regístrate, adquiere tu acceso y descarga los módulos
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Con un solo pago único tendrás <strong className="text-emerald-300">actualizaciones ilimitadas de por vida</strong>, ya que la IA se actualiza mucho y vamos añadiendo las nuevas herramientas automáticamente.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-gray-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Un pago = actualizaciones ilimitadas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Sin mensualidades
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Pagos para Colombia, LATAM y España
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-12 py-3 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs w-full sm:w-auto whitespace-normal text-center"
            >
              <Link href={isMember ? '/ia' : '/membresia'}>
                {isMember ? 'Descargar Módulos' : 'Ver Información de Acceso'}
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-auto min-h-12 py-3 px-7 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs w-full sm:w-auto whitespace-normal text-center"
            >
              <Link href="/ia#temario">Ver Temario Completo</Link>
            </Button>
          </div>

          <p className="text-[11px] text-gray-400 pt-2">
            Desde 2018 formando creadores en Colombia, Latinoamérica y España · Asesoría audiovisual e IA a referentes como Luis López DJ (World Dance Music).
          </p>
        </Card>
      </section>

      {/* 6. TODO LO DEMÁS ES 100% GRATIS (EMBUDO) */}
      <section className="border-t border-white/5 bg-white/[0.02] py-14 md:py-16">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-black uppercase tracking-widest text-[10px]">
                Todo el resto de la web es gratis
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-white">
                Plantillas, cursos y tutoriales gratuitos
              </h2>
              <p className="text-sm text-gray-400">
                Lo único de pago en la plataforma es el acceso al Curso de IA. Todo el catálogo clásico de edición está abierto gratis.
              </p>
            </div>
            <Link
              href="/ia"
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline shrink-0"
            >
              <Sparkles className="h-4 w-4" />
              Ir al Curso de IA
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {freeResources.map((item) => (
              <Link key={item.href} href={item.href} className="group block">
                <Card className="h-full rounded-2xl border border-white/10 bg-[#070d1d] p-5 flex flex-col justify-between gap-4 hover:border-emerald-400/40 transition-colors">
                  <div className="space-y-2.5">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-black uppercase tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {item.cta}
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICIOS CON ANTIGRAVITY */}
      <section className="container max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <Card className="rounded-3xl border border-white/10 bg-[#070d1d] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest">
              <Bot className="h-4 w-4" />
              <span>Servicios con Antigravity</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tighter text-white">
              Marketing automatizado y gestión de datos para tu negocio
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Aprende a crearlo tú mismo en el curso o contrátanos para implementarlo en tu empresa.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-gray-300">
              <span className="inline-flex items-center gap-1.5">
                <Database className="h-4 w-4 text-primary" /> Gestión de Datos Automatizada
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BarChart3 className="h-4 w-4 text-primary" /> Marketing y Contenidos con IA
              </span>
            </div>
          </div>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-11 px-6 rounded-xl border-primary/40 bg-primary/10 hover:bg-primary/20 text-white font-black uppercase tracking-wider text-xs shrink-0 w-full lg:w-auto"
          >
            <Link href="/servicios">
              Ver Servicios
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </Card>
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center bg-[#020617]">
          <Spinner className="h-10 w-10 text-primary" />
        </div>
      }
    >
      <HomePageContent />
    </Suspense>
  );
}