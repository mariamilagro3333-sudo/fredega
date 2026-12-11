'use client';

import Link from 'next/link';
import {
  Crown,
  Lock,
  LogIn,
  UserPlus,
  ArrowLeft,
  Sparkles,
  Loader2,
} from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';

export function AppGenClientGate() {
  const { user, rol, loading } = useAuth();
  const isMember = rol === 'miembro' || rol === 'admin';

  if (loading) {
    return (
      <div className="min-h-dvh w-full bg-[#070b14] text-white flex flex-col items-center justify-center gap-3 p-6">
        <Loader2 className="h-9 w-9 text-primary animate-spin" />
        <p className="text-sm font-semibold text-gray-300">
          Verificando acceso a la herramienta...
        </p>
      </div>
    );
  }

  if (isMember) {
    return (
      <div className="w-full h-dvh overflow-hidden bg-[#070b14]">
        <iframe
          src="/appgen-tool.html"
          title="Generador de Prompts Completo Fredega Producciones"
          className="w-full h-full border-0 block bg-[#070b14]"
          allow="clipboard-write"
        />
      </div>
    );
  }

  return (
    <div className="min-h-dvh w-full bg-[#070b14] text-white flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg rounded-3xl border border-primary/35 bg-gradient-to-b from-[#0d1424] to-[#070b14] p-6 sm:p-8 shadow-2xl space-y-6 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-14 w-14 rounded-2xl bg-primary/15 border border-primary/40 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(30,144,255,0.25)]">
            <Lock className="h-7 w-7" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/35 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary">
            <Sparkles className="h-3 w-3" />
            Herramienta Exclusiva · Membresía PRO
          </span>
          <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white leading-tight">
            Generador de Prompts Completo Fredega
          </h1>
          <p className="text-sm text-gray-300 leading-relaxed">
            <strong className="text-white">
              Se necesita iniciar sesión o comprar la membresía para usar esta herramienta.
            </strong>{' '}
            Construye historias con dominio propio de cámaras, movimientos, planos, diálogos, acciones, lugares e iluminación en pocos pasos.
          </p>
        </div>

        <div className="rounded-2xl border-2 border-primary/50 bg-primary/10 p-4 space-y-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
            {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.label}
          </p>
          <p className="text-lg sm:text-xl font-black text-white">
            {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
          </p>
          <p className="text-sm sm:text-base font-extrabold text-primary">
            {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
          </p>
          <p className="text-[11px] text-gray-300 pt-0.5">
            Incluye el Curso de IA completo + Nano Banana 3 + esta aplicación gratis de por vida
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          {!user ? (
            <>
              <Button
                asChild
                size="lg"
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-xs shadow-lg"
              >
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Iniciar Sesión
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs shadow-lg"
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
              >
                <Link href="/signup">
                  <UserPlus className="mr-2 h-3.5 w-3.5" />
                  Crear cuenta nueva
                </Link>
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                size="lg"
                className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs shadow-lg"
              >
                <Link href="/membresia">
                  <Crown className="mr-2 h-4 w-4" />
                  Comprar Membresía PRO
                </Link>
              </Button>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="w-full h-10 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[11px]"
              >
                <Link href="/login">
                  <LogIn className="mr-2 h-3.5 w-3.5" />
                  Cambiar de cuenta
                </Link>
              </Button>
            </>
          )}

          <Button
            asChild
            size="sm"
            variant="ghost"
            className="w-full h-10 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 font-bold uppercase tracking-wider text-[11px]"
          >
            <Link href="/ia">
              <ArrowLeft className="mr-2 h-3.5 w-3.5" />
              Volver al Curso de IA
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
