'use client';

import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FolderDown,
  Lock,
  Play,
  PlayCircle,
  Sparkles,
  Subtitles,
  Terminal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { IaLesson } from '@/lib/ia-curriculum';

interface IaLessonCardProps {
  lesson: IaLesson;
  locked?: boolean;
  onLockedClick?: () => void;
}

export function CopyPromptButton({
  text,
  label = 'Copiar',
  className = '',
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <Button
      type="button"
      size="sm"
      onClick={handleCopy}
      className={
        className ||
        'h-7 px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[10px] shrink-0'
      }
    >
      {copied ? (
        <>
          <Check className="mr-1 h-3 w-3 shrink-0" />
          Copiado
        </>
      ) : (
        <>
          <Copy className="mr-1 h-3 w-3 shrink-0" />
          {label}
        </>
      )}
    </Button>
  );
}

export function IaLessonCard({
  lesson,
  locked = false,
  onLockedClick,
}: IaLessonCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const [expandInstall, setExpandInstall] = useState(false);

  const isComingSoon = Boolean(lesson.isComingSoon && !lesson.lessonPreviewUrl);
  const isInstallLesson = Boolean(lesson.installPrompt);
  const hasPrompts = Boolean(
    lesson.installPrompt || (lesson.prompts && lesson.prompts.length > 0)
  );
  const title = locked ? lesson.title : lesson.memberTitle || lesson.title;
  const thumbSrc = locked
    ? lesson.publicThumbnailUrl || lesson.thumbnailUrl
    : lesson.thumbnailUrl;
  const promptCount = lesson.prompts?.length || (lesson.installPrompt ? 1 : 0);

  const handleThumbClick = () => {
    if (locked) {
      onLockedClick?.();
      return;
    }
    if (lesson.lessonPreviewUrl) {
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <div
        className={`flex flex-col h-full rounded-2xl border overflow-hidden transition-all ${
          isComingSoon
            ? 'border-amber-400/30 bg-amber-500/[0.04]'
            : isInstallLesson
              ? 'border-emerald-400/60 bg-[#040f24] shadow-lg shadow-emerald-500/10'
              : 'border-emerald-500/35 bg-[#040d1d] hover:border-emerald-400/60'
        }`}
      >
        {/* Miniatura 16:9 interactiva con botón Play (abre modal o paywall para no miembros) */}
        {thumbSrc ? (
          <button
            type="button"
            onClick={handleThumbClick}
            disabled={!locked && !lesson.lessonPreviewUrl}
            aria-label={locked ? `Acceder a ${title}` : `Reproducir ${title}`}
            className={`group relative w-full aspect-video bg-[#020817] overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              !locked && !lesson.lessonPreviewUrl ? 'cursor-default' : 'cursor-pointer'
            }`}
          >
            <img
              src={thumbSrc}
              alt={`Miniatura de ${title}`}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                locked || lesson.lessonPreviewUrl ? 'group-hover:scale-105' : ''
              }`}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/15 transition-opacity duration-300 group-hover:via-black/30" />

            {/* Badges superiores */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {lesson.numberBadge && (
                  <Badge
                    className={`font-black text-[10px] uppercase tracking-wider border-none shadow-md ${
                      isComingSoon
                        ? 'bg-amber-400/95 text-black'
                        : 'bg-emerald-500 text-black'
                    }`}
                  >
                    {lesson.numberBadge}
                  </Badge>
                )}
                {isInstallLesson && (
                  <Badge className="bg-amber-400 text-black font-black text-[10px] uppercase tracking-wider border-none shadow-md">
                    <Sparkles className="mr-1 h-3 w-3" />
                    Empieza aquí
                  </Badge>
                )}
              </div>

              {locked ? (
                <Badge
                  variant="outline"
                  className="border-amber-400/50 bg-black/70 backdrop-blur-sm text-amber-300 text-[10px] font-bold uppercase"
                >
                  <Lock className="mr-1 h-3 w-3" />
                  Miembros
                </Badge>
              ) : isComingSoon ? (
                <Badge
                  variant="outline"
                  className="border-amber-400/40 bg-black/65 backdrop-blur-sm text-amber-300 text-[10px] font-bold uppercase"
                >
                  <Clock className="mr-1 h-3 w-3" />
                  Próximamente
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="border-white/30 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold uppercase"
                >
                  <PlayCircle className="mr-1 h-3 w-3 text-emerald-400" />
                  1080p
                </Badge>
              )}
            </div>

            {/* Botón Play central */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full shadow-2xl ring-4 ring-white/25 transition-all duration-300 ${
                  isComingSoon && !locked
                    ? 'bg-amber-400/90 text-black'
                    : 'bg-emerald-500/95 text-black shadow-emerald-500/40 group-hover:scale-110 group-hover:bg-emerald-400'
                }`}
              >
                {locked ? (
                  <Lock className="h-6 w-6 sm:h-7 sm:w-7" />
                ) : isComingSoon ? (
                  <Clock className="h-6 w-6 sm:h-7 sm:w-7" />
                ) : (
                  <Play className="h-7 w-7 fill-current ml-1" />
                )}
              </span>
            </div>

            {/* Duración */}
            {lesson.durationLabel && (
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-black/80 backdrop-blur-sm px-2 py-0.5 text-[11px] font-mono font-bold text-white border border-white/15">
                <Clock className="h-3 w-3 text-emerald-400" />
                {lesson.durationLabel}
              </span>
            )}
          </button>
        ) : (
          <div className="relative w-full aspect-video bg-gradient-to-br from-[#0b235a] via-[#07163b] to-[#040d24] flex flex-col items-center justify-center gap-2.5 border-b border-amber-400/20 overflow-hidden">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/10 text-amber-300">
              <Subtitles className="h-7 w-7" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-200/90">
              Próximamente · Por grabar
            </span>
          </div>
        )}

        {/* Cuerpo del bloque */}
        <div className="flex flex-col flex-grow p-4 sm:p-5 gap-3.5">
          <div className="space-y-1.5">
            <h4 className="text-sm sm:text-base font-black text-white leading-snug">
              {title}
            </h4>
            {lesson.summary && (
              <p className="text-xs text-gray-300 leading-relaxed">
                {lesson.summary}
              </p>
            )}
          </div>

          {/* Botones de acción: visibles para todos; para no miembros abren pop-up SIN revelar herramientas ni enlaces */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-auto">
            {locked ? (
              <>
                <Button
                  type="button"
                  size="sm"
                  onClick={onLockedClick}
                  className="h-auto min-h-9 py-2 px-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight"
                >
                  <Lock className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                  <span>Descargar lección</span>
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={onLockedClick}
                  className="h-auto min-h-9 py-2 px-2.5 rounded-xl border-white/20 bg-white/[0.05] hover:bg-white/[0.1] text-gray-100 font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight"
                >
                  <FolderDown className="mr-1.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>Descargar material</span>
                </Button>

                {hasPrompts && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onLockedClick}
                    className={`h-auto min-h-9 py-2 px-2.5 rounded-xl font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight ${
                      isInstallLesson
                        ? 'border-amber-400/55 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200'
                        : 'border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200'
                    }`}
                  >
                    <Copy className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      {isInstallLesson
                        ? 'Copiar prompt destacado'
                        : promptCount > 1
                          ? `Copiar prompts (${promptCount})`
                          : 'Copiar prompt'}
                    </span>
                  </Button>
                )}

                {lesson.externalTool && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onLockedClick}
                    className="h-auto min-h-9 py-2 px-2.5 rounded-xl border-primary/45 bg-primary/15 hover:bg-primary/25 text-blue-200 font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight"
                  >
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                    <span>Enlace del recurso</span>
                  </Button>
                )}
              </>
            ) : (
              <>
                {lesson.externalTool && (
                  <Button
                    asChild
                    size="sm"
                    className="h-auto min-h-9 py-2 px-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight"
                  >
                    <a
                      href={lesson.externalTool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                      <span>{lesson.externalTool.label}</span>
                    </a>
                  </Button>
                )}

                {lesson.lessonUrl && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="h-auto min-h-9 py-2 px-2.5 rounded-xl border-emerald-500/45 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight"
                  >
                    <a
                      href={lesson.lessonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                      <span>Descargar lección</span>
                    </a>
                  </Button>
                )}

                {lesson.materialUrl && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className={`h-auto min-h-9 py-2 px-2.5 rounded-xl border-white/20 bg-white/[0.05] hover:bg-white/[0.1] text-gray-100 font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight ${
                      !lesson.externalTool && !lesson.lessonUrl ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <a
                      href={lesson.materialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FolderDown className="mr-1.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>Descargar material</span>
                    </a>
                  </Button>
                )}

                {hasPrompts && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setShowPrompts((prev) => !prev)}
                    className={`h-auto min-h-9 py-2 px-2.5 rounded-xl font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight ${
                      isInstallLesson
                        ? 'border-amber-400/55 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200'
                        : 'border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200'
                    }`}
                  >
                    <Terminal className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      {showPrompts
                        ? 'Ocultar prompts'
                        : isInstallLesson
                          ? 'Prompt destacado'
                          : promptCount > 1
                            ? `Ver prompts (${promptCount})`
                            : 'Ver prompt'}
                    </span>
                    {showPrompts ? (
                      <ChevronUp className="ml-1 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <ChevronDown className="ml-1 h-3.5 w-3.5 shrink-0" />
                    )}
                  </Button>
                )}
              </>
            )}
          </div>

          {/* Drawer desplegable con los prompts reales (SOLO miembros) */}
          {!locked && hasPrompts && showPrompts && (
            <div
              className={`rounded-xl border p-3 space-y-2.5 ${
                isInstallLesson
                  ? 'border-amber-400/40 bg-amber-500/[0.06]'
                  : 'border-white/10 bg-black/60'
              }`}
            >
              {lesson.installPrompt && (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
                      <Sparkles className="h-3 w-3" />
                      Prompt destacado de instalación
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {lesson.installFolderUrl && (
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="h-7 px-2 rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 text-[10px] font-bold"
                        >
                          <a
                            href={lesson.installFolderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-1 h-3 w-3" />
                            .md
                          </a>
                        </Button>
                      )}
                      <CopyPromptButton text={lesson.installPrompt} label="Copiar" />
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setExpandInstall((p) => !p)}
                        className="h-7 px-2 rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 text-[10px] font-bold"
                      >
                        {expandInstall ? 'Contraer' : 'Expandir'}
                      </Button>
                    </div>
                  </div>
                  <pre
                    className={`p-2.5 rounded-lg bg-black/50 border border-white/10 text-[11px] text-gray-200 whitespace-pre-wrap break-words font-mono leading-relaxed overflow-y-auto ${
                      expandInstall ? 'max-h-[28rem]' : 'max-h-44'
                    }`}
                  >
                    {lesson.installPrompt}
                  </pre>
                </div>
              )}

              {lesson.prompts &&
                lesson.prompts.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-black uppercase tracking-wider text-cyan-300 leading-snug">
                        {item.label}
                      </span>
                      <CopyPromptButton text={item.text} />
                    </div>
                    <p className="text-[11px] sm:text-xs font-mono text-gray-200 leading-relaxed whitespace-pre-wrap break-words">
                      {item.text}
                    </p>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal / Pop-up reproductor de video (SOLO miembros) */}
      {!locked && lesson.lessonPreviewUrl && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-5xl w-[95vw] p-0 bg-[#020617] border border-emerald-500/40 text-white overflow-hidden rounded-2xl">
            <DialogHeader className="px-4 sm:px-6 pt-4 pb-3 border-b border-white/10 bg-white/[0.03] text-left">
              <div className="flex flex-wrap items-center gap-2 pr-8">
                {lesson.numberBadge && (
                  <Badge className="bg-emerald-500 text-black font-black text-[10px] uppercase tracking-wider">
                    {lesson.numberBadge}
                  </Badge>
                )}
                {lesson.durationLabel && (
                  <span className="text-[10px] font-mono text-gray-300">
                    {lesson.durationLabel} · 1080p
                  </span>
                )}
              </div>
              <DialogTitle className="text-base sm:text-lg font-black text-white leading-snug pr-8">
                {title}
              </DialogTitle>
              {lesson.summary && (
                <DialogDescription className="text-xs text-gray-300 leading-relaxed">
                  {lesson.summary}
                </DialogDescription>
              )}
            </DialogHeader>

            <div className="relative w-full aspect-video bg-black">
              {isModalOpen && (
                <iframe
                  src={lesson.lessonPreviewUrl}
                  title={`Video ${title}`}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-white/[0.03] border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                {lesson.lessonViewUrl && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="h-8 px-3 rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 text-[10px] font-bold uppercase"
                  >
                    <a
                      href={lesson.lessonViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                      Abrir en Drive
                    </a>
                  </Button>
                )}
                {lesson.externalTool && (
                  <Button
                    asChild
                    size="sm"
                    className="h-8 px-3 rounded-lg bg-primary hover:bg-primary/90 text-white text-[10px] font-black uppercase"
                  >
                    <a
                      href={lesson.externalTool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                      {lesson.externalTool.label}
                    </a>
                  </Button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {lesson.lessonUrl && (
                  <Button
                    asChild
                    size="sm"
                    className="h-8 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black text-[10px] font-black uppercase"
                  >
                    <a
                      href={lesson.lessonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="mr-1.5 h-3.5 w-3.5" />
                      Descargar lección
                    </a>
                  </Button>
                )}
                {lesson.materialUrl && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="h-8 px-3 rounded-lg border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 text-[10px] font-black uppercase"
                  >
                    <a
                      href={lesson.materialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FolderDown className="mr-1.5 h-3.5 w-3.5" />
                      Descargar material
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
