'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  CreditCard,
  Crown,
  Globe,
  MessageCircle,
  Smartphone,
  AlertTriangle,
  ExternalLink,
  Copy,
  Check,
  Infinity as InfinityIcon,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { IaCourseSpotlight } from '@/components/ia-course-spotlight';
import { IaToolsRequirementsSection } from '@/components/ia-tools-requirements';
import { InstructionsInlineSection, InstructionsModalButton } from '@/components/instructions-dialog';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { MEMBERSHIP_PAYMENT_CONFIG } from '@/lib/ia-curriculum';

const accessBenefits = [
  'Acceso de por vida al Curso de IA con un solo pago único (sin mensualidades)',
  'Actualizaciones ilimitadas para siempre con un solo pago, ya que la IA se actualiza mucho',
  'Todas las instrucciones se hacen por Antigravity (gratis): sin saber de IA, edición ni generar prompts',
  'Con tu cuenta de Google tienes acceso ilimitado a Nano Banana y muchos créditos en Google Flow',
  'Se habilitan automáticamente las descargas de los módulos en tu cuenta',
  'Solo necesitas cuenta de Google, tu ordenador, móvil (opcional) y demás herramientas en modo gratuito',
  'Acceso al Canal de WhatsApp para avisos de cada nueva actualización',
];

const faqs = [
  {
    q: '¿Cómo funciona el acceso al curso?',
    a: 'Es muy simple: 1) Te registras en la plataforma, 2) Compras el acceso único de por vida ($18 USD / $50.000 COP), y 3) Automáticamente se habilitan en tu cuenta los botones para descargar todos los módulos y sus actualizaciones ilimitadas.',
  },
  {
    q: '¿Qué herramientas necesito y cuáles son gratuitas u opcionales?',
    a: 'Necesitas una cuenta de Google (con acceso ilimitado a Nano Banana y muchos créditos en Google Flow), tu ordenador, un móvil (opcional) y el programa Antigravity (gratuito). Google AI Pro (opcional, 5 TB Drive, promo 1er mes $39.500 COP en Colombia / ~$10 USD) y Claude AI (opcional, desde $17 USD/mes anual o plan gratuito) no son obligatorios. Todas las demás herramientas se usan en modo gratuito.',
  },
  {
    q: '¿Debo saber inteligencia artificial, edición o crear prompts?',
    a: 'No. Todas las instrucciones se hacen por Antigravity, así que no hay que saber nada de inteligencia artificial, nada de edición y nada de generar prompts.',
  },
  {
    q: '¿Tendré que volver a pagar cuando se actualice la IA?',
    a: 'No. Como la IA evoluciona y se actualiza muy seguido, con un solo pago tienes actualizaciones ilimitadas de por vida incluidas sin costo adicional.',
  },
  {
    q: '¿Se paga mensual o es un pago único?',
    a: 'Es un pago único para toda la vida. Ya no manejamos mensualidades. Todo el resto de plantillas y cursos clásicos de la web es gratis.',
  },
  {
    q: '¿Qué correo debo usar si pago por Hotmart?',
    a: 'Usa exactamente el mismo correo electrónico con el que te registraste en FredegaPro para que se habilite tu acceso al curso de forma automática.',
  },
  {
    q: '¿Cómo activo mi acceso si pago por Nequi, Bre-B, Daviplata o Western Union?',
    a: 'Envíanos el comprobante de transferencia (o el código MTCN si pagas por Western Union) junto con tu correo de registro por WhatsApp y habilitamos tu acceso de por vida.',
  },
];

type PaymentModalState = null | 'transfer' | 'western';

