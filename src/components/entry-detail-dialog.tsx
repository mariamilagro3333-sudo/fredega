'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { Entry } from '@/types';
import { VideoPlayer } from './video-player';
import { Button } from './ui/button';
import {
  Download,
  Facebook,
  Instagram,
  Sparkles,
  BookOpen,
  Play,
  Scaling,
  HardDrive,
  Settings2,
  Zap,
  ZapOff,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Card, CardContent } from './ui/card';
import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getRecentContent } from '@/lib/all-content';
import Image from 'next/image';
import { IaCourseSpotlight } from './ia-course-spotlight';
import { useInscribe } from './inscribe-context';

interface EntryDetailDialogProps {
  entry: Entry | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EntryDetailDialog({ entry, isOpen, onOpenChange }: EntryDetailDialogProps) {
  const { toast } = useToast();
  const router = useRouter();
  const { triggerFreeDownloadFunnel } = useInscribe();

  const featuredContent = useMemo(() => {
    return getRecentContent(4);
  }, []);

  if (!entry) return null;

  const getEntryUrl = () => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/cursos?entry=${entry.slug}`;
  };

  const handleCopyLink = async () => {
    const url = getEntryUrl();
    try {
      await navigator.clipboard.writeText(url);
      toast({
        title: 'Enlace copiado',
        description: 'El enlace ha sido copiado al portapapeles.',
      });
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error al copiar',
        description: 'No se pudo copiar el enlace.',
      });
    }
  };

  const socialFollowLinks = {
    facebook: 'https://facebook.com/fredega',
    instagram: 'https://instagram.com/fredegapro',
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0 overflow-y-auto bg-[#020617] text-white border-white/10 rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          <div className="col-span-1 md:col-span-2 p-6 md:p-8 border-r border-white/5 space-y-6">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
              <VideoPlayer src={entry.videoUrl} thumbnail={entry.coverImage} />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-emerald-400 font-black tracking-widest uppercase mb-1">
                  Tutorial Gratuito
                </p>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight font-headline">
                  {entry.title}
                </h2>
                {entry.author && (
                  <p className="text-sm text-gray-400 mt-1">
                    Por <span className="text-primary font-bold">{entry.author}</span>
                  </p>
                )}
              </div>

              {(entry.description || entry.resolution || entry.fileSize || entry.compatibility) && (
                <div className="space-y-4">
                  {entry.description && (
                    <div className="text-sm md:text-base leading-relaxed text-gray-300 whitespace-pre-wrap">
                      {entry.description}
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
                    {entry.compatibility && (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Settings2 className="h-4 w-4" />
                          <span className="text-[10px] font-bold uppercase">Programa</span>
                        </div>
                        <p className="text-xs font-bold">{entry.compatibility}</p>
                      </div>
                    )}
                    {entry.resolution && (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Scaling className="h-4 w-4" />
                          <span className="text-[10px] font-bold uppercase">Calidad</span>
                        </div>
                        <p className="text-xs font-bold">{entry.resolution}</p>
                      </div>
                    )}
                    {entry.fileSize && (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <HardDrive className="h-4 w-4" />
                          <span className="text-[10px] font-bold uppercase">Peso</span>
                        </div>
                        <p className="text-xs font-bold">{entry.fileSize}</p>
                      </div>
                    )}
                    {entry.requiresPlugins !== undefined && (
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          {entry.requiresPlugins ? (
                            <Zap className="h-4 w-4 text-primary" />
                          ) : (
                            <ZapOff className="h-4 w-4" />
                          )}
                          <span className="text-[10px] font-bold uppercase">Recursos</span>
                        </div>
                        <p className="text-xs font-bold">
                          {entry.requiresPlugins ? 'Usa Plugins' : 'Standard'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                {entry.downloadUrl && (
                  <Button
                    size="lg"
                    onClick={() => triggerFreeDownloadFunnel(entry.downloadUrl, entry.title)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white flex-1 h-12 rounded-xl font-black uppercase tracking-wider text-xs"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Descargar Material Gratis
                  </Button>
                )}
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="flex-1 h-12 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 font-bold uppercase tracking-wider text-xs"
                >
                  <a href={socialFollowLinks.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="mr-2 h-4 w-4" />
                    Seguir en Instagram
                  </a>
                </Button>
              </div>

              <IaCourseSpotlight variant="compact" onNavigate={() => onOpenChange(false)} />

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5">
                <Button onClick={handleCopyLink} variant="ghost" size="sm" className="rounded-full text-xs">
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Copiar Enlace
                </Button>
                <Button asChild variant="ghost" size="sm" className="rounded-full text-xs">
                  <a href={socialFollowLinks.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook className="mr-1.5 h-3.5 w-3.5" /> Facebook
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="hidden md:block md:col-span-1 bg-white/[0.02] p-6 space-y-6">
            <IaCourseSpotlight variant="sidebar" onNavigate={() => onOpenChange(false)} />

            <div>
              <h3 className="font-bold text-xs uppercase tracking-widest text-primary mb-3">
                Más Recursos Gratis
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {featuredContent.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onOpenChange(false);
                      router.push(`/contenidos?product=${item.slug}`);
                    }}
                    className="group text-left"
                  >
                    <div className="aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-black relative">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                        <Play className="h-5 w-5 text-white fill-white" />
                      </div>
                    </div>
                    <p className="mt-1.5 text-[10px] font-bold line-clamp-2 leading-tight text-gray-400 group-hover:text-white">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <Card className="bg-white/[0.03] border-white/10 shadow-none">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Cursos Gratis</h3>
                </div>
                <ul className="space-y-1.5">
                  {['Premiere Pro', 'After Effects', 'Illustrator', 'Curso de IA'].map((course) => (
                    <li key={course} className="text-xs text-gray-400 hover:text-primary transition-colors">
                      <Link
                        href={course === 'Curso de IA' ? '/ia' : '/cursos'}
                        onClick={() => onOpenChange(false)}
                      >
                        • {course}
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
