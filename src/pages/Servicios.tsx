import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  GraduationCap,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { services, type Accent } from "../data";
import { QuoteChip } from "../cart/AddToCart";
import { quoteId } from "../cart/catalog";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { CtaBanner } from "../components/CtaBanner";

const accents: Record<
  Accent,
  { panel: string; icon: string; tagline: string; check: string }
> = {
  turq: {
    panel: "border-turq/25 from-turq/15 via-card to-card",
    icon: "text-turq",
    tagline: "text-turq",
    check: "text-turq",
  },
  rojo: {
    panel: "border-rojo/25 from-rojo/15 via-card to-card",
    icon: "text-rojo",
    tagline: "text-rojo",
    check: "text-rojo",
  },
  mix: {
    panel: "border-line from-turq/12 via-card to-rojo/12",
    icon: "text-turq",
    tagline: "bg-gradient-to-r from-turq to-rojo bg-clip-text text-transparent",
    check: "text-turq",
  },
};

const guarantees = [
  {
    icon: GraduationCap,
    title: "Capacitación incluida",
    text: "Te enseñamos a administrar tu sitio sin depender de nadie.",
  },
  {
    icon: SearchCheck,
    title: "SEO desde el día uno",
    text: "Tu proyecto nace optimizado para encontrarse en Google.",
  },
  {
    icon: ShieldCheck,
    title: "Soporte post-venta",
    text: "Acompañamiento real según tu plan, con garantía por escrito.",
  },
];

export default function Servicios() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title={
          <>
            Programación, publicidad y diseño,{" "}
            <span className="font-accent font-normal italic text-turq">
              bajo un mismo techo
            </span>
          </>
        }
        description="Tres especialidades que trabajan juntas para que tu negocio tenga un sitio rápido, una marca memorable y campañas que venden."
      />

      {/* Detalle por servicio */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-24 px-6 md:space-y-32">
          {services.map((service, index) => {
            const Icon = service.icon;
            const style = accents[service.accent];
            const reversed = index % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
              >
                {/* Panel visual */}
                <Reveal className={reversed ? "lg:order-2" : ""}>
                  <div
                    className={`relative flex h-[340px] items-center justify-center overflow-clip rounded-3xl border bg-gradient-to-br md:h-[420px] ${style.panel}`}
                  >
                    <span className="text-stroke-faint absolute -top-8 left-4 font-display text-[11rem] leading-none font-bold select-none">
                      {service.number}
                    </span>
                    <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-line bg-ink/70 backdrop-blur">
                      <Icon
                        className={`h-14 w-14 ${style.icon}`}
                        strokeWidth={1.4}
                      />
                    </div>
                    <span className="absolute bottom-6 left-6 rounded-full border border-line bg-ink/70 px-4 py-2 font-mono text-xs text-turq backdrop-blur">
                      {service.stack[0]}
                    </span>
                    <span className="absolute top-8 right-6 rounded-full border border-line bg-ink/70 px-4 py-2 font-mono text-xs text-rojo backdrop-blur">
                      {service.stack[1]}
                    </span>
                  </div>
                </Reveal>

                {/* Contenido */}
                <Reveal delay={0.12} className={reversed ? "lg:order-1" : ""}>
                  <div>
                    <p
                      className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${style.tagline}`}
                    >
                      {service.tagline}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-mist md:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 leading-relaxed text-muted">
                      {service.longDescription}
                    </p>

                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-mist/85"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${style.check}`}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line px-3 py-1.5 text-[11px] font-medium text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Servicios de esta área que se pueden agregar al carrito */}
                    <div className="mt-7 border-t border-line pt-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        Agregar al carrito para cotizar
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.items.map((item) => (
                          <QuoteChip
                            key={item}
                            serviceId={quoteId(service.id, item)}
                            name={item}
                          />
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/contacto"
                      className="group mt-8 inline-flex items-center gap-2 rounded-full bg-turq px-6 py-3 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_12px_36px_-10px_rgba(11,155,194,0.6)]"
                    >
                      Cotizar este servicio
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Garantías */}
      <section className="border-y border-line bg-ink-2/40 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            return (
              <Reveal key={guarantee.title} delay={index * 0.1}>
                <div className="flex h-full items-start gap-5 rounded-2xl border border-line bg-card p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-turq/25 bg-turq/10 text-turq">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-mist">
                      {guarantee.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {guarantee.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