export default function CourseAccessPage() {
  const { rol } = useAuth();
  const hasAccess = rol === 'miembro' || rol === 'admin';
  const [highlightMethods, setHighlightMethods] = useState(false);
  const [paymentModal, setPaymentModal] = useState<PaymentModalState>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleGoToPaymentMethods = () => {
    setHighlightMethods(true);
    const el = document.getElementById('medios-de-pago');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => setHighlightMethods(false), 1800);
  };

  const handleCopyText = async (value: string, fieldKey: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#020617] text-white overflow-x-hidden">
      {/* CABECERA COMPACTA */}
      <section className="relative w-full py-12 md:py-18 overflow-hidden flex items-center justify-center border-b border-white/10">
        <div className="container relative z-10 px-4 text-center space-y-5 max-w-3xl mx-auto">
          <Badge className="bg-emerald-500 text-black font-black px-4 py-1 tracking-widest uppercase text-[10px] md:text-xs">
            INFORMACIÓN DE ACCESO · PAGO ÚNICO DE POR VIDA
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[1.02] font-headline">
            ACCESO AL <span className="text-primary">CURSO DE IA</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 font-normal max-w-xl mx-auto leading-relaxed">
            Te registras, realizas un único pago y automáticamente se habilitan los botones para descargar todos los módulos de Google Antigravity, Flow y Kling, con <strong className="text-emerald-300">actualizaciones ilimitadas de por vida</strong> porque la IA se actualiza mucho.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Button
              type="button"
              onClick={handleGoToPaymentMethods}
              size="lg"
              className="h-auto min-h-12 py-3.5 w-full sm:w-auto px-8 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs shadow-xl"
            >
              <Crown className="mr-2 h-4 w-4 shrink-0" />
              <span>{hasAccess ? 'Ver Medios de Pago' : 'Ir a Medios de Pago'}</span>
            </Button>
            <InstructionsModalButton
              label="Ver Instrucciones"
              className="h-auto min-h-12 py-3.5 w-full sm:w-auto px-6 rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white"
            />
          </div>
        </div>
      </section>

      <div className="container max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-14">
        {/* PRECIO ÚNICO */}
        <section id="precios" className="scroll-mt-24 space-y-6 max-w-xl mx-auto">
          <Card className="bg-primary/10 border-2 border-primary rounded-3xl overflow-hidden flex flex-col shadow-[0_0_45px_rgba(30,144,255,0.18)]">
            <CardHeader className="text-center p-6 sm:p-8 pb-6 border-b border-white/10 space-y-3">
              <div className="flex justify-center">
                <Badge className="bg-emerald-500 text-black font-black uppercase text-[10px] tracking-widest px-3.5 py-1">
                  <InfinityIcon className="mr-1.5 h-3.5 w-3.5" />
                  {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.label}
                </Badge>
              </div>
              <CardTitle className="text-2xl sm:text-3xl font-black uppercase text-white">
                Acceso Completo al Curso de IA
              </CardTitle>
              <div className="pt-2 space-y-1">
                <p className="text-3xl sm:text-4xl font-black text-white leading-tight">
                  {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-emerald-400 leading-tight">
                  {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 pt-1">
                Sin pagos mensuales. Con un solo pago tienes acceso de por vida y actualizaciones ilimitadas, ya que la IA se actualiza constantemente.
              </p>
            </CardHeader>
            <CardFooter className="p-5 sm:p-6">
              <Button
                type="button"
                onClick={handleGoToPaymentMethods}
                size="lg"
                className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-widest text-xs"
              >
                <Crown className="mr-2 h-4 w-4" />
                Elegir Medio de Pago
              </Button>
            </CardFooter>
          </Card>
        </section>

        {/* MEDIOS DE PAGO */}
        <section
          id="medios-de-pago"
          className={cn(
            'scroll-mt-24 rounded-3xl border-2 p-5 sm:p-8 space-y-6 transition-all duration-500',
            highlightMethods
              ? 'border-emerald-400 bg-primary/15 shadow-[0_0_50px_rgba(16,185,129,0.22)]'
              : 'border-primary/35 bg-white/[0.02]'
          )}
        >
          <div className="text-center space-y-2">
            <p className="text-xs font-black uppercase tracking-widest text-primary">
              Pago Único de por Vida
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Elige tu Medio de Pago
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mx-auto">
              Usa el mismo correo electrónico con el que te registraste en FredegaPro para habilitar los módulos automáticamente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href={MEMBERSHIP_PAYMENT_CONFIG.hotmart.lifetime}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-primary/45 bg-blue-950/50 hover:bg-blue-900/60 hover:border-primary p-5 transition-all text-left"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-primary">
                    <CreditCard className="h-4 w-4 shrink-0" />
                    Tarjeta, PayPal o Internacional
                  </span>
                  <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-white shrink-0" />
                </div>
                <p className="text-base sm:text-lg font-black text-white leading-snug">
                  {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
                </p>
                <p className="text-xs font-bold text-gray-300">
                  ({MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop})
                </p>
                <p className="text-xs text-blue-200/85 font-medium">
                  Pago seguro en línea por Hotmart. Activación directa.
                </p>
              </div>
              <span className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-white group-hover:bg-primary/90">
                Pagar en línea ahora
              </span>
            </a>

            <button
              type="button"
              onClick={() => setPaymentModal('transfer')}
              className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-emerald-500/45 bg-emerald-950/35 hover:bg-emerald-900/40 hover:border-emerald-400 p-5 transition-all text-left cursor-pointer"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300">
                  <Smartphone className="h-4 w-4 shrink-0" />
                  Colombia: Nequi, Bre-B, Daviplata
                </span>
                <p className="text-base sm:text-lg font-black text-white leading-snug">
                  {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                </p>
                <p className="text-xs text-emerald-200/90 font-medium">
                  Transferencia local sin comisiones. Envías tu comprobante por WhatsApp y habilitamos tu acceso.
                </p>
              </div>
              <span className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black group-hover:bg-emerald-400">
                Ver datos de transferencia
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentModal('western')}
              className="group flex flex-col justify-between gap-4 rounded-2xl border-2 border-yellow-500/40 bg-yellow-500/[0.07] hover:bg-yellow-500/[0.13] hover:border-yellow-400 p-5 transition-all text-left cursor-pointer"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-yellow-300">
                  <Globe className="h-4 w-4 shrink-0" />
                  Western Union Internacional
                </span>
                <p className="text-base sm:text-lg font-black text-white leading-snug">
                  {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
                </p>
                <p className="text-xs text-yellow-100/85 font-medium">
                  Giro internacional desde cualquier país de LATAM, EE. UU. o España.
                </p>
              </div>
              <span className="inline-flex items-center justify-center rounded-xl bg-yellow-500 px-4 py-2.5 text-[11px] font-black uppercase tracking-wider text-black group-hover:bg-yellow-400">
                Ver datos de Western Union
              </span>
            </button>
          </div>

          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-amber-100 leading-relaxed">
              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Importante:</strong> Al pagar en Hotmart usa el mismo correo de tu cuenta en FredegaPro. Si necesitas ayuda, escríbenos por WhatsApp.
              </span>
            </div>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="w-full sm:w-auto shrink-0 h-9 px-4 rounded-xl border-white/20 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-[10px]"
            >
              <a
                href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
                WhatsApp Soporte
              </a>
            </Button>
          </div>
        </section>

        {/* BENEFICIOS */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-black uppercase tracking-widest text-primary">
              Todo lo que habilitas
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-white">
              Qué incluye el acceso al Curso de IA
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {accessBenefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-medium text-gray-200 leading-snug">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* HERRAMIENTAS NECESARIAS Y OPCIONALES */}
        <IaToolsRequirementsSection />

        {/* INSTRUCCIONES DIRECTAMENTE EN LA WEB */}
        <InstructionsInlineSection />

        {/* PREGUNTAS FRECUENTES */}
        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-black text-center uppercase tracking-tighter text-white">
            Preguntas Frecuentes
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border-white/10 bg-white/[0.03] rounded-2xl px-4 sm:px-6"
              >
                <AccordionTrigger className="text-left font-bold text-sm sm:text-base text-white hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300 text-xs sm:text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <IaCourseSpotlight variant="compact" />
      </div>

      {/* MODALES DE PAGO LOCAL Y WESTERN UNION (SOLO WHATSAPP, SIN CORREO) */}
      <Dialog open={!!paymentModal} onOpenChange={(open) => !open && setPaymentModal(null)}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md max-h-[86dvh] overflow-y-auto overflow-x-hidden flex flex-col gap-4 bg-[#020617] border border-primary/40 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl">
          {paymentModal === 'transfer' && (
            <>
              <DialogHeader className="text-left space-y-2 pt-3 sm:pt-0 pr-6">
                <Badge className="w-fit bg-emerald-500 text-black font-black uppercase text-[10px]">
                  TRANSFERENCIA · PAGO ÚNICO
                </Badge>
                <DialogTitle className="text-lg sm:text-xl font-black uppercase leading-tight text-white">
                  Pago por Nequi, Llave Bre-B o Daviplata
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-gray-300">
                  Acceso de por vida al Curso de IA por un pago único de{' '}
                  <strong className="text-emerald-400">
                    {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                  </strong>
                  .
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-3 text-xs sm:text-sm">
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Número de Nequi, Daviplata o Llave Bre-B
                  </p>
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5">
                    <span className="text-lg font-black tracking-wider text-white">
                      {MEMBERSHIP_PAYMENT_CONFIG.transfer.number}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopyText('3195456391', 'transfer-number')}
                      className="h-8 px-2.5 text-primary hover:text-white hover:bg-white/10"
                    >
                      {copiedField === 'transfer-number' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
                <p className="text-gray-200">
                  A nombre de: <strong className="text-white">{MEMBERSHIP_PAYMENT_CONFIG.transfer.holder}</strong>
                </p>
                <p className="text-gray-200">
                  Valor a transferir:{' '}
                  <strong className="text-emerald-400">
                    {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.cop}
                  </strong>
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Envíanos el comprobante junto con tu correo de registro por WhatsApp para habilitar tus descargas de por vida.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase tracking-wider text-xs"
              >
                <a href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4 shrink-0" />
                  Enviar comprobante por WhatsApp
                </a>
              </Button>
            </>
          )}

          {paymentModal === 'western' && (
            <>
              <DialogHeader className="text-left space-y-2 pt-3 sm:pt-0 pr-6">
                <Badge className="w-fit bg-yellow-500 text-black font-black uppercase text-[10px]">
                  WESTERN UNION · PAGO ÚNICO
                </Badge>
                <DialogTitle className="text-lg sm:text-xl font-black uppercase leading-tight text-white">
                  Datos para Giro por Western Union
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-gray-300">
                  Acceso de por vida al Curso de IA por un pago único de{' '}
                  <strong className="text-yellow-400">
                    {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
                  </strong>
                  .
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-2.5 text-xs sm:text-sm">
                <p className="text-gray-200">
                  <strong className="text-white">Monto a enviar:</strong>{' '}
                  <span className="text-yellow-400 font-black">
                    {MEMBERSHIP_PAYMENT_CONFIG.prices.lifetime.dollars}
                  </span>
                </p>
                <div className="rounded-xl bg-black/50 border border-white/10 p-3 space-y-1.5">
                  <p className="text-gray-200 break-words">
                    <strong className="text-white">Nombre:</strong>{' '}
                    {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.recipientName}
                  </p>
                  <p className="text-gray-200">
                    <strong className="text-white">Documento:</strong>{' '}
                    {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.document}
                  </p>
                  <p className="text-gray-200">
                    <strong className="text-white">País:</strong>{' '}
                    {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.country}
                  </p>
                  <p className="text-gray-200">
                    <strong className="text-white">Ciudad:</strong>{' '}
                    {MEMBERSHIP_PAYMENT_CONFIG.westernUnion.city}
                  </p>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Envíanos el código MTCN junto con tu correo de registro por WhatsApp para habilitar tus descargas de por vida.
                </p>
              </div>

              <Button
                asChild
                size="lg"
                className="w-full h-11 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase tracking-wider text-xs"
              >
                <a href={MEMBERSHIP_PAYMENT_CONFIG.contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4 shrink-0" />
                  Enviar código MTCN por WhatsApp
                </a>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
