'use client';

import Link from 'next/link';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useInscribe } from '@/components/inscribe-context';

interface IaCourseSpotlightProps {
  variant?: 'hero-strip' | 'sidebar' | 'compact';
  className?: string;
  onNavigate?: () => void;
}

export function IaCourseSpotlight({
  variant = 'compact',
  className,
  onNavigate,
}: IaCourseSpotlightProps) {
  const { handleInscribe, isMember } = useInscribe();

  const handlePrimaryClick = () => {
    if (onNavigate) onNavigate();
    handleInscribe();
  };

  if (variant === 'sidebar') {
    return (
      <div
        className={cn(
          'rounded-2xl border border-primary/40 bg-gradient-to-b from-primary/15 to-[#040915] p-5 text-white space-y-3.5',
          className
        )}
      >
        <Badge className="bg-emerald-500 text-black font-black uppercase text-[9px] tracking-widest px-2.5 py-0.5">
          CURSO DE IA · DE POR VIDA
        </Badge>
        <h3 className="text-base font-black uppercase tracking-tight leading-snug text-white">
          Domina <span className="text-primary">Antigravity, Google Flow y Kling</span>
        </h3>
        <p className="text-xs text-gray-300 leading-relaxed">
          Todas las instrucciones se hacen por Antigravity (gratuito): no hay que saber de IA, edición ni generar prompts. Con Google tienes acceso ilimitado a Nano Banana y muchos créditos en Google Flow. Un solo pago incluye <strong className="text-emerald-300">actualizaciones ilimitadas</strong>.
        </p>
        <div className="flex flex-col gap-2 pt-1">
          <Button
            asChild
            onClick={onNavigate}
            className="w-full h-10 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-[11px]"
          >
            <Link href="/ia">
              Ver Demos y Temario <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button
            type="button"
            onClick={handlePrimaryClick}
            variant="outline"
            className="w-full h-10 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[10px]"
          >
            {isMember ? (
              <>
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Ir a mis módulos
              </>
            ) : (
              'Información de Acceso'
            )}
          </Button>
        </div>
      </div>
    );
  }

  // Minimalist compact or hero-strip banner
  return (
    <div
      className={cn(
        'rounded-2xl border border-primary/35 bg-gradient-to-r from-[#07142b] via-[#0a1a38] to-[#07142b] p-4 sm:p-6 text-white shadow-xl',
        className
      )}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-emerald-500 text-black font-black uppercase text-[9px] tracking-widest px-2.5 py-0.5">
              CURSO DE IA · ACCESO DE POR VIDA
            </Badge>
            <span className="text-[11px] font-semibold text-primary">
              Antigravity · Google Flow · Kling
            </span>
          </div>
          <h4 className="text-sm sm:text-base md:text-lg font-black uppercase tracking-tight text-white leading-snug">
            Marketing, publicidad, edición, VFX, diseño web y datos con IA automatizada
          </h4>
          <p className="text-xs text-gray-300">
            Necesitas cuenta de Google (Nano Banana ilimitado + muchos créditos en Google Flow), ordenador, móvil opcional y Antigravity gratuito; las demás herramientas se usan en modo gratuito. Todo por Antigravity sin saber de IA, edición ni prompts, y con <strong className="text-emerald-300">actualizaciones ilimitadas de por vida</strong>.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <Button
            asChild
            size="sm"
            onClick={onNavigate}
            className="h-10 px-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider text-[10px] flex-1 sm:flex-none"
          >
            <Link href="/ia">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Ver Curso IA
            </Link>
          </Button>
          <Button
            type="button"
            onClick={handlePrimaryClick}
            size="sm"
            variant="outline"
            className="h-10 px-4 rounded-xl border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-wider text-[10px] flex-1 sm:flex-none"
          >
            {isMember ? 'Mis módulos' : 'Inscribirse'}
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
