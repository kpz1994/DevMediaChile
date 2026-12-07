import {
  marketingPlans,
  processSteps,
  projects,
  redesignPlan,
  webPlans,
  type Plan,
} from "../../data";

export interface BotReply {
  /** Texto con soporte para **negritas**, saltos de línea y [[ruta|enlaces]] */
  text: string;
  /** Respuestas rápidas sugeridas */
  chips?: string[];
}

interface Intent {
  id: string;
  keywords: string[];
  reply: BotReply;
}

const WHATSAPP = "https://wa.me/56966952909";

/* ------------------------------ Utilidades ------------------------------ */

/** Normaliza el texto: minúsculas y sin acentos */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Convierte una palabra clave en un patrón que respeta los límites de palabra:
 * - Siempre debe empezar al inicio de una palabra ("app" no calza con "whatsapp").
 * - Las palabras cortas exigen coincidencia exacta ("ui" no calza con "quiero").
 * - Las palabras de 5 o más letras aceptan terminaciones ("precio" → "precios").
 */
function toPattern(keyword: string): RegExp {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lastWord = keyword.slice(keyword.lastIndexOf(" ") + 1);
  const tail = lastWord.length >= 5 ? "" : "(?![a-z0-9])";
  return new RegExp(`(?:^|[^a-z0-9])${escaped}${tail}`);
}

const bullets = (items: string[]) =>
  items.map((item) => `• ${item}`).join("\n");

/* -------- Textos generados desde los mismos datos que usa el sitio -------- */
/* Así los precios y proyectos del asistente nunca se desalinean de la web.   */

const planDetail = (plan: Plan) =>
  `El plan **${plan.name}** cuesta ${plan.price} +IVA (${plan.period}) e incluye:\n\n${bullets(plan.features)}`;

const findPlan = (name: string) =>
  webPlans.find((plan) => plan.name === name) ?? webPlans[0];

const landingPlan = findPlan("Landing Express");
const storePlan = findPlan("Tienda Online");

const priceList = [...webPlans, redesignPlan]
  .map((plan) => `• **${plan.name}** — ${plan.price} (${plan.period})`)
  .join("\n");

const marketingList = marketingPlans
  .map((plan) => `• **${plan.name}** — ${plan.price}/mes · ${plan.features[0]}`)
  .join("\n");

const projectList = projects
  .map((project) => `• **${project.name}** — ${project.category}`)
  .join("\n");

const stepList = processSteps
  .map((step, index) => `${index + 1}. **${step.title}** — ${step.duration}`)
  .join("\n");

/* -------------------------------- Intenciones ----------------------------- */
/* El orden define la prioridad: lo específico primero, el saludo al final.   */

