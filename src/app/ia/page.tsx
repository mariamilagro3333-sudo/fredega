'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  Crown,
  ArrowRight,
  Smartphone,
  Laptop,
  Download,
  MessageCircle,
  Calendar,
  BookOpen,
  Mail,
  Sparkles,
  Film,
  FileText,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useInscribe } from '@/components/inscribe-context';
import { IaDemosCarousel } from '@/components/ia-demos-carousel';
import {
  PromptGeneratorButton,
  IaNanoBananaAndAppHighlight,
} from '@/components/prompt-generator-cta';
import {
  IA_CURRICULUM_MODULES,
  IA_COURSE_REQUIREMENTS,
  IA_INSTRUCTIONS_PDF_URL,
  IA_MODULE_1_DOWNLOAD_URL,
  IA_MODULE_2_DOWNLOAD_URL,
  IA_NO_PRO_EDITOR_NOTICE,
  IA_WHATSAPP_CHANNEL_URL,
  MEMBERSHIP_PAYMENT_CONFIG,
} from '@/lib/ia-curriculum';

export default function IACoursePromoPage() {
  const { handleInscribe, isMember } = useInscribe();

  if (isMember) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col selection:bg-primary/30 overflow-x-hidden">
        <section
          id="temario"
          className="container max-w-6xl mx-auto py-8 md:py-12 px-4 md:px-6 space-y-6 md:space-y-8"
        >
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px] md:text-xs px-4 py-1">
              ACCESO HABILITADO · CURSO DE IA
            </Badge>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter leading-tight font-headline">
              DESCARGA LOS <span className="text-primary">MÓDULOS Y LECCIONES</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300">
              Tu acceso al curso ya está activo. Tienes habilitados automáticamente los botones de descarga.
            </p>
          </div>

          {/* CANAL DE WHATSAPP + DESCARGA RÁPIDA */}
          <div className="rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-5 sm:p-7 shadow-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="space-y-2 text-center lg:text-left">
                <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px] px-3 py-1">
                  ACTUALIZACIONES CONTINUAS
                </Badge>
                <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight text-white">
                  Únete al Canal de WhatsApp del Curso
                </h2>
                <p className="text-xs sm:text-sm text-gray-200 max-w-xl leading-relaxed">
                  <strong>Es indispensable unirte al Canal de WhatsApp</strong> para recibir las actualizaciones de Antigravity, Google Flow, Kling y la publicación de cada nuevo módulo.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 w-full lg:w-auto shrink-0">
                <Button
                  asChild
                  size="lg"
                  className="h-11 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[11px] w-full sm:w-auto"
                >
                  <a href={IA_WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Canal de WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 px-5 rounded-xl border-primary/50 bg-primary/15 hover:bg-primary/25 text-white font-black uppercase tracking-wider text-[11px] w-full sm:w-auto"
                >
                  <a href={IA_MODULE_1_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4 text-primary" />
                    Módulo 01
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 px-5 rounded-xl border-primary/50 bg-primary/15 hover:bg-primary/25 text-white font-black uppercase tracking-wider text-[11px] w-full sm:w-auto"
                >
                  <a href={IA_MODULE_2_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4 text-primary" />
                    Módulo 02
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* GENERADOR DE PROMPTS */}
          <div className="rounded-3xl border border-sky-400/40 bg-sky-500/10 p-5 sm:p-7 shadow-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
              <div className="space-y-1.5 text-center lg:text-left">
                <Badge className="bg-sky-500 text-black font-black uppercase tracking-widest text-[10px] px-3 py-1">
                  HERRAMIENTA INCLUIDA GRATIS
                </Badge>
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
                  Generador de Prompts Completo FredegaPro
                </h2>
                <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
                  Estructura cámaras, movimientos, planos, diálogos, acciones, lugares e iluminación para Google Flow, Kling y Nano Banana 3.
                </p>
              </div>
              <div className="w-full lg:w-auto shrink-0">
                <PromptGeneratorButton
                  label="Abrir Generador de Prompts"
                  className="w-full lg:w-auto text-[11px] px-5"
                />
              </div>
            </div>
          </div>

          {/* MÓDULOS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 pb-12">
            {IA_CURRICULUM_MODULES.map((module) => (
              <Card
                key={module.id}
                className={cn(
                  'rounded-2xl overflow-hidden flex flex-col transition-all',
                  module.isAvailableNow
                    ? 'bg-emerald-500/[0.06] border-2 border-emerald-500/45'
                    : 'bg-white/[0.03] border border-white/10'
                )}
              >
                <CardHeader className="p-5 sm:p-6 pb-3.5 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-primary/20 text-primary border-none font-black text-[10px]">
                      {module.numberLabel}
                    </Badge>
                    {module.isAvailableNow && (
                      <Badge className="bg-emerald-500 text-black border-none font-black text-[10px] uppercase">
                        Disponible para descargar
                      </Badge>
                    )}
                    {module.memberReleaseDate && (
                      <Badge className="bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 font-black text-[10px] uppercase">
                        <Calendar className="mr-1 h-3 w-3" />
                        {module.memberReleaseDate}
                      </Badge>
                    )}
                  </div>

                  <CardTitle className="text-base sm:text-lg font-black uppercase tracking-tight text-white leading-snug">
                    {module.title}
                  </CardTitle>

                  {module.isAvailableNow && module.downloadUrl && (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <Button
                        asChild
                        size="sm"
                        className="h-9 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[10px]"
                      >
                        <a href={module.downloadUrl} target="_blank" rel="noopener noreferrer">
                          <Download className="mr-1.5 h-3.5 w-3.5" />
                          Descargar {module.numberLabel}
                        </a>
                      </Button>
                    </div>
                  )}

                  {!module.isAvailableNow && module.memberReleaseNote && (
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {module.memberReleaseNote}
                    </p>
                  )}
                </CardHeader>

                <CardContent className="p-5 sm:p-6 pt-0 flex-grow">
                  <ul className="space-y-2">
                    {module.lessons.map((lesson) => (
                      <li
                        key={lesson.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5"
                      >
                        <div className="flex items-start gap-2.5 text-xs md:text-sm text-gray-200 leading-snug">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="font-medium">{lesson.title}</span>
                        </div>
                        {lesson.downloadUrl && (
                          <Button
                            asChild
                            size="sm"
                            className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider text-[10px] shrink-0 self-start sm:self-center"
                          >
                            <a href={lesson.downloadUrl} target="_blank" rel="noopener noreferrer">
                              <Download className="mr-1.5 h-3 w-3" />
                              Descargar
                            </a>
                          </Button>
                        )}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // VISTA PÚBLICA MINIMALISTA DEL CURSO DE IA
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col selection:bg-primary/30 overflow-x-hidden">
      {/* HERO LIMPIO */}
      <section className="relative w-full py-16 md:py-24 overflow-hidden flex items-center justify-center border-b border-white/5">
        <video
          src="/01/catalogo/PANORAMICO2.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/60 to-[#020617]" />

        <div className="container max-w-4xl relative z-10 px-4 text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge className="bg-emerald-500 text-black font-black px-3.5 py-1 tracking-widest uppercase text-[10px] md:text-xs">
              PAGO ÚNICO DE POR VIDA
            </Badge>
            <Badge
              variant="outline"
              className="border-primary/40 text-primary font-black px-3.5 py-1 tracking-widest uppercase bg-primary/10 text-[10px] md:text-xs"
            >
              <Laptop className="mr-1.5 h-3.5 w-3.5" />
              <Smartphone className="mr-1.5 h-3.5 w-3.5" />
              Computador y Móvil
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.98] font-headline">
            CURSO DE <span className="text-primary">IA EN ANTIGRAVITY</span>
          </h1>

          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Aprende a editar video, crear reels virales, motion graphics, presentaciones y un plan completo de marketing y publicidad usando{' '}
            <strong className="text-white">Google Flow, Kling</strong> y modelos de IA de última generación.
          </p>

          <p className="text-xs sm:text-sm text-emerald-300 font-semibold">
            {IA_NO_PRO_EDITOR_NOTICE}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              onClick={handleInscribe}
              size="lg"
              className="h-13 py-3.5 w-full sm:w-auto px-8 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs shadow-2xl"
            >
              Inscribirse Ahora ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars})
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-13 py-3.5 w-full sm:w-auto px-7 rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs"
            >
              <Link href="#temario">
                <BookOpen className="mr-2 h-4 w-4" />
                Ver Temario Completo
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs text-gray-400">
            <a
              href={IA_INSTRUCTIONS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-emerald-400" />
              Descargar guía de instrucciones PDF
            </a>
            <span>·</span>
            <span>{MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop} en Colombia</span>
          </div>
        </div>
      </section>

      {/* DEMOS REALES */}
      <section className="container max-w-6xl mx-auto py-14 md:py-20 px-4 md:px-6">
        <IaDemosCarousel
          heading="Demos reales de lo que lograrás"
          subheading="Haz clic en cualquier tarjeta para reproducir el demo en grande."
        />
      </section>

      {/* DETALLES, HERRAMIENTA Y TEMARIO */}
      <section className="container max-w-6xl mx-auto pb-16 px-4 md:px-6 space-y-16">
        <IaNanoBananaAndAppHighlight />

        {/* REQUISITOS */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
              ¿Qué necesitas?
            </p>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
              Requisitos y herramientas del curso
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IA_COURSE_REQUIREMENTS.map((req) => {
              const Icon =
                req.id === 'device'
                  ? Laptop
                  : req.id === 'google'
                  ? Mail
                  : req.id === 'software'
                  ? Film
                  : Sparkles;
              return (
                <div
                  key={req.id}
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                      {req.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white leading-snug">{req.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{req.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* TEMARIO COMPLETO */}
        <div id="temario" className="scroll-mt-24 space-y-8">
          <div className="text-center space-y-2">
            <Badge className="bg-primary/20 text-primary border border-primary/30 font-black uppercase tracking-widest text-[10px] px-3.5 py-1">
              TEMARIO OFICIAL · 12 MÓDULOS + BONUS EXTRA
            </Badge>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter">
              Módulos y <span className="text-primary">Lecciones</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
              Con tu pago único de por vida desbloqueas las clases disponibles hoy y todas las actualizaciones futuras en Antigravity, Google Flow y Kling.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {IA_CURRICULUM_MODULES.map((module) => (
              <Card
                key={module.id}
                className={cn(
                  'rounded-2xl overflow-hidden flex flex-col',
                  module.isAvailableNow
                    ? 'bg-emerald-500/[0.05] border border-emerald-500/40'
                    : 'bg-white/[0.03] border border-white/10'
                )}
              >
                <CardHeader className="p-5 pb-3 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-primary/20 text-primary border-none font-black text-[10px]">
                      {module.numberLabel}
                    </Badge>
                    {module.isAvailableNow ? (
                      <Badge className="bg-emerald-500 text-black border-none font-black text-[10px] uppercase">
                        Disponible ahora
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-white/15 text-gray-300 text-[10px]">
                        Incluido de por vida
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-base sm:text-lg font-black uppercase tracking-tight text-white leading-snug">
                    {module.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-5 pt-0 flex-grow">
                  <ul className="space-y-2">
                    {module.lessons.map((lesson) => (
                      <li
                        key={lesson.id}
                        className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-xs md:text-sm text-gray-300 leading-snug"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{lesson.title}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA FINAL LIMPIO */}
        <Card className="bg-gradient-to-br from-primary/15 to-[#070d1d] border border-primary/35 p-7 md:p-12 rounded-3xl text-center space-y-5">
          <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px]">
            ACCESO DE POR VIDA · UN SOLO PAGO
          </Badge>
          <h2 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tighter max-w-2xl mx-auto">
            Empieza hoy con tu acceso vitalicio al Curso de IA
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-xl mx-auto">
            {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars} ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}). Sin pagos mensuales ni sorpresas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
            <Button
              onClick={handleInscribe}
              size="lg"
              className="h-12 px-8 rounded-xl bg-primary text-white hover:bg-primary/90 font-black uppercase tracking-widest text-xs"
            >
              <Crown className="mr-2 h-4 w-4" />
              Inscribirse Ahora
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-6 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs"
            >
              <a href={IA_INSTRUCTIONS_PDF_URL} target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4 text-emerald-400" />
                Instrucciones PDF
              </a>
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}