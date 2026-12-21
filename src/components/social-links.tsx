import React from 'react';

export const SOCIAL_URLS = {
  youtube: 'https://youtube.com/fredega',
  instagram: 'https://www.instagram.com/fredegapro',
  facebook: 'https://www.facebook.com/fredega3',
  tiktok: 'https://www.tiktok.com/@fredega.ia',
  whatsapp:
    'https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20el%20Curso%20de%20IA',
} as const;

/** Minimal TikTok glyph matching Lucide icon sizing and stroke weight. */
export function TikTokIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const COMPACT_LINKS = [
  { label: 'IG @fredegapro', href: SOCIAL_URLS.instagram },
  { label: 'TikTok', href: SOCIAL_URLS.tiktok },
  { label: 'FB', href: SOCIAL_URLS.facebook },
] as const;

export function CompactSocialLinks() {
  return (
    <div className="flex items-center gap-3 text-[11px] font-bold text-gray-400">
      {COMPACT_LINKS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}
