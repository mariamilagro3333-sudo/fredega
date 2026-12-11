'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info, CreditCard, Smartphone, Globe, ScrollText, AlertTriangle, Mail, MessageCircle, Building, FileText } from 'lucide-react';
import { PaymentMethods } from '@/components/payment-methods';
import { ScrollAnchor } from '@/components/scroll-anchor';
import { IA_INSTRUCTIONS_PDF_URL, MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const membershipRules = [
  'Su usuario y contraseña es personal e intransferible.',
  'No comparta el contenido privado que viene en los beneficios VIP (materiales, talleres, plugins, enlace del grupo, paquetes, etc.).',
  'Sea asertivo y amable en el grupo de WhatsApp.',
  'El sistema detectará si un usuario ingresa muchas veces desde diferentes direcciones IP o diferentes lugares del mundo.',
  'El incumplimiento de estas reglas conllevará a la suspensión permanente de su cuenta y membresía.',
];

export default function PaymentsPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <section className="text-center mb-12 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
          Adquiere aquí tu membresía de por vida
        </h1>
        <p className="text-lg text-muted-foreground mt-4">
          Un solo pago único para toda la vida: <strong>{MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}</strong> o{' '}
          <strong>{MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}</strong> en Colombia.
        </p>
        <div className="mt-5">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-xl border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold"
          >
            <a href={IA_INSTRUCTIONS_PDF_URL} target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2 h-4 w-4" />
              Descargar Instrucciones PDF para hacerse miembro
            </a>
          </Button>
        </div>
      </section>

      <section className="mb-6 max-w-3xl mx-auto">
        <Alert className="border-emerald-500/40 bg-emerald-500/10">
          <Info className="h-5 w-5 text-emerald-400" />
          <AlertTitle className="font-bold">Pago Único para Toda la Vida</AlertTitle>
          <AlertDescription>
            Nuestra Membresía PRO ya <strong>no es un pago recurrente</strong> ni mensual. Pagas una sola vez{' '}
            <strong>{MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}</strong> (en Colombia) o{' '}
            <strong>{MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}</strong> (internacional) y conservas el acceso para siempre.
          </AlertDescription>
        </Alert>
      </section>

      <section className="mb-12 max-w-3xl mx-auto">
        <Alert className="bg-red-600 text-white border-red-700">
          <AlertTriangle className="h-5 w-5 text-white" />
          <AlertTitle className="text-white">Súper Importante</AlertTitle>
          <AlertDescription className="text-white/90">
            <p>
              Es fundamental que el correo electrónico que coloques al pagar en Hotmart sea el mismo con el que te registraste o iniciaste sesión en FredegaPro. Asegúrate de tener una cuenta y haber iniciado sesión aquí antes de comprar para una activación segura.
            </p>
            <br />
            <p>
              Si por alguna razón la activación de tu membresía no es automática, nuestro equipo será notificado para activarla manualmente.
            </p>
          </AlertDescription>
        </Alert>
      </section>

      <section className="mb-12 max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <CreditCard className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Paga en línea de forma segura (Pago único de por vida)</CardTitle>
                <CardDescription>
                  Tarjeta, PayPal o banca internacional a través de Hotmart sin cobros recurrentes.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button
              asChild
              size="lg"
              className="w-full bg-blue-800 hover:bg-blue-700 text-white h-auto py-4 whitespace-normal text-center font-bold"
            >
              <Link
                href={MEMBERSHIP_PAYMENT_CONFIG.hotmart.lifetime}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CreditCard className="mr-2 shrink-0" />
                Membresía de por Vida — Pago Único ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars} · {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop})
              </Link>
            </Button>

            <div className="bg-muted/50 p-4 rounded-lg space-y-3 text-sm text-muted-foreground border">
              <p className="font-semibold text-foreground">
                Por favor, ten en cuenta lo siguiente para que el proceso sea exitoso:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Registro previo:</strong> Asegúrate de que ya te has registrado en nuestra plataforma.
                </li>
                <li>
                  <strong>Consistencia de datos:</strong> Es fundamental que tu cuenta en nuestra web esté vinculada al mismo correo electrónico que utilizaste para realizar el pago en Hotmart.
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mb-12 max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Smartphone className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Opciones de pago directo (Colombia e Internacional)</CardTitle>
                <CardDescription>
                  Realiza un pago único para toda la vida por Nequi, Daviplata, Llave Bre-B ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}) o Western Union ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}).
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="lg" variant="secondary" className="w-full">
                  <Smartphone className="mr-2" /> Nequi
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Instrucciones para Pago con Nequi</AlertDialogTitle>
                </AlertDialogHeader>
                <div className="text-sm space-y-4">
                  <p>Realiza una transferencia única para obtener tu membresía de por vida:</p>
                  <div className="bg-muted p-3 rounded-md font-semibold">
                    Membresía de por vida (pago único): {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                  </div>
                  <p>Envía el dinero al número Nequi:</p>
                  <p className="font-bold text-lg text-center bg-muted p-2 rounded-md">
                    {MEMBERSHIP_PAYMENT_CONFIG.transfer.number}
                  </p>
                  <p>
                    A nombre de: <strong>{MEMBERSHIP_PAYMENT_CONFIG.transfer.holder}</strong>
                  </p>
                  <p>Al terminar, envíanos el comprobante por WhatsApp o correo para activar tu cuenta de por vida.</p>
                  <div className="pt-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="w-full bg-blue-800 text-white hover:bg-blue-700">
                          Contáctenos aquí
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="mr-2" /> Vía WhatsApp
                          </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.email}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Mail className="mr-2" /> Vía Correo
                          </a>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cerrar</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="lg" variant="secondary" className="w-full">
                  <Smartphone className="mr-2" /> Daviplata
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Instrucciones para Pago con Daviplata</AlertDialogTitle>
                </AlertDialogHeader>
                <div className="text-sm space-y-4">
                  <p>Realiza una transferencia única para obtener tu membresía de por vida:</p>
                  <div className="bg-muted p-3 rounded-md font-semibold">
                    Membresía de por vida (pago único): {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                  </div>
                  <p>Envía el dinero al número Daviplata:</p>
                  <p className="font-bold text-lg text-center bg-muted p-2 rounded-md">
                    {MEMBERSHIP_PAYMENT_CONFIG.transfer.number}
                  </p>
                  <p>
                    A nombre de: <strong>{MEMBERSHIP_PAYMENT_CONFIG.transfer.holder}</strong>
                  </p>
                  <p>Al terminar, envíanos el comprobante para activar tu acceso de por vida.</p>
                  <div className="pt-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="w-full bg-blue-800 text-white hover:bg-blue-700">
                          Contáctenos aquí
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="mr-2" /> Vía WhatsApp
                          </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.email}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Mail className="mr-2" /> Vía Correo
                          </a>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cerrar</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="lg" variant="secondary" className="w-full">
                  <Building className="mr-2" /> Llave Bre-B
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Instrucciones para Llave Bre-B</AlertDialogTitle>
                </AlertDialogHeader>
                <div className="text-sm space-y-4">
                  <p>Usa la opción Llave Bre-B desde tu app bancaria para tu pago único de por vida:</p>
                  <div className="bg-muted p-3 rounded-md font-semibold">
                    Membresía de por vida (pago único): {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                  </div>
                  <p>Número de celular:</p>
                  <p className="font-bold text-lg text-center bg-muted p-2 rounded-md">
                    {MEMBERSHIP_PAYMENT_CONFIG.transfer.number}
                  </p>
                  <p>
                    A nombre de: <strong>{MEMBERSHIP_PAYMENT_CONFIG.transfer.holder}</strong>
                  </p>
                  <p>Envíanos el comprobante para la activación de tu membresía de por vida.</p>
                  <div className="pt-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="w-full bg-blue-800 text-white hover:bg-blue-700">
                          Contáctenos aquí
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="mr-2" /> Vía WhatsApp
                          </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.email}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Mail className="mr-2" /> Vía Correo
                          </a>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cerrar</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="lg" variant="secondary" className="cursor-pointer w-full">
                  <Globe className="mr-2" /> Western Union
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Western Union (Pago Único de por Vida)</AlertDialogTitle>
                </AlertDialogHeader>
                <div className="flex flex-col gap-3 py-4">
                  <div className="text-sm space-y-3 max-h-[60vh] overflow-y-auto pr-4">
                    <p>Monto único a enviar para acceso de por vida:</p>
                    <div className="bg-muted p-3 rounded-md font-semibold">
                      Membresía de por vida (pago único): {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
                    </div>
                    <p>
                      <strong>Datos del destinatario:</strong>
                    </p>
                    <ul className="list-disc pl-5 bg-muted p-3 rounded-md">
                      <li>
                        <strong>Nombre:</strong> {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.recipientName}
                      </li>
                      <li>
                        <strong>Documento:</strong> {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.document}
                      </li>
                      <li>
                        <strong>País:</strong> {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.country}
                      </li>
                      <li>
                        <strong>Ciudad:</strong> {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.city}
                      </li>
                    </ul>
                    <p>Envíanos el código MTCN por WhatsApp o correo para activar tu membresía de por vida.</p>
                  </div>
                  <div className="pt-4 text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="w-full bg-blue-800 text-white hover:bg-blue-700">
                          Contáctenos aquí
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="mr-2" /> Vía WhatsApp
                          </a>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <a
                            href={MEMBERSHIP_PAYMENT_CONFIG.contact.email}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Mail className="mr-2" /> Vía Correo
                          </a>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cerrar</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </section>

      <section className="mb-12 max-w-5xl mx-auto">
        <ScrollAnchor id="medios-de-pago" />
        <PaymentMethods />
      </section>

      <section className="max-w-3xl mx-auto">
        <Card className="bg-muted/30">
          <CardHeader>
            <div className="flex items-center gap-4">
              <ScrollText className="h-8 w-8 text-primary" />
              <CardTitle>Reglas de la membresía</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-muted-foreground">
              {membershipRules.map((rule, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-3 text-primary font-bold">📜</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
