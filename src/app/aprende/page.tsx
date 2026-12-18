'use client';

import { useState, useMemo } from 'react';
import { youtubeVideos, type YouTubeVideo } from '@/lib/youtube-videos';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, ArrowRight, ExternalLink, Download, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { VideoPlayer } from '@/components/video-player';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { entries } from '@/lib/entries';
import type { Entry } from '@/types';
import { EntryDetailDialog } from '@/components/entry-detail-dialog';
import Link from 'next/link';
import { IaCourseSpotlight } from '@/components/ia-course-spotlight';

const categories = [
  'Todas',
  'Inteligencia Artificial',
  'After Effects',
  'Adobe Premiere',
  'Davinci Resolve',
  'Filmora',
] as const;

export default function AprendePage() {
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('Todas');
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);

  const filteredVideos = useMemo(() => {
    let result = [...youtubeVideos];

    if (activeCategory !== 'Todas') {
      result = result.filter(
        (v) =>
          v.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
          v.title.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }

    return result.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [activeCategory]);

  const featuredEntries = useMemo(() => {
    return [...entries].sort((a, b) => b.id - a.id).slice(0, 8);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">
      <div className="container max-w-6xl mx-auto py-10 md:py-14 px-4 md:px-6 space-y-12">
        {/* ENCABEZADO LIMPIO */}
        <section className="text-center space-y-4 max-w-3xl mx-auto">
          <Badge className="bg-emerald-500 text-black font-black px-4 py-1 tracking-widest uppercase text-[10px]">
            Tutoriales 100% Gratis
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter font-headline">
            Aprende con Nuestros <span className="text-primary">Tutoriales Gratuitos</span>
          </h1>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed">
            Accede sin costo a todas nuestras lecciones de edición e IA. Si buscas una formación paso a paso completa en Antigravity, Google Flow y Kling, entra al Curso de IA.
          </p>
        </section>

        {/* EMBUDO COMPACTO AL CURSO DE IA */}
        <IaCourseSpotlight variant="compact" />

        {/* FILTROS REALES SIN CATEGORÍAS VACÍAS */}
        <div className="flex justify-center">
          <Tabs
            value={activeCategory}
            onValueChange={(v) => setActiveCategory(v as (typeof categories)[number])}
            className="w-full"
          >
            <TabsList className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 h-auto p-1 bg-white/5 border border-white/10 rounded-2xl">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className="text-[10px] md:text-xs py-2.5 font-bold uppercase tracking-wider data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* CUADRÍCULA DE VIDEOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video) => (
            <Card
              key={video.id}
              className="group cursor-pointer overflow-hidden border-white/10 hover:border-primary/50 transition-all bg-[#070d1d] rounded-2xl"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-primary/90 p-3.5 rounded-full">
                    <Play className="h-5 w-5 text-white fill-white" />
                  </div>
                </div>
                <Badge className="absolute top-3 left-3 bg-black/75 text-white border border-white/15 font-bold text-[9px] tracking-wider px-2.5 py-0.5 uppercase">
                  {video.category}
                </Badge>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="text-xs sm:text-sm font-bold uppercase tracking-tight line-clamp-2 leading-snug group-hover:text-primary transition-colors min-h-[2.5rem]">
                  {video.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full rounded-xl border-white/10 group-hover:bg-primary group-hover:text-white transition-all font-bold uppercase text-[10px] tracking-wider h-9"
                >
                  Ver Lección Gratis
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* GUÍAS ESPECIALIZADAS */}
        <section className="space-y-6 pt-4 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                Guías y Materiales Descargables Gratis
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">
                Haz clic en cualquier guía para descargar sus archivos gratis.
              </p>
            </div>
            <Link
              href="/cursos"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" /> Ver todos los cursos gratis
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featuredEntries.map((entry) => (
              <button
                key={entry.id}
                onClick={() => setSelectedEntry(entry)}
                className="group text-left space-y-2"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
                  <Image
                    src={entry.coverImage}
                    alt={entry.title}
                    fill
                    className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <p className="text-[11px] font-semibold line-clamp-2 text-gray-300 group-hover:text-white leading-snug">
                  {entry.title}
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>

      <Dialog open={!!selectedVideo} onOpenChange={(open) => !open && setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-none bg-transparent shadow-none">
          <div className="flex flex-col gap-4">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/10">
              {selectedVideo && <VideoPlayer src={selectedVideo.url} />}
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-[#020617]/95 rounded-2xl border border-white/10 text-white gap-4">
              <div className="flex-grow space-y-1">
                <Badge className="bg-primary text-white border-none font-bold uppercase tracking-wider text-[9px]">
                  {selectedVideo?.category}
                </Badge>
                <h3 className="text-lg font-black uppercase tracking-tight">
                  {selectedVideo?.title}
                </h3>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                {selectedVideo?.downloadUrl && (
                  <Button
                    asChild
                    className="h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold uppercase text-xs flex-1 sm:flex-none"
                  >
                    <a href={selectedVideo.downloadUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-1.5 h-4 w-4" /> Material Gratis
                    </a>
                  </Button>
                )}
                <Button
                  asChild
                  className="h-10 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold uppercase text-xs flex-1 sm:flex-none"
                >
                  <a href={selectedVideo?.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1.5 h-4 w-4" /> YouTube
                  </a>
                </Button>
              </div>
            </div>
            <IaCourseSpotlight variant="compact" onNavigate={() => setSelectedVideo(null)} />
          </div>
        </DialogContent>
      </Dialog>

      <EntryDetailDialog
        entry={selectedEntry}
        isOpen={!!selectedEntry}
        onOpenChange={(open) => !open && setSelectedEntry(null)}
      />
    </div>
  );
}