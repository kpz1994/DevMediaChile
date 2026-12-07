import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Clock,
  Loader2,
  Mail,
  MailCheck,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Reveal } from "./Reveal";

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

/* --------------------------------- Canales -------------------------------- */

const WHATSAPP_URL = "https://wa.me/56966952909";

/** Correo al que llegan las cotizaciones */
const QUOTE_EMAIL = "creacioneswebcarlos@gmail.com";

/**
 * Servicio de formularios sin servidor propio: recibe el envío y lo reenvía
 * al correo. La primera vez pide al dueño del correo activar la entrega.
 */
const QUOTE_ENDPOINT = `https://formsubmit.co/ajax/${QUOTE_EMAIL}`;

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: QUOTE_EMAIL,
    href: `mailto:${QUOTE_EMAIL}`,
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
  "Menos de $250.000",
  "$250.000 a $550.000",
  "$550.000 a $1.000.000",
  "$1.000.000 a $2.000.000",
  "Más de $2.000.000",
  "Aún no lo tengo claro",
];

const deadlineOptions = [
  "Lo antes posible",
  "En 2 a 4 semanas",
  "En 1 a 2 meses",
  "Soy flexible con los plazos",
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

type Channel = "whatsapp" | "correo";
type QuoteView = "idle" | "sent" | "error";

const channels: {
  id: Channel;
  icon: typeof Mail;
  label: string;
  sub: string;
}[] = [
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp",
    sub: "Respuesta más rápida",
  },
  {
    id: "correo",
    icon: Mail,
    label: "Correo",
    sub: "Formulario de cotización",
  },
];

