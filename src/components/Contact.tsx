import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { useCart } from "../cart/CartContext";
import {
  computeTotals,
  formatCLP,
  getProduct,
  getQuote,
  type CartData,
} from "../cart/catalog";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const CONTACT_EMAIL = "creacioneswebcarlos@gmail.com";
const WHATSAPP_URL = "https://wa.me/56966952909";

/** El sitio es estático: FormSubmit recibe el formulario y lo reenvía al correo */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type SendStatus = "idle" | "sending" | "sent" | "error";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Phone,
    label: "Teléfono / WhatsApp",
    value: "+56 9 6695 2909",
    href: "tel:+56966952909",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Región de Coquimbo · Remotos en todo Chile",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun a Sáb · 9:00 a 19:00 hrs",
    href: undefined,
  },
];

const serviceOptions = [
  "Desarrollo web",
  "Tienda online / E-commerce",
  "Rediseño de sitio web",
  "Publicidad y marketing digital",
  "Diseño y branding",
  "Otro",
];

const budgetOptions = [
  "Aún no lo defino",
  "Menos de $300.000",
  "$300.000 a $700.000",
  "$700.000 a $1.500.000",
  "Más de $1.500.000",
];

const socials = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: MessageCircle, label: "WhatsApp", href: WHATSAPP_URL },
];

const fieldClass =
  "w-full rounded-xl border border-line bg-ink px-4 py-3.5 text-sm text-mist placeholder:text-muted/60 outline-none transition-colors focus:border-turq focus:ring-1 focus:ring-turq";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted";

/** Resumen del carrito para adjuntarlo a la cotización */
function cartSummaryLines(data: CartData): string[] {
  const lines: string[] = [];
  for (const line of data.plans) {
    const product = getProduct(line.id);
    if (product) {
      lines.push(
        `${line.qty} × ${product.plan.name} (${
          product.plan.period === "por mes" ? "por mes" : "pago único"
        })`
      );
    }
  }
  if (data.plans.length > 0) {
    lines.push(`Total referencial con IVA: ${formatCLP(computeTotals(data).total)}`);
  }
  for (const id of data.quotes) {
    const quote = getQuote(id);
    if (quote) lines.push(`${quote.name} (${quote.pillar}) — a cotizar`);
  }
  return lines;
}

