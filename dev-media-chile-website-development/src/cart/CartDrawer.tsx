import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  buildOrderMessage,
  formatCLP,
  getProduct,
  getQuote,
  products,
  whatsappLink,
} from "./catalog";
import { useCart } from "./CartContext";

type View = "cart" | "details" | "sent";

const TITLES: Record<View, string> = {
  cart: "Tu carrito",
  details: "Tus datos",
  sent: "Pedido",
};

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted";

const fieldClass =
  "w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-mist outline-none transition-colors placeholder:text-muted/60 focus:border-turq focus:ring-1 focus:ring-turq";

const iconButton =
  "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-turq/50 hover:text-turq";

const actionButton =
  "group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-turq py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]";

const stepButton =
  "flex h-8 w-8 cursor-pointer items-center justify-center text-mist transition-colors hover:text-turq disabled:cursor-not-allowed disabled:opacity-30";

/** Plan en el carrito: cantidad ajustable y total de la línea */
function PlanLine({ productId, qty }: { productId: string; qty: number }) {
  const { setQty, removeProduct } = useCart();
  const product = getProduct(productId);
  if (!product) return null;

  const monthly = product.plan.period === "por mes";
  const name = product.plan.name;

  return (
    <li className="rounded-2xl border border-line bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-[15px] font-bold text-mist">{name}</p>
          <p className="mt-0.5 text-xs text-muted">
            {formatCLP(product.unitPrice)} +IVA {monthly ? "por mes" : "cada uno"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => removeProduct(product.id)}
          aria-label={`Quitar ${name} del carrito`}
          title="Quitar del carrito"
          className={`${iconButton} h-8 w-8`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center rounded-full border border-line">
          <button
            type="button"
            onClick={() => setQty(product.id, qty - 1)}
            disabled={qty <= 1}
            aria-label={`Restar una unidad de ${name}`}
            className={stepButton}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span
            aria-live="polite"
            className="w-8 text-center text-sm font-semibold text-mist tabular-nums"
          >
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty(product.id, qty + 1)}
            disabled={qty >= product.maxQty}
            aria-label={`Sumar una unidad de ${name}`}
            className={stepButton}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="font-display text-base font-bold text-mist tabular-nums">
          {formatCLP(product.unitPrice * qty)}
        </p>
      </div>

      {monthly && (
        <p className="mt-2 text-[11px] text-muted">
          Equivale a {qty} {qty === 1 ? "mes" : "meses"} de servicio
        </p>
      )}
    </li>
  );
}

function Totals() {
  const { totals } = useCart();
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between text-muted">
        <dt>Subtotal</dt>
        <dd className="tabular-nums">{formatCLP(totals.subtotal)}</dd>
      </div>
      <div className="flex justify-between text-muted">
        <dt>IVA (19%)</dt>
        <dd className="tabular-nums">{formatCLP(totals.iva)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-line pt-3 text-mist">
        <dt className="font-semibold">Total con IVA</dt>
        <dd className="font-display text-2xl font-bold tabular-nums">
          {formatCLP(totals.total)}
        </dd>
      </div>
    </dl>
  );
}

function QuoteNote({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <p className="text-xs leading-relaxed text-muted">
      Además, {count === 1 ? "un servicio quedó" : `${count} servicios quedaron`}{" "}
      marcados para cotizar: no tienen precio fijo y te enviaremos una propuesta.
    </p>
  );
}