export function Contact() {
  const [channel, setChannel] = useState<Channel>("whatsapp");

  /* Mensaje rápido por WhatsApp */
  const [sent, setSent] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState(WHATSAPP_URL);

  /* Cotización por correo */
  const [quoteView, setQuoteView] = useState<QuoteView>("idle");
  const [quoteSending, setQuoteSending] = useState(false);
  const [quotePayload, setQuotePayload] = useState<Record<string, string> | null>(
    null
  );
  const [quoteReplyTo, setQuoteReplyTo] = useState("");
  const [quoteMailto, setQuoteMailto] = useState("");
  const [quoteWhatsapp, setQuoteWhatsapp] = useState(WHATSAPP_URL);

  const handleSubmitWhatsApp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const lines = [
      "Hola Dev Media Chile, quiero cotizar un proyecto.",
      "",
      `Nombre: ${get("nombre")}`,
      `Correo: ${get("email")}`,
    ];
    if (get("telefono")) lines.push(`Teléfono: ${get("telefono")}`);
    lines.push(`Servicio: ${get("servicio")}`, "", get("mensaje"));

    const link = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWhatsappLink(link);
    setSent(true);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const sendQuote = async (payload: Record<string, string>) => {
    setQuoteSending(true);
    try {
      const res = await fetch(QUOTE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data: { success?: boolean | string } = await res
        .json()
        .catch(() => ({}));
      setQuoteView(
        res.ok && (data.success === true || data.success === "true")
          ? "sent"
          : "error"
      );
    } catch {
      setQuoteView("error");
    } finally {
      setQuoteSending(false);
    }
  };

  const handleSubmitQuote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const nombre = get("nombre");
    const correo = get("correo");
    const telefono = get("telefono");
    const servicio = get("servicio");
    const presupuesto = get("presupuesto");
    const plazo = get("plazo");
    const mensaje = get("mensaje");

    const subject = `Nueva cotización — ${servicio} — ${nombre}`;
    const payload: Record<string, string> = {
      _subject: subject,
      _template: "table",
      _captcha: "false",
      _replyto: correo,
      _honey: "",
      Nombre: nombre,
      Correo: correo,
      "Teléfono": telefono || "No indicado",
      "Servicio de interés": servicio,
      "Presupuesto estimado": presupuesto || "Por definir",
      "Plazo ideal": plazo || "Por definir",
      "Detalles del proyecto": mensaje,
    };

    setQuotePayload(payload);
    setQuoteReplyTo(correo);

    /* Respaldo si el envío automático falla: correo del visitante o WhatsApp */
    const bodyLines = [
      `Nombre: ${nombre}`,
      `Correo: ${correo}`,
      `Teléfono: ${telefono || "No indicado"}`,
      `Servicio de interés: ${servicio}`,
      `Presupuesto estimado: ${presupuesto || "Por definir"}`,
      `Plazo ideal: ${plazo || "Por definir"}`,
      "",
      "Detalles del proyecto:",
      mensaje,
    ];
    setQuoteMailto(
      `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines.join("\n"))}`
    );
    setQuoteWhatsapp(
      `${WHATSAPP_URL}?text=${encodeURIComponent(
        `Hola Dev Media Chile, quiero cotizar un proyecto:\n\n${bodyLines.join(
          "\n"
        )}`
      )}`
    );

    void sendQuote(payload);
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
              Escríbenos por WhatsApp o envía el formulario de cotización a
              nuestro correo. Te respondemos con alcance, plazos y valor cerrado
              en menos de 24 horas.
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
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium break-all text-mist">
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

        {/* Formularios */}
        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8 md:p-10">
            {/* Selector de canal */}
            <div
              role="group"
              aria-label="Canal de contacto"
              className="mb-7 grid grid-cols-2 gap-2.5"
            >
              {channels.map((c) => {
                const Icon = c.icon;
                const active = channel === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setChannel(c.id)}
                    aria-pressed={active}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 sm:p-4 ${
                      active
                        ? "border-turq/50 bg-turq/10"
                        : "border-line hover:border-turq/30"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active
                          ? "bg-turq text-ink"
                          : "border border-line text-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-sm font-bold ${
                          active ? "text-turq" : "text-mist"
                        }`}
                      >
                        {c.label}
                      </span>
                      <span className="block truncate text-[10.5px] text-muted">
                        {c.sub}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {channel === "whatsapp" ? (
                <motion.div
                  key="whatsapp"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {sent ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      role="status"
                      className="flex min-h-[380px] flex-col items-center justify-center text-center"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-turq/30 bg-turq/10">
                        <MessageCircle className="h-10 w-10 text-turq" />
                      </span>
                      <h2 className="mt-7 font-display text-2xl font-bold text-mist">
                        Tu mensaje está listo
                      </h2>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                        Abrimos WhatsApp con tus datos ya escritos. Solo falta
                        que presiones{" "}
                        <strong className="font-semibold text-mist">
                          enviar
                        </strong>{" "}
                        en el chat para que nos llegue.
                      </p>
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-turq px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        ¿No se abrió? Abrir WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="mt-5 cursor-pointer text-sm font-semibold text-muted underline-offset-4 transition-colors hover:text-turq hover:underline"
                      >
                        Escribir otro mensaje
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmitWhatsApp} className="space-y-5">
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
                        <label htmlFor="mensaje" className={labelClass}>
                          Cuéntanos tu proyecto *
                        </label>
                        <textarea
                          id="mensaje"
                          name="mensaje"
                          required
                          rows={5}
                          placeholder="Ej: Necesito una tienda online para vender mis productos en todo Chile..."
                          className={`${fieldClass} resize-none`}
                        />
                      </div>

                      <button
                        type="submit"
                        className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-turq py-4 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]"
                      >
                        Enviar por WhatsApp
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      </button>

                      <p className="text-center text-[11px] leading-relaxed text-muted">
                        Se abrirá WhatsApp con tu mensaje listo para enviar al
                        +56 9 6695 2909. Este sitio no guarda tus datos.
                      </p>
                    </form>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="correo"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {quoteView === "sent" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      role="status"
                      className="flex min-h-[380px] flex-col items-center justify-center text-center"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-turq/30 bg-turq/10">
                        <MailCheck className="h-10 w-10 text-turq" />
                      </span>
                      <h2 className="mt-7 font-display text-2xl font-bold text-mist">
                        ¡Cotización enviada!
                      </h2>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                        Llegó a nuestro correo. Te responderemos a{" "}
                        <strong className="font-semibold text-mist">
                          {quoteReplyTo}
                        </strong>{" "}
                        en menos de 24 horas hábiles.
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuoteView("idle")}
                        className="mt-8 cursor-pointer rounded-full border border-line px-6 py-3 text-sm font-semibold text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
                      >
                        Enviar otra cotización
                      </button>
                    </motion.div>
                  ) : quoteView === "error" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      role="alert"
                      className="flex min-h-[380px] flex-col items-center justify-center text-center"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-rojo/30 bg-rojo/10">
                        <AlertTriangle className="h-10 w-10 text-rojo" />
                      </span>
                      <h2 className="mt-7 font-display text-2xl font-bold text-mist">
                        No pudimos enviarla automáticamente
                      </h2>
                      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                        Puede ser tu conexión o un bloqueador del navegador. Tu
                        cotización ya está escrita: elige otra vía y no pierdes
                        nada.
                      </p>
                      <div className="mt-7 flex w-full flex-col gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            quotePayload && void sendQuote(quotePayload)
                          }
                          disabled={quoteSending}
                          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-turq py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-turq-soft disabled:cursor-wait disabled:opacity-70"
                        >
                          {quoteSending ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Reintentando…
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" />
                              Reintentar envío
                            </>
                          )}
                        </button>
                        <a
                          href={quoteMailto}
                          className="flex w-full items-center justify-center gap-2 rounded-full border border-line py-3.5 text-sm font-semibold text-mist transition-colors hover:border-turq/60 hover:text-turq"
                        >
                          <Mail className="h-4 w-4" />
                          Abrir mi correo con la cotización
                        </a>
                        <a
                          href={quoteWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 rounded-full border border-line py-3.5 text-sm font-semibold text-mist transition-colors hover:border-turq/60 hover:text-turq"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Enviarla por WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setQuoteView("idle")}
                          className="cursor-pointer py-1 text-xs font-semibold text-muted underline-offset-4 transition-colors hover:text-turq hover:underline"
                        >
                          Volver al formulario
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmitQuote}>
                      <fieldset
                        disabled={quoteSending}
                        className="space-y-5 transition-opacity disabled:opacity-70"
                      >
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="cot-nombre" className={labelClass}>
                              Nombre *
                            </label>
                            <input
                              id="cot-nombre"
                              name="nombre"
                              type="text"
                              required
                              autoComplete="name"
                              placeholder="Tu nombre"
                              className={fieldClass}
                            />
                          </div>
                          <div>
                            <label htmlFor="cot-correo" className={labelClass}>
                              Correo *
                            </label>
                            <input
                              id="cot-correo"
                              name="correo"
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
                            <label htmlFor="cot-telefono" className={labelClass}>
                              Teléfono
                            </label>
                            <input
                              id="cot-telefono"
                              name="telefono"
                              type="tel"
                              autoComplete="tel"
                              placeholder="+56 9 ..."
                              className={fieldClass}
                            />
                          </div>
                          <div>
                            <label htmlFor="cot-servicio" className={labelClass}>
                              Servicio de interés *
                            </label>
                            <select
                              id="cot-servicio"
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

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="cot-presupuesto"
                              className={labelClass}
                            >
                              Presupuesto estimado
                            </label>
                            <select
                              id="cot-presupuesto"
                              name="presupuesto"
                              defaultValue=""
                              className={`${fieldClass} appearance-none`}
                            >
                              <option value="" disabled>
                                Selecciona un rango
                              </option>
                              {budgetOptions.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor="cot-plazo" className={labelClass}>
                              Plazo ideal
                            </label>
                            <select
                              id="cot-plazo"
                              name="plazo"
                              defaultValue=""
                              className={`${fieldClass} appearance-none`}
                            >
                              <option value="" disabled>
                                Selecciona una opción
                              </option>
                              {deadlineOptions.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="cot-mensaje" className={labelClass}>
                            Detalles del proyecto *
                          </label>
                          <textarea
                            id="cot-mensaje"
                            name="mensaje"
                            required
                            rows={4}
                            placeholder="Ej: Necesito una tienda online para vender mis productos en todo Chile..."
                            className={`${fieldClass} resize-none`}
                          />
                        </div>

                        <button
                          type="submit"
                          className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-turq py-4 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)] disabled:cursor-wait"
                        >
                          {quoteSending ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Enviando…
                            </>
                          ) : (
                            <>
                              Enviar cotización al correo
                              <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                            </>
                          )}
                        </button>

                        <p className="text-center text-[11px] leading-relaxed text-muted">
                          La cotización llega directo a nuestro correo y te
                          respondemos a la dirección que indiques. Este sitio
                          no guarda tus datos.
                        </p>
                      </fieldset>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
