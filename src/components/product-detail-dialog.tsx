'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { Product, Entry } from '@/types';
import { VideoPlayer } from './video-player';
import { Button } from './ui/button';
import {
  Download,
  Instagram,
  MessageCircle,
  Settings2,
  Scaling,
  HardDrive,
  Zap,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { categories } from '@/lib/categories';
import Link from 'next/link';
import { useMemo } from 'react';
import { getRecentContent } from '@/lib/all-content';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { IaCourseSpotlight } from './ia-course-spotlight';
import { useInscribe } from './inscribe-context';

interface ProductDetailDialogProps {
  product: Product | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onProductSelect: (product: Product | Entry) => void;
}

export function ProductDetailDialog({
  product,
  isOpen,
  onOpenChange,
  onProductSelect,
}: ProductDetailDialogProps) {
  const { toast } = useToast();
  const router = useRouter();
  const { triggerFreeDownloadFunnel } = useInscribe();

  const featuredContent = useMemo(() => {
    return getRecentContent(4);
  }, []);

  if (!product) return null;

  const isHybrid = (product as any).isHybrid;

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/contenidos?product=${product.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: 'Enlace copiado', description: 'Copiado al portapapeles.' });
    } catch {
      toast({ variant: 'destructive', title: 'Error al copiar' });
    }
  };

  const handleFreeDownload = (url?: string, label?: string) => {
    if (!url) return;
    triggerFreeDownloadFunnel(url, label ? `${product.title} (${label})` : product.title);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0 overflow-y-auto bg-[#020617] text-white border-white/10 rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          <div className="col-span-1 md:col-span-2 p-6 md:p-8 border-r border-white/5 space-y-6">
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl">
              <VideoPlayer src={product.videoUrl} thumbnail={product.coverImage} />
            </div>

            <div className="space-y-2">
              <p className="text-[11px] text-emerald-400 font-black tracking-widest uppercase">
                Recurso Gratuito ·{' '}
                {product.categories
                  .map((cat) => categories.find((c) => c.slug === cat)?.name || cat)
                  .join(' • ')}
              </p>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight">
                {product.title}
              </h2>
              {product.author && (
                <p className="text-sm text-gray-400">
                  Por <span className="text-primary font-bold">{product.author}</span>
                </p>
              )}
            </div>

            {product.description && (
              <div className="text-sm md:text-base leading-relaxed text-gray-300 whitespace-pre-wrap">
                {product.description}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-white/10">
              {[
                { icon: Settings2, label: 'Programa', val: product.compatibility },
                { icon: Scaling, label: 'Calidad', val: product.resolution },
                { icon: HardDrive, label: 'Peso', val: product.fileSize },
                { icon: Zap, label: 'Plugins', val: product.requiresPlugins ? 'Requeridos' : 'Standard' },
              ].map(
                (info, i) =>
                  info.val && (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <info.icon className="h-3.5 w-3.5" />
                        <span className="text-[10px] font-black uppercase tracking-widest">{info.label}</span>
                      </div>
                      <p className="text-xs font-bold uppercase text-white">{info.val}</p>
                    </div>
                  )
              )}
            </div>

            {/* DESCARGAS 100% GRATUITAS */}
            <div className="flex flex-col gap-3">
              {isHybrid && product.downloadLinks ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.downloadLinks.map((link, index) => (
                    <Button
                      key={index}
                      size="lg"
                      className="h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider text-xs"
                      onClick={() => handleFreeDownload(link.url, link.label)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      {link.label} (Gratis)
                    </Button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3">
                  {product.downloadUrl && (
                    <Button
                      size="lg"
                      className="flex-1 h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-wider text-xs"
                      onClick={() => handleFreeDownload(product.downloadUrl)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Descargar Gratis Ahora
                    </Button>
                  )}
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="flex-1 h-12 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 font-bold uppercase tracking-wider text-xs"
                  >
                    <a href="https://instagram.com/fredegapro" target="_blank" rel="noopener noreferrer">
                      <Instagram className="mr-2 h-4 w-4" /> Seguir en Instagram
                    </a>
                  </Button>
                </div>
              )}
            </div>

            <IaCourseSpotlight variant="compact" onNavigate={() => onOpenChange(false)} />

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/5">
              <Button
                onClick={handleCopyLink}
                variant="ghost"
                className="text-[10px] font-bold uppercase tracking-widest h-9 px-4 rounded-full hover:bg-white/5"
              >
                <Sparkles className="mr-1.5 h-3 w-3" /> Copiar Enlace
              </Button>
              <Button
                asChild
                variant="ghost"
                className="text-[10px] font-bold uppercase tracking-widest h-9 px-4 rounded-full hover:bg-white/5"
              >
                <a
                  href="https://api.whatsapp.com/send?phone=573195456391"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-1.5 h-3 w-3" /> WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <aside className="bg-white/[0.02] p-6 space-y-6">
            <IaCourseSpotlight variant="sidebar" onNavigate={() => onOpenChange(false)} />

            <div className="p-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 space-y-3 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                Biblioteca Abierta Gratis
              </p>
              <p className="text-xs text-gray-300 leading-relaxed">
                Explora los Súper Packs completos de Google Drive ahora sin costo.
              </p>
              <Button
                asChild
                size="sm"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="w-full rounded-xl h-10 border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-white font-bold text-xs"
              >
                <Link href="/contenidos">
                  Ver Biblioteca Gratis <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            <div className="space-y-3">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Más Recursos Gratis
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {featuredContent.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if ('slug' in item && item.slug === 'maestria-edicion-ia-2026') {
                        onOpenChange(false);
                        router.push('/ia');
                        return;
                      }
                      onProductSelect(item);
                    }}
                    className="group text-left space-y-1.5"
                  >
                    <div className="aspect-video relative rounded-lg overflow-hidden border border-white/10 bg-black">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        className="object-cover opacity-75 group-hover:opacity-100 transition-all"
                      />
                    </div>
                    <p className="text-[10px] font-semibold line-clamp-2 text-gray-400 group-hover:text-white leading-tight">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </DialogContent>
    </Dialog>
  );
}
