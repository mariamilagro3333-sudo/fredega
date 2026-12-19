'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen,
  CheckCircle2,
  Crown,
  MessageCircle,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {
  IA_ACCESS_INSTRUCTIONS,
  MEMBERSHIP_PAYMENT_CONFIG,
} from '@/lib/ia-curriculum';
import { cn } from '@/lib/utils';

interface InstructionsModalButtonProps {
  label?: string;
  variant?: 'default' | 'outline' | 'link' | 'compact';
  className?: string;
}

export function InstructionsModalButton({
  label = 'Ver Instrucciones de Acceso',
  variant = 'outline',
  className,
}: InstructionsModalButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {variant === 'link' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            'inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer',
            className
          )}
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>{label}</span>
        </button>
      ) : (
        <Button
          type="button"
          onClick={() => setOpen(true)}
          size={variant === 'compact' ? 'sm' : 'lg'}
          variant="outline"
          className={cn(
            'h-auto min-h-10 py-2.5 px-4 rounded-xl border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-bold uppercase tracking-wider text-xs whitespace-normal text-center leading-snug',
            className
          )}
        >
          <BookOpen className="mr-2 h-4 w-4 text-emerald-400 shrink-0" />
          <span>{label}</span>
        </Button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-xl max-h-[88dvh] overflow-y-auto overflow-x-hidden bg-[#020617] border border-primary/40 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl">
          <DialogHeader className="space-y-2 text-left pr-8 min-w-0">
            <Badge className="w-fit bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest px-3 py-0.5">
              Guía Paso a Paso · Sin PDF
            </Badge>
            <DialogTitle className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white leading-snug break-words">
              Instrucciones para Acceder al Curso de IA
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-gray-300 leading-relaxed break-words">
              Sigue estos 4 pasos rápidos para activar tu acceso único de por vida con actualizaciones ilimitadas (ya que la IA se actualiza mucho) y habilitar tus descargas en FredegaPro.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-1 min-w-0">
            {IA_ACCESS_INSTRUCTIONS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4 min-w-0"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/20 border border-primary/40 text-[11px] font-black text-primary">
                  {item.step}
                </span>
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-black text-white leading-snug break-words">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed break-words">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-100 leading-relaxed break-words">
            <strong>Importante en Hotmart:</strong> Si usas tarjeta o PayPal en Hotmart, escribe exactamente el{' '}
            <strong>mismo correo</strong> con el que te registras en FredegaPro para que la activación sea automática al instante.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 min-w-0">
            <Button
              asChild
              onClick={() => setOpen(false)}
              className="w-full h-auto min-h-11 py-2.5 px-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-[11px] whitespace-normal text-center leading-snug"
            >
              <Link href="/signup">
                <UserPlus className="mr-1.5 h-4 w-4 shrink-0" />
                <span>Crear Cuenta</span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              onClick={() => setOpen(false)}
              className="w-full h-auto min-h-11 py-2.5 px-3 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[11px] whitespace-normal text-center leading-snug"
            >
              <Link href="/membresia">
                <Crown className="mr-1.5 h-4 w-4 text-emerald-400 shrink-0" />
                <span>Información de Acceso</span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full h-auto min-h-11 py-2.5 px-3 rounded-xl border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 font-bold uppercase tracking-wider text-[11px] whitespace-normal text-center leading-snug"
            >
              <a
                href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-1.5 h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function InstructionsInlineSection({ className }: { className?: string }) {
  return (
    <div
      id="instrucciones"
      className={cn(
        'scroll-mt-24 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.06] via-[#071126] to-[#020617] p-6 sm:p-8 space-y-6',
        className
      )}
    >
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <Badge className="bg-emerald-500 text-black font-black uppercase tracking-widest text-[10px] px-3.5 py-1">
          <Sparkles className="mr-1.5 h-3 w-3" />
          INSTRUCCIONES PASO A PASO
        </Badge>
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
          Cómo activar tu acceso y descargar el curso
        </h2>
        <p className="text-xs sm:text-sm text-gray-300">
          Todo explicado aquí mismo, sin descargar documentos externos:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {IA_ACCESS_INSTRUCTIONS.map((item) => (
          <div
            key={item.step}
            className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-black/35 p-4 sm:p-5"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-xs font-black text-emerald-300">
              {item.step}
            </span>
            <div className="space-y-1">
              <h3 className="text-sm font-black text-white leading-snug flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{item.title}</span>
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
