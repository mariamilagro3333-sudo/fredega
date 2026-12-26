'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderDown,
  PlayCircle,
  Terminal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  IA_ANTIGRAVITY_DOWNLOAD_URL,
  IA_MODULE_1_LESSON_1_VIDEO_URL,
} from '@/lib/ia-curriculum';

interface IaInstallLessonCardProps {
  title: string;
  prompt: string;
  lessonUrl?: string;
  lessonPreviewUrl?: string;
  materialUrl?: string;
  installFolderUrl?: string;
  isLessonPending?: boolean;
}

export function IaInstallLessonCard({
  title,
  prompt,
  lessonUrl,
  lessonPreviewUrl,
  materialUrl,
  installFolderUrl,
  isLessonPending = false,
}: IaInstallLessonCardProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = prompt;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="rounded-2xl border border-emerald-500/40 bg-[#040d1d] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-emerald-500 text-black font-black text-[10px] uppercase tracking-wider">
            Lección Activa
          </Badge>
          <h4 className="text-sm sm:text-base font-black text-white">
            {title}
          </h4>
        </div>
        {isLessonPending && !lessonUrl ? (
          <Badge
            variant="outline"
            className="border-amber-400/40 text-amber-300 bg-amber-500/10 text-[10px] font-bold uppercase"
          >
            Video en edición final
          </Badge>
        ) : (
          <Badge
            variant="outline"
            className="border-emerald-400/40 text-emerald-300 bg-emerald-500/10 text-[10px] font-bold uppercase"
          >
            <PlayCircle className="mr-1 h-3 w-3" />
            Video y material listos
          </Badge>
        )}
      </div>

      {/* Reproductor integrado de la Lección 1 */}
      {lessonPreviewUrl && (
        <div className="rounded-xl border border-emerald-500/30 bg-black/70 overflow-hidden shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-white/[0.04] border-b border-white/10">
            <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              <PlayCircle className="h-3.5 w-3.5 shrink-0" />
              Video de la Lección 01 · 1080p
            </span>
            <a
              href={IA_MODULE_1_LESSON_1_VIDEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-colors"
            >
              Abrir en Drive
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="relative w-full aspect-video bg-black">
            <iframe
              src={lessonPreviewUrl}
              title={`Video ${title}`}
              className="w-full h-full border-0"
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Botones principales de la Lección 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <Button
          asChild
          size="sm"
          className="h-auto min-h-10 py-2.5 px-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-[10px] sm:text-[11px] whitespace-normal text-center leading-snug"
        >
          <a
            href={IA_ANTIGRAVITY_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="mr-1.5 h-3.5 w-3.5 shrink-0" />
            <span>Instalar Antigravity</span>
          </a>
        </Button>

        {lessonUrl ? (
          <Button
            asChild
            size="sm"
            className="h-auto min-h-10 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[10px] sm:text-[11px] whitespace-normal text-center leading-snug"
          >
            <a href={lessonUrl} target="_blank" rel="noopener noreferrer">
              <Download className="mr-1.5 h-3.5 w-3.5 shrink-0" />
              <span>Descargar lección</span>
            </a>
          </Button>
        ) : (
          <Button
            type="button"
            disabled
            size="sm"
            title="Próximamente disponible al terminar la edición de la lección"
            className="h-auto min-h-10 py-2.5 px-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200/80 font-black uppercase tracking-wider text-[10px] sm:text-[11px] whitespace-normal text-center leading-snug cursor-not-allowed disabled:opacity-90"
          >
            <Download className="mr-1.5 h-3.5 w-3.5 shrink-0" />
            <span>Descargar lección</span>
          </Button>
        )}

        {materialUrl ? (
          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-auto min-h-10 py-2.5 px-3 rounded-xl border-emerald-500/50 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-black uppercase tracking-wider text-[10px] sm:text-[11px] whitespace-normal text-center leading-snug"
          >
            <a href={materialUrl} target="_blank" rel="noopener noreferrer">
              <FolderDown className="mr-1.5 h-3.5 w-3.5 shrink-0" />
              <span>Descargar material (MP4)</span>
            </a>
          </Button>
        ) : (
          <Button
            type="button"
            disabled
            size="sm"
            variant="outline"
            className="h-auto min-h-10 py-2.5 px-3 rounded-xl border-white/15 bg-white/5 text-gray-300 font-black uppercase tracking-wider text-[10px] sm:text-[11px] whitespace-normal text-center leading-snug cursor-not-allowed"
          >
            <FolderDown className="mr-1.5 h-3.5 w-3.5 shrink-0" />
            <span>Descargar material</span>
          </Button>
        )}
      </div>

      {isLessonPending && !lessonUrl && (
        <p className="text-[11px] text-amber-200/85 leading-relaxed">
          El botón <strong>Descargar lección</strong> se activará con el enlace del video apenas finalice la edición de esta primera clase. Mientras tanto, ya puedes instalar Antigravity y copiar el prompt de configuración completo aquí abajo.
        </p>
      )}

      {/* Prompt completo de instalación */}
      <div className="rounded-xl border border-white/10 bg-black/50 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-white/[0.04] border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-black text-emerald-300 uppercase tracking-wider">
            <Terminal className="h-4 w-4 shrink-0" />
            <span>Prompt completo de instalación (Antigravity 2027)</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {installFolderUrl && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-8 px-2.5 rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 text-[10px] font-bold"
              >
                <a href={installFolderUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1 h-3 w-3" />
                  Ver archivo (.md)
                </a>
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              onClick={handleCopyPrompt}
              className="h-8 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-[10px]"
            >
              {copied ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" />
                  Copiar prompt
                </>
              )}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setExpanded((prev) => !prev)}
              className="h-8 px-2.5 rounded-lg border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 text-[10px] font-bold"
            >
              {expanded ? (
                <>
                  <ChevronUp className="mr-1 h-3.5 w-3.5" />
                  Contraer
                </>
              ) : (
                <>
                  <ChevronDown className="mr-1 h-3.5 w-3.5" />
                  Ver completo
                </>
              )}
            </Button>
          </div>
        </div>

        <pre
          className={`p-3.5 text-[11px] sm:text-xs text-gray-200 whitespace-pre-wrap break-words font-mono leading-relaxed overflow-y-auto transition-all ${
            expanded ? 'max-h-[34rem]' : 'max-h-52'
          }`}
        >
          {prompt}
        </pre>
      </div>
    </div>
  );
}
