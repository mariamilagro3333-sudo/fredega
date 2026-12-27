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
  Play,
  PlayCircle,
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
}

function CopyButton({ text, label = 'Copiar' }: { text: string; label?: string }) {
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
      className="h-7 px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[10px] shrink-0"
    >
      {copied ? (
        <>
          <Check className="mr-1 h-3 w-3" />
          Copiado
        </>
      ) : (
        <>
          <Copy className="mr-1 h-3 w-3" />
          {label}
        </>
      )}
    </Button>
  );
}

export function IaLessonCard({ lesson }: IaLessonCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const [expandInstall, setExpandInstall] = useState(false);

  const isComingSoon = Boolean(lesson.isComingSoon && !lesson.lessonPreviewUrl);
  const hasPrompts = Boolean(
    lesson.installPrompt || (lesson.prompts && lesson.prompts.length > 0)
  );
  const title = lesson.memberTitle || lesson.title;
  const promptCount = lesson.prompts?.length || (lesson.installPrompt ? 1 : 0);

  return (
    <>
      <div
        className={`flex flex-col h-full rounded-2xl border p-4 sm:p-5 gap-4 transition-all ${
          isComingSoon
            ? 'border-amber-400/30 bg-amber-500/[0.04]'
            : 'border-emerald-500/35 bg-[#040d1d] hover:border-emerald-400/60'
        }`}
      >
        {/* Encabezado del bloque */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {lesson.numberBadge && (
                <Badge
                  className={`font-black text-[10px] uppercase tracking-wider border-none ${
                    isComingSoon
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500 text-black'
                  }`}
                >
                  {lesson.numberBadge}
                </Badge>
              )}
              {isComingSoon ? (
                <Badge
                  variant="outline"
                  className="border-amber-400/40 text-amber-300 bg-amber-500/10 text-[10px] font-bold uppercase"
                >
                  <Clock className="mr-1 h-3 w-3" />
                  Próximamente
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="border-emerald-400/40 text-emerald-300 bg-emerald-500/10 text-[10px] font-bold uppercase"
                >
                  <PlayCircle className="mr-1 h-3 w-3" />
                  1080p lista
                </Badge>
              )}
            </div>
            {lesson.durationLabel && !isComingSoon && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-mono font-bold text-gray-300">
                <Clock className="h-3 w-3 text-emerald-400" />
                {lesson.durationLabel}
              </span>
            )}
          </div>

          <h4 className="text-sm sm:text-base font-black text-white leading-snug">
            {title}
          </h4>

          {lesson.summary && (
            <p className="text-xs text-gray-300 leading-relaxed">
              {lesson.summary}
            </p>
          )}
        </div>

        {/* Botón principal: Ver lección (abre pop-up) */}
        <div className="space-y-2 mt-auto">
          {lesson.lessonPreviewUrl ? (
            <Button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs shadow-lg shadow-emerald-500/20"
            >
              <Play className="mr-2 h-4 w-4 fill-current" />
              Ver lección
            </Button>
          ) : (
            <Button
              type="button"
              disabled
              className="w-full h-11 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-200 font-black uppercase tracking-wider text-xs cursor-not-allowed disabled:opacity-90"
            >
              <Clock className="mr-2 h-4 w-4" />
              Próximamente · Por grabar
            </Button>
          )}

          {/* Botones de acción (mismo botón de material en todas las lecciones) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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

            {lesson.lessonUrl ? (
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
            ) : null}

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
                className="h-auto min-h-9 py-2 px-2.5 rounded-xl border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 font-black uppercase tracking-wider text-[10px] whitespace-normal text-center leading-tight"
              >
                <Terminal className="mr-1.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {showPrompts
                    ? 'Ocultar prompts'
                    : promptCount > 1
                      ? `Prompts (${promptCount})`
                      : 'Ver prompt'}
                </span>
                {showPrompts ? (
                  <ChevronUp className="ml-1 h-3.5 w-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="ml-1 h-3.5 w-3.5 shrink-0" />
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Drawer desplegable con los prompts de referencia */}
        {hasPrompts && showPrompts && (
          <div className="rounded-xl border border-white/10 bg-black/60 p-3 space-y-2.5">
            {lesson.installPrompt && (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                    Prompt completo de instalación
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
                    <CopyButton text={lesson.installPrompt} label="Copiar" />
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
                  className={`p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] text-gray-200 whitespace-pre-wrap break-words font-mono leading-relaxed overflow-y-auto ${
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
                    <CopyButton text={item.text} />
                  </div>
                  <p className="text-[11px] sm:text-xs font-mono text-gray-200 leading-relaxed whitespace-pre-wrap break-words">
                    {item.text}
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Modal / Pop-up reproductor de video */}
      {lesson.lessonPreviewUrl && (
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
