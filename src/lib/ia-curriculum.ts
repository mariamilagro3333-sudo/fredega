export const IA_MODULE_1_DOWNLOAD_URL =
  'https://drive.google.com/drive/folders/1zl_-itLGGWEpkMLmzjZJLA3tnGkv8EFM';

export const IA_MODULE_2_DOWNLOAD_URL =
  'https://drive.google.com/drive/folders/18MljbRUY_n8nRRPqY56r3_OaQeXbsvJj';

export const IA_WHATSAPP_CHANNEL_URL =
  'https://whatsapp.com/channel/0029Vb9ptJvEAKWLbEBGNN10';

export const IA_ACCESS_INSTRUCTIONS = [
  {
    step: '01',
    title: 'Regístrate con tu correo principal',
    detail:
      'Crea tu cuenta gratis en FredegaPro (o inicia sesión si ya tienes cuenta). Usa un correo electrónico al que tengas acceso directo.',
  },
  {
    step: '02',
    title: 'Elige tu medio de pago (Hotmart automático o Transferencia/Giro)',
    detail:
      'Si pagas por Hotmart (tarjeta, PayPal o internacional) usando el mismo correo de tu cuenta, tu acceso de por vida se activa automáticamente. Si pagas por Nequi, Daviplata, Bre-B o Western Union, envíanos tu comprobante por WhatsApp para activación manual. Con un solo pago tendrás actualizaciones ilimitadas para siempre.',
  },
  {
    step: '03',
    title: 'Descarga los módulos y actualizaciones ilimitadas',
    detail:
      'Una vez activo el acceso único, entra al Curso de IA y verás habilitados automáticamente todos los botones de descarga de módulos y el Canal de WhatsApp con actualizaciones ilimitadas de por vida, ya que la IA se actualiza constantemente.',
  },
  {
    step: '04',
    title: 'Herramientas simples y todo guiado por Antigravity',
    detail:
      'Solo necesitas una cuenta de Google, tu ordenador, un móvil (opcional) y Antigravity (gratuito). Google AI Pro y Claude AI son opcionales; las demás herramientas se usan en modo gratuito. Todas las instrucciones se hacen por Antigravity: no necesitas saber de IA, edición ni generar prompts.',
  },
] as const;

export const IA_NO_PRO_EDITOR_NOTICE =
  'Todas las instrucciones se hacen por Antigravity: no hay que saber nada de inteligencia artificial, nada de edición y nada de generar prompts';

export const ANTIGRAVITY_CAPABILITIES = [
  {
    id: 'marketing',
    title: 'Marketing y Publicidad Automatizada',
    detail: 'Campañas completas, anuncios, guiones y embudos de venta creados de forma automatizada.',
  },
  {
    id: 'edicion-vfx',
    title: 'Edición, Motion Graphics y Efectos Visuales',
    detail: 'Videos profesionales, gráficos en movimiento, presentaciones y VFX con Google Flow y Kling.',
  },
  {
    id: 'viralizacion',
    title: 'Viralización y Análisis de Redes Sociales',
    detail: 'Reels virales, ganchos, subtítulos dinámicos y análisis inteligente de métricas y tendencias.',
  },
  {
    id: 'web-datos',
    title: 'Presentaciones y Gestión de Datos Automatizada',
    detail: 'Presentaciones profesionales, bases de datos conectadas y flujos sin escribir código ni prompts complejos.',
  },
] as const;

export const MEMBERSHIP_PAYMENT_CONFIG = {
  hotmart: {
    lifetime: 'https://pay.hotmart.com/W109049765C?off=1sinhidz',
    productId: '9321615',
    productCode: 'W109049765C',
    offerCode: '1sinhidz',
  },
  prices: {
    lifetime: {
      dollars: '$18 dólares americanos',
      cop: '$50.000 pesos colombianos',
      label: 'Un pago · Actualizaciones ilimitadas de por vida',
    },
  },
  transfer: {
    methods: 'Nequi, Llave Bre-B o Daviplata',
    number: '319 545 6391',
    holder: 'Fred*** D* L* Gariz****',
  },
  westernUnion: {
    recipientName: 'FREDY AMIR DE LA HOZ GARIZABALO',
    document: 'Cédula de Ciudadanía No. 1042440954',
    country: 'Colombia',
    city: 'Soledad, Atlántico',
  },
  contact: {
    whatsapp:
      'https://api.whatsapp.com/send?phone=573195456391&text=Hola,%20quisiera%20activar%20mi%20acceso%20al%20Curso%20de%20IA.%20Adjunto%20mi%20comprobante%20de%20pago.',
  },
};

