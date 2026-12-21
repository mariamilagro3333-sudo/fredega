'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Facebook,
  Film,
  GraduationCap,
  Instagram,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Sparkles,
  UserCheck,
  Workflow,
  Youtube,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollAnchor } from '@/components/scroll-anchor';
import { SOCIAL_URLS, TikTokIcon } from '@/components/social-links';

const antigravityServices = [
  {
    icon: Sparkles,
    title: 'Marketing Automatizado con IA',
    description:
      'Sistemas completos de publicidad y contenido: campañas, reels virales con Google Flow y Kling, redacción comercial y envíos de correo automatizados.',
    points: [
      'Plan de marketing y calendario automatizado para redes sociales',
      'Generación de anuncios de producto, guiones y piezas audiovisuales con IA',
      'Embudos de captación, respuestas y correos automatizados',
    ],
  },
  {
    icon: Database,
    title: 'Gestión Automatizada de Datos',
    description:
      'Conectamos bases de datos, formularios inteligentes y paneles administrativos para eliminar el trabajo manual en tu negocio.',
    points: [
      'Bases de datos en tiempo real con Firebase y flujos conectados',
      'Paneles de control para clientes, inventario, métricas y ventas',
      'Automatización de reportes, cotizaciones y atención al cliente',
    ],
  },
  {
    icon: MonitorSmartphone,
    title: 'Aplicaciones Web y Flujos con Antigravity',
    description:
      'Construimos aplicaciones web rápidas, seguras y enfocadas en conversión desde Antigravity, listas para operar desde cualquier dispositivo.',
    points: [
      'Web apps a medida con autenticación, roles y pasarelas de pago',
      'Integración de modelos de IA directamente en tu flujo de trabajo',
      'Diseño minimalista, optimizado para móvil y escritorio',
    ],
  },
  {
    icon: Film,
    title: 'Producción Audiovisual & Motion Graphics',
    description:
      'Piezas comerciales, presentaciones animadas, reels virales y postproducción profesional combinando IA y criterio cinematográfico.',
    points: [
      'Reels virales, comerciales de marca y videos corporativos',
      'Motion graphics informativos y presentaciones de alto impacto',
      'Edición ágil con Google Flow, Kling y flujos profesionales',
    ],
  },
];

const whatsappServicesUrl =
  'https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quiero%20cotizar%20un%20servicio%20de%20marketing%20o%20automatizaci%C3%B3n%20con%20Antigravity.';
const whatsappAdvisoryUrl =
  'https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20asesor%C3%ADa%20o%20curso%20personalizado%20con%20Antigravity.';

