'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
  Lock,
  Sparkles,
  Terminal,
  ExternalLink,
  PlayCircle,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useInscribe } from '@/components/inscribe-context';
import { IaDemosCarousel } from '@/components/ia-demos-carousel';
import { IaModuleDemoPreview } from '@/components/ia-module-demo-preview';
import { IaNanoBananaAndAppHighlight } from '@/components/prompt-generator-cta';
import { IaToolsRequirementsSection } from '@/components/ia-tools-requirements';
import { InstructionsInlineSection, InstructionsModalButton } from '@/components/instructions-dialog';
import { CopyPromptButton, IaLessonCard } from '@/components/ia-lesson-card';
import {
  IA_CURRICULUM_MODULES,
  IA_LESSON_1_INSTALL_PROMPT,
  IA_MODULE_1_LESSON_1_INSTALL_FOLDER_URL,
  IA_NO_PRO_EDITOR_NOTICE,
  IA_WHATSAPP_CHANNEL_URL,
} from '@/lib/ia-curriculum';

export default function IACoursePromoPage() {
  const { handleInscribe, isMember } = useInscribe();
  const [showLockedDialog, setShowLockedDialog] = useState(false);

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
              Tu acceso al curso ya está activo. Descarga el material y mira cada clase directamente desde cada lección.
            </p>
          </div>

          {/* AVISO GRANDE DE PROMPTS COPIABLES */}
          <div className="rounded-2xl border-2 border-cyan-400/50 bg-cyan-500/10 px-5 py-4 text-center shadow-lg shadow-cyan-500/10">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base md:text-lg font-black uppercase tracking-tight text-white">
              <Terminal className="h-5 w-5 text-cyan-300 shrink-0" />
              <span>Cada lección tiene los <span className="text-cyan-300">prompts usados</span> listos para que los copies en un clic</span>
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
                  className="h-11 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[11px] w-full sm:w-auto shadow-lg shadow-emerald-500/20"
                >
                  <a href="#modulo-01">
                    <PlayCircle className="mr-2 h-4 w-4" />
                    Ver lecciones
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 px-5 rounded-xl border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-white font-black uppercase tracking-wider text-[11px] w-full sm:w-auto"
                >
                  <a href={IA_WHATSAPP_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4 text-emerald-300" />
                    Canal de WhatsApp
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
                id={module.id}
                className={cn(
                  'rounded-2xl overflow-hidden flex flex-col transition-all scroll-mt-24',
                  (module.id === 'modulo-01' || module.id === 'modulo-02') && 'lg:col-span-2',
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
                        Disponible ahora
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
                    {module.memberTitle || module.title}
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
                          Abrir carpeta {module.numberLabel}
                        </a>
                      </Button>
                    </div>
                  )}

                  {module.memberReleaseNote && (
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {module.memberReleaseNote}
                    </p>
                  )}
                </CardHeader>

                <CardContent className="p-5 sm:p-6 pt-0 flex-grow">
                  {module.id === 'modulo-01' ? (
                    <div className="space-y-4">
                      {/* Video demo compacto (miniatura cuadrada + pop-up completo) */}
                      <IaModuleDemoPreview />

                      {/* Aviso de prompts + Prompt de instalación destacado */}
                      <div className="rounded-2xl border border-amber-400/45 bg-gradient-to-r from-amber-500/[0.12] via-emerald-500/[0.08] to-cyan-500/[0.08] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-amber-400 text-black border-none font-black text-[10px] uppercase tracking-wider">
                              <Sparkles className="mr-1 h-3 w-3" />
                              Prompt destacado · Lección 01
                            </Badge>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-200">
                              <Terminal className="h-3.5 w-3.5 shrink-0" />
                              Todos los prompts de cada lección están listos para copiar
                            </span>
                          </div>
                          <p className="text-xs text-gray-200 leading-relaxed">
                            Antes de avanzar, <strong>copia y pega el prompt de instalación</strong> de la <strong>Lección 01</strong> dentro de Antigravity para dejar listas todas las herramientas, MCPs y skills del curso.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <CopyPromptButton
                            text={IA_LESSON_1_INSTALL_PROMPT}
                            label="Copiar prompt de instalación"
                            className="h-9 px-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black uppercase tracking-wider text-[10px] shadow-md"
                          />
                          <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="h-9 px-3 rounded-xl border-white/20 bg-black/30 hover:bg-black/50 text-white font-bold uppercase tracking-wider text-[10px]"
                          >
                            <a
                              href={IA_MODULE_1_LESSON_1_INSTALL_FOLDER_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                              Ver (.md)
                            </a>
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {module.lessons.map((lesson) => (
                          <IaLessonCard key={lesson.id} lesson={lesson} />
                        ))}
                      </div>
                    </div>
                  ) : module.id === 'modulo-02' ? (
                    <div className="space-y-4">
                      <IaModuleDemoPreview
                        badgeLabel="Video demo · Resultado del Módulo 2"
                        title="Mira el cortometraje final real (32 s)"
                        description="«El Guardián del Barrio Abajo»: personajes 100 % ficticios, escenario 360°, diálogo natural, remate en corte negro y risa final."
                        thumbnailUrl="/ia-lessons/modulo-02-resultado-thumb.jpg"
                        videoUrl="/ia-lessons/modulo-02-resultado.mp4"
                        durationLabel="0:32"
                        modalTitle="Resultado del Módulo 2 · «El Guardián del Barrio Abajo»"
                        modalDescription="Cortometraje vertical creado desde cero con personajes ficticios, 2 tomas continuas de 15 s y remate en corte negro."
                        isVertical
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {module.lessons.map((lesson) => (
                          <IaLessonCard key={lesson.id} lesson={lesson} />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="space-y-2.5">
                      {module.lessons.map((lesson) => (
                        <li
                          key={lesson.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5"
                        >
                          <div className="flex items-start gap-2.5 text-xs md:text-sm text-gray-200 leading-snug">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="font-medium">{lesson.memberTitle || lesson.title}</span>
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
                  )}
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
              Ordenador · Móvil Opcional
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.98] font-headline">
            CURSO DE <span className="text-primary">IA EN ANTIGRAVITY</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-normal leading-relaxed">
            Todo lo que puedes lograr con Google Antigravity:{' '}
            <strong className="text-white">
              creación de videos, marketing, publicidad, edición, motion graphics, efectos visuales, viralización de contenido, análisis de redes sociales y gestión de datos
            </strong>{' '}
            todo automatizado, sin prompts y sin pensar mucho, aunque no tengas experiencia.
          </p>

          <p className="text-xs sm:text-sm text-emerald-300 font-semibold max-w-xl mx-auto">
            {IA_NO_PRO_EDITOR_NOTICE}. Un solo pago te da actualizaciones ilimitadas de por vida, ya que la IA se actualiza mucho.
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
            <InstructionsModalButton
              variant="link"
              label="Ver instrucciones paso a paso aquí"
              className="text-emerald-300 hover:text-emerald-200"
            />
          </div>
        </div>
      </section>

      {/* DEMOS REALES */}
      <section id="demos" className="container max-w-6xl mx-auto py-14 md:py-20 px-4 md:px-6 scroll-mt-20">
        <IaDemosCarousel
          heading="Demos reales de lo que lograrás"
          subheading="Haz clic en cualquier tarjeta para reproducir el demo en grande."
        />
      </section>

      {/* CAPACIDADES DE ANTIGRAVITY + REQUISITOS + INSTRUCCIONES + TEMARIO */}
      <section className="container max-w-6xl mx-auto pb-16 px-4 md:px-6 space-y-16">
        <IaNanoBananaAndAppHighlight />

        {/* HERRAMIENTAS NECESARIAS Y OPCIONALES */}
        <IaToolsRequirementsSection />

        {/* INSTRUCCIONES DIRECTAMENTE EN LA WEB */}
        <InstructionsInlineSection />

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
              Al registrarte y adquirir el acceso único, habilitas automáticamente la descarga de los módulos publicados y actualizaciones ilimitadas de por vida, ya que la IA se actualiza mucho.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {IA_CURRICULUM_MODULES.map((module) => (
              <Card
                key={module.id}
                className={cn(
                  'rounded-2xl overflow-hidden flex flex-col',
                  (module.id === 'modulo-01' || module.id === 'modulo-02') && 'lg:col-span-2',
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
                      <Badge className="bg-amber-500/20 text-amber-300 border border-amber-400/40 font-black text-[10px] uppercase">
                        <Lock className="mr-1 h-3 w-3" />
                        Solo miembros · Vista previa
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

                <CardContent className="p-5 pt-0 flex-grow flex flex-col justify-between gap-4">
                  {module.id === 'modulo-01' ? (
                    <div className="space-y-4">
                      {/* Video demo compacto público (miniatura cuadrada + pop-up completo) */}
                      <IaModuleDemoPreview />

                      {/* Banner público de prompts copiables (sin revelar herramientas) */}
                      <div className="rounded-2xl border border-amber-400/45 bg-gradient-to-r from-amber-500/[0.12] via-emerald-500/[0.08] to-cyan-500/[0.08] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge className="bg-amber-400 text-black border-none font-black text-[10px] uppercase tracking-wider">
                              <Sparkles className="mr-1 h-3 w-3" />
                              Prompt destacado · Lección 01
                            </Badge>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-200">
                              <Terminal className="h-3.5 w-3.5 shrink-0" />
                              Cada lección incluye los prompts listos para copiar
                            </span>
                          </div>
                          <p className="text-xs text-gray-200 leading-relaxed">
                            Adquiere tu acceso para desbloquear todos los videos 1080p, materiales descargables y el <strong>prompt completo de instalación</strong> de la Lección 01.
                          </p>
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setShowLockedDialog(true)}
                          className="h-9 px-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black uppercase tracking-wider text-[10px] shadow-md shrink-0"
                        >
                          <Lock className="mr-1.5 h-3.5 w-3.5" />
                          Copiar prompt de instalación
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {module.lessons.map((lesson) => (
                          <IaLessonCard
                            key={lesson.id}
                            lesson={lesson}
                            locked
                            onLockedClick={() => setShowLockedDialog(true)}
                          />
                        ))}
                      </div>
                    </div>
                  ) : module.id === 'modulo-02' ? (
                    <div className="space-y-4">
                      <IaModuleDemoPreview
                        badgeLabel="Video demo · Resultado del Módulo 2"
                        title="Mira el cortometraje final real (32 s)"
                        description="«El Guardián del Barrio Abajo»: personajes 100 % ficticios, escenario 360°, diálogo natural, remate en corte negro y risa final."
                        thumbnailUrl="/ia-lessons/modulo-02-resultado-thumb.jpg"
                        videoUrl="/ia-lessons/modulo-02-resultado.mp4"
                        durationLabel="0:32"
                        modalTitle="Resultado del Módulo 2 · «El Guardián del Barrio Abajo»"
                        modalDescription="Cortometraje vertical creado desde cero con personajes ficticios, 2 tomas continuas de 15 s y remate en corte negro."
                        isVertical
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {module.lessons.map((lesson) => (
                          <IaLessonCard
                            key={lesson.id}
                            lesson={lesson}
                            locked
                            onLockedClick={() => setShowLockedDialog(true)}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {module.lessons.map((lesson) => (
                        <li
                          key={lesson.id}
                          className="flex items-start justify-between gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-xs md:text-sm text-gray-300 leading-snug"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{lesson.title}</span>
                          </div>
                          {module.isMembersOnly && (
                            <Lock className="h-3.5 w-3.5 text-amber-300/80 shrink-0 mt-0.5" />
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {module.isAvailableNow && (
                    <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.06] p-3.5 space-y-2.5">
                      <p className="text-[11px] sm:text-xs text-amber-100 leading-relaxed">
                        Este módulo está habilitado únicamente para miembros. Para acceder a las lecciones, el prompt completo y descargar el material, debes <strong>registrarte e ingresar</strong> a la plataforma.
                      </p>
                      <Button
                        type="button"
                        onClick={handleInscribe}
                        size="sm"
                        className="w-full h-9 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-[10px]"
                      >
                        <Lock className="mr-1.5 h-3.5 w-3.5" />
                        Registrarse para descargar material
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA FINAL LIMPIO (SIN PRECIO UPFRONT) */}
        <Card className="bg-gradient-to-br from-primary/15 to-[#070d1d] border border-primary/35 p-7 md:p-12 rounded-3xl text-center space-y-5">
          <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px]">
            UN PAGO · ACTUALIZACIONES ILIMITADAS DE POR VIDA
          </Badge>
          <h2 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tighter max-w-2xl mx-auto">
            Da el salto a la automatización con Google Antigravity
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-xl mx-auto">
            Te registras, realizas un solo pago y obtienes acceso de por vida con actualizaciones ilimitadas (porque la IA se actualiza constantemente).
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
            <InstructionsModalButton
              label="Ver Instrucciones"
              className="h-auto min-h-12 py-3 px-6 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white"
            />
          </div>
        </Card>
      </section>

      {/* POP-UP DE ACCESO EXCLUSIVO PARA NO MIEMBROS */}
      <Dialog open={showLockedDialog} onOpenChange={setShowLockedDialog}>
        <DialogContent className="max-w-md w-[92vw] bg-[#040d1d] border border-amber-400/45 text-white rounded-2xl p-6 space-y-4">
          <DialogHeader className="text-left space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300">
                <Lock className="h-5 w-5" />
              </span>
              <Badge className="bg-amber-400 text-black border-none font-black text-[10px] uppercase tracking-wider">
                Contenido exclusivo
              </Badge>
            </div>
            <DialogTitle className="text-xl font-black text-white leading-snug">
              Accede o compra el curso para desbloquear esta lección
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-300 leading-relaxed">
              Inicia sesión si ya eres miembro o adquiere tu <strong>acceso único de por vida</strong> para reproducir todos los videos en 1080p, descargar los materiales, acceder a los recursos y copiar todos los prompts exactos de cada clase.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <Button
              type="button"
              onClick={() => {
                setShowLockedDialog(false);
                handleInscribe();
              }}
              className="flex-1 h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs"
            >
              <Crown className="mr-2 h-4 w-4 shrink-0" />
              Acceder / Comprar
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowLockedDialog(false)}
              className="h-11 px-5 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-gray-200 font-bold uppercase tracking-wider text-xs"
            >
              Cerrar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}