export interface IaCourseRequirement {
  id: 'device' | 'google' | 'software' | 'attitude';
  label: string;
  title: string;
  detail: string;
}

export interface IaToolRequirement {
  order: string;
  id: 'google-account' | 'computer' | 'mobile' | 'antigravity' | 'google-ai-pro' | 'claude-ai' | 'other-tools';
  name: string;
  requirementType: 'Necesario' | 'Gratuito' | 'Opcional' | 'Modo gratuito';
  summary: string;
  highlights: string[];
}

export interface IaCountryToolPricing {
  code: 'CO' | 'US' | 'MX' | 'ES' | 'PE' | 'CL' | 'AR';
  country: string;
  currency: string;
  googleAiProFirstMonth: string;
  googleAiProRegular: string;
  claudeAiCheapest: string;
  claudeAiMonthly: string;
}

export const IA_COUNTRY_TOOL_PRICING: IaCountryToolPricing[] = [
  {
    code: 'CO',
    country: 'Colombia',
    currency: 'COP',
    googleAiProFirstMonth: '$39.500 COP (1 mes promo 50%)',
    googleAiProRegular: '$79.000 COP / mes',
    claudeAiCheapest: '~$65.000 – $83.000 COP / mes (plan anual ~17% dto.)',
    claudeAiMonthly: '~$79.000 – $99.900 COP / mes (equiv. $20 USD)',
  },
  {
    code: 'US',
    country: 'Dólares (USD / Internacional)',
    currency: 'USD',
    googleAiProFirstMonth: '~$10.00 USD (1 mes promo 50%)',
    googleAiProRegular: '$19.99 USD / mes',
    claudeAiCheapest: '$17.00 USD / mes (plan anual $200 USD/año · ~17% dto.)',
    claudeAiMonthly: '$20.00 USD / mes (sin compromiso)',
  },
  {
    code: 'MX',
    country: 'México',
    currency: 'MXN',
    googleAiProFirstMonth: '~$197.50 MXN (1 mes promo 50%)',
    googleAiProRegular: '$395 MXN / mes',
    claudeAiCheapest: '~$305 – $365 MXN / mes (plan anual ~17% dto.)',
    claudeAiMonthly: '~$360 – $430 MXN / mes (equiv. $20 USD + IVA)',
  },
  {
    code: 'ES',
    country: 'España',
    currency: 'EUR',
    googleAiProFirstMonth: '10,99 € (1 mes promo 50%)',
    googleAiProRegular: '21,99 € / mes',
    claudeAiCheapest: '~18,30 € / mes (plan anual ~17% dto.)',
    claudeAiMonthly: '~22,00 € / mes (IVA incluido)',
  },
  {
    code: 'PE',
    country: 'Perú',
    currency: 'PEN',
    googleAiProFirstMonth: '~S/ 37,00 PEN (1 mes promo 50%)',
    googleAiProRegular: 'S/ 73,99 PEN / mes',
    claudeAiCheapest: '~S/ 74,60 PEN / mes (plan anual ~17% dto.)',
    claudeAiMonthly: '~S/ 89,90 PEN / mes',
  },
  {
    code: 'CL',
    country: 'Chile',
    currency: 'CLP',
    googleAiProFirstMonth: '~$10.850 CLP (1 mes promo 50%)',
    googleAiProRegular: '$21.700 CLP / mes',
    claudeAiCheapest: '~$15.800 – $18.200 CLP / mes (plan anual ~17% dto.)',
    claudeAiMonthly: '~$19.000 – $22.000 CLP / mes',
  },
  {
    code: 'AR',
    country: 'Argentina',
    currency: 'ARS',
    googleAiProFirstMonth: '~$14.943 ARS + imp. (1 mes promo 50%)',
    googleAiProRegular: '~$29.885 ARS + imp. / mes',
    claudeAiCheapest: '~$24.800 ARS + imp. / mes (plan anual ~17% dto.)',
    claudeAiMonthly: '~$29.900 – $31.000 ARS + imp. / mes',
  },
];

