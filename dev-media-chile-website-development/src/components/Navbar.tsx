import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CartButton } from "../cart/CartButton";

const links = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/servicios" },
  { label: "Portafolio", to: "/portafolio" },
  { label: "Planes", to: "/planes" },
  { label: "Proceso", to: "/proceso" },
  { label: "Contacto", to: "/contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* El menú se cierra al cambiar de página y con la tecla Escape */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "glass border-line" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6"
      >
        <Logo />

        {/* Menú de escritorio */}
        <ul className="hidden items-center gap-7 xl:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `group relative text-sm font-medium transition-colors ${
                    isActive ? "text-turq" : "text-muted hover:text-mist"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-gradient-to-r from-turq to-rojo transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Carrito, acceso rápido a cotizar y menú */}
        <div className="flex items-center gap-4 md:gap-5">
          <Link
            to="/contacto"
            className="hidden text-sm font-semibold text-turq transition-colors hover:text-turq-soft sm:block xl:hidden"
          >
            Cotizar
          </Link>
          <CartButton />
          <Link
            to="/contacto"
            className="group hidden items-center gap-2 rounded-full bg-turq px-5 py-2.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_10px_36px_-10px_rgba(11,155,194,0.7)] xl:inline-flex"
          >
            Cotizar proyecto
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          {/* Botón de menú para móvil, tablet y portátiles pequeños */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 cursor-pointer p-2 text-mist xl:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-clip border-t border-line bg-ink-2 xl:hidden"
          >
            <ul className="mx-auto max-w-7xl space-y-1 px-6 py-6">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 font-display text-lg font-semibold transition-colors ${
                        isActive
                          ? "bg-turq/10 text-turq"
                          : "text-mist hover:bg-turq/10 hover:text-turq"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-4">
                <Link
                  to="/contacto"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-turq px-5 py-3.5 text-sm font-semibold text-ink"
                >
                  Cotizar proyecto
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
