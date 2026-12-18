'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { ProductCard } from '@/components/product-card';
import { ProductDetailDialog } from '@/components/product-detail-dialog';
import { categories } from '@/lib/categories';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Search, Download, HardDrive, Calendar, Info, Laptop, Sparkles } from 'lucide-react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { IaCourseSpotlight } from '@/components/ia-course-spotlight';
import { allProducts, getSmartShuffledProducts } from '@/lib/all-content';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { SuperPackPortal, superPacksData } from '@/components/super-pack-portal';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useInscribe } from '@/components/inscribe-context';

const INITIAL_VISIBLE = 24;

const programsList = [
  { name: 'After Effects 2026', url: 'https://drive.google.com/file/d/1ampFR7hu6Zho-GlQHFnqk4oRPeZbswxv/view?usp=drive_link', isNew: true },
  { name: 'Adobe Premiere Pro 2026', url: 'https://drive.google.com/file/d/1RUsAGvdnOKhOj96ov0oZPjTi1D94Qq9Z/view?usp=drive_link', isNew: true },
  { name: 'Davinci Resolve Studio 20.3.2', url: 'https://drive.google.com/file/d/153C00LmJvWYeqTTgSPeFxIi36sM_dau8/view?usp=drive_link', isNew: true },
  { name: 'Filmora 14', url: 'https://drive.google.com/file/d/1x7oHJwkgTWZGYHPtf5lRCN5z4sQQODjS/view?usp=drive_link', isNew: true },
  { name: 'Adobe Photoshop 2026', url: 'https://drive.google.com/file/d/1gURrjRyyhNZakF5i2KIqJOS7Z_sW9hFJ/view?usp=drive_link', isNew: true },
  { name: 'Adobe Audition 2026', url: 'https://www.mediafire.com/file/k0o7kba0ocby8dz/AdAu26.zip/file', isNew: true },
  { name: 'Illustrator', url: 'https://drive.google.com/file/d/132LGJJmnkKNHU9J-ZD-yW5B6aPMCk1qG/view' },
  { name: 'Media Encoder 2026', url: 'https://drive.google.com/file/d/1495cSbV1aLlCaZkEtTiWVySdokSzNFZQ/view?usp=drive_link', isNew: true },
  { name: 'Davinci Studio 20', url: 'https://drive.google.com/file/d/1yipCPbKWs6w9QAZESc-NikJKxCa8sfdx/view?usp=drive_link' },
  { name: 'Blender 3D', url: 'https://www.blender.org/download/' },
];