export const IA_REQUIRED_TOOLS: IaToolRequirement[] = [
  {
    order: '01',
    id: 'google-account',
    name: 'Una cuenta de Google',
    requirementType: 'Necesario',
    summary:
      'Es la base para acceder al curso y a las herramientas principales. Con tu cuenta de Google tendrás acceso ilimitado a Nano Banana y muchos créditos en Google Flow.',
    highlights: [
      'Acceso ilimitado a Nano Banana',
      'Muchos créditos disponibles en Google Flow',
    ],
  },
  {
    order: '02',
    id: 'computer',
    name: 'Tu ordenador o laptop',
    requirementType: 'Necesario',
    summary:
      'Funciona en cualquier computador o portátil, incluso de baja capacidad, sin necesidad de un PC costoso ni tarjetas gráficas avanzadas.',
    highlights: ['No necesitas tarjeta gráfica ni PC costoso'],
  },
  {
    order: '03',
    id: 'mobile',
    name: 'Un móvil / celular',
    requirementType: 'Opcional',
    summary:
      'No es obligatorio: sirve como apoyo si quieres grabar tomas rápidas, revisar tus videos o publicar en redes sociales.',
    highlights: ['Totalmente opcional para avanzar en el curso'],
  },
  {
    order: '04',
    id: 'antigravity',
    name: 'Programa Google Antigravity',
    requirementType: 'Gratuito',
    summary:
      'Es gratuito. Todas las instrucciones del curso se hacen directamente por Antigravity, así que no hay que saber nada de inteligencia artificial, nada de edición y nada de generar prompts.',
    highlights: [
      '100% gratuito para instalar y usar',
      'Sin saber de IA, sin edición manual y sin crear prompts',
    ],
  },
  {
    order: '05',
    id: 'google-ai-pro',
    name: 'Cuenta Google AI Pro',
    requirementType: 'Opcional',
    summary:
      'Opcional para quienes quieran más créditos y capacidad. Incluye también el plan Pro de Google Antigravity, más créditos en Google Flow, acceso ilimitado a Nano Banana y 5 TB de almacenamiento en Google Drive.',
    highlights: [
      'Incluye también el plan Pro de Google Antigravity',
      '1 mes con promo del primer mes (50% dto.): $39.500 COP en Colombia · ~$10 USD internacional',
      'Más créditos en Google Flow, acceso ilimitado a Nano Banana y 5 TB en Google Drive',
    ],
  },
  {
    order: '06',
    id: 'claude-ai',
    name: 'Cuenta de Claude AI (Claude Pro)',
    requirementType: 'Opcional',
    summary:
      'Opcional (no es obligatorio). Puedes usarlo gratis o contratar Claude Pro al precio más barato oficial actual según tu país.',
    highlights: [
      'Plan gratuito disponible para empezar sin pagar',
      'Valor más barato actual (con descuento anual ~17%): $17 USD/mes ($200 USD/año) · Mensual sin compromiso: $20 USD/mes',
    ],
  },
  {
    order: '07',
    id: 'other-tools',
    name: 'Todas las demás herramientas',
    requirementType: 'Modo gratuito',
    summary:
      'Cualquier otra herramienta o plataforma complementaria utilizada durante las clases se usará 100% en modo gratuito.',
    highlights: ['No necesitas pagar suscripciones adicionales en otras apps'],
  },
];

export const IA_COURSE_REQUIREMENTS: IaCourseRequirement[] = [
  {
    id: 'google',
    label: '01 · Obligatorio',
    title: 'Cuenta de Google (Nano Banana ilimitado + Google Flow)',
    detail:
      'Con Google tendrás acceso ilimitado a Nano Banana y muchos créditos en Google Flow, además de acceder a las descargas.',
  },
  {
    id: 'device',
    label: '02 · Obligatorio',
    title: 'Tu ordenador + Móvil (opcional)',
    detail:
      'Solo necesitas tu ordenador o laptop (no importa si es de baja capacidad). El móvil es completamente opcional.',
  },
  {
    id: 'software',
    label: '03 · Gratuito',
    title: 'Antigravity (gratis) + demás herramientas gratuitas',
    detail:
      'Antigravity es gratuito y las demás herramientas se usan en modo gratuito. Google AI Pro (5 TB Drive) y Claude AI son opcionales.',
  },
  {
    id: 'attitude',
    label: '04 · Todo por Antigravity',
    title: 'Cero experiencia en IA, edición o prompts',
    detail:
      'Todas las instrucciones se harán por Antigravity, así que no hay que saber nada de IA, nada de edición y nada de generar prompts.',
  },
];

export interface IaLesson {
  id: string;
  title: string;
  downloadUrl?: string;
}

export interface IaModule {
  id: string;
  numberLabel: string;
  title: string;
  isAvailableNow?: boolean;
  downloadUrl?: string;
  memberReleaseDate?: string;
  memberReleaseNote?: string;
  lessons: IaLesson[];
}

