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
    title: 'Qué necesitas para empezar',
    detail:
      'Solo un ordenador o laptop (no importa que sea de baja capacidad) y un teléfono o tablet. Todo funciona automatizado con Google Antigravity, sin prompts y sin experiencia previa.',
  },
] as const;

export const IA_NO_PRO_EDITOR_NOTICE =
  'Todo automatizado con Google Antigravity: sin prompts complicados, sin pensar mucho y aunque no tengas experiencia previa';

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
    title: 'Diseño Web y Gestión de Datos Automatizada',
    detail: 'Sitios web modernos, bases de datos conectadas y flujos sin escribir código ni prompts complejos.',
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

export const IA_COURSE_REQUIREMENTS: IaCourseRequirement[] = [
  {
    id: 'device',
    label: 'Computador o Laptop',
    title: 'Un ordenador o laptop (no importa que sea de baja capacidad)',
    detail: 'Trabajamos en la nube y con Google Antigravity, así que no necesitas un equipo costoso ni tarjeta gráfica.',
  },
  {
    id: 'software',
    label: 'Teléfono o Tablet',
    title: 'Un teléfono o tablet',
    detail:
      'Úsalo para grabar tomas rápidas, revisar tus reels, publicar en redes o avanzar desde cualquier lugar.',
  },
  {
    id: 'google',
    label: 'Cuenta de Google',
    title: 'Tu cuenta de Google',
    detail: 'Con ella accedes a Google Antigravity, Google Flow, Kling y las descargas de los módulos.',
  },
  {
    id: 'attitude',
    label: 'Sin Experiencia',
    title: 'No necesitas experiencia ni saber hacer prompts',
    detail: 'Todo el flujo es guiado y automatizado: sin prompts complejos y sin pensar de más.',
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
