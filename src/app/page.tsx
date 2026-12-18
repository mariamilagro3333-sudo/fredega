'use client';

import { Suspense, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Crown,
  Database,
  Download,
  Film,
  Infinity as InfinityIcon,
  Layers,
  Laptop,
  PlayCircle,
  Presentation,
  Sparkles,
} from 'lucide-react';
import { Hero } from '@/components/hero';
import { IaDemosCarousel } from '@/components/ia-demos-carousel';
import { useRegional } from '@/components/regional-context';
import { useInscribe } from '@/components/inscribe-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import { MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';

const pillars = [
  {
    icon: Film,
    title: 'Reels Virales y Edición IA',
    description:
      'Produce videos y reels de alto impacto con Google Flow, Kling, montajes, transiciones y subtítulos dinámicos.',
  },
  {
    icon: Presentation,
    title: 'Motion Graphics y Presentaciones',
    description:
      'Crea gráficos animados, infografías, storyboards y presentaciones visuales profesionales sin depender de software pesado.',
  },
  {
    icon: BarChart3,
    title: 'Plan de Marketing y Publicidad',
    description:
      'Diseña campañas completas, anuncios de producto, guiones y estrategia comercial pensada para vender en redes.',
  },
  {
    icon: Laptop,
    title: 'Flujo Total en Antigravity',
    description:
      'Trabaja desde tu computador y móvil con nuestra metodología y app Generador de Prompts incluida.',
  },
];

const freeResources = [
  {
    icon: Download,
    title: 'Plantillas y Súper Packs Drive',
    description: 'Miles de recursos de Premiere, After Effects y DaVinci ahora abiertos gratis.',
    href: '/contenidos',
    cta: 'Descargar Gratis',
  },
  {
    icon: Layers,
    title: 'Cursos Clásicos Completos',
    description: 'After Effects, Adobe Premiere, Illustrator, Mocha Pro y Parallax sin costo.',
    href: '/cursos',
    cta: 'Ver Cursos Gratis',
  },
  {
    icon: PlayCircle,
    title: 'Tutoriales Paso a Paso',
    description: 'Biblioteca de lecciones prácticas en video abiertas para toda la comunidad.',
    href: '/aprende',
    cta: 'Ver Tutoriales',
  },
];

function HomePageContent() {
  const { isCheckingLocation } = useRegional();
  const { handleInscribe, isMember } = useInscribe();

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
      {/* 1. HERO MINIMALISTA */}
      <Hero />

      {/* 2. DEMOS REALES DEL CURSO (UNA SOLA VEZ) */}
      <section id="demos" className="container max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-24 scroll-mt-20">
        <IaDemosCarousel
          heading="Lo que vas a crear con IA"
          subheading="Explora los demos reales de edición, motion graphics, anuncios, presentaciones y efectos."
        />
      </section>

      {/* 3. PILARES DEL CURSO EN ANTIGRAVITY */}
      <section className="border-y border-white/5 bg-white/[0.02] py-16 md:py-24">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
              Metodología Práctica
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter">
              Todo en un solo flujo desde Antigravity
            </h2>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">
              Pensado para creadores, editores y emprendedores en Colombia, Latinoamérica y España que quieren producir contenido y campañas con resultados reales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar) => (
              <Card
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-[#070d1d] p-6 space-y-3 hover:border-primary/40 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-black uppercase tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEMBRESÍA ÚNICA DE POR VIDA */}
      <section className="container max-w-4xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <Card className="rounded-3xl border border-primary/40 bg-gradient-to-br from-primary/12 via-[#071126] to-[#040915] p-7 sm:p-10 md:p-12 text-center space-y-6 shadow-2xl">
          <div className="flex justify-center">
            <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px] px-3.5 py-1">
              <InfinityIcon className="mr-1.5 h-3.5 w-3.5" />
              Membresía de por Vida · Sin Mensualidades
            </Badge>
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">
              Un único pago para acceder al Curso de IA para siempre
            </h2>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              Incluye los 12 módulos + bonus, actualizaciones continuas con los últimos modelos (Google Flow, Kling, Nano Banana 3), el Generador de Prompts FredegaPro y acceso al Canal de WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 py-2">
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-black text-white">
                {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
              </p>
              <p className="text-sm font-bold text-emerald-400 mt-1">
                {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Pago único vitalicio
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Hotmart, Nequi, Daviplata, Western Union
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Computador y móvil
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              onClick={handleInscribe}
              size="lg"
              className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs w-full sm:w-auto"
            >
              <Crown className="mr-2 h-4 w-4" />
              {isMember ? 'Ir a mis módulos' : 'Obtener Acceso de por Vida'}
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-7 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs w-full sm:w-auto"
            >
              <Link href="/ia#temario">
                Ver Temario Completo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>
      </section>

      {/* 5. RECURSOS Y CURSOS ANTERIORES 100% GRATIS (EMBUDO) */}
      <section className="border-t border-white/5 bg-white/[0.02] py-16 md:py-20">
        <div className="container max-w-6xl mx-auto px-4 md:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-black uppercase tracking-widest text-[10px]">
                Todo el catálogo clásico ahora es gratis
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-white">
                Descarga plantillas y cursos gratuitos
              </h2>
              <p className="text-sm text-gray-400">
                Liberamos todo nuestro archivo de Premiere, After Effects, DaVinci y tutoriales para que practiques sin costo antes de dar el salto a la IA.
              </p>
            </div>
            <Link
              href="/ia"
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline shrink-0"
            >
              <Sparkles className="h-4 w-4" />
              Conocer el Curso de IA
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {freeResources.map((item) => (
              <Link key={item.href} href={item.href} className="group block">
                <Card className="h-full rounded-2xl border border-white/10 bg-[#070d1d] p-6 flex flex-col justify-between gap-5 hover:border-emerald-400/40 transition-colors">
                  <div className="space-y-3">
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

      {/* 6. SERVICIOS CON ANTIGRAVITY */}
      <section className="container max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <Card className="rounded-3xl border border-white/10 bg-[#070d1d] p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest">
              <Bot className="h-4 w-4" />
              <span>Servicios con Antigravity</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
              Marketing automatizado y gestión de datos para tu negocio
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              ¿Prefieres que lo implementemos por ti o aprender a construirlo tú mismo? Creamos sistemas de marketing automatizado, bases de datos conectadas, aplicaciones web y producción audiovisual con IA.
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
            className="h-12 px-7 rounded-xl border-primary/40 bg-primary/10 hover:bg-primary/20 text-white font-black uppercase tracking-wider text-xs shrink-0 w-full lg:w-auto"
          >
            <Link href="/servicios">
              Ver Servicios Antigravity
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