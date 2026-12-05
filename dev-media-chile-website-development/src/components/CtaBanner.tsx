import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { LogoMark } from "./Logo";
import { useCart } from "../cart/CartContext";
import { formatCLP, whatsappLink } from "../cart/catalog";

export const WHATSAPP_URL = whatsappLink();

type CtaBannerProps = {
  title?: ReactNode;
  description?: string;
};

export function CtaBanner({ title, description }: CtaBannerProps) {
  const { count, hasPlans, totals, open } = useCart();

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="relative overflow-clip rounded-3xl border border-line bg-card px-8 py-14 text-center md:px-16 md:py-20">
            <div className="absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-turq/15 blur-[100px]" />
            <div className="absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-rojo/15 blur-[100px]" />
            <LogoMark
              size={230}
              className="absolute -right-10 -bottom-10 rotate-12 opacity-[0.06]"
            />

            <h2 className="relative font-display text-3xl font-bold tracking-tight text-mist md:text-5xl">
              {title ?? (
                <>
                  ¿Tienes un proyecto{" "}
                  <span className="font-accent font-normal italic text-turq">
                    en mente
                  </span>
                  ?
                </>
              )}
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
              {description ??
                "Cuéntanos tu idea y recibe una propuesta con alcance, plazos y valor cerrado en menos de 24 horas."}
            </p>

            <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
              {/* Atajo al carrito cuando ya tiene artículos */}
              {count > 0 && (
                <button
                  type="button"
                  onClick={open}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-turq/50 bg-turq/10 px-7 py-3.5 text-sm font-semibold text-turq transition-all duration-300 hover:bg-turq/20"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Ver mi carrito ({count})
                  {hasPlans ? ` · ${formatCLP(totals.total)}` : ""}
                </button>
              )}
              <Link
                to="/contacto"
                className="group inline-flex items-center gap-2.5 rounded-full bg-turq px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]"
              >
                Cotiza tu proyecto
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp directo
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