export const IA_CURRICULUM_MODULES: IaModule[] = [
  {
    id: 'modulo-01',
    numberLabel: 'MÓDULO 01',
    title: 'Módulo 01: Instalación de Antigravity y herramientas IA',
    isAvailableNow: true,
    downloadUrl: IA_MODULE_1_DOWNLOAD_URL,
    lessons: [
      {
        id: 'm1-l1',
        title: '1. Instalación paso a paso de Google Antigravity y configuración inicial.',
        downloadUrl: IA_MODULE_1_DOWNLOAD_URL,
      },
      {
        id: 'm1-l2',
        title: '2. Conexión y preparación de todas las herramientas IA (Google Flow, Kling y cuenta Google).',
        downloadUrl: IA_MODULE_1_DOWNLOAD_URL,
      },
      {
        id: 'm1-l3',
        title: '3. Primer flujo de trabajo práctico y optimización de audio/voz con IA.',
        downloadUrl: IA_MODULE_1_DOWNLOAD_URL,
      },
      {
        id: 'm1-l4',
        title: '4. Subtítulos dinámicos en tendencia y primeros clips generados.',
        downloadUrl: IA_MODULE_1_DOWNLOAD_URL,
      },
    ],
  },
  {
    id: 'modulo-02',
    numberLabel: 'MÓDULO 02',
    title: 'Módulo 02: Edición básica y flujo con el Agente IA',
    isAvailableNow: true,
    downloadUrl: IA_MODULE_2_DOWNLOAD_URL,
    lessons: [
      {
        id: 'm2-l5',
        title: '5. Edición básica ágil: cortes, ritmo, música y exportación sin complicaciones.',
        downloadUrl: IA_MODULE_2_DOWNLOAD_URL,
      },
      {
        id: 'm2-l6',
        title: '6. Estructura para usar el Agente IA y de texto a video con imágenes de referencia.',
        downloadUrl: IA_MODULE_2_DOWNLOAD_URL,
      },
    ],
  },
  {
    id: 'modulo-03',
    numberLabel: 'MÓDULO 03',
    title: 'Módulo 03: Motion Graphics — Personaje, storyboard y animación',
    isAvailableNow: false,
    memberReleaseNote:
      'En actualización continua para Antigravity, Google Flow y Kling. Se notificará por el canal de WhatsApp al publicarse.',
    lessons: [
      {
        id: 'm3-l1',
        title: '1. Creación y definición del personaje con IA.',
      },
      {
        id: 'm3-l2',
        title: '2. Armado del storyboard y planificación de escenas.',
      },
      {
        id: 'm3-l3',
        title:
          '3. Generación de los videos y escenas animadas con IA (incluyendo apoyos de voz y música con IA).',
      },
      {
        id: 'm3-l4',
        title: '4. Edición, ritmo y acabado final en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-04',
    numberLabel: 'MÓDULO 04',
    title: 'Módulo 04: Efectos visuales con videos (V2V Avanzado)',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm4-l1',
        title: '1. Prompts detallados y preparación de múltiples imágenes de referencia.',
      },
      {
        id: 'm4-l2',
        title: '2. Generación de efectos visuales avanzados sobre video (V2V) con IA.',
      },
      {
        id: 'm4-l3',
        title: '3. Refuerzo sonoro, musicalización y ajustes de audio y voz con IA.',
      },
      {
        id: 'm4-l4',
        title: '4. Edición e integración final de efectos en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-05',
    numberLabel: 'MÓDULO 05',
    title: 'Módulo 05: Montajes con videos',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm5-l1',
        title: '1. Selección de tomas y planificación del montaje.',
      },
      {
        id: 'm5-l2',
        title: '2. Construcción de escenas y combinación de videos con IA.',
      },
      {
        id: 'm5-l3',
        title: '3. Edición del montaje, ritmo y exportación en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-06',
    numberLabel: 'MÓDULO 06',
    title: 'Módulo 06: Transiciones con IA',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm6-l1',
        title: '1. Concepto de transición y preparación de clips de entrada y salida.',
      },
      {
        id: 'm6-l2',
        title: '2. Generación de transiciones con IA.',
      },
      {
        id: 'm6-l3',
        title: '3. Edición, ajuste de tiempos y remate sonoro en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-07',
    numberLabel: 'MÓDULO 07',
    title: 'Módulo 07: Publicidad de productos (Módulo complejo)',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm7-l1',
        title: '1. Estrategia visual del anuncio, creación de personaje y preparación del producto.',
      },
      {
        id: 'm7-l2',
        title: '2. Cambio de fondo y aplicación de Video a Video (V2V) con IA.',
      },
      {
        id: 'm7-l3',
        title: '3. Animación del producto e integración en escena.',
      },
      {
        id: 'm7-l4',
        title:
          '4. Voz comercial (creación, clonación o cambio de voz con IA) y música generada con IA.',
      },
      {
        id: 'm7-l5',
        title: '5. Subtítulos dinámicos y ajustes finos de audio/visual.',
      },
      {
        id: 'm7-l6',
        title: '6. Edición publicitaria completa, gancho, llamada a la acción y exportación.',
      },
    ],
  },
  {
    id: 'modulo-08',
    numberLabel: 'MÓDULO 08',
    title: 'Módulo 08: Storyboard y filtros con IA',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm8-l1',
        title: '1. Diseño de storyboard para la secuencia.',
      },
      {
        id: 'm8-l2',
        title: '2. Aplicación de filtros y generación de planos con IA.',
      },
      {
        id: 'm8-l3',
        title: '3. Edición y unificación visual en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-09',
    numberLabel: 'MÓDULO 09',
    title: 'Módulo 09: Avatar, consistencia de personajes y videos cinematográficos',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm9-l1',
        title: '1. Creación del avatar y definición del personaje consistente.',
      },
      {
        id: 'm9-l2',
        title: '2. Planificación de tomas y dirección visual con estilo cinematográfico.',
      },
      {
        id: 'm9-l3',
        title:
          '3. Generación de escenas manteniendo la consistencia del personaje en distintos planos.',
      },
      {
        id: 'm9-l4',
        title:
          '4. Voces o narración con IA y banda sonora cinematográfica generada con IA.',
      },
      {
        id: 'm9-l5',
        title: '5. Edición cinematográfica, ritmo, subtítulos y exportación en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-10',
    numberLabel: 'MÓDULO 10',
    title: 'Módulo 10: Herramientas de IA (extender videos, cambiar audios, diálogos y doblaje)',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm10-l1',
        title: '1. Extender videos y dar continuidad a planos con IA.',
      },
      {
        id: 'm10-l2',
        title: '2. Cambiar audios y generar música y ambientación con IA.',
      },
      {
        id: 'm10-l3',
        title:
          '3. Cambiar diálogos y voces (creación, clonación o cambio de voz) con IA.',
      },
      {
        id: 'm10-l4',
        title: '4. Doblar videos a otro idioma cuidando tono, intención y sincronía.',
      },
      {
        id: 'm10-l5',
        title: '5. Edición final, ajuste de subtítulos y exportación en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-11',
    numberLabel: 'MÓDULO 11',
    title: 'Módulo 11: Motion Graphics avanzado (gráficos, infografías y estilo After Effects)',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm11-l1',
        title: '1. Estructura de gráficos e infografías animadas con apoyo de IA.',
      },
      {
        id: 'm11-l2',
        title: '2. Animación, composición visual y movimiento avanzado.',
      },
      {
        id: 'm11-l3',
        title: '3. Locución, música y subtítulos dinámicos.',
      },
      {
        id: 'm11-l4',
        title: '4. Edición avanzada y acabado final en el editor de video.',
      },
    ],
  },
  {
    id: 'modulo-12',
    numberLabel: 'MÓDULO 12',
    title: 'Módulo 12: Dibujos animados cinematográficos',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'm12-l1',
        title: '1. Diseño de personajes y escenas de dibujo animado con enfoque cinematográfico.',
      },
      {
        id: 'm12-l2',
        title: '2. Generación y animación de secuencias con IA.',
      },
      {
        id: 'm12-l3',
        title: '3. Voces, efectos y música acorde a la historia.',
      },
      {
        id: 'm12-l4',
        title: '4. Edición final y exportación de la pieza animada.',
      },
    ],
  },
  {
    id: 'bonus-extra',
    numberLabel: 'BONUS EXTRA',
    title: 'Bonus Extra: Documentos, infografías, PDF y presentaciones con IA',
    isAvailableNow: false,
    memberReleaseNote: 'Las fechas de publicación se estarán anunciando por el canal de WhatsApp.',
    lessons: [
      {
        id: 'bonus-l1',
        title: '1. Creación de infografías a partir de textos, documentos y PDFs con IA.',
      },
      {
        id: 'bonus-l2',
        title: '2. Diseño de presentaciones visuales y documentos con IA.',
      },
      {
        id: 'bonus-l3',
        title: '3. Revisión y exportación del material final.',
      },
    ],
  },
];
