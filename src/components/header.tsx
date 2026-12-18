'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  BrainCircuit,
  Crown,
  Download,
  Laptop,
  LogOut,
  PanelLeft,
  PlayCircle,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wrench,
  Home,
} from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Input } from './ui/input';
import { useAuth } from '@/context/auth-context';
import { cn } from '@/lib/utils';

const freeResourcesMenu = [
  {
    icon: Download,
    title: 'Plantillas y Packs Drive',
    href: '/contenidos',
    description: 'Todo el catálogo clásico de Premiere, After Effects y DaVinci ahora 100% gratis.',
  },
  {
    icon: Laptop,
    title: 'Cursos Clásicos Gratis',
    href: '/cursos',
    description: 'After Effects, Premiere, Illustrator, Mocha Pro y Parallax sin costo.',
  },
  {
    icon: PlayCircle,
    title: 'Tutoriales en Video',
    href: '/aprende',
    description: 'Lecciones prácticas paso a paso listas para ver gratis.',
  },
];

const SearchPopover = ({ showText = false }: { showText?: boolean }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Buscar en la plataforma"
          className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5 shrink-0"
        >
          <Search className="h-4 w-4 md:h-5 md:w-5" />
          {showText && <span className="text-base font-semibold">Buscar</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 bg-[#050a14] text-white border-white/10 shadow-2xl" sideOffset={10} align="end">
        <form onSubmit={handleSearch} className="grid gap-3">
          <div className="space-y-1">
            <h4 className="font-bold leading-none uppercase text-xs tracking-widest text-primary">Búsqueda Rápida</h4>
            <p className="text-xs text-gray-400">Encuentra demos, cursos o recursos gratis.</p>
          </div>
          <div className="flex gap-2">
            <Input
              id="search"
              placeholder="Ej. reels, motion, premiere..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 bg-black/60 border-white/15 focus:ring-primary text-xs"
            />
            <Button type="submit" size="sm" className="h-9 px-4">
              Buscar
            </Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
};

export function Header() {
  const { user, logout, isAdmin, loading, rol } = useAuth();
  const pathname = usePathname();
  const hasAccess = rol === 'miembro' || rol === 'admin';

  if (loading) {
    return <header className="sticky top-0 z-50 h-20 w-full border-b border-white/10 bg-[#020617]/95" />;
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 h-20 w-full border-b border-white/10 bg-[#020617]/90 backdrop-blur-xl text-white">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 md:px-6 gap-4 relative">
        {/* --- MOBILE / TABLET NAV (< lg) --- */}
        <div className="flex items-center justify-between w-full lg:hidden relative">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 px-3 h-10 border border-white/10 bg-white/5 hover:bg-white/10 rounded-xl shrink-0"
              >
                <PanelLeft className="h-4 w-4" />
                <span className="text-[11px] font-bold uppercase tracking-widest">Menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-[#020617] text-white border-r-white/10 p-0 flex flex-col">
              <SheetHeader className="px-5 py-4 border-b border-white/10">
                <SheetClose asChild>
                  <Link href="/" className="flex items-center justify-center">
                    <Image src="/Logo completo blanco.png" alt="FredegaPro" width={140} height={40} unoptimized className="h-10 w-auto max-w-[140px] object-contain" />
                  </Link>
                </SheetClose>
                <SheetTitle className="sr-only">Menú Principal</SheetTitle>
                <SheetDescription className="sr-only">Navegación móvil</SheetDescription>
              </SheetHeader>

              <nav className="flex flex-col p-5 gap-y-2 flex-grow overflow-y-auto">
                <div className="pb-2">
                  <SearchPopover showText={true} />
                </div>

                <SheetClose asChild>
                  <Link
                    href="/ia"
                    className={cn(
                      'flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-black uppercase tracking-wide border transition-colors',
                      isActive('/ia')
                        ? 'border-primary bg-primary text-white'
                        : 'border-primary/40 bg-primary/10 text-white hover:bg-primary/20'
                    )}
                  >
                    <BrainCircuit className="h-5 w-5 text-primary shrink-0" />
                    <span>Curso de IA</span>
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/"
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5',
                      isActive('/') && 'bg-white/10 text-white'
                    )}
                  >
                    <Home className="h-4 w-4 text-primary" /> Inicio
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/contenidos"
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5',
                      isActive('/contenidos') && 'bg-white/10 text-white'
                    )}
                  >
                    <Download className="h-4 w-4 text-emerald-400" /> Plantillas Gratis
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/cursos"
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5',
                      isActive('/cursos') && 'bg-white/10 text-white'
                    )}
                  >
                    <Laptop className="h-4 w-4 text-primary" /> Cursos Clásicos Gratis
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/aprende"
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5',
                      isActive('/aprende') && 'bg-white/10 text-white'
                    )}
                  >
                    <PlayCircle className="h-4 w-4 text-primary" /> Tutoriales Gratis
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/servicios"
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5',
                      isActive('/servicios') && 'bg-white/10 text-white'
                    )}
                  >
                    <Wrench className="h-4 w-4 text-primary" /> Servicios Antigravity
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/membresia"
                    className={cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5',
                      isActive('/membresia') && 'bg-white/10 text-white'
                    )}
                  >
                    <Crown className="h-4 w-4 text-primary" /> Acceso al Curso
                  </Link>
                </SheetClose>

                {isAdmin && (
                  <>
                    <div className="h-px bg-white/10 my-2" />
                    <SheetClose asChild>
                      <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-amber-400 hover:bg-white/5">
                        <ShieldCheck className="h-4 w-4" /> Panel Admin
                      </Link>
                    </SheetClose>
                  </>
                )}
              </nav>

              <div className="p-5 border-t border-white/10">
                {user ? (
                  <Button onClick={() => logout()} variant="destructive" className="w-full h-11 rounded-xl uppercase font-bold text-xs tracking-widest">
                    <LogOut className="mr-2 h-4 w-4" /> Cerrar Sesión
                  </Button>
                ) : (
                  <Button asChild className="w-full h-11 rounded-xl uppercase font-bold text-xs tracking-widest bg-primary">
                    <Link href="/login">Iniciar Sesión</Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* Logo centrado exactamente en móvil/tablet y un poco más grande */}
          <Link
            href="/"
            aria-label="FredegaPro Inicio"
            className="absolute left-1/2 -translate-x-1/2 shrink-0 flex items-center"
          >
            <Image
              src="/Logo completo blanco.png"
              alt="FredegaPro"
              width={48}
              height={48}
              unoptimized
              className="h-12 w-auto object-contain"
            />
          </Link>

          <Link
            href={user ? '/account' : '/login'}
            aria-label={user ? 'Mi cuenta' : 'Iniciar sesión'}
            className="p-2 hover:bg-white/10 rounded-full transition-colors shrink-0"
          >
            <UserRound className={cn('h-5 w-5', user ? 'text-primary' : 'text-white')} />
          </Link>
        </div>

        {/* --- DESKTOP NAVIGATION (>= lg) --- */}
        <div className="hidden lg:flex w-full items-center justify-between gap-6">
          <Link href="/" className="shrink-0 flex items-center gap-2.5 transition-opacity hover:opacity-85">
            <Image
              src="/Logo completo blanco.png"
              alt="FredegaPro"
              width={56}
              height={56}
              unoptimized
              className="h-14 w-auto object-contain"
            />
          </Link>

          <nav aria-label="Navegación principal" className="flex items-center gap-1.5">
            <Link
              href="/"
              className={cn(
                'px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap',
                isActive('/') ? 'text-white bg-white/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
              )}
            >
              Inicio
            </Link>

            <Link
              href="/ia"
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap',
                isActive('/ia')
                  ? 'bg-primary text-white shadow-[0_0_22px_rgba(30,144,255,0.45)]'
                  : 'border border-primary/50 bg-primary/15 text-primary hover:bg-primary hover:text-white'
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Curso IA</span>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap',
                    isActive('/contenidos') || isActive('/cursos') || isActive('/aprende')
                      ? 'text-emerald-300 bg-emerald-500/15'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  )}
                >
                  <span>Recursos Gratis</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80 bg-[#050a14] text-white border-white/10 p-2 rounded-2xl shadow-2xl" align="center" sideOffset={10}>
                {freeResourcesMenu.map((item) => (
                  <DropdownMenuItem key={item.href} asChild className="cursor-pointer rounded-xl p-3 focus:bg-white/5">
                    <Link href={item.href} className="flex items-start gap-3">
                      <item.icon className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-xs font-black uppercase tracking-wide text-white">{item.title}</p>
                        <p className="text-[11px] text-gray-400 leading-snug">{item.description}</p>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/servicios"
              className={cn(
                'px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap',
                isActive('/servicios') ? 'text-white bg-white/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
              )}
            >
              Servicios
            </Link>

            <Link
              href="/membresia"
              className={cn(
                'px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap',
                isActive('/membresia') ? 'text-white bg-white/10' : 'text-gray-300 hover:text-white hover:bg-white/5'
              )}
            >
              Acceso al Curso
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SearchPopover />

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    aria-label="Menú de usuario"
                    className="relative h-9 w-9 rounded-full p-0 border border-primary/40 hover:border-primary transition-all shrink-0"
                  >
                    <UserRound className="h-4 w-4 text-primary" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-60 bg-[#050a14] text-white border-white/10 rounded-2xl" align="end" sideOffset={10}>
                  <DropdownMenuLabel className="font-normal p-3.5">
                    <div className="flex flex-col space-y-1">
                      <p className="text-xs font-black uppercase tracking-widest text-primary">Mi Cuenta</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem asChild className="cursor-pointer hover:bg-white/5 py-2.5">
                    <Link href="/account" className="flex w-full items-center">
                      <UserRound className="mr-2.5 h-4 w-4" />
                      <span className="text-xs font-semibold">Mi Perfil</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer hover:bg-white/5 py-2.5 text-primary">
                    <Link href={hasAccess ? '/ia' : '/membresia'} className="flex w-full items-center">
                      <Crown className="mr-2.5 h-4 w-4" />
                      <span className="text-xs font-bold">{hasAccess ? 'Descargar Módulos IA' : 'Información de Acceso'}</span>
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild className="cursor-pointer hover:bg-white/5 text-amber-400 py-2.5">
                      <Link href="/admin" className="flex w-full items-center">
                        <ShieldCheck className="mr-2.5 h-4 w-4" />
                        <span className="text-xs font-bold">Panel Admin</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="bg-white/10" />
                  <DropdownMenuItem onClick={() => logout()} className="cursor-pointer text-red-400 focus:text-red-400 hover:bg-red-500/10 py-2.5">
                    <LogOut className="mr-2.5 h-4 w-4" />
                    <span className="text-xs font-semibold">Cerrar Sesión</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-9 px-5 rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-white uppercase font-bold text-xs tracking-wider whitespace-nowrap shrink-0"
              >
                <Link href="/login">Entrar</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