const intents: Intent[] = [
  {
    id: "landing",
    keywords: ["landing", "pagina de aterrizaje", "una sola pagina"],
    reply: {
      text: `${planDetail(landingPlan)}\n\n¿La cotizamos? [[/contacto|Cotizar ahora]]`,
      chips: ["Ver todos los planes", "Contacto"],
    },
  },
  {
    id: "tienda",
    keywords: [
      "tienda",
      "ecommerce",
      "e-commerce",
      "webpay",
      "catalogo",
      "vender online",
      "vender en linea",
      "vender por internet",
    ],
    reply: {
      text: `${planDetail(storePlan)}\n\nPlazo estimado: 4 a 6 semanas.\n\n[[/contacto|Cotizar tienda online]]`,
      chips: ["Ver todos los planes", "Proceso de trabajo"],
    },
  },
  {
    id: "rediseno",
    keywords: [
      "redisen",
      "moderniz",
      "renovar",
      "actualizar mi",
      "mejorar mi sitio",
      "mejorar mi pagina",
      "mi sitio esta viejo",
    ],
    reply: {
      text: `${planDetail(redesignPlan)}\n\nAntes de cotizar revisamos tu sitio actual **sin costo**.\n\n[[/planes|Ver detalles]] · [[/contacto|Solicitar rediseño]]`,
      chips: ["Ver todos los planes", "Contacto"],
    },
  },
  {
    id: "marketing",
    keywords: [
      "marketing",
      "publicidad",
      "publicitar",
      "ads",
      "pauta",
      "instagram",
      "facebook",
      "tiktok",
      "redes",
      "community",
      "seo",
      "anuncio",
      "campana",
      "seguidores",
      "posicionamiento",
      "posicionar",
    ],
    reply: {
      text: `Planes de **Marketing y Publicidad** (mensuales, +IVA):\n\n${marketingList}\n\nEl presupuesto de pauta publicitaria se paga aparte.\n\n[[/planes|Ver planes de marketing]]`,
      chips: ["Contacto", "Servicios"],
    },
  },
  {
    id: "precios",
    keywords: [
      "precio",
      "plan",
      "planes",
      "cuanto cuesta",
      "cuanto vale",
      "cuanto sale",
      "cuanto cobran",
      "cuanto es",
      "valor",
      "costo",
      "cotiz",
      "presupuesto",
      "tarifa",
      "iva",
      "barato",
      "economico",
    ],
    reply: {
      text: `Nuestros planes (precios en CLP +IVA):\n\n${priceList}\n• **Marketing** — desde ${marketingPlans[0].price} por mes\n\nLos planes web incluyen dominio .cl y hosting el primer año.\n\n[[/planes|Ver planes y precios]]`,
      chips: ["Tienda Online", "Rediseño Web", "Marketing", "Contacto"],
    },
  },
  {
    id: "servicios",
    keywords: [
      "servicio",
      "programacion",
      "programar",
      "desarrollo",
      "desarrollar",
      "sitio web",
      "pagina web",
      "paginas web",
      "web",
      "app",
      "apps",
      "aplicacion",
      "sistema",
      "software",
      "disen",
      "branding",
      "logo",
      "logos",
      "logotipo",
      "marca",
      "identidad",
      "ui",
      "ux",
      "que hacen",
      "que ofrecen",
    ],
    reply: {
      text: "Somos una agencia **3 en 1**:\n\n• **Programación** — sitios web, tiendas online y sistemas a medida\n• **Publicidad** — Google Ads, Meta Ads, SEO y redes sociales\n• **Diseño** — branding, logotipos, UI/UX y piezas gráficas\n\nTodo con un solo equipo responsable.\n\n[[/servicios|Explorar servicios]]",
      chips: ["Precios", "Portafolio", "Contacto"],
    },
  },
  {
    id: "portafolio",
    keywords: [
      "portafolio",
      "portfolio",
      "ejemplo",
      "proyectos",
      "trabajos",
      "casos",
      "clientes",
      "han hecho",
      "plasticos mary",
      "mary",
      "grua",
      "gruas",
      "juarez",
      "bobby",
      "mascota",
    ],
    reply: {
      text: `Proyectos reales que ya están en línea:\n\n${projectList}\n\n[[/portafolio|Ver portafolio completo]]`,
      chips: ["Servicios", "Precios", "Contacto"],
    },
  },
  {
    id: "proceso",
    keywords: [
      "proceso",
      "como trabajan",
      "como funciona",
      "metodologia",
      "etapa",
      "pasos",
      "demora",
      "tarda",
      "tiempo",
      "plazo",
      "entrega",
    ],
    reply: {
      text: `Trabajamos en **${processSteps.length} pasos** claros:\n\n${stepList}\n\nUna landing está lista en unos 10 días hábiles, un sitio profesional en 3 a 4 semanas y una tienda online en 4 a 6 semanas.\n\n[[/proceso|Ver proceso detallado]]`,
      chips: ["Precios", "Contacto"],
    },
  },
  {
    id: "tecnologias",
    keywords: [
      "tecnologia",
      "stack",
      "react",
      "node",
      "nodejs",
      "python",
      "wordpress",
      "shopify",
      "woocommerce",
      "laravel",
      "vue",
      "next",
      "nextjs",
      "typescript",
      "javascript",
      "php",
      "mysql",
      "postgres",
      "mongo",
      "firebase",
      "docker",
      "aws",
      "figma",
      "tailwind",
      "herramientas",
      "lenguaje",
    ],
    reply: {
      text: "Dominamos un stack completo:\n\n• **Frontend:** React, Vue.js, Next.js, TypeScript, Tailwind CSS\n• **Backend:** Node.js, Python, PHP, Laravel\n• **E-commerce:** WordPress, WooCommerce, Shopify\n• **Datos:** MySQL, PostgreSQL, MongoDB, Firebase\n• **Infraestructura:** Docker, Git, AWS\n• **Diseño y Ads:** Figma, Google Ads, Meta Ads\n\nElegimos la herramienta correcta para cada proyecto.",
      chips: ["Servicios", "Precios"],
    },
  },
  {
    id: "ubicacion",
    keywords: [
      "ubicacion",
      "ubicados",
      "direccion",
      "donde estan",
      "donde quedan",
      "donde se ubican",
      "donde trabajan",
      "de donde son",
      "santiago",
      "coquimbo",
      "serena",
      "region",
      "remoto",
      "ciudad",
      "oficina",
      "presencial",
    ],
    reply: {
      text: "Nuestra base está en la **Región de Coquimbo, Chile**, y trabajamos **100% remoto** con clientes de Arica a Punta Arenas. Las reuniones son por videollamada o WhatsApp.",
      chips: ["Contacto", "Precios"],
    },
  },
  {
    id: "hosting",
    keywords: [
      "dominio",
      "hosting",
      "alojamiento",
      "ssl",
      "certificado",
      "mantenimiento",
      "mantencion",
      "soporte",
      "correo corporativo",
      "correos corporativos",
    ],
    reply: {
      text: "Sí: todos los planes de desarrollo web incluyen **dominio .cl y hosting por 1 año**, además de soporte según el plan. El rediseño incluye migración sin cortes. Sin costos escondidos.",
      chips: ["Ver todos los planes", "Contacto"],
    },
  },
  {
    id: "pagos",
    keywords: [
      "pago",
      "pagos",
      "pagar",
      "cuotas",
      "transferencia",
      "factura",
      "boleta",
      "abono",
      "tarjeta",
    ],
    reply: {
      text: "Trabajamos con **50% al iniciar y 50% contra entrega**. En tiendas online y proyectos mayores hay hasta **3 pagos sin interés**.\n\nLos valores son en pesos chilenos **+IVA (19%)**, con boleta o factura electrónica.",
      chips: ["Ver todos los planes", "Contacto"],
    },
  },
  {
    id: "bot",
    keywords: [
      "eres un robot",
      "eres una ia",
      "eres real",
      "eres humano",
      "eres una persona",
      "quien eres",
      "que eres",
      "inteligencia artificial",
      "robot",
      "bot",
    ],
    reply: {
      text: `Soy **Dev IA**, el asistente virtual de Dev Media Chile. Respondo de forma automática las consultas más frecuentes sobre servicios, precios y plazos. Para algo más específico, el equipo te atiende por [[${WHATSAPP}|WhatsApp]].`,
      chips: ["Precios", "Servicios", "Contacto"],
    },
  },
  {
    id: "carrito",
    keywords: [
      "carrito",
      "comprar",
      "compra",
      "pedido",
      "pedidos",
      "encargar",
      "como contrato",
    ],
    reply: {
      text: "Puedes armar tu pedido desde la web:\n\n1. Agrega al carrito los planes que necesites y los servicios que quieras cotizar.\n2. Revisa el total con IVA.\n3. Envía el pedido por WhatsApp en un clic.\n\nTu carrito queda guardado en este navegador aunque cierres la página.\n\n[[/planes|Ir a planes y carrito]]",
      chips: ["Ver todos los planes", "Contacto"],
    },
  },
  {
    id: "contacto",
    keywords: [
      "contact",
      "whatsapp",
      "wsp",
      "telefono",
      "celular",
      "numero",
      "mail",
      "email",
      "correo",
      "llamar",
      "llamada",
      "escribir",
      "hablar",
      "asesor",
      "humano",
      "persona",
      "agendar",
      "reunion",
      "contratar",
      "empezar",
      "comenzar",
      "tengo un proyecto",
      "mi proyecto",
    ],
    reply: {
      text: `Puedes contactarnos así:\n\n• **WhatsApp / Teléfono:** +56 9 6695 2909 — [[${WHATSAPP}|Abrir WhatsApp]]\n• **Email:** creacioneswebcarlos@gmail.com\n• **Formulario de cotización por correo:** [[/contacto|Ir a contacto]]\n\nRespondemos en menos de 24 horas.`,
      chips: ["Precios", "Servicios"],
    },
  },
  {
    id: "quienes",
    keywords: [
      "quienes",
      "empresa",
      "dev media",
      "agencia",
      "ustedes",
      "historia",
      "equipo",
    ],
    reply: {
      text: "Somos **Dev Media Chile**, una agencia digital de la Región de Coquimbo que une programación, publicidad y diseño en un solo equipo. Trabajamos 100% remoto con clientes de todo Chile.",
      chips: ["Portafolio", "Servicios"],
    },
  },
  {
    id: "gracias",
    keywords: [
      "gracias",
      "genial",
      "perfecto",
      "excelente",
      "buenisimo",
      "me sirve",
      "ayudaste",
      "de ayuda",
      "listo",
      "vale",
      "dale",
      "ok",
      "okey",
    ],
    reply: {
      text: `¡De nada! Si tienes otra consulta sobre servicios, precios o plazos, aquí estaré. También puedes escribirle al equipo por [[${WHATSAPP}|WhatsApp]].`,
      chips: ["Precios", "Contacto"],
    },
  },
  {
    id: "despedida",
    keywords: [
      "chao",
      "chau",
      "adios",
      "hasta luego",
      "hasta pronto",
      "nos vemos",
      "bye",
    ],
    reply: {
      text: "¡Hasta pronto! Cuando quieras retomar tu proyecto, estaré aquí para ayudarte.\n\n[[/contacto|Cotizar proyecto]]",
    },
  },
  {
    id: "saludo",
    keywords: [
      "hola",
      "holaa",
      "holi",
      "ola",
      "buenas",
      "buenos dias",
      "buen dia",
      "hey",
      "que tal",
      "saludos",
      "ayuda",
      "info",
      "informacion",
      "menu",
    ],
    reply: {
      text: "¡Hola! Soy **Dev IA**, el asistente virtual de Dev Media Chile. Puedo ayudarte con:\n\n• Servicios y qué incluye cada uno\n• Planes y precios (+IVA)\n• Portafolio y proyectos reales\n• Plazos y proceso de trabajo\n• Contacto y WhatsApp\n\n¿Qué necesitas saber?",
      chips: ["Ver planes", "Servicios", "Portafolio", "Contacto"],
    },
  },
];

