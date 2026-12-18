
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Hourglass, MessageCircle, Home } from 'lucide-react';
import Link from 'next/link';

export default function WaitingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background px-4">
      <Card className="w-full max-w-lg text-center shadow-lg">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <Hourglass className="h-16 w-16 text-primary animate-spin" />
          </div>
          <CardTitle className="text-3xl font-extrabold">¡Tu compra está en proceso!</CardTitle>
          <CardDescription className="text-lg text-muted-foreground pt-2">
            Estamos esperando a que Hotmart procese el pago y lo apruebe.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p>
            Una vez se haya completado correctamente, se habilitará automáticamente tu acceso al Curso de IA para descargar los módulos.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild variant="outline">
              <a
                href="https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20mi%20pago%20est%C3%A1%20en%20proceso%20y%20necesito%20ayuda."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4 text-emerald-500" />
                Soporte por WhatsApp
              </a>
            </Button>
            <Button asChild>
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Volver al Inicio
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
