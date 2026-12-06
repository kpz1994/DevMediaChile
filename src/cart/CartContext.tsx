import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  computeTotals,
  EMPTY_CART,
  getProduct,
  getQuote,
  sanitizeCart,
  type CartData,
} from "./catalog";

const STORAGE_KEY = "devmedia-carrito-v1";

/** Lee el carrito guardado; si el almacenamiento no está disponible, parte vacío */
function loadCart(): CartData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeCart(JSON.parse(raw)) : EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

interface CartToast {
  id: number;
  text: string;
}

interface CartContextValue {
  data: CartData;
  /** Cantidad de líneas del carrito (planes + servicios a cotizar) */
  count: number;
  totals: { subtotal: number; iva: number; total: number };
  hasPlans: boolean;
  isOpen: boolean;
  toast: CartToast | null;
  open: () => void;
  close: () => void;
  qtyOf: (productId: string) => number;
  addProduct: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  removeProduct: (productId: string) => void;
  hasQuote: (serviceId: string) => boolean;
  toggleQuote: (serviceId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CartData>(loadCart);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<CartToast | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  /* Guarda el carrito en el navegador para encontrarlo al volver */
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* almacenamiento no disponible: el carrito dura solo esta visita */
    }
  }, [data]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const notify = useCallback((text: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), text });
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const open = useCallback(() => {
    window.clearTimeout(toastTimer.current);
    setToast(null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const qtyOf = useCallback(
    (id: string) => data.plans.find((line) => line.id === id)?.qty ?? 0,
    [data.plans]
  );

  const addProduct = useCallback(
    (id: string) => {
      const product = getProduct(id);
      if (!product) return;
      setData((current) => {
        const exists = current.plans.some((line) => line.id === product.id);
        return {
          ...current,
          plans: exists
            ? current.plans.map((line) =>
                line.id === product.id
                  ? { ...line, qty: Math.min(line.qty + 1, product.maxQty) }
                  : line
              )
            : [...current.plans, { id: product.id, qty: 1 }],
        };
      });
      notify(`«${product.plan.name}» se agregó al carrito`);
    },
    [notify]
  );

  const setQty = useCallback((id: string, qty: number) => {
    const product = getProduct(id);
    if (!product) return;
    setData((current) => ({
      ...current,
      plans: current.plans.map((line) =>
        line.id === product.id
          ? { ...line, qty: Math.max(1, Math.min(Math.floor(qty), product.maxQty)) }
          : line
      ),
    }));
  }, []);

  const removeProduct = useCallback((id: string) => {
    setData((current) => ({
      ...current,
      plans: current.plans.filter((line) => line.id !== id),
    }));
  }, []);

  const hasQuote = useCallback(
    (id: string) => data.quotes.includes(id),
    [data.quotes]
  );

  const toggleQuote = useCallback(
    (id: string) => {
      const quote = getQuote(id);
      if (!quote) return;
      const present = data.quotes.includes(id);
      setData((current) => ({
        ...current,
        quotes: present
          ? current.quotes.filter((item) => item !== id)
          : [...current.quotes, id],
      }));
      if (!present) notify(`«${quote.name}» se agregó para cotizar`);
    },
    [data.quotes, notify]
  );

  const clear = useCallback(() => setData(EMPTY_CART), []);

  const value = useMemo<CartContextValue>(
    () => ({
      data,
      count: data.plans.length + data.quotes.length,
      totals: computeTotals(data),
      hasPlans: data.plans.length > 0,
      isOpen,
      toast,
      open,
      close,
      qtyOf,
      addProduct,
      setQty,
      removeProduct,
      hasQuote,
      toggleQuote,
      clear,
    }),
    [
      data,
      isOpen,
      toast,
      open,
      close,
      qtyOf,
      addProduct,
      setQty,
      removeProduct,
      hasQuote,
      toggleQuote,
      clear,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart debe usarse dentro de <CartProvider>");
  }
  return value;
}
