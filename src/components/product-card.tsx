'use client';

import Image from 'next/image';
import { Card, CardHeader } from '@/components/ui/card';
import type { Product, Entry, DownloadLink } from '@/types';
import { Star, Download, CheckCircle2, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import Hls from 'hls.js';
import { cn, getHlsProxyUrl } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import Link from 'next/link';
import { useInscribe } from './inscribe-context';

interface ProductCardProps {
  product: Product | Entry;
  onProductClick: (product: Product | Entry) => void;
}

const SoftwareBadgeText = ({ category }: { category: 'after-effects' | 'premiere' | 'davinci-resolve' }) => {
  const styles = {
    'after-effects': { label: 'After Effects', color: 'bg-purple-600' },
    premiere: { label: 'Premiere', color: 'bg-pink-600' },
    'davinci-resolve': { label: 'Davinci', color: 'bg-red-600' },
  };

  const { label, color } = styles[category];

  return (
    <div className={`flex items-center justify-center rounded-full ${color} px-2.5 py-0.5 text-[10px] font-medium text-white shadow-md border border-white/10`}>
      {label}
    </div>
  );
};

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const { triggerFreeDownloadFunnel, isLoggedIn } = useInscribe();
  const [isHovered, setIsHovered] = useState(false);
  const [showHybridDialog, setShowHybridDialog] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  const softwareCategories = product.categories.filter(
    (cat) => cat === 'after-effects' || cat === 'premiere' || cat === 'davinci-resolve'
  ) as ('after-effects' | 'premiere' | 'davinci-resolve')[];

  const isHybrid = 'isHybrid' in product && (product as any).isHybrid;
  const hasAnyDownload =
    ('downloadUrl' in product && !!product.downloadUrl) ||
    ('downloadLinks' in product && !!(product as any).downloadLinks?.length);

  const isHLS = product.videoUrl?.includes('.m3u8');
  const hasDirectVideo =
    product.videoUrl &&
    (product.videoUrl.includes('.mp4') ||
      isHLS ||
      product.videoUrl.includes('envatousercontent') ||
      product.videoUrl.includes('motionarray.com') ||
      product.videoUrl.includes('archive.org'));

  const finalVideoUrl = isHLS ? getHlsProxyUrl(product.videoUrl) : product.videoUrl;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasDirectVideo) return;

    if (isHLS) {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }

      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          xhrSetup: (xhr) => {
            xhr.withCredentials = false;
          },
        });
        hlsRef.current = hls;
        hls.loadSource(finalVideoUrl);
        hls.attachMedia(video);
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = finalVideoUrl;
      }
    } else {
      video.src = product.videoUrl;
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [finalVideoUrl, hasDirectVideo, isHLS, product.videoUrl]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasDirectVideo) return;

    if (isHovered) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHovered, hasDirectVideo]);

  const handleDownloadClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isHybrid) {
      setShowHybridDialog(true);
      return;
    }

    const url = 'downloadUrl' in product ? product.downloadUrl : undefined;
    if (url) {
      triggerFreeDownloadFunnel(url, product.title);
    }
  };

  const handleHybridLink = (link: DownloadLink) => {
    setShowHybridDialog(false);
    triggerFreeDownloadFunnel(link.url, `${product.title} (${link.label})`);
  };

  return (
    <>
      <div
        className="group relative block cursor-pointer w-full"
        onClick={() => onProductClick(product)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Card className="h-full w-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.03] border border-white/10 bg-[#070d1d] rounded-xl">
          <CardHeader className="p-0 relative aspect-video overflow-hidden bg-muted w-full">
            <Image
              src={product.coverImage}
              alt={product.title}
              fill
              className={`object-cover w-full h-full transition-opacity duration-500 ${
                isHovered && hasDirectVideo ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {hasDirectVideo && (
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            <div
              className={`absolute bottom-0 left-0 right-0 p-3.5 bg-gradient-to-t from-black/95 via-black/50 to-transparent transition-opacity duration-300 z-20 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <p
                className={`text-white text-xs font-semibold leading-tight line-clamp-2 uppercase ${
                  hasAnyDownload && isLoggedIn ? 'pr-10' : 'pr-1'
                }`}
              >
                {product.title}
              </p>
            </div>

            {hasAnyDownload && isLoggedIn && (
              <div className="absolute bottom-2.5 right-2.5 z-30 pointer-events-auto">
                <Button
                  variant="secondary"
                  size="sm"
                  className="h-8 w-8 rounded-full p-0 shadow-xl border border-white/20 hover:scale-110 transition-transform bg-black/75 hover:bg-emerald-600 text-white"
                  onClick={handleDownloadClick}
                  title="Descargar gratis"
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Etiqueta limpia: todo recurso clásico ahora es GRATIS */}
            <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
              {hasAnyDownload && (
                <div className="flex items-center justify-center rounded-full bg-emerald-600/95 px-2.5 py-0.5 text-[10px] font-black text-white shadow-md">
                  {isHybrid ? (
                    <>
                      <Star className="mr-1 h-3 w-3" />
                      GRATIS
                    </>
                  ) : (
                    'GRATIS'
                  )}
                </div>
              )}

              {softwareCategories.map((cat) => (
                <SoftwareBadgeText key={cat} category={cat} />
              ))}
            </div>
          </CardHeader>
        </Card>
      </div>

      {/* Diálogo para paquetes con múltiples descargas (todas gratis ahora) */}
      <AlertDialog open={showHybridDialog} onOpenChange={setShowHybridDialog}>
        <AlertDialogContent className="bg-[#020617] border-white/10 rounded-2xl p-6 sm:p-8 max-w-lg shadow-2xl text-white">
          <AlertDialogHeader>
            <div className="flex justify-center mb-3">
              <div className="p-3.5 rounded-full bg-emerald-500/20 text-emerald-400">
                <Download className="h-7 w-7" />
              </div>
            </div>
            <AlertDialogTitle className="text-center text-xl font-black uppercase tracking-tight text-white">
              Descarga Gratuita Disponible
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-gray-300 text-sm pt-1">
              Todas las versiones de este paquete ahora son 100% gratis. Selecciona cuál descargar:
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="grid grid-cols-1 gap-3 py-4">
            {'downloadLinks' in product &&
              product.downloadLinks?.map((link, idx) => (
                <Button
                  key={idx}
                  className="h-14 rounded-xl flex items-center justify-between px-5 bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={() => handleHybridLink(link)}
                >
                  <div className="flex flex-col items-start text-left flex-1 min-w-0 mr-2">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-85">
                      Descarga Gratuita
                    </span>
                    <span className="text-sm font-bold leading-tight">{link.label}</span>
                  </div>
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                </Button>
              ))}
          </div>

          <AlertDialogFooter className="flex-col sm:flex-row gap-2 border-t border-white/10 pt-4">
            <AlertDialogCancel className="w-full sm:w-auto uppercase font-bold text-xs h-11 rounded-xl mt-0">
              Cerrar
            </AlertDialogCancel>
            <Button asChild className="w-full sm:flex-1 h-11 rounded-xl bg-primary hover:bg-primary/90 font-black uppercase text-xs">
              <Link href="/ia">
                <Sparkles className="mr-2 h-4 w-4" />
                Ver Curso de IA
              </Link>
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