const compiledIntents = intents.map((intent) => ({
  id: intent.id,
  reply: intent.reply,
  patterns: intent.keywords.map(toPattern),
}));

const FALLBACK: BotReply = {
  text: `No tengo esa información exacta, pero puedo ayudarte con:\n\n• Servicios y qué incluye cada uno\n• Planes y precios (+IVA)\n• Portafolio y proyectos reales\n• Plazos y proceso de trabajo\n• Contacto y WhatsApp\n\nTambién puedes escribirle al equipo: [[${WHATSAPP}|WhatsApp directo]].`,
  chips: ["Precios", "Servicios", "Contacto"],
};

/** Identifica la intención del mensaje (útil para pruebas) */
export function matchIntent(message: string): string {
  const normalized = normalize(message);
  const found = compiledIntents.find((intent) =>
    intent.patterns.some((pattern) => pattern.test(normalized))
  );
  return found?.id ?? "fallback";
}

/** Busca la mejor respuesta según el mensaje del usuario */
export function getBotReply(message: string): BotReply {
  const id = matchIntent(message);
  return compiledIntents.find((intent) => intent.id === id)?.reply ?? FALLBACK;
}

export const WELCOME_REPLY: BotReply = {
  text: "¡Hola! Soy **Dev IA**, el asistente virtual de Dev Media Chile. Puedo ayudarte con servicios, planes y precios, portafolio, plazos y contacto. ¿Qué necesitas saber?",
  chips: ["Ver planes", "Servicios", "Portafolio", "Contacto"],
};
