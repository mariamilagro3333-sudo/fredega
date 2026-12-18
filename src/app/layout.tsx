import './globals.css';
import type { Metadata } from 'next';
import { LayoutClientProvider } from '@/components/layout-client-provider';
import Script from 'next/script';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'FredegaPro — Curso de IA con Antigravity, Google Flow y Kling',
  description: 'Aprende a editar video, crear reels virales, motion graphics, presentaciones y planes de marketing con IA desde Antigravity. Recursos gratuitos de edición y servicios automatizados.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let session = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const cookieStore = cookies();
      const supabase = createClient(cookieStore);
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error('Error getting Supabase session in RootLayout:', error);
      }
      session = data?.session ?? null;
    } catch (error: unknown) {
      const digest = typeof error === 'object' && error !== null && 'digest' in error
        ? (error as { digest?: string }).digest
        : undefined;
      if (digest !== 'DYNAMIC_SERVER_USAGE') {
        console.error('Error initializing Supabase in RootLayout:', error);
      }
    }
  }
  
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700;800&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div id="fb-root"></div>
        <FirebaseClientProvider>
          <LayoutClientProvider serverSession={session}>{children}</LayoutClientProvider>
        </FirebaseClientProvider>
        <Script
            src="https://connect.facebook.net/es_ES/sdk.js#xfbml=1&version=v19.0"
            strategy="lazyOnload"
            crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}