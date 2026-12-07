import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Megaphone,
  Palette,
  Search,
  PenTool,
  Rocket,
} from "lucide-react";
import plasticosMaryShot from "./assets/portfolio/plasticos-mary.webp";
import charlesJuarezShot from "./assets/portfolio/charles-juarez.webp";
import bobbysCanShot from "./assets/portfolio/bobbys-can.webp";
import aishaMasajesShot from "./assets/portfolio/aisha-masajes.webp";
import viaSafeShot from "./assets/portfolio/via-safe.webp";
import plasticosMaryMob from "./assets/portfolio/plasticos-mary-mob.webp";
import charlesJuarezMob from "./assets/portfolio/charles-juarez-mob.webp";
import bobbysCanMob from "./assets/portfolio/bobbys-can-mob.webp";
import aishaMasajesMob from "./assets/portfolio/aisha-masajes-mob.webp";
import viaSafeMob from "./assets/portfolio/via-safe-mob.webp";

/* ---------------------------------- Tipos --------------------------------- */

export type Accent = "turq" | "rojo" | "mix";

export interface Service {
  id: string;
  icon: LucideIcon;
  number: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  items: string[];
  deliverables: string[];
  stack: string[];
  accent: Accent;
}

export interface Project {
  name: string;
  url: string;
  domain: string;
  category: string;
  description: string;
  tags: string[];
  /** Captura real de la portada del sitio (guardada en el proyecto) */
  image: string;
  /** Captura real de la versión móvil */
  mobile?: string;
}

export interface Plan {
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  popular?: boolean;
  diagnosis?: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  duration: string;
  outputs: string[];
}

export interface Faq {
  question: string;
  answer: string;
}

/* -------------------------------- Servicios ------------------------------- */

export const services: Service[] = [
  {
    id: "programacion",
    icon: Code2,
    number: "01",
    title: "Programación",
    tagline: "Código que funciona",
    description:
      "Sitios web veloces, tiendas online y sistemas a medida, construidos con tecnologías modernas y buenas prácticas de desarrollo.",
    longDescription:
      "Desarrollamos sitios web y plataformas con código limpio, rápido y escalable. Desde una landing page que convierte hasta un e-commerce completo con pasarelas de pago chilenas: cada proyecto se construye pensando en rendimiento, seguridad y posicionamiento desde el primer día.",
    items: [
      "Desarrollo web y landing pages",
      "E-commerce con pasarela de pago",
      "Sistemas y plataformas a medida",
      "Mantenimiento y soporte continuo",
    ],
    deliverables: [
      "Sitio web publicado y funcional",
      "Panel de administración (según plan)",
      "Integración con WhatsApp y redes",
      "Formularios y captura de leads",
      "Google Analytics configurado",
      "SSL y velocidad optimizada",
    ],
    stack: ["React", "WordPress", "WooCommerce", "Shopify", "Node.js", "Webpay"],
    accent: "turq",
  },
  {
    id: "publicidad",
    icon: Megaphone,
    number: "02",
    title: "Publicidad",
    tagline: "Campañas que venden",
    description:
      "Estrategias de marketing digital para que tu marca llegue a las personas correctas, en el momento exacto y con presupuesto inteligente.",
    longDescription:
      "Diseñamos y ejecutamos campañas digitales que generan resultados medibles: más visitas, más consultas y más ventas. Gestionamos tu pauta en Google y Meta con presupuestos inteligentes, contenido que conecta y reportes claros, sin tecnicismos.",
    items: [
      "Google Ads y Meta Ads",
      "Gestión de redes sociales",
      "SEO y posicionamiento web",
      "Email marketing y automatización",
    ],
    deliverables: [
      "Campañas en Google Ads y Meta Ads",
      "Calendario de contenido mensual",
      "Diseño de piezas gráficas y video",
      "Community management diario",
      "Reportes de resultados claros",
      "Optimización continua de pauta",
    ],
    stack: ["Google Ads", "Meta Ads", "Instagram", "TikTok", "Email Marketing", "Analytics"],
    accent: "mix",
  },
  {
    id: "diseno",
    icon: Palette,
    number: "03",
    title: "Diseño",
    tagline: "Marcas memorables",
    description:
      "Identidades visuales y experiencias de usuario que hacen destacar tu negocio y generan confianza desde el primer clic.",
    longDescription:
      "Creamos identidades visuales que hacen que tu negocio se vea profesional y confiable desde el primer clic. Logotipos, paletas, tipografías y piezas gráficas coherentes que conectan con tu audiencia y te diferencian de la competencia.",
    items: [
      "Logotipo e identidad de marca",
      "Diseño UI/UX de interfaces",
      "Piezas gráficas para redes",
      "Fotografía y video de producto",
    ],
    deliverables: [
      "Logotipo y manual de marca",
      "Paleta de colores y tipografías",
      "Diseño UI/UX de tu sitio web",
      "Plantillas para redes sociales",
      "Piezas gráficas publicitarias",
      "Fotografía de producto",
    ],
    stack: ["Figma", "Illustrator", "Photoshop", "After Effects", "Lightroom"],
    accent: "rojo",
  },
];

