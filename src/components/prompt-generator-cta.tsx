'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Crown,
  Download,
  Lock,
  LogIn,
  Sparkles,
  UserPlus,
  Clapperboard,
  Wand2,
  Camera,
  MapPin,
  Sun,
  MessageSquare,
  CheckCircle2,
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
import { MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';

interface PromptGeneratorButtonProps {
  label?: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'icon';
  variant?: 'default' | 'outline' | 'secondary';
}

export function PromptGeneratorButton({
  label = 'Descargar Generador de Prompts Completo Fredega',
  className,
  size = 'lg',
  variant = 'default',
}: PromptGeneratorButtonProps) {
  const { user, rol } = useAuth();
  const router = useRouter();
  const [isGateOpen, setIsGateOpen] = useState(false);

  const isMember = rol === 'miembro' || rol === 'admin';

  const handleClick = () => {
    if (isMember) {
      router.push('/appgen');
      return;
    }
    setIsGateOpen(true);
  };

  return (
    <>
      <Button
        type="button"
        onClick={handleClick}
        size={size}
        variant={variant}
        className={cn(
          variant === 'default' &&
            'bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black uppercase tracking-wider shadow-xl border border-sky-300/30',
          'whitespace-normal text-center leading-snug h-auto min-h-12 py-3 px-5 rounded-xl',
          className
        )}
      >
        <Download className="mr-2 h-4 w-4 shrink-0" />
        <span>{label}</span>
      </Button>

      <Dialog open={isGateOpen} onOpenChange={setIsGateOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md max-h-[86dvh] overflow-y-auto overflow-x-hidden flex flex-col gap-4 bg-[#020617] border border-primary/40 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl">
          <DialogHeader className="text-center sm:text-center space-y-2 items-center pt-2 sm:pt-0 pr-5 sm:pr-0">
            <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/35 flex items-center justify-center text-primary shadow-[0_0_25px_rgba(30,144,255,0.25)]">
              <Lock className="h-6 w-6" />
            </div>
            <DialogTitle className="text-base sm:text-xl font-black uppercase tracking-tight text-white leading-tight">
              Se necesita iniciar sesión o comprar la membresía para usar esta herramienta
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              El <strong className="text-white">Generador de Prompts Completo de Fredega Producciones</strong> viene incluido totalmente gratis con tu Membresía PRO de por vida.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-2xl border-2 border-primary/55 bg-primary/10 p-4 text-center space-y-1">
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
              {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.label}
            </p>
            <p className="text-lg sm:text-xl font-black text-white leading-tight">
              {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
            </p>
            <p className="text-sm sm:text-base font-extrabold text-primary leading-tight">
              {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
            </p>
            <p className="text-[11px] text-gray-300 pt-0.5">
              Pago único para toda la vida · Curso de IA + Nano Banana 3 + App Generador de Prompts
            </p>
          </div>

          <div className="flex flex-col gap-2">
            {!user ? (
              <>
                <Button
                  asChild
                  size="lg"
                  className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs"
                  onClick={() => setIsGateOpen(false)}
                >
                  <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Iniciar Sesión
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs"
                  onClick={() => setIsGateOpen(false)}
                >
                  <Link href="/membresia">
                    <Crown className="mr-2 h-4 w-4" />
                    Comprar Membresía
                  </Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="w-full h-10 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[11px]"
                  onClick={() => setIsGateOpen(false)}
                >
                  <Link href="/signup">
                    <UserPlus className="mr-2 h-3.5 w-3.5" />
                    Registrarse
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  size="lg"
                  className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs"
                  onClick={() => setIsGateOpen(false)}
                >
                  <Link href="/membresia">
                    <Crown className="mr-2 h-4 w-4" />
                    Comprar Membresía
                  </Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="w-full h-10 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[11px]"
                  onClick={() => setIsGateOpen(false)}
                >
                  <Link href="/login">
                    <LogIn className="mr-2 h-3.5 w-3.5" />
                    Cambiar de cuenta
                  </Link>
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function IaNanoBananaAndAppHighlight({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        'rounded-3xl border-2 border-sky-400/40 bg-gradient-to-br from-sky-500/12 via-blue-950/35 to-[#0a1229] shadow-2xl',
        compact ? 'p-4 sm:p-5 space-y-4' : 'max-w-6xl mx-auto p-6 md:p-8 space-y-6'
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="bg-amber-400 text-black font-black uppercase tracking-widest text-[10px] px-3 py-1">
          <Sparkles className="mr-1.5 h-3 w-3" />
          NANO BANANA 3 AL DETALLE
        </Badge>
        <Badge className="bg-sky-500/20 text-sky-200 border border-sky-400/40 font-black uppercase tracking-widest text-[10px] px-3 py-1">
          <Wand2 className="mr-1.5 h-3 w-3" />
          APP GENERADOR DE PROMPTS INCLUIDA GRATIS
        </Badge>
      </div>

      <div className={cn('grid gap-4 md:gap-5', compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2')}>
        {/* Bloque Nano Banana 3 */}
        <div className="rounded-2xl border border-amber-400/30 bg-amber-500/[0.07] p-4 sm:p-5 space-y-2.5 text-left">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
              <Clapperboard className="h-5 w-5" />
            </div>
            <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white">
              Nuevas funciones de Nano Banana 3 explicadas con detalle
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            En el curso te explicamos paso a paso y con total detalle{' '}
            <strong className="text-amber-200">las nuevas funciones de Nano Banana 3</strong>: cómo crear escenarios consistentes en 3 vistas, hojas de personajes en 16:9, primeros frames fieles al encuadre y continuidad profesional entre planos sin perder identidad ni estilo.
          </p>
        </div>

        {/* Bloque App Generador de Prompts Fredega Producciones */}
        <div className="rounded-2xl border border-sky-400/35 bg-sky-500/[0.08] p-4 sm:p-5 space-y-3 text-left">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 shrink-0">
              <Wand2 className="h-5 w-5" />
            </div>
            <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-white">
              Incluye gratis la app Generador de Prompts de Fredega Producciones
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            El curso incluye <strong className="text-sky-200">gratuitamente nuestra aplicación Generador de Prompts Completo Fredega</strong>, creada para construir historias cinematográficas con dominio propio de{' '}
            <strong className="text-white">
              cámaras, movimientos, planos, diálogos, acciones, lugares, iluminación y todo con pocos pasos
            </strong>
            .
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-0.5">
            {[
              { icon: Camera, text: 'Cámaras y planos' },
              { icon: Clapperboard, text: 'Movimientos y acciones' },
              { icon: MessageSquare, text: 'Diálogos originales' },
              { icon: MapPin, text: 'Escenarios y lugares' },
              { icon: Sun, text: 'Iluminación pro' },
              { icon: CheckCircle2, text: 'En pocos pasos' },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-semibold text-gray-200"
              >
                <item.icon className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <span className="truncate">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 border-t border-white/10">
        <p className="text-xs text-gray-300 text-center sm:text-left">
          Herramienta completa en línea lista para usar desde celular, tablet o computador con tu Membresía PRO.
        </p>
        <PromptGeneratorButton
          label="Descargar Generador de Prompts Fredega"
          className="w-full sm:w-auto text-xs px-6"
        />
      </div>
    </div>
  );
}
