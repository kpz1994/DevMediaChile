import {
  marketingPlans,
  redesignPlan,
  services,
  webPlans,
  type Plan,
} from "../data";

/* ------------------------------- Catálogo -------------------------------- */

export type ProductKind = "web" | "rediseño" | "marketing";

/** Plan con precio fijo que se puede agregar al carrito */
export interface CartProduct {
  id: string;
  plan: Plan;
  kind: ProductKind;
  /** Valor unitario sin IVA, en pesos chilenos */
  unitPrice: number;
  maxQty: number;
}

/** Servicio sin precio fijo: se agrega al carrito para cotizarlo */
export interface QuoteService {
  id: string;
  name: string;
  /** Servicio al que pertenece: Programación, Publicidad o Diseño */
  pillar: string;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Identificador estable de un plan a partir de su nombre */
export const productId = (planName: string) => slug(planName);

/** Identificador estable de un servicio a cotizar */
export const quoteId = (serviceId: string, itemName: string) =>
  `${serviceId}:${slug(itemName)}`;

const toProduct = (plan: Plan, kind: ProductKind): CartProduct => ({
  id: productId(plan.name),
  plan,
  kind,
  unitPrice: Number(plan.price.replace(/[^0-9]/g, "")) || 0,
  // Los planes mensuales se contratan por meses; los únicos, por proyecto
  maxQty: plan.period === "por mes" ? 12 : 5,
});

export const products: CartProduct[] = [
  ...webPlans.map((plan) => toProduct(plan, "web")),
  toProduct(redesignPlan, "rediseño"),
  ...marketingPlans.map((plan) => toProduct(plan, "marketing")),
];

export const quoteServices: QuoteService[] = services.flatMap((service) =>
  service.items.map((name) => ({
    id: quoteId(service.id, name),
    name,
    pillar: service.title,
  })),
);

export const getProduct = (id: string) =>
  products.find((product) => product.id === id);

export const getQuote = (id: string) =>
  quoteServices.find((quote) => quote.id === id);

/* ------------------------------- Carrito --------------------------------- */

export interface CartPlanLine {
  id: string;
  qty: number;
}

export interface CartData {
  plans: CartPlanLine[];
  quotes: string[];
}

export const EMPTY_CART: CartData = { plans: [], quotes: [] };

/**
 * Valida lo leído del almacenamiento del navegador: descarta cualquier plan o
 * servicio que ya no exista y mantiene las cantidades dentro de lo permitido.
 */
export function sanitizeCart(raw: unknown): CartData {
  if (!raw || typeof raw !== "object") return EMPTY_CART;
  const source = raw as { plans?: unknown; quotes?: unknown };

  const plans: CartPlanLine[] = [];
  if (Array.isArray(source.plans)) {
    for (const entry of source.plans) {
      if (!entry || typeof entry !== "object") continue;
      const { id, qty } = entry as { id?: unknown; qty?: unknown };
      const product = typeof id === "string" ? getProduct(id) : undefined;
      if (!product || plans.some((line) => line.id === product.id)) continue;
      const amount = Math.floor(Number(qty));
      if (!Number.isFinite(amount) || amount < 1) continue;
      plans.push({ id: product.id, qty: Math.min(amount, product.maxQty) });
    }
  }

  const quotes: string[] = [];
  if (Array.isArray(source.quotes)) {
    for (const id of source.quotes) {
      if (typeof id === "string" && getQuote(id) && !quotes.includes(id)) {
        quotes.push(id);
      }
    }
  }

  return { plans, quotes };
}

/* -------------------------------- Cálculos ------------------------------- */

export const IVA_PORCENTAJE = 19;

/** Totales netos de los planes con precio (los servicios a cotizar no suman) */
export function computeTotals(data: CartData) {
  const subtotal = data.plans.reduce((sum, line) => {
    const product = getProduct(line.id);
    return sum + (product ? product.unitPrice * line.qty : 0);
  }, 0);
  // Con enteros: el redondeo al peso más cercano no depende de decimales flotantes
  const iva = Math.round((subtotal * IVA_PORCENTAJE) / 100);
  return { subtotal, iva, total: subtotal + iva };
}

/** Formato chileno: $1.546.952 */
export function formatCLP(value: number): string {
  return `$${Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

/* --------------------------- Envío del pedido ---------------------------- */

export interface OrderDetails {
  name: string;
  contact: string;
  notes: string;
}

/** Texto del pedido que se abre en WhatsApp */
export function buildOrderMessage(
  data: CartData,
  details: OrderDetails
): string {
  const { subtotal, iva, total } = computeTotals(data);
  const lines: string[] = [
    "Hola Dev Media Chile, quiero hacer un pedido:",
    "",
    `• Nombre: ${details.name.trim()}`,
  ];
  if (details.contact.trim()) {
    lines.push(`• Contacto: ${details.contact.trim()}`);
  }
  lines.push("");

  if (data.plans.length > 0) {
    lines.push("PLANES");
    for (const line of data.plans) {
      const product = getProduct(line.id);
      if (!product) continue;
      const unit = product.plan.period === "por mes" ? "/mes" : "c/u";
      lines.push(
        `• ${line.qty} × ${product.plan.name} (${unit} ${formatCLP(
          product.unitPrice
        )} +IVA) = ${formatCLP(product.unitPrice * line.qty)}`
      );
    }
    lines.push(
      "",
      `Subtotal: ${formatCLP(subtotal)}`,
      `IVA (19%): ${formatCLP(iva)}`,
      `Total +IVA: ${formatCLP(total)}`,
      ""
    );
  }

  if (data.quotes.length > 0) {
    lines.push("SERVICIOS A COTIZAR");
    for (const id of data.quotes) {
      const quote = getQuote(id);
      if (quote) lines.push(`• ${quote.name} (${quote.pillar})`);
    }
    lines.push("");
  }

  if (details.notes.trim()) {
    lines.push(`Comentarios: ${details.notes.trim()}`);
  }

  return lines.join("\n").trimEnd();
}

export const WHATSAPP_NUMBER = "56966952909";

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;
