import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { services, type Accent } from "../data";
import { AddQuoteButton } from "../cart/AddToCart";
import { quoteId } from "../cart/catalog";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const accents: Record<
  Accent,
  { iconBox: string; tagline: string; check: string; link: string; hover: string }
> = {
  turq: {
    iconBox: "border-turq/25 bg-turq/10 text-turq",
    tagline: "text-turq",
    check: "text-turq",
    link: "group-hover:text-turq",
    hover: "hover:border-turq/40 hover:shadow-[0_28px_80px_-28px_rgba(11,155,194,0.45)]",
  },
  rojo: {
    iconBox: "border-rojo/25 bg-rojo/10 text-rojo",
    tagline: "text-rojo",
    check: "text-rojo",
    link: "group-hover:text-rojo",
    hover: "hover:border-rojo/40 hover:shadow-[0_28px_80px_-28px_rgba(255,92,92,0.45)]",
  },
  mix: {
    iconBox: "border-line bg-gradient-to-br from-turq/15 to-rojo/15 text-turq",
    tagline: "bg-gradient-to-r from-turq to-rojo bg-clip-text text-transparent",
    check: "text-turq",
    link: "group-hover:text-turq",
    hover: "hover:border-mist/30 hover:shadow-[0_28px_80px_-28px_rgba(11,155,194,0.3)]",
  },
};

export function Services() {
  return (
    <section id="servicios" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Servicios"
          title={
            <>
              Todo lo que tu negocio necesita,{" "}
              <span className="font-accent font-normal italic text-turq">
                en una sola agencia
              </span>
            </>
          }
          description="Programación, publicidad y diseño trabajando juntos, sin coordinar tres proveedores distintos. Toca + en cualquier servicio para agregarlo a tu carrito y cotizarlo."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const style = accents[service.accent];
            return (
              <Reveal key={service.id} delay={index * 0.12} className="h-full">
                <article
                  className={`group flex h-full flex-col rounded-3xl border border-line bg-card p-8 transition-all duration-500 hover:-translate-y-2 ${style.hover}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl font-bold text-mist/10 transition-colors duration-500 group-hover:text-turq/25">
                      {service.number}
                    </span>
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${style.iconBox}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-mist">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] ${style.tagline}`}
                  >
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  {/* Cada servicio se puede agregar al carrito para cotizarlo */}
                  <ul className="mt-6 flex-1 space-y-1">
                    {service.items.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-mist/85"
                      >
                        <Check
                          className={`h-4 w-4 shrink-0 ${style.check}`}
                        />
                        <span className="flex-1">{feature}</span>
                        <AddQuoteButton
                          serviceId={quoteId(service.id, feature)}
                          name={feature}
                        />
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contacto"
                    className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold text-mist transition-colors duration-300 ${style.link}`}
                  >
                    Cotizar este servicio
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <Link
            to="/servicios"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-turq transition-colors hover:text-turq-soft"
          >
            Explorar todos los servicios
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