export function Contact() {
  const { data: cartData } = useCart();
  const [status, setStatus] = useState<SendStatus>("idle");
  const [whatsappLink, setWhatsappLink] = useState(WHATSAPP_URL);
  const cart = cartSummaryLines(cartData);

  /**
   * La cotización se envía por correo (FormSubmit) y queda un enlace a
   * WhatsApp con los mismos datos, por si el visitante prefiere el chat.
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    /* Campo trampa para bots: si tiene contenido, no es una persona */
    if (String(data.get("_honey") ?? "").trim()) return;

    const get = (key: string) => String(data.get(key) ?? "").trim();
    /* Los campos obligatorios ya los valida el navegador con "required" */
    if (!get("nombre") || !get("email") || !get("servicio") || !get("mensaje")) {
      return;
    }

    /* Versión WhatsApp con los mismos datos (respaldo y alternativa) */
    const waLines = [
      "Hola Dev Media Chile, quiero cotizar un proyecto.",
      "",
      `Nombre: ${get("nombre")}`,
      `Correo: ${get("email")}`,
    ];
    if (get("telefono")) waLines.push(`Teléfono: ${get("telefono")}`);
    waLines.push(
      `Servicio: ${get("servicio")}`,
      `Presupuesto: ${get("presupuesto") || "Sin definir"}`,
      "",
      get("mensaje")
    );
    if (cart.length > 0) waLines.push("", "Mi carrito:", ...cart.map((l) => `• ${l}`));
    setWhatsappLink(
      `${WHATSAPP_URL}?text=${encodeURIComponent(waLines.join("\n"))}`
    );

    setStatus("sending");

    const payload = {
      _subject: `Nueva cotización de ${get("nombre")} — Dev Media Chile`,
      _template: "table",
      _captcha: "false",
      Nombre: get("nombre"),
      Correo: get("email"),
      "Teléfono": get("telefono") || "—",
      Servicio: get("servicio"),
      Presupuesto: get("presupuesto") || "Sin definir",
      Mensaje: get("mensaje"),
      ...(cart.length > 0 ? { Carrito: cart.join("\n") } : {}),
    };

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden border-t border-line py-24 md:py-32"
    >
      <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-turq/10 blur-[150px]" />
      <div className="absolute -top-40 -right-32 h-[420px] w-[420px] rounded-full bg-rojo/10 blur-[150px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        {/* Información */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-turq/30 bg-turq/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-turq">
              <span className="h-1.5 w-1.5 rounded-full bg-turq" />
              Contacto
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-mist md:text-5xl">
              Hablemos de{" "}
              <span className="font-accent font-normal italic text-turq">
                tu proyecto
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Completa el formulario de cotización y llegará directo a nuestro
              correo. Te enviaremos una propuesta con alcance, plazos y valor
              cerrado en menos de 24 horas.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 space-y-5">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-card text-turq">
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-mist">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className="group block">
                  <div className="transition-opacity group-hover:opacity-80">
                    {content}
                  </div>
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </Reveal>

          <Reveal delay={0.2} className="mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-turq px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]"
            >
              <MessageCircle className="h-4 w-4" />
              Escríbenos por WhatsApp
            </a>
            <div className="mt-8 flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-turq/50 hover:text-turq"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Formulario de cotización */}
        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-line bg-card p-8 md:p-10">
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                role="status"
                className="flex min-h-[460px] flex-col items-center justify-center text-center"
              >
                <span className="flex h-20 w-20 animate-pulse-ring items-center justify-center rounded-full border border-turq/30 bg-turq/10">
                  <Check className="h-10 w-10 text-turq" strokeWidth={2.5} />
                </span>
                <h2 className="mt-7 font-display text-2xl font-bold text-mist">
                  Cotización enviada
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Tu solicitud llegó a{" "}
                  <strong className="font-semibold break-all text-mist">
                    {CONTACT_EMAIL}
                  </strong>
                  . Te responderemos con una propuesta en menos de 24 horas.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-turq px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  ¿Urgente? Envíala también por WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-5 cursor-pointer text-sm font-semibold text-muted underline-offset-4 transition-colors hover:text-turq hover:underline"
                >
                  Enviar otra cotización
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-2xl font-bold text-mist">
                    Formulario de cotización
                  </h2>
                  <span className="rounded-full border border-turq/30 bg-turq/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-turq">
                    Llega a nuestro correo
                  </span>
                </div>

                {/* Campo trampa invisible para bots */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nombre" className={labelClass}>
                      Nombre *
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Tu nombre"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Correo *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="tu@correo.cl"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="telefono" className={labelClass}>
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+56 9 ..."
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="servicio" className={labelClass}>
                      Servicio de interés *
                    </label>
                    <select
                      id="servicio"
                      name="servicio"
                      required
                      defaultValue=""
                      className={`${fieldClass} appearance-none`}
                    >
                      <option value="" disabled>
                        Selecciona una opción
                      </option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="presupuesto" className={labelClass}>
                    Presupuesto estimado
                  </label>
                  <select
                    id="presupuesto"
                    name="presupuesto"
                    defaultValue=""
                    className={`${fieldClass} appearance-none`}
                  >
                    <option value="" disabled>
                      Selecciona un rango (opcional)
                    </option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className={labelClass}>
                    Cuéntanos tu proyecto *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    rows={4}
                    placeholder="Ej: Necesito una tienda online para vender mis productos en todo Chile..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                {cart.length > 0 && (
                  <div className="rounded-xl border border-turq/25 bg-turq/5 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-turq">
                      Tu carrito se adjunta a la cotización
                    </p>
                    <ul className="mt-2 space-y-1">
                      {cart.map((line) => (
                        <li key={line} className="text-xs text-mist/80">
                          • {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-rojo/30 bg-rojo/10 p-4"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rojo" />
                    <div className="text-sm leading-relaxed text-mist/85">
                      <p className="font-semibold text-mist">
                        No pudimos enviar el correo.
                      </p>
                      <p className="mt-1">
                        Revisa tu conexión e inténtalo de nuevo, o envíala al
                        instante por{" "}
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-turq underline underline-offset-2"
                        >
                          WhatsApp
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-turq py-4 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)] disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando cotización...
                    </>
                  ) : (
                    <>
                      Enviar cotización
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] leading-relaxed text-muted">
                  Tu cotización llegará a {CONTACT_EMAIL}. También puedes
                  enviarla por WhatsApp al +56 9 6695 2909. Este sitio no
                  guarda tus datos.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
