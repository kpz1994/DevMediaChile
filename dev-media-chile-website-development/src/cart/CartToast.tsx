import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCart } from "./CartContext";

/** Aviso breve que confirma que algo se agregó al carrito */
export function CartToast() {
  const { toast, open } = useCart();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-[84px] z-[86] flex justify-center px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex max-w-full items-center gap-3 rounded-2xl border border-turq/40 bg-surface/95 py-2.5 pr-2.5 pl-3.5 shadow-2xl shadow-black/60 backdrop-blur"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-turq text-ink">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            <p className="min-w-0 text-sm text-mist">{toast.text}</p>
            <button
              type="button"
              onClick={open}
              className="shrink-0 cursor-pointer rounded-full bg-turq/15 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-turq transition-colors hover:bg-turq/25"
            >
              Ver carrito
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