/* -------------------------------- Portafolio ------------------------------ */

/* Los textos describen lo que realmente muestra cada sitio publicado. */
export const projects: Project[] = [
  {
    name: "Plásticos Mary",
    url: "https://plasticosmary.cl",
    domain: "plasticosmary.cl",
    category: "Catálogo y pedidos online",
    description:
      "Catálogo en línea para un distribuidor de empaques y desechables: buscador de productos, categorías de plástico, plumavit, cartón, aluminio y papelería, precios por unidad y ofertas del mes.",
    tags: ["Catálogo", "Pedidos online", "SEO"],
    image: plasticosMaryShot,
    mobile: plasticosMaryMob,
  },
  {
    name: "Charles Juárez",
    url: "https://www.charlesjuarez.cl",
    domain: "charlesjuarez.cl",
    category: "Sitio corporativo · Maquinaria",
    description:
      "Sitio corporativo para una empresa de arriendo de grúas pluma y maquinaria pesada de la Región de Coquimbo, fundada en 2001: áreas de maestranza, transporte y arriendo, galería de trabajos y contacto directo.",
    tags: ["Corporativo", "Galería", "Contacto"],
    image: charlesJuarezShot,
    mobile: charlesJuarezMob,
  },
  {
    name: "Bobby's Can",
    url: "https://www.bobbyscan.com",
    domain: "bobbyscan.com",
    category: "Tienda online · Mascotas",
    description:
      "Tienda en línea para una tienda especializada de mascotas de Coquimbo: alimentos, snacks, accesorios e higiene para perros y gatos, promociones del mes y carrito de compras.",
    tags: ["E-commerce", "Carrito", "Promociones"],
    image: bobbysCanShot,
    mobile: bobbysCanMob,
  },
  {
    name: "Aisha Masajes",
    url: "https://masajesaisha.readdy.co",
    domain: "masajesaisha.readdy.co",
    category: "Sitio de servicios · Bienestar",
    description:
      "Centro de masajes terapéuticos y relajantes en Santiago: catálogo de tratamientos con precios, paquetes especiales, atención a domicilio y reserva de horas en línea.",
    tags: ["Reservas", "Servicios", "Precios"],
    image: aishaMasajesShot,
    mobile: aishaMasajesMob,
  },
  {
    name: "Vía Safe",
    url: "https://via-safe.com",
    domain: "via-safe.com",
    category: "Plataforma digital · Automotriz",
    description:
      "Documentos vehiculares digitales para fiscalización en Chile: un llavero NFC con código QR que muestra al instante el permiso de circulación, SOAP, revisión técnica y padrón, sin apps ni contraseñas.",
    tags: ["NFC / QR", "Suscripción", "Landing"],
    image: viaSafeShot,
    mobile: viaSafeMob,
  },
];

/* ---------------------------------- Planes -------------------------------- */

export const webPlans: Plan[] = [
  {
    name: "Landing Express",
    price: "$249.990",
    period: "pago único",
    tagline: "Ideal para emprendimientos, promociones y campañas puntuales.",
    features: [
      "1 página de alto impacto",
      "Diseño responsive a medida",
      "Formulario + botón de WhatsApp",
      "SEO básico en Google",
      "Dominio .cl y hosting 1 año",
      "Entrega en 10 días hábiles",
    ],
  },
  {
    name: "Web Profesional",
    price: "$549.990",
    period: "pago único",
    tagline: "La solución completa para pymes que quieren vender más.",
    popular: true,
    features: [
      "Hasta 6 secciones o páginas",
      "Panel de administración (CMS)",
      "Blog y noticias integradas",
      "SEO avanzado + Google Analytics",
      "Integración con redes y Google Maps",
      "Dominio y hosting 1 año incluidos",
      "3 meses de soporte prioritario",
    ],
  },
  {
    name: "Tienda Online",
    price: "$999.990",
    period: "pago único",
    tagline: "Tu e-commerce completo, listo para vender 24/7.",
    features: [
      "Catálogo ilimitado de productos",
      "Carrito y checkout optimizado",
      "Webpay, transferencia y contra entrega",
      "Gestión de stock automatizada",
      "Capacitación personal o conferencia de video",
      "6 meses de soporte prioritario",
    ],
  },
];

export const redesignPlan: Plan = {
  name: "Rediseño Web",
  price: "$299.990",
  period: "pago único",
  tagline:
    "Tu sitio actual con la cara que tu negocio merece hoy, sin perder lo que ya construiste.",
  features: [
    "Rediseño completo de tu sitio actual",
    "Conservamos tu contenido y logotipo",
    "Diseño responsive moderno (móvil primero)",
    "Optimización de velocidad de carga",
    "Redirecciones 301 para cuidar tu SEO",
    "Migración de dominio y correos sin cortes",
    "Capacitación personal o conferencia de video",
    "2 meses de soporte prioritario",
  ],
  diagnosis: [
    "Auditoría de velocidad y rendimiento",
    "Revisión de SEO y posicionamiento actual",
    "Análisis de diseño y experiencia de usuario",
    "Informe con oportunidades de mejora",
  ],
};

