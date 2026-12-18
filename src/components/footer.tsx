'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Youtube, Instagram, Facebook, MessageCircle, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/fredega' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/fredegapro' },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quiero%20comunicarme%20con%20FredegaPro',
  },
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/fredega' },
];

const platformLinks = [
  { label: 'Curso de IA (Antigravity)', href: '/ia' },
  { label: 'Membresía de por Vida', href: '/membresia' },
  { label: 'Plantillas y Packs Gratis', href: '/contenidos' },
  { label: 'Cursos y Tutoriales Gratis', href: '/cursos' },
];

const serviceLinks = [
  { label: 'Marketing Automatizado', href: '/servicios#automatizaciones' },
  { label: 'Gestión de Datos con IA', href: '/servicios#automatizaciones' },
  { label: 'Asesoría Personalizada', href: '/servicios#cursos-personalizados-anchor' },
  { label: 'Sobre FredegaPro', href: '/servicios#sobre-fredega' },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#020617] text-white border-t border-white/10">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Marca */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/Logo completo blanco.png"
                alt="FredegaPro"
                width={150}
                height={48}
                unoptimized
                className="object-contain"
              />
            </Link>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
              Formación en video, reels virales, motion graphics y marketing automatizado con Antigravity, Google Flow y Kling. Desde Colombia para toda Latinoamérica y España.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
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

          {/* Plataforma */}
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-primary">Plataforma</h3>
            <ul className="space-y-2.5">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-primary">Servicios Antigravity</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-primary">Contacto Directo</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <a
                href="https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20el%20Curso%20de%20IA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>+57 319 545 6391</span>
              </a>
              <a
                href="mailto:contacto@fredegapro.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>contacto@fredegapro.com</span>
              </a>
              <a
                href="https://instagram.com/fredegapro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4 text-primary shrink-0" />
                <span>@fredegapro</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 bg-black/50 py-6 px-4">
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>&copy; 2026 Fredega Producciones. Todos los derechos reservados.</p>
          <p>Colombia · Latinoamérica · España</p>
        </div>
      </div>
    </footer>
  );
}
