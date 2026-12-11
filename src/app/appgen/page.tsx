import type { Metadata } from 'next';
import { AppGenClientGate } from '@/components/appgen-client-gate';

export const metadata: Metadata = {
  title: 'Generador de Prompts Completo | Fredega Producciones',
  description:
    'Generador de prompts completo de Fredega Producciones para construir historias con dominio propio de cámaras, movimientos, planos, diálogos, acciones, lugares e iluminación.',
};

export default function AppGenPage() {
  return <AppGenClientGate />;
}

