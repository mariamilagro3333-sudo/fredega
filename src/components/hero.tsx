'use client';

import { Button } from './ui/button';
import Link from 'next/link';
import { Rocket, Sparkles, Crown, Smartphone, Tablet, Laptop, ArrowRight, Download, FileText } from 'lucide-react';
import { Badge } from './ui/badge';
import { useInscribe } from './inscribe-context';
import { IaDemosCarousel } from './ia-demos-carousel';
import { PromptGeneratorButton } from './prompt-generator-cta';
import { cn } from '@/lib/utils';
import {
  IA_INSTRUCTIONS_PDF_URL,
  IA_NO_PRO_EDITOR_NOTICE,
} from '@/lib/ia-curriculum';

export function Hero() {
  const { handleInscribe, isMember } = useInscribe();

  return (
    <div className="relative w-full min-h-[82vh] py-14 md:py-20 overflow-hidden flex items-center justify-center bg-black">
      {/* VIDEO PANORÁMICO DE FONDO */}
      <video 
        src="https://media.fredegapro.com/01/catalogo/PANORAMICO2.mp4" 
        autoPlay muted loop playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-55 scale-105"
      />
      
      {/* GRADIENTE DE SUPERPOSICIÓN */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-[#020617]/50" />

      {/* CONTENIDO PRINCIPAL */}
      <div className="container relative z-10 px-4 text-center space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <div className="flex flex-col items-center gap-2.5 mb-2">
          <Badge className="bg-emerald-500 text-black font-black px-4 py-1 md:px-5 md:py-1.5 tracking-widest uppercase shadow-[0_0_30px_rgba(16,185,129,0.45)] rounded-full text-[10px] md:text-xs">
             ¡CURSO YA DISPONIBLE PARA DESCARGAR!
          </Badge>
          <div className="px-4 py-1.5 md:px-5 md:py-1.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center gap-2">
             <Smartphone className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary shrink-0" />
             <Tablet className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary shrink-0" />
             <Laptop className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary shrink-0" />
             <span className="text-[9px] md:text-[11px] font-black uppercase tracking-widest text-gray-200">100% en Teléfono, Tablet u Ordenador</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-[0.95] max-w-4xl mx-auto drop-shadow-2xl font-headline">
          MAESTRÍA EN <br/>
          <span className="text-primary italic">IA Y EDICIÓN 2026</span>
        </h1>

        <p className="text-base md:text-lg lg:text-xl text-gray-200 max-w-2xl mx-auto font-medium leading-snug">
          Crea efectos de cine y animaciones 4K. Realiza el curso <span className="text-white font-bold underline decoration-primary underline-offset-4">100% con tu teléfono, tablet u ordenador</span>.
        </p>

        {/* CUADRITO DESTACADO: REQUISITOS Y PROGRAMAS */}
        <div className="max-w-2xl mx-auto rounded-2xl border-2 border-emerald-400/50 bg-emerald-500/15 backdrop-blur-md px-4 py-3.5 text-center shadow-xl space-y-1.5">
          <p className="text-xs sm:text-sm md:text-base font-black text-emerald-200 leading-snug">
            {IA_NO_PRO_EDITOR_NOTICE}
          </p>
          <p className="text-[11px] sm:text-xs text-gray-200 leading-relaxed">
            Solo necesitas: <strong className="text-white">celular, tablet o computador</strong>, una <strong className="text-white">cuenta de Google</strong>, cualquier editor básico (<strong className="text-white">CapCut, Filmora</strong> o cualquier editor de celular o PC) y mucha actitud y creatividad.
          </p>
          <p className="text-[11px] sm:text-xs text-sky-200 leading-relaxed pt-1 border-t border-white/10">
            Explicamos con detalle las nuevas funciones de <strong className="text-amber-200">Nano Banana 3</strong> e incluye gratis la app <strong className="text-white">Generador de Prompts de Fredega Producciones</strong> (cámaras, movimientos, planos, diálogos, acciones, lugares e iluminación en pocos pasos).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 md:gap-4 pt-1 md:pt-2">
          <Button 
            onClick={handleInscribe}
            size="lg" 
            className={cn(
              "h-14 w-full sm:w-auto px-7 md:px-9 rounded-2xl text-white font-black uppercase tracking-widest text-xs md:text-sm hover:scale-105 transition-all",
              isMember
                ? "bg-emerald-600 hover:bg-emerald-700 shadow-[0_20px_50px_rgba(16,185,129,0.3)]"
                : "bg-primary hover:bg-primary/90 shadow-[0_20px_50px_rgba(30,144,255,0.3)]"
            )}
          >
            {isMember ? (
              <>
                <Download className="mr-2.5 h-4 w-4 md:h-5 md:w-5" />
                DESCARGAR Y REALIZAR CURSO
              </>
            ) : (
              <>
                INSCRIBIRSE AHORA
                <ArrowRight className="ml-2.5 h-4 w-4 md:h-5 md:w-5" />
              </>
            )}
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 w-full sm:w-auto px-6 md:px-7 rounded-2xl border-white/20 text-white hover:bg-white/10 font-black uppercase tracking-widest text-xs backdrop-blur-md">
            <Link href="/ia#temario">Ver Temario del Curso</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-14 w-full sm:w-auto px-6 rounded-2xl border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-100 font-black uppercase tracking-widest text-xs backdrop-blur-md shadow-xl"
          >
            <a
              href={IA_INSTRUCTIONS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="mr-2 h-4 w-4 text-emerald-300" />
              Descargar Instrucciones PDF
            </a>
          </Button>
          <PromptGeneratorButton
            label="Descargar Generador de Prompts Fredega"
            className="h-14 w-full sm:w-auto px-6 rounded-2xl text-xs"
          />
        </div>

        {/* DEMOS 2x2 EN EL HERO */}
        <div className="max-w-3xl mx-auto w-full pt-4 md:pt-6">
          <IaDemosCarousel variant="hero" />
        </div>

        <div className="flex items-center justify-center gap-5 md:gap-10 pt-2 md:pt-4 opacity-60">
          <div className="flex flex-col items-center gap-1 md:gap-1.5">
            <Sparkles className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span className="text-[7px] md:text-[10px] font-black uppercase tracking-widest">IA Generativa</span>
          </div>
          <div className="flex flex-col items-center gap-1 md:gap-1.5">
            <Crown className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span className="text-[7px] md:text-[10px] font-black uppercase tracking-widest">Exclusivo VIP</span>
          </div>
          <div className="flex flex-col items-center gap-1 md:gap-1.5">
            <Rocket className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            <span className="text-[7px] md:text-[10px] font-black uppercase tracking-widest">Resultados 4K</span>
          </div>
        </div>
      </div>
    </div>
  );
}