function ContenidosPageContent() {
  const { triggerFreeDownloadFunnel } = useInscribe();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [sortOrder, setSortOrder] = useState<'recent' | 'featured' | 'random'>('featured');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [lastUpdateDate, setLastUpdateDate] = useState<string>('');
  const [shuffledProducts, setShuffledProducts] = useState<any[]>([]);
  const [showProgramsDialog, setShowProgramsDialog] = useState(false);

  useEffect(() => {
    setLastUpdateDate(format(new Date(), "d 'de' MMMM 'de' yyyy", { locale: es }));
    setShuffledProducts(getSmartShuffledProducts(allProducts));
  }, []);

  useEffect(() => {
    const productSlug = searchParams.get('product');
    if (productSlug) {
      const product = allProducts.find((p) => p.slug === productSlug);
      if (product) setSelectedProduct(product);
    }
  }, [searchParams]);

  const activeSuperPack = useMemo(() => {
    return superPacksData.find((p) => p.id === activeCategory);
  }, [activeCategory]);

  const filteredAndSortedProducts = useMemo(() => {
    const baseList =
      sortOrder === 'recent' ? [...allProducts].sort((a, b) => b.id - a.id) : shuffledProducts;

    let result = baseList.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        activeCategory === 'all' || (product.categories as string[]).includes(activeCategory);
      const isNotAiCourse = product.slug !== 'maestria-edicion-ia-2026';
      return matchesSearch && matchesCategory && isNotAiCourse;
    });

    if (sortOrder === 'featured') {
      result = result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [searchTerm, activeCategory, sortOrder, shuffledProducts]);

  const displayedProducts = filteredAndSortedProducts.slice(0, visibleCount);

  const handleProductClick = (product: any) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('product', product.slug);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleCategoryChange = (category: string) => {
    setVisibleCount(INITIAL_VISIBLE);
    setActiveCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category === 'all') params.delete('category');
    else params.set('category', category);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });

    setTimeout(() => {
      const element = document.getElementById('descarga-seccion');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleProgramDownload = (url: string, name: string) => {
    setShowProgramsDialog(false);
    triggerFreeDownloadFunnel(url, name);
  };

  const visibleCategories = categories.filter((cat) => cat.slug !== 'exclusivos-miembros');

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">
      <div className="container max-w-7xl mx-auto py-8 md:py-12 px-4 md:px-6 flex-grow space-y-12">
        {/* BANNER COMPACTO EMBUDO AL CURSO DE IA */}
        <section aria-label="Curso principal de Inteligencia Artificial">
          <IaCourseSpotlight variant="compact" />
        </section>

        {/* SUPER PACK PORTAL 100% GRATIS */}
        <section id="portal-recursos" className="w-full space-y-8 scroll-mt-24">
          <SuperPackPortal
            activeCategory={activeCategory}
            onCategorySelect={handleCategoryChange}
            showTitle={true}
          />

          {(activeSuperPack || activeCategory === 'all') && (
            <div
              id="descarga-seccion"
              className="scroll-mt-24 relative w-full rounded-3xl overflow-hidden border border-emerald-500/30 bg-[#070d1d] p-8 md:p-12 flex flex-col items-center text-center space-y-5 shadow-2xl"
            >
              <Badge className="bg-emerald-500 text-black font-black px-4 py-1 text-[10px] tracking-widest uppercase">
                Acceso Libre · Descarga Gratuita
              </Badge>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-tight max-w-3xl">
                {activeCategory === 'all'
                  ? 'Carpetas en Google Drive Gratis'
                  : `Super Pack Gratis: ${activeSuperPack?.name}`}
              </h2>
              <p className="text-sm md:text-base text-gray-300 max-w-2xl">
                {activeCategory === 'all'
                  ? 'Selecciona cualquier categoría arriba para abrir su carpeta gratuita en Google Drive con miles de plantillas y recursos.'
                  : 'Este paquete completo de Google Drive ya está liberado gratuitamente para toda la comunidad.'}
              </p>

              {activeCategory === 'all' ? (
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs"
                >
                  <Link href="/ia">
                    <Sparkles className="mr-2 h-4 w-4" />
                    ¿Prefieres crear con IA? Ver Curso
                  </Link>
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={() =>
                    triggerFreeDownloadFunnel(
                      activeSuperPack?.url,
                      `Super Pack ${activeSuperPack?.name}`
                    )
                  }
                  className="h-12 px-8 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs shadow-xl"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Descargar Gratis en Google Drive
                </Button>
              )}
            </div>
          )}
        </section>

        {/* PROGRAMAS DE EDICIÓN GRATIS */}
        <section id="programas-seccion" className="scroll-mt-24">
          <Card className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/[0.03] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="p-4 rounded-2xl bg-emerald-500/15 text-emerald-400">
                <Laptop className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <Badge className="bg-emerald-500/20 text-emerald-300 font-black uppercase text-[10px] tracking-widest px-2.5">
                  Descarga Gratuita
                </Badge>
                <h2 className="text-lg md:text-2xl font-black uppercase tracking-tight">
                  Programas de Edición Clásicos
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm">
                  After Effects, Premiere, DaVinci, Filmora y más disponibles gratis.
                </p>
              </div>
            </div>

            <AlertDialog open={showProgramsDialog} onOpenChange={setShowProgramsDialog}>
              <AlertDialogTrigger asChild>
                <Button
                  size="lg"
                  className="h-12 px-8 rounded-xl bg-white text-black hover:bg-gray-200 font-black uppercase tracking-wider text-xs w-full md:w-auto"
                >
                  Ver Programas Gratis
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-[#020617] border-white/10 rounded-3xl p-6 sm:p-8 max-w-2xl shadow-2xl text-white">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-xl sm:text-2xl font-black uppercase flex items-center gap-3 text-white">
                    <HardDrive className="text-emerald-400 h-7 w-7" />
                    Programas Disponibles Gratis
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-gray-400 text-sm pt-1">
                    Haz clic en el programa que necesites para abrir su enlace de descarga gratuita.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 max-h-[50vh] overflow-y-auto pr-1">
                  {programsList.map((program) => (
                    <Button
                      key={program.name}
                      variant="outline"
                      className="h-12 rounded-xl justify-between border-white/10 bg-white/5 hover:bg-emerald-500/15 hover:border-emerald-400/40 font-bold uppercase text-[10px]"
                      onClick={() => handleProgramDownload(program.url, program.name)}
                    >
                      <span className="flex items-center gap-2 truncate">
                        {program.name}
                        {program.isNew && (
                          <Badge className="bg-emerald-500 text-black text-[8px] h-4 px-1.5 font-black uppercase">
                            GRATIS
                          </Badge>
                        )}
                      </span>
                      <Download className="h-4 w-4 text-emerald-400 shrink-0" />
                    </Button>
                  ))}
                </div>

                <AlertDialogFooter className="flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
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
          </Card>
        </section>

        {/* CATÁLOGO FILTRABLE */}
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-5">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary px-2 border-l-2 border-primary pl-3">
              Categorías Gratis
            </h3>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => handleCategoryChange('all')}
                className={cn(
                  'text-left px-4 py-2.5 rounded-xl text-sm transition-all uppercase tracking-tight',
                  activeCategory === 'all'
                    ? 'bg-primary text-white font-bold shadow-lg'
                    : 'hover:bg-white/5 text-gray-400 hover:text-white'
                )}
              >
                Todas las categorías
              </button>
              {visibleCategories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={cn(
                    'text-left px-4 py-2.5 rounded-xl text-sm transition-all uppercase tracking-tight truncate',
                    activeCategory === cat.slug
                      ? 'bg-primary text-white font-bold shadow-lg'
                      : 'hover:bg-white/5 text-gray-400 hover:text-white'
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </aside>

          <div className="flex-grow space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/[0.03] p-5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2.5 text-xs text-gray-400 uppercase font-bold">
                <Calendar className="h-4 w-4 text-primary" />
                <span>Actualizado: {lastUpdateDate}</span>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar plantilla gratis..."
                    className="pl-10 bg-black/50 border-white/10 h-11 w-full text-sm rounded-xl"
                  />
                </div>
                <Select value={sortOrder} onValueChange={(v: any) => setSortOrder(v)}>
                  <SelectTrigger className="w-36 bg-black/50 border-white/10 h-11 font-bold uppercase text-[10px] rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Sugerencias</SelectItem>
                    <SelectItem value="recent">Reciente</SelectItem>
                    <SelectItem value="random">Aleatorios</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* TARJETA DESTACADA DEL CURSO DE IA */}
              <Card
                className="relative aspect-video rounded-xl overflow-hidden border-2 border-primary/50 group cursor-pointer shadow-xl transition-all hover:scale-[1.02]"
                onClick={() => router.push('/ia')}
              >
                <video
                  src="/01/catalogo/PANORAMICO2.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent" />
                <div className="relative h-full flex flex-col items-center justify-center p-5 text-center space-y-2">
                  <Badge className="bg-primary text-white text-[9px] font-black uppercase px-2.5 py-0.5">
                    CURSO DE IA · DE POR VIDA
                  </Badge>
                  <h4 className="text-sm font-black uppercase tracking-wide text-white leading-tight">
                    Antigravity, Google Flow y Kling
                  </h4>
                  <p className="text-[11px] text-gray-300">
                    Reels, motion graphics, presentaciones y marketing
                  </p>
                </div>
              </Card>

              {displayedProducts.length > 0 ? (
                displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onProductClick={handleProductClick}
                  />
                ))
              ) : (
                <div className="col-span-full py-16 text-center space-y-3 bg-white/[0.03] rounded-2xl border border-dashed border-white/10">
                  <Info className="h-8 w-8 mx-auto text-gray-500" />
                  <p className="text-gray-400 text-sm">
                    No se encontraron recursos en esta categoría.
                  </p>
                </div>
              )}
            </div>

            {visibleCount < filteredAndSortedProducts.length && (
              <div className="flex justify-center pt-8">
                <Button
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  variant="outline"
                  className="rounded-full px-12 h-12 font-bold uppercase tracking-widest text-xs border-white/15 hover:bg-white/5"
                >
                  Cargar más recursos gratis
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ProductDetailDialog
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onOpenChange={(open) => {
          if (!open) {
            const params = new URLSearchParams(searchParams.toString());
            params.delete('product');
            router.push(`${pathname}?${params.toString()}`, { scroll: false });
            setSelectedProduct(null);
          }
        }}
        onProductSelect={(prod) => {
          setSelectedProduct(prod);
          const params = new URLSearchParams(searchParams.toString());
          params.set('product', prod.slug);
          router.push(`${pathname}?${params.toString()}`, { scroll: false });
        }}
      />
    </div>
  );
}

export default function ContenidosPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center bg-[#020617]">
          <Spinner className="h-10 w-10 text-primary" />
        </div>
      }
    >
      <ContenidosPageContent />
    </Suspense>
  );
}
