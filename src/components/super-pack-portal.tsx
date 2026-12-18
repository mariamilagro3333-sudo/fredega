'use client';

import {
  Sparkles,
  Layers,
  PlayCircle,
  Target,
  Package,
  Users,
  Activity,
  Briefcase,
  Cpu,
  Type,
  Heart,
} from 'lucide-react';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const superPacksData = [
  { id: 'corporativos', name: 'CORPORATIVOS', icon: Briefcase, url: 'https://drive.google.com/drive/folders/1-2RQLVMxyPDBgO3nvsXadGh4Icxa80VJ?usp=drive_link' },
  { id: 'efectos', name: 'EFECTOS VFX', icon: Sparkles, url: 'https://drive.google.com/drive/folders/1YKSMit3glKeIAtxQYGlBS0BBao1MFbXq?usp=drive_link' },
  { id: 'elementos', name: 'ELEMENTOS Y EFECTOS', icon: Layers, url: 'https://drive.google.com/drive/folders/1zc9h8SPHYheBPe6FbLVc6ud7210QuU5o?usp=drive_link' },
  { id: 'eventos-sociales', name: 'EVENTOS SOCIALES', icon: Heart, url: 'https://drive.google.com/drive/folders/1s8Dz1T-C3Ed4VrETULKJNA_NbvLc_7Ci?usp=drive_link' },
  { id: 'cursos', name: 'CURSOS', icon: GraduationCapIcon, url: 'https://drive.google.com/drive/folders/1ikrsSTbVTMJwaH3x-ejHwxGjV1KWSINK?usp=drive_link' },
  { id: 'motion-graphics', name: 'MOTION GRAPHICS', icon: Activity, url: 'https://drive.google.com/drive/folders/1plI5EC_8tijljyzM78Wlm-NDatqLtDcl?usp=drive_link' },
  { id: 'intros', name: 'INTROS', icon: PlayCircle, url: 'https://drive.google.com/drive/folders/1Q40D2Bm98nKEoQV7PDHgbcti3ukunWIF?usp=drive_link' },
  { id: 'logos', name: 'LOGOS', icon: Target, url: 'https://drive.google.com/drive/folders/1TYB6rPLWQGT9HWZA84GP9dMKPDSA9zKg?usp=drive_link' },
  { id: 'packs', name: 'PAQUETES DE PLANTILLAS', icon: Package, url: 'https://drive.google.com/drive/folders/1F2GKpXpUuzGSZwhjS6ysBkOiKbwFeh1z?usp=drive_link' },
  { id: 'plugins', name: 'PLUGINS Y HERRAMIENTAS', icon: Cpu, url: 'https://drive.google.com/drive/folders/1tlBCLXzsPGnLRi1jpgAa9LoMl_WNoiZz?usp=drive_link' },
  { id: 'redes-sociales', name: 'REDES SOCIALES', icon: Users, url: 'https://drive.google.com/drive/folders/1xyhqDxvVLZrN_jwnCgV_Uys0rENtcfKm?usp=drive_link' },
  { id: 'titulos', name: 'TÍTULOS Y TEXTOS', icon: Type, url: 'https://drive.google.com/drive/folders/1Xk3rsNtdcS2BlBB_OMHcBomMh76DpI4n?usp=drive_link' },
];

function GraduationCapIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

interface SuperPackPortalProps {
  onCategorySelect?: (categoryId: string) => void;
  activeCategory?: string;
  showTitle?: boolean;
}

export function SuperPackPortal({ onCategorySelect, activeCategory, showTitle = true }: SuperPackPortalProps) {
  const pathname = usePathname();

  return (
    <div className="w-full space-y-8">
      {showTitle && (
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Badge className="bg-emerald-500 text-black border-none px-4 py-1 text-[10px] font-black uppercase tracking-widest">
              100% GRATIS · BIBLIOTECA ABIERTA
            </Badge>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white font-headline leading-tight max-w-3xl mx-auto">
            Descarga Gratis Plantillas y Recursos
          </h1>
          <p className="text-sm md:text-base text-gray-400 font-normal max-w-2xl mx-auto leading-relaxed">
            Toda nuestra biblioteca clásica en Google Drive para Premiere, After Effects y DaVinci ahora es gratuita. Elige una categoría abajo para descargar.
          </p>
          <div>
            <Link
              href={pathname === '/contenidos' ? '#descarga-seccion' : '/contenidos#descarga-seccion'}
              className="text-xs font-bold uppercase tracking-widest text-primary hover:underline inline-block"
            >
              Ver carpeta de descarga ↓
            </Link>
          </div>
        </div>
      )}

      {/* SUPER PACKS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
        {superPacksData.map((pack) => (
          <button
            key={pack.id}
            onClick={() => onCategorySelect?.(pack.id)}
            className={cn(
              'group relative flex flex-col items-center justify-center p-5 rounded-2xl border transition-all duration-200',
              activeCategory === pack.id
                ? 'bg-primary border-primary text-white shadow-lg'
                : 'bg-white/[0.03] border-white/10 hover:border-emerald-400/50 hover:bg-emerald-500/5 text-gray-300'
            )}
          >
            <pack.icon
              className={cn(
                'h-7 w-7 mb-2.5 transition-transform duration-300 group-hover:scale-110',
                activeCategory === pack.id ? 'text-white' : 'text-emerald-400'
              )}
            />
            <span className="text-[10px] font-black uppercase tracking-wider text-center leading-tight">
              {pack.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}