export const marketingPlans: Plan[] = [
  {
    name: "Impulso",
    price: "$249.990",
    period: "por mes",
    tagline: "Para partir fuerte en redes sociales sin desviar tu tiempo.",
    features: [
      "Gestión de 2 redes sociales",
      "12 publicaciones al mes",
      "Community management",
      "Diseño de piezas gráficas",
      "Informe mensual de resultados",
    ],
  },
  {
    name: "Crecimiento",
    price: "$449.990",
    period: "por mes",
    tagline: "El equilibrio perfecto entre contenido orgánico y pauta pagada.",
    popular: true,
    features: [
      "4 redes sociales gestionadas",
      "20 publicaciones + 4 reels al mes",
      "Pauta en Meta y Google Ads gestionada",
      "Estrategia de contenido mensual",
      "1 campaña de email marketing",
      "Reunión e informe mensual",
    ],
  },
  {
    name: "Dominación 360°",
    price: "$799.990",
    period: "por mes",
    tagline: "Estrategia integral para dominar tu mercado digital.",
    features: [
      "Estrategia digital 360°",
      "SEO mensual de posicionamiento",
      "Producción audiovisual mensual",
      "Pauta avanzada multiplataforma",
      "Landing pages para campañas",
      "Gestión de reputación online",
    ],
  },
];

/* --------------------------------- Proceso -------------------------------- */

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Descubrimiento",
    description:
      "Reunión gratuita para entender tu negocio, tus objetivos y a tu competencia.",
    icon: Search,
    duration: "1 reunión · 45 min",
    outputs: [
      "Definición de objetivos y público",
      "Análisis de la competencia",
      "Alcance y propuesta cerrada",
    ],
  },
  {
    number: "02",
    title: "Diseño",
    description:
      "Wireframes y propuesta visual con la identidad de tu marca, revisadas contigo.",
    icon: PenTool,
    duration: "3 a 7 días",
    outputs: [
      "Wireframes de estructura",
      "Propuesta visual de tu marca",
      "Rondas de revisión incluidas",
    ],
  },
  {
    number: "03",
    title: "Desarrollo",
    description:
      "Programación, pruebas en dispositivos reales y ajustes según tu feedback.",
    icon: Code2,
    duration: "1 a 4 semanas",
    outputs: [
      "Sitio programado y funcional",
      "Pruebas en móvil, tablet y desktop",
      "Integraciones y formularios",
    ],
  },
  {
    number: "04",
    title: "Lanzamiento",
    description:
      "Publicación, indexación en Google, capacitación y soporte post-venta.",
    icon: Rocket,
    duration: "1 día",
    outputs: [
      "Publicación y configuración DNS",
      "Indexación en Google",
      "Capacitación y entrega de accesos",
    ],
  },
];

/* ----------------------------------- FAQ ---------------------------------- */

export const faqs: Faq[] = [
  {
    question: "¿Cuánto demora un proyecto web?",
    answer:
      "Una landing page está lista en unos 10 días hábiles, un sitio profesional demora entre 3 y 4 semanas, y una tienda online entre 4 y 6 semanas. Siempre con hitos visibles y avance semanal para que sepas exactamente en qué va tu proyecto.",
  },
  {
    question: "¿El precio incluye dominio y hosting?",
    answer:
      "Sí. Todos los planes de desarrollo web incluyen dominio .cl y hosting por 1 año, además del soporte según el plan elegido. Sin costos escondidos ni sorpresas al final.",
  },
  {
    question: "¿Puedo pagar en cuotas?",
    answer:
      "Claro. Trabajamos con 50% al iniciar y 50% contra entrega. En tiendas online y proyectos mayores ofrecemos hasta 3 pagos sin interés durante el desarrollo.",
  },
  {
    question: "¿Trabajan solo en la Región de Coquimbo?",
    answer:
      "No, somos 100% remotos. Nuestra base está en la Región de Coquimbo, pero trabajamos con clientes de Arica a Punta Arenas, y también con marcas chilenas en el extranjero. Todas las reuniones son por videollamada o WhatsApp.",
  },
  {
    question: "¿Qué pasa después del lanzamiento?",
    answer:
      "Todos los planes incluyen soporte post-venta. Después puedes continuar con un plan de mantenimiento mensual o sumar marketing digital para seguir creciendo con nosotros.",
  },
];

/* ---------------------------------- Stats --------------------------------- */

export const heroStats = [
  { value: "+40", label: "Proyectos entregados" },
  { value: "3 en 1", label: "Servicios en una agencia" },
  { value: "10 días", label: "Entrega promedio" },
  { value: "24 hrs", label: "Tiempo de respuesta" },
];

export const marqueeItems = [
  "Programación",
  "Publicidad",
  "Diseño Web",
  "Branding",
  "E-commerce",
  "SEO",
  "Google Ads",
  "UI/UX",
];
