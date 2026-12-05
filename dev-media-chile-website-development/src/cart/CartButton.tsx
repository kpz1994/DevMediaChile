import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

/** Botón del encabezado que abre el carrito, con la cantidad de artículos */
export function CartButton() {
  const { count, open } = useCart();

  return (
    <button
      type="button"
      onClick={open}
      aria-label={
        count > 0
          ? `Abrir carrito: ${count} ${count === 1 ? "artículo" : "artículos"}`
          : "Abrir carrito"
      }
      className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
    >
      <ShoppingBag className="h-[18px] w-[18px]" />
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rojo px-1 text-[10px] font-bold text-white tabular-nums"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}
