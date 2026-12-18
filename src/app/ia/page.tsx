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
  FileText,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useInscribe } from '@/components/inscribe-context';
import { IaDemosCarousel } from '@/components/ia-demos-carousel';
import { IaNanoBananaAndAppHighlight } from '@/components/prompt-generator-cta';
import {
  IA_CURRICULUM_MODULES,
  IA_COURSE_REQUIREMENTS,
  IA_INSTRUCTIONS_PDF_URL,
  IA_MODULE_1_DOWNLOAD_URL,
  IA_MODULE_2_DOWNLOAD_URL,
  IA_NO_PRO_EDITOR_NOTICE,
  IA_WHATSAPP_CHANNEL_URL,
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
                  <strong>Es indispensable unirte al Canal de WhatsApp</strong> para recibir las actualizaciones de Google Antigravity, Flow, Kling y la publicación de cada nuevo módulo.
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

  // VISTA PÚBLICA MINIMALISTA DEL CURSO DE IA (SIN PRECIO UPFRONT, SIN GENERADOR DE PROMPTS)
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col selection:bg-primary/30 overflow-x-hidden">
      {/* HERO CON VIDEO DE FONDO */}
      <section className="relative w-full py-16 md:py-24 overflow-hidden flex items-center justify-center border-b border-white/5">
        <video
          src="/01/catalogo/PANORAMICO2.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/65 to-[#020617]" />

        <div className="container max-w-4xl relative z-10 px-4 text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge className="bg-emerald-500 text-black font-black px-3.5 py-1 tracking-widest uppercase text-[10px] md:text-xs">
              GOOGLE ANTIGRAVITY · TODO AUTOMATIZADO
            </Badge>
            <Badge
              variant="outline"
              className="border-primary/40 text-primary font-black px-3.5 py-1 tracking-widest uppercase bg-primary/10 text-[10px] md:text-xs"
            >
              <Laptop className="mr-1.5 h-3.5 w-3.5" />
              <Smartphone className="mr-1.5 h-3.5 w-3.5" />
              PC Baja Capacidad y Móvil
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.98] font-headline">
            CURSO DE <span className="text-primary">IA EN ANTIGRAVITY</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-normal leading-relaxed">
            Todo lo que puedes lograr con Google Antigravity:{' '}
            <strong className="text-white">
              marketing, publicidad, edición, motion graphics, efectos visuales, viralización de contenido, análisis de redes sociales, diseño web y gestión de datos
            </strong>{' '}
            todo automatizado, sin prompts y sin pensar mucho, aunque no tengas experiencia.
          </p>

          <p className="text-xs sm:text-sm text-emerald-300 font-semibold max-w-xl mx-auto">
            {IA_NO_PRO_EDITOR_NOTICE}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              onClick={handleInscribe}
              size="lg"
              className="h-auto min-h-12 py-3.5 w-full sm:w-auto px-8 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs shadow-2xl whitespace-normal text-center leading-snug"
            >
              <span>Ver Información de Acceso</span>
              <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-auto min-h-12 py-3.5 w-full sm:w-auto px-7 rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs whitespace-normal text-center leading-snug"
            >
              <Link href="#temario">
                <BookOpen className="mr-2 h-4 w-4 shrink-0" />
                <span>Ver Temario Completo</span>
              </Link>
            </Button>
          </div>

          <div className="flex items-center justify-center pt-1 text-xs text-gray-300">
            <a
              href={IA_INSTRUCTIONS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Descargar guía de instrucciones en PDF</span>
            </a>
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

      {/* CAPACIDADES DE ANTIGRAVITY + REQUISITOS + TEMARIO */}
      <section className="container max-w-6xl mx-auto pb-16 px-4 md:px-6 space-y-16">
        <IaNanoBananaAndAppHighlight />

        {/* REQUISITOS */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-primary">
              ¿Qué necesitas para el curso?
            </p>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
              Requisitos simples, sin equipo costoso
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
                  ? Smartphone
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
              TEMARIO · 12 MÓDULOS + BONUS EXTRA
            </Badge>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter">
              Módulos y <span className="text-primary">Lecciones</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
              Al registrarte y adquirir el acceso único, habilitas automáticamente la descarga de los módulos publicados y de cada actualización continua en Antigravity.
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
                        Disponible para descargar hoy
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-white/15 text-gray-300 text-[10px]">
                        Actualización continua incluida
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

        {/* CTA FINAL LIMPIO (SIN PRECIO UPFRONT) */}
        <Card className="bg-gradient-to-br from-primary/15 to-[#070d1d] border border-primary/35 p-7 md:p-12 rounded-3xl text-center space-y-5">
          <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px]">
            ACCESO ÚNICO AL CURSO · DE POR VIDA
          </Badge>
          <h2 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tighter max-w-2xl mx-auto">
            Da el salto a la automatización con Google Antigravity
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-xl mx-auto">
            Te registras, compras el acceso único y se habilitan automáticamente los botones para descargar los módulos.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
            <Button
              onClick={handleInscribe}
              size="lg"
              className="h-auto min-h-12 py-3 px-8 rounded-xl bg-primary text-white hover:bg-primary/90 font-black uppercase tracking-widest text-xs whitespace-normal text-center"
            >
              <Crown className="mr-2 h-4 w-4 shrink-0" />
              <span>Ver Información de Acceso</span>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-auto min-h-12 py-3 px-6 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-xs whitespace-normal text-center"
            >
              <a href={IA_INSTRUCTIONS_PDF_URL} target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4 text-emerald-400 shrink-0" />
                <span>Instrucciones PDF</span>
              </a>
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}