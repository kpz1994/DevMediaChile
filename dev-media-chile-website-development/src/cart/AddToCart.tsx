import { Check, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

const buttonBase =
  "mt-8 cursor-pointer rounded-full py-3.5 text-center text-sm font-semibold transition-all duration-300";

/** Botón de las tarjetas de planes: agrega el plan o abre el carrito si ya está */
export function AddPlanButton({
  productId,
  prominent = false,
}: {
  productId: string;
  prominent?: boolean;
}) {
  const { qtyOf, addProduct, open } = useCart();
  const qty = qtyOf(productId);

  if (qty > 0) {
    return (
      <button
        type="button"
        onClick={open}
        className={`${buttonBase} flex items-center justify-center gap-2 border border-turq/60 bg-turq/10 text-turq hover:bg-turq/20`}
      >
        <Check className="h-4 w-4" strokeWidth={2.5} />
        En el carrito{qty > 1 ? ` (${qty})` : ""} · Ver
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => addProduct(productId)}
      className={
        prominent
          ? `${buttonBase} flex items-center justify-center gap-2 bg-turq text-ink hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]`
          : `${buttonBase} flex items-center justify-center gap-2 border border-line text-mist hover:border-turq/60 hover:text-turq`
      }
    >
      <ShoppingBag className="h-4 w-4" />
      Agregar al carrito
    </button>
  );
}

/** Botón redondo "+" de las listas de servicios: agrega o quita un servicio a cotizar */
export function AddQuoteButton({
  serviceId,
  name,
}: {
  serviceId: string;
  name: string;
}) {
  const { hasQuote, toggleQuote } = useCart();
  const added = hasQuote(serviceId);

  return (
    <button
      type="button"
      onClick={() => toggleQuote(serviceId)}
      aria-pressed={added}
      aria-label={`${
        added ? "Quitar" : "Agregar"
      } ${name} ${added ? "del" : "al"} carrito`}
      title={added ? "Quitar del carrito" : "Agregar al carrito para cotizar"}
      className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${
        added
          ? "border-turq bg-turq text-ink"
          : "border-line text-muted hover:border-turq/60 hover:text-turq"
      }`}
    >
      {added ? (
        <Check className="h-4 w-4" strokeWidth={2.5} />
      ) : (
        <Plus className="h-4 w-4" />
      )}
    </button>
  );
}

/** Etiqueta con nombre para agregar o quitar un servicio a cotizar */
export function QuoteChip({ serviceId, name }: { serviceId: string; name: string }) {
  const { hasQuote, toggleQuote } = useCart();
  const added = hasQuote(serviceId);

  return (
    <button
      type="button"
      onClick={() => toggleQuote(serviceId)}
      aria-pressed={added}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
        added
          ? "border-turq bg-turq/15 text-turq"
          : "border-line text-mist/80 hover:border-turq/60 hover:text-turq"
      }`}
    >
      {added ? (
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      ) : (
        <Plus className="h-3.5 w-3.5" />
      )}
      {name}
    </button>
  );
}
