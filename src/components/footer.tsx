'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Youtube, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { SOCIAL_URLS, TikTokIcon } from './social-links';

const socialLinks = [
  { icon: Youtube, label: 'YouTube', href: SOCIAL_URLS.youtube },
  { icon: Instagram, label: 'Instagram', href: SOCIAL_URLS.instagram },
  { icon: TikTokIcon, label: 'TikTok', href: SOCIAL_URLS.tiktok },
  { icon: Facebook, label: 'Facebook (Fredega IA)', href: SOCIAL_URLS.facebook },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: SOCIAL_URLS.whatsapp,
  },
];

const platformLinks = [
  { label: 'Curso de IA (Antigravity)', href: '/ia' },
  { label: 'Información de Acceso', href: '/membresia' },
  { label: 'Plantillas Gratis', href: '/contenidos' },
  { label: 'Cursos y Tutoriales Gratis', href: '/cursos' },
];

const serviceLinks = [
  { label: 'Marketing Automatizado', href: '/servicios#automatizaciones' },
  { label: 'Gestión de Datos con IA', href: '/servicios#automatizaciones' },
  { label: 'Asesoría 1:1 Antigravity', href: '/servicios#cursos-personalizados-anchor' },
  { label: 'Sobre FredegaPro', href: '/servicios#sobre-fredega' },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#020617] text-white border-t border-white/10">
      <div className="container mx-auto max-w-6xl px-5 md:px-6 py-10 md:py-14 space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Marca (ocupa todo el ancho en móvil para verse limpia y centrada) */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/Logo completo blanco.png"
                alt="FredegaPro"
                width={38}
                height={38}
                unoptimized
                className="h-9 w-auto object-contain"
              />
              <span className="text-sm font-black uppercase tracking-wider text-white">
                FredegaPro
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              Curso de IA con Google Antigravity, Flow y Kling. Recursos gratuitos de edición para Latinoamérica y España.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-2 pt-1">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-primary/20 hover:border-primary/40 flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Plataforma (col izquierda en móvil) */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-primary">
              Plataforma
            </h3>
            <ul className="space-y-2">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors leading-snug block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios (col derecha en móvil) */}
          <div className="space-y-3">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-primary">
              Antigravity
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors leading-snug block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto directo solo WhatsApp (sin correo) */}
          <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-3 pt-2 lg:pt-0 border-t border-white/5 lg:border-t-0">
            <h3 className="text-[11px] font-black uppercase tracking-widest text-primary">
              Soporte Directo
            </h3>
            <a
              href="https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20el%20Curso%20de%20IA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-300 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>WhatsApp +57 319 545 6391</span>
            </a>
            <p className="text-[11px] text-gray-500">
              FB: Fredega IA · IG: @fredegapro · TikTok: @fredega.ia
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 bg-black/50 pt-5 pb-24 md:pb-16 px-4">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] text-gray-500 text-center">
          <p>&copy; 2026 Fredega Producciones</p>
          <p>Colombia · Latinoamérica · España</p>
        </div>
      </div>
    </footer>
  );
}