export default function ServicesPage() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 350);
      }
    }
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <div className="container max-w-6xl mx-auto py-12 md:py-16 px-4 md:px-6 space-y-16">
        {/* HERO MINIMALISTA DE SERVICIOS */}
        <section className="text-center space-y-5 max-w-3xl mx-auto">
          <Badge className="bg-primary/20 text-primary border border-primary/30 font-black uppercase tracking-widest text-[10px] px-3.5 py-1">
            Servicios & Formación con Antigravity
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter font-headline leading-tight">
            Marketing Automatizado y <span className="text-primary">Gestión de Datos con IA</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed">
            Puedes aprender a construirlo tú mismo dentro del{' '}
            <Link href="/ia" className="text-primary font-bold hover:underline">
              Curso de IA
            </Link>{' '}
            o contratarnos para diseñar e implementar todo tu ecosistema en Antigravity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="h-12 px-7 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs w-full sm:w-auto"
            >
              <a href={whatsappServicesUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Cotizar por WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-7 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-xs w-full sm:w-auto"
            >
              <Link href="/ia">
                <GraduationCap className="mr-2 h-4 w-4 text-emerald-400" />
                Aprenderlo en el Curso de IA
              </Link>
            </Button>
          </div>
        </section>

        {/* DOS CAMINOS CLAROS: HAZLO TÚ O LO IMPLEMENTAMOS POR TI */}
        <section id="automatizaciones" className="scroll-mt-24 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {antigravityServices.map((service) => (
              <Card
                key={service.title}
                className="rounded-3xl border border-white/10 bg-[#070d1d] flex flex-col justify-between hover:border-primary/40 transition-colors"
              >
                <CardHeader className="space-y-3">
                  <div className="h-11 w-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl font-black uppercase tracking-tight text-white">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-300 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full h-11 rounded-xl border-white/15 bg-white/5 hover:bg-primary hover:text-white font-bold uppercase tracking-wider text-xs"
                  >
                    <a href={whatsappServicesUrl} target="_blank" rel="noopener noreferrer">
                      Solicitar Cotización <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* ASESORÍA Y CURSOS PERSONALIZADOS 1:1 */}
        <section id="cursos-personalizados" className="scroll-mt-24">
          <ScrollAnchor id="cursos-personalizados-anchor" />
          <Card className="rounded-3xl border border-primary/35 bg-gradient-to-br from-primary/10 to-[#070d1d] p-6 sm:p-10 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest">
                  <UserCheck className="h-4 w-4" />
                  <span>Aprende a tu medida</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-white">
                  Asesoría y Formación Personalizada en Antigravity e IA
                </h2>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Si necesitas entrenar a tu equipo o implementar un flujo específico de marketing automatizado, gestión de datos, Google Flow, Kling o producción audiovisual, armamos un plan 1:1 contigo.
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs text-emerald-300 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> Acceso al Curso de IA incluido de por vida
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Workflow className="h-4 w-4" /> Sesiones prácticas sobre tu proyecto real
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0 w-full lg:w-auto">
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-7 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs"
                >
                  <a href={whatsappAdvisoryUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Agendar por WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* SOBRE FREDEGAPRO (REEMPLAZA HOJA DE VIDA SIN DATOS SENSIBLES) */}
        <section id="sobre-fredega" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <Card className="rounded-3xl border border-white/10 bg-[#070d1d] p-6 sm:p-8 space-y-4">
            <p className="text-xs font-black uppercase tracking-widest text-primary">
              Sobre FredegaPro
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-white">
              Freddy De La Hoz
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Productor audiovisual y creador de Fredega Producciones desde 2018 en Colombia. Hoy ayudo a creadores, editores y negocios de toda Latinoamérica y España a dominar la producción con IA, automatización de marketing y flujos en Antigravity.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button asChild size="sm" variant="outline" className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10">
                <a href={SOCIAL_URLS.youtube} target="_blank" rel="noopener noreferrer">
                  <Youtube className="mr-1.5 h-4 w-4 text-red-500" /> YouTube
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10">
                <a href={SOCIAL_URLS.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-1.5 h-4 w-4 text-primary" /> @fredegapro
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10">
                <a href={SOCIAL_URLS.facebook} target="_blank" rel="noopener noreferrer">
                  <Facebook className="mr-1.5 h-4 w-4 text-blue-400" /> Facebook IA
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10">
                <a href={SOCIAL_URLS.tiktok} target="_blank" rel="noopener noreferrer">
                  <TikTokIcon className="mr-1.5 h-4 w-4 text-white" /> @fredega.ia
                </a>
              </Button>
            </div>
          </Card>

          <Card className="rounded-3xl border border-white/10 bg-[#070d1d] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
            <Image
              src="https://pbs.twimg.com/media/Cl06TOmWAAAJR13.jpg"
              alt="Luis López DJ"
              width={110}
              height={110}
              className="rounded-full object-cover border-2 border-primary/50 shrink-0"
            />
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                Asesoría Directa Internacional
              </p>
              <h3 className="text-xl font-black uppercase tracking-tight text-white">
                Luis López DJ
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Asesor personal en edición audiovisual, gráfica e inteligencia artificial para el reconocido DJ y locutor español, creador de World Dance Music.
              </p>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
