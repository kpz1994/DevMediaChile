import {
  MessagesSquare,
  ShieldCheck,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import studioImage from "../assets/studio.webp";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const reasons: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Zap,
    title: "Rapidez comprobada",
    description:
      "Landing pages listas en 10 días y sitios completos en pocas semanas, sin sacrificar ni un gramo de calidad.",
  },
  {
    icon: MessagesSquare,
    title: "Comunicación directa",
    description:
      "Hablas directo con quien ejecuta el trabajo: sin intermediarios, sin mensajes perdidos, sin excusas.",
  },
  {
    icon: ShieldCheck,
    title: "Soporte con garantía",
    description:
      "Si algo falla, lo corregimos sin costo durante todo el periodo de soporte de tu plan. Así de simple.",
  },
  {
    icon: Wallet,
    title: "Precios transparentes",
    description:
      "Valor cerrado desde la propuesta: sin costos escondidos, sin letra chica y sin sorpresas al final.",
  },
];

export function WhyUs() {
  return (
    <section className="relative overflow-clip py-24 md:py-32">
      <div className="absolute top-1/2 -left-40 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-turq/8 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        {/* Imagen */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="group relative overflow-clip rounded-3xl border border-line">
            <img
              src={studioImage}
              alt="Espacio de trabajo con pantallas de diseño web y código"
              width={1200}
              height={655}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-line bg-ink/80 px-5 py-3.5 backdrop-blur">
              <span className="font-display text-2xl font-bold text-turq">
                100%
              </span>
              <span className="text-xs leading-snug font-medium text-mist/80">
                Proyectos entregados
                <br />
                dentro del plazo
              </span>
            </div>
          </div>
          <div className="absolute -top-4 -right-4 -z-10 h-full w-full rounded-3xl border border-turq/20" />
        </Reveal>

        {/* Contenido */}
        <div className="order-1 lg:order-2">
          <SectionHeader
            eyebrow="¿Por qué Dev Media?"
            title={
              <>
                Tres servicios,{" "}
                <span className="font-accent font-normal italic text-rojo">
                  un solo equipo
                </span>{" "}
                responsable
              </>
            }
            description="Mientras otras agencias te pasan de un ejecutivo a otro, nosotros diseñamos, programamos y publicitamos tu proyecto bajo un mismo techo."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} delay={index * 0.08}>
                  <div className="group h-full rounded-2xl border border-line bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-turq/40">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-turq/25 bg-turq/10 text-turq">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-mist">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {reason.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
