'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import type { Product, Entry } from '@/types';
import { VideoPlayer } from './video-player';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  Download,
  ExternalLink,
  HardDrive,
  Scaling,
  Settings2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { categories } from '@/lib/categories';
import { IA_CURRICULUM_MODULES, MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';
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
}: ProductDetailDialogProps) {
  const { toast } = useToast();
  const { handleInscribe, isMember } = useInscribe();
  const [downloadActivated, setDownloadActivated] = useState(false);
  const [downloadedLabel, setDownloadedLabel] = useState<string | null>(null);

  useEffect(() => {
    setDownloadActivated(false);
    setDownloadedLabel(null);
  }, [product?.id, isOpen]);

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
    window.open(url, '_blank', 'noopener,noreferrer');
    setDownloadedLabel(label || null);
    setDownloadActivated(true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1rem)] max-w-4xl max-h-[90dvh] p-0 overflow-y-auto bg-[#020617] text-white border-white/10 rounded-2xl sm:rounded-3xl">
        <DialogTitle className="sr-only">{product.title}</DialogTitle>

        <div className="p-5 sm:p-8 space-y-6">
          {/* VISTA DEL RECURSO MINIMALISTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Reproductor + Info esencial */}
            <div className="lg:col-span-7 space-y-4">
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl">
                <VideoPlayer src={product.videoUrl} thumbnail={product.coverImage} />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest px-2.5 py-0.5">
                    100% GRATIS
                  </Badge>
                  <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                    {product.categories
                      .map((cat) => categories.find((c) => c.slug === cat)?.name || cat)
                      .slice(0, 3)
                      .join(' · ')}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-snug text-white">
                  {product.title}
                </h2>

                {product.description && (
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                )}
              </div>

              {/* Specs compactas en una sola fila */}
              <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-400 pt-1">
                {product.compatibility && (
                  <span className="inline-flex items-center gap-1.5">
                    <Settings2 className="h-3.5 w-3.5 text-primary" /> {product.compatibility}
                  </span>
                )}
                {product.resolution && (
                  <span className="inline-flex items-center gap-1.5">
                    <Scaling className="h-3.5 w-3.5 text-primary" /> {product.resolution}
                  </span>
                )}
                {product.fileSize && (
                  <span className="inline-flex items-center gap-1.5">
                    <HardDrive className="h-3.5 w-3.5 text-primary" /> {product.fileSize}
                  </span>
                )}
                {product.requiresPlugins !== undefined && (
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-primary" />{' '}
                    {product.requiresPlugins ? 'Requiere plugins' : 'Sin plugins'}
                  </span>
                )}
              </div>

              {/* Botones de descarga gratuita */}
              <div className="flex flex-col gap-2.5 pt-1">
                {isHybrid && product.downloadLinks ? (
                  <div className="flex flex-col gap-2.5">
                    {product.downloadLinks.map((link, index) => (
                      <Button
                        key={index}
                        size="lg"
                        className="w-full h-auto min-h-11 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs whitespace-normal text-center leading-snug"
                        onClick={() => handleFreeDownload(link.url, link.label)}
                      >
                        <Download className="mr-2 h-4 w-4 shrink-0" />
                        <span>{link.label} (Gratis)</span>
                      </Button>
                    ))}
                  </div>
                ) : (
                  product.downloadUrl && (
                    <Button
                      size="lg"
                      className="w-full h-auto min-h-12 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs shadow-lg whitespace-normal text-center leading-snug"
                      onClick={() => handleFreeDownload(product.downloadUrl)}
                    >
                      <Download className="mr-2 h-4 w-4 shrink-0" />
                      <span>Descargar Plantilla Gratis</span>
                    </Button>
                  )
                )}

                <div className="flex items-center justify-between pt-1">
                  <Button
                    onClick={handleCopyLink}
                    variant="ghost"
                    size="sm"
                    className="text-[11px] font-bold text-gray-400 hover:text-white px-2"
                  >
                    <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Copiar enlace
                  </Button>
                  <a
                    href="https://instagram.com/fredegapro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-gray-400 hover:text-primary transition-colors"
                  >
                    @fredegapro →
                  </a>
                </div>
              </div>
            </div>

            {/* COLUMNA PREDOMINANTE DEL CURSO DE IA */}
            <div className="lg:col-span-5 rounded-2xl border border-primary/40 bg-gradient-to-b from-primary/15 via-[#071126] to-[#040915] p-5 space-y-4">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10">
                <Image
                  src="/01/ia/super.jpg"
                  alt="Demo real del Curso de IA con Google Antigravity"
                  fill
                  sizes="(max-width: 1024px) 100vw, 350px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
                <Badge className="absolute top-2.5 left-2.5 bg-primary text-white font-black uppercase text-[9px] tracking-widest">
                  Curso Principal IA
                </Badge>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-black uppercase tracking-tight text-white leading-snug">
                  Crea esto y mucho más con Google Antigravity, Flow y Kling
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Creación de videos, marketing, publicidad, edición, motion graphics, efectos visuales, viralización, redes sociales y gestión de datos. Todo automatizado, sin prompts y sin experiencia previa.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-1 text-xs">
                <p className="font-bold text-emerald-400">
                  Acceso Único de por Vida · Sin mensualidades
                </p>
                <p className="text-[11px] text-gray-400">
                  Solo necesitas un ordenador o laptop (incluso de baja capacidad) y un teléfono o tablet.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  asChild
                  onClick={() => onOpenChange(false)}
                  className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs"
                >
                  <Link href="/ia">
                    Ver Demos y Curso de IA
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    onOpenChange(false);
                    handleInscribe();
                  }}
                  className="w-full h-10 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[11px]"
                >
                  <Crown className="mr-1.5 h-3.5 w-3.5 text-primary" />
                  {isMember ? 'Descargar Módulos' : 'Información de Acceso'}
                </Button>
              </div>
            </div>
          </div>

          {/* AL DESCARGAR EL RECURSO: SE HABILITA AUTOMÁTICAMENTE TODA LA INFO DEL CURSO DE IA */}
          {downloadActivated && (
            <div className="rounded-3xl border-2 border-emerald-400/50 bg-gradient-to-br from-emerald-500/10 via-primary/10 to-[#050b18] p-5 sm:p-7 space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <Badge className="bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest">
                    ✓ Descarga gratuita abierta{downloadedLabel ? ` (${downloadedLabel})` : ''}
                  </Badge>
                  <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white">
                    Información Completa del Curso de IA en Antigravity
                  </h3>
                </div>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-bold shrink-0"
                >
                  <a href="/ia" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    Abrir en pestaña nueva
                  </a>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-1">
                  <p className="font-black text-primary uppercase">1. Te registras</p>
                  <p className="text-gray-300">Creas tu cuenta en FredegaPro con tu correo.</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-1">
                  <p className="font-black text-primary uppercase">2. Activas tu acceso</p>
                  <p className="text-gray-300">
                    Un solo pago único de por vida sin mensualidades. Consulta la información de acceso.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 space-y-1">
                  <p className="font-black text-emerald-400 uppercase">3. Descargas habilitadas</p>
                  <p className="text-gray-300">Se desbloquean automáticamente todos los módulos del curso.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {IA_CURRICULUM_MODULES.slice(0, 6).map((mod) => (
                  <div
                    key={mod.id}
                    className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-gray-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="font-semibold leading-snug">{mod.title}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Button
                  asChild
                  size="lg"
                  onClick={() => onOpenChange(false)}
                  className="flex-1 h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs"
                >
                  <Link href="/ia">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Ver los 12 Módulos y Demos
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  onClick={() => onOpenChange(false)}
                  className="flex-1 h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs"
                >
                  <Link href="/membresia">
                    <Crown className="mr-2 h-4 w-4" />
                    Comprar Acceso Ahora
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