/** Panel lateral del carrito: revisar, dejar los datos y enviar por WhatsApp */
export function CartDrawer() {
  const { data, count, hasPlans, isOpen, close, clear, addProduct, toggleQuote } =
    useCart();
  const [view, setView] = useState<View>("cart");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sentLink, setSentLink] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    if (view === "sent") {
      // El pedido ya se generó: se vacía el carrito para partir de cero
      clear();
      setName("");
      setContact("");
      setNotes("");
      setSentLink("");
    }
    setError("");
    setView("cart");
    close();
  }, [view, clear, close]);

  /* Mientras está abierto: la página no se desplaza y Escape lo cierra */
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const header = document.querySelector("header");
    // Se compensa el ancho de la barra de desplazamiento para que nada salte
    const gap = window.innerWidth - root.clientWidth;
    const previous = {
      overflow: root.style.overflow,
      bodyPadding: document.body.style.paddingRight,
      headerPadding: header ? header.style.paddingRight : "",
    };
    root.style.overflow = "hidden";
    if (gap > 0) {
      document.body.style.paddingRight = `${gap}px`;
      if (header) header.style.paddingRight = `${gap}px`;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous.overflow;
      document.body.style.paddingRight = previous.bodyPadding;
      if (header) header.style.paddingRight = previous.headerPadding;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Escribe tu nombre para continuar.");
      return;
    }
    const link = whatsappLink(
      buildOrderMessage(data, { name, contact, notes })
    );
    setSentLink(link);
    setView("sent");
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div key="carrito" className="fixed inset-0 z-[85]">
          <motion.div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-[min(460px,100vw)] flex-col overflow-clip border-l border-line bg-ink-2 shadow-2xl shadow-black/60"
          >
            {/* Encabezado */}
            <div className="flex items-center gap-3 border-b border-line bg-surface/80 px-5 py-4">
              {view === "details" && (
                <button
                  type="button"
                  onClick={() => setView("cart")}
                  aria-label="Volver al carrito"
                  className={iconButton}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <div className="flex-1">
                <p className="font-display text-base font-bold text-mist">
                  {TITLES[view]}
                  {view === "cart" && count > 0 ? ` (${count})` : ""}
                </p>
                <p className="text-[11px] text-muted">Dev Media Chile</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Cerrar carrito"
                className={iconButton}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Carrito vacío */}
            {view === "cart" && count === 0 && (
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-8">
                <div className="flex flex-col items-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-turq/30 bg-turq/10 text-turq">
                    <ShoppingBag className="h-9 w-9" strokeWidth={1.5} />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold text-mist">
                    Tu carrito está vacío
                  </h2>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                    Agrega uno o más planes, envíanos tu pedido por WhatsApp y
                    te respondemos en menos de 24 horas.
                  </p>
                </div>

                <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Agregar rápido
                </p>
                <ul className="mt-3 space-y-2">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-mist">
                          {product.plan.name}
                        </p>
                        <p className="text-xs text-muted">
                          {formatCLP(product.unitPrice)} +IVA ·{" "}
                          {product.plan.period}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addProduct(product.id)}
                        aria-label={`Agregar ${product.plan.name} al carrito`}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-turq text-ink transition-colors hover:bg-turq-soft"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/servicios"
                  onClick={handleClose}
                  className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-turq transition-colors hover:text-turq-soft"
                >
                  Ver todos los servicios
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            )}

            {/* Carrito con artículos */}
            {view === "cart" && count > 0 && (
              <>
                {/* El final de la lista se desvanece para indicar que sigue abajo */}
                <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-8 [mask-image:linear-gradient(to_bottom,black_calc(100%_-_28px),transparent)]">
                  <ul className="space-y-3">
                    {data.plans.map((line) => (
                      <PlanLine key={line.id} productId={line.id} qty={line.qty} />
                    ))}
                  </ul>

                  {data.quotes.length > 0 && (
                    <div className={data.plans.length > 0 ? "mt-6" : ""}>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                        Servicios a cotizar
                      </p>
                      <ul className="mt-3 space-y-2">
                        {data.quotes.map((id) => {
                          const quote = getQuote(id);
                          if (!quote) return null;
                          return (
                            <li
                              key={id}
                              className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-3"
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-mist">
                                  {quote.name}
                                </p>
                                <p className="text-[11px] text-muted">
                                  {quote.pillar} · Precio a cotizar
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleQuote(id)}
                                aria-label={`Quitar ${quote.name} del carrito`}
                                title="Quitar del carrito"
                                className={`${iconButton} h-8 w-8`}
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="border-t border-line bg-surface/60 px-5 pt-5 pb-4">
                  {hasPlans ? <Totals /> : null}
                  <div className={hasPlans ? "mt-3" : ""}>
                    <QuoteNote count={data.quotes.length} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setView("details")}
                    className={`${actionButton} mt-5`}
                  >
                    {hasPlans ? "Continuar con el pedido" : "Solicitar cotización"}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={clear}
                    className="mt-3 w-full cursor-pointer py-1.5 text-center text-xs font-semibold text-muted transition-colors hover:text-rojo"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </>
            )}

            {/* Datos de contacto */}
            {view === "details" && (
              <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5">
                  <p className="text-sm leading-relaxed text-muted">
                    El pedido llegará por WhatsApp con todo lo que elegiste.
                    Solo necesitamos saber quién lo envía.
                  </p>
                  <div>
                    <label htmlFor="carrito-nombre" className={labelClass}>
                      Nombre *
                    </label>
                    <input
                      id="carrito-nombre"
                      name="nombre"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Tu nombre"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="carrito-contacto" className={labelClass}>
                      Teléfono o correo (opcional)
                    </label>
                    <input
                      id="carrito-contacto"
                      name="contacto"
                      type="text"
                      autoComplete="tel"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+56 9 ... o tu@correo.cl"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="carrito-notas" className={labelClass}>
                      Comentarios (opcional)
                    </label>
                    <textarea
                      id="carrito-notas"
                      name="notas"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Cuéntanos algo sobre tu proyecto o negocio"
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                  {error && (
                    <p role="alert" className="text-sm font-medium text-rojo">
                      {error}
                    </p>
                  )}
                </div>
                <div className="border-t border-line bg-surface/60 px-5 py-5">
                  {hasPlans ? <Totals /> : null}
                  {data.quotes.length > 0 && (
                    <div className={hasPlans ? "mt-3" : ""}>
                      <QuoteNote count={data.quotes.length} />
                    </div>
                  )}
                  <button type="submit" className={`${actionButton} mt-5`}>
                    <MessageCircle className="h-4 w-4" />
                    {hasPlans ? "Enviar pedido por WhatsApp" : "Enviar solicitud por WhatsApp"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("cart")}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-muted transition-colors hover:text-mist"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Volver al carrito
                  </button>
                </div>
              </form>
            )}

            {/* Pedido generado */}
            {view === "sent" && (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-turq/30 bg-turq/10 text-turq">
                  <Check className="h-10 w-10" strokeWidth={2} />
                </span>
                <h2 className="mt-7 font-display text-2xl font-bold text-mist">
                  {hasPlans ? "Tu pedido está listo" : "Tu solicitud está lista"}
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                  Abrimos WhatsApp con{" "}
                  {count === 1 ? "tu artículo" : `tus ${count} artículos`}. Solo
                  falta que presiones{" "}
                  <strong className="font-semibold text-mist">enviar</strong> en
                  el chat para que nos llegue.
                </p>
                <a
                  href={sentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionButton} mt-8`}
                >
                  <MessageCircle className="h-4 w-4" />
                  ¿No se abrió? Abrir WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-4 w-full cursor-pointer rounded-full border border-line py-3.5 text-sm font-semibold text-mist transition-colors hover:border-turq/60 hover:text-turq"
                >
                  Listo, seguir navegando
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
