'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  ArrowRight,
  Crown,
  Download,
  ExternalLink,
  FileText,
  LogIn,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import {
  IA_INSTRUCTIONS_PDF_URL,
  IA_WHATSAPP_CHANNEL_URL,
  MEMBERSHIP_PAYMENT_CONFIG,
} from '@/lib/ia-curriculum';

export const WHATSAPP_CHANNEL_URL = IA_WHATSAPP_CHANNEL_URL;

const FLOATING_HIDDEN_ROUTES = ['/membresia', '/pagos', '/renovar', '/appgen'];

interface InscribeContextValue {
  handleInscribe: () => void;
  triggerFreeDownloadFunnel: (downloadUrl?: string, resourceTitle?: string) => void;
  isMember: boolean;
  isLoggedIn: boolean;
}

const InscribeContext = createContext<InscribeContextValue>({
  handleInscribe: () => {},
  triggerFreeDownloadFunnel: () => {},
  isMember: false,
  isLoggedIn: false,
});

export function InscribeProvider({ children }: { children: React.ReactNode }) {
  const { rol, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [funnelResourceTitle, setFunnelResourceTitle] = useState<string | null>(null);
  const [isFunnelOpen, setIsFunnelOpen] = useState(false);

  const isMember = rol === 'miembro' || rol === 'admin';
  const isLoggedIn = !!user;

  const handleInscribe = useCallback(() => {
    if (isMember) {
      if (pathname === '/ia') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      router.push('/ia');
      return;
    }
    setIsDialogOpen(true);
  }, [isMember, pathname, router]);

  const triggerFreeDownloadFunnel = useCallback(
    (downloadUrl?: string, resourceTitle?: string) => {
      if (downloadUrl) {
        window.open(downloadUrl, '_blank', 'noopener,noreferrer');
      }
      setFunnelResourceTitle(resourceTitle || null);
      setIsFunnelOpen(true);
    },
    []
  );

  return (
    <InscribeContext.Provider
      value={{ handleInscribe, triggerFreeDownloadFunnel, isMember, isLoggedIn }}
    >
      {children}

      {/* Modal de acceso al Curso de IA */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md max-h-[86dvh] overflow-y-auto overflow-x-hidden flex flex-col gap-4 bg-[#020617] border border-primary/35 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl">
          <DialogHeader className="text-center sm:text-center space-y-2 items-center pt-3 sm:pt-0 pr-5 sm:pr-0">
            <div className="h-11 w-11 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_25px_rgba(30,144,255,0.25)]">
              <Crown className="h-5 w-5" />
            </div>
            <DialogTitle className="text-base sm:text-xl font-black uppercase tracking-tight text-white leading-tight">
              Compra el Acceso al Curso de IA
            </DialogTitle>
            <DialogDescription className="text-xs text-gray-300 leading-relaxed max-w-sm">
              Te registras, compras el acceso único de por vida y automáticamente se habilitan los botones para descargar todos los módulos (Antigravity, Google Flow, Kling) y el Generador de Prompts. Todo lo demás en la web es gratis.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-2xl border-2 border-primary/60 bg-primary/10 p-4 text-center space-y-1.5 min-w-0">
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
              {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.label}
            </p>
            <p className="text-lg sm:text-xl font-black text-white leading-tight">
              {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
            </p>
            <p className="text-sm sm:text-base font-extrabold text-primary leading-tight">
              {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
            </p>
            <p className="text-[11px] font-medium text-gray-300 pt-0.5">
              Sin pagos mensuales · Acceso vitalicio al curso y actualizaciones
            </p>
          </div>

          <div className="flex flex-col gap-2 min-w-0">
            {!user ? (
              <Button
                asChild
                size="lg"
                className="w-full h-auto min-h-11 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs whitespace-normal text-center leading-snug shadow-lg"
                onClick={() => setIsDialogOpen(false)}
              >
                <Link href="/signup" className="flex items-center justify-center gap-2">
                  <UserPlus className="h-4 w-4 shrink-0" />
                  <span>1. Registrarse y Comprar Acceso</span>
                </Link>
              </Button>
            ) : (
              <Button
                asChild
                size="lg"
                className="w-full h-auto min-h-11 py-2.5 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs whitespace-normal text-center leading-snug shadow-lg"
                onClick={() => setIsDialogOpen(false)}
              >
                <Link href="/membresia" className="flex items-center justify-center gap-2">
                  <Crown className="h-4 w-4 shrink-0" />
                  <span>Comprar Acceso al Curso</span>
                </Link>
              </Button>
            )}

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full h-auto min-h-10 py-2 px-3 rounded-xl border-primary/40 bg-primary/10 hover:bg-primary/20 text-white font-black uppercase tracking-wider text-[11px] whitespace-normal text-center leading-snug"
              onClick={() => setIsDialogOpen(false)}
            >
              <Link href="/membresia" className="flex items-center justify-center gap-2">
                <Crown className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>Ver Medios de Pago</span>
              </Link>
            </Button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Button
                asChild
                size="sm"
                variant="outline"
                className="w-full h-auto min-h-10 py-2 px-3 rounded-xl border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-bold uppercase tracking-wider text-[10px] whitespace-normal text-center leading-snug"
              >
                <a
                  href={IA_INSTRUCTIONS_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span>Instrucciones PDF</span>
                </a>
              </Button>

              <Button
                asChild
                size="sm"
                variant="outline"
                className="w-full h-auto min-h-10 py-2 px-3 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[10px] whitespace-normal text-center leading-snug"
                onClick={() => setIsDialogOpen(false)}
              >
                <Link href="/login" className="flex items-center justify-center gap-1.5">
                  <LogIn className="h-3.5 w-3.5 shrink-0" />
                  <span>{user ? 'Cambiar de cuenta' : 'Ya tengo cuenta'}</span>
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Embudo post-descarga gratuita hacia el Curso de IA */}
      <Dialog open={isFunnelOpen} onOpenChange={setIsFunnelOpen}>
        <DialogContent className="w-[calc(100vw-1rem)] max-w-lg max-h-[88dvh] overflow-y-auto bg-[#020617] border border-primary/40 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10">
            <img
              src="/01/ia/antigravity-studio.jpg"
              alt="Curso de IA con Google Antigravity"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
            <Badge className="absolute top-3 left-3 bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest px-2.5 py-0.5">
              ✓ Descarga Gratuita Lista
            </Badge>
          </div>

          <DialogHeader className="space-y-1.5 text-left">
            <DialogTitle className="text-lg sm:text-xl font-black uppercase tracking-tight text-white leading-snug">
              {funnelResourceTitle
                ? `Abrimos tu descarga: ${funnelResourceTitle}`
                : 'Tu descarga gratuita se abrió en otra pestaña'}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              ¿Quieres aprender a producir{' '}
              <strong className="text-white">
                edición de video, reels virales, motion graphics, presentaciones y planes de marketing
              </strong>{' '}
              con IA desde Google Antigravity, Flow y Kling?
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <p className="font-black text-primary uppercase">1. Registro</p>
              <p className="text-gray-400">Creas tu cuenta</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <p className="font-black text-primary uppercase">2. Acceso</p>
              <p className="text-gray-400">Pago único $18 USD</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <p className="font-black text-emerald-400 uppercase">3. Módulos</p>
              <p className="text-gray-400">Descarga inmediata</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <Button
              asChild
              size="lg"
              onClick={() => setIsFunnelOpen(false)}
              className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs"
            >
              <Link href="/ia">
                <Sparkles className="mr-2 h-4 w-4" />
                Ver Demos y Temario del Curso IA
              </Link>
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              onClick={() => setIsFunnelOpen(false)}
              className="w-full h-10 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[11px]"
            >
              <Link href="/membresia">
                <Crown className="mr-2 h-3.5 w-3.5 text-emerald-400" />
                Comprar Acceso ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars} · {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop})
              </Link>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </InscribeContext.Provider>
  );
}

export function useInscribe() {
  return useContext(InscribeContext);
}

export function MobileInscribeBar() {
  const { handleInscribe, isMember, isLoggedIn } = useInscribe();
  const pathname = usePathname();
  const router = useRouter();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const isHeroPage = pathname === '/' || pathname === '/ia';
    if (!isHeroPage) {
      setPastHero(true);
      return;
    }

    const onScroll = () => {
      setPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  if (FLOATING_HIDDEN_ROUTES.includes(pathname)) {
    return null;
  }
  if (isMember && pathname === '/ia') {
    return null;
  }
  if (!pastHero && (pathname === '/' || pathname === '/ia')) {
    return null;
  }

  const handleFloatingClick = () => {
    if (isMember) {
      router.push('/ia');
      return;
    }
    if (isLoggedIn) {
      router.push('/membresia');
      return;
    }
    handleInscribe();
  };

  return (
    <>
      {/* Barra fija inferior en móviles (solo tras bajar del Hero) */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-[#020617]/95 backdrop-blur-xl border-t border-primary/30 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.65)]">
        <Button
          onClick={handleFloatingClick}
          size="lg"
          className={cn(
            'w-full h-12 rounded-xl font-black uppercase tracking-widest text-xs text-white shadow-xl flex items-center justify-center gap-2',
            isMember
              ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25'
              : 'bg-primary hover:bg-primary/90 shadow-primary/30'
          )}
        >
          {isMember ? (
            <>
              <Download className="h-4 w-4" />
              <span>Descargar Módulos IA</span>
            </>
          ) : isLoggedIn ? (
            <>
              <Crown className="h-4 w-4" />
              <span>Comprar Acceso al Curso</span>
            </>
          ) : (
            <>
              <span>Comprar Acceso ($18 USD)</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </>
  );
}
