import { Activity, CalendarCheck, Check, ShieldCheck } from "lucide-react";
import { processSteps } from "../data";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { CtaBanner } from "../components/CtaBanner";

const guarantees = [
  {
    icon: CalendarCheck,
    title: "Reunión inicial gratuita",
    text: "Partimos sin costo y sin compromiso: solo tu idea y nuestro análisis.",
  },
  {
    icon: Activity,
    title: "Avance semanal visible",
    text: "Hitos claros y revisiones para que veas el progreso en todo momento.",
  },
  {
    icon: ShieldCheck,
    title: "Soporte post-lanzamiento",
    text: "Cada plan incluye soporte real después de publicar tu sitio.",
  },
];

export default function Proceso() {
  return (
    <>
      <PageHeader
        eyebrow="Nuestro proceso"
        title={
          <>
            De la idea al lanzamiento,{" "}
            <span className="font-accent font-normal italic text-turq">
              paso a paso
            </span>
          </>
        }
        description="Un método claro y transparente para que siempre sepas en qué etapa va tu proyecto, qué recibes en cada fase y qué sigue."
      />

      {/* Línea de tiempo */}
      <section className="py-20 md:py-28">
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="relative space-y-14 md:space-y-20">
            {/* Línea central */}
            <div className="absolute top-0 bottom-0 left-7 w-px bg-gradient-to-b from-turq/50 via-line to-rojo/50 md:left-1/2" />

            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const leftSide = index % 2 === 0;
              const accent = index % 2 === 0 ? "turq" : "rojo";
              return (
                <div
                  key={step.number}
                  className="relative grid gap-6 pl-20 md:grid-cols-2 md:gap-20 md:pl-0"
                >
                  {/* Nodo */}
                  <span
                    className={`absolute top-6 left-0 z-10 flex h-14 w-14 items-center justify-center rounded-2xl border font-display text-lg font-bold md:left-1/2 md:-translate-x-1/2 ${
                      accent === "turq"
                        ? "border-turq/40 bg-surface text-turq"
                        : "border-rojo/40 bg-surface text-rojo"
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* Tarjeta */}
                  <Reveal
                    delay={index * 0.08}
                    className={leftSide ? "md:col-start-1" : "md:col-start-2"}
                  >
                    <article className="group h-full rounded-3xl border border-line bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-mist/25">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                              accent === "turq"
                                ? "border-turq/25 bg-turq/10 text-turq"
                                : "border-rojo/25 bg-rojo/10 text-rojo"
                            }`}
                          >
                            <Icon className="h-6 w-6" strokeWidth={1.7} />
                          </span>
                          <h2 className="font-display text-2xl font-bold text-mist">
                            {step.title}
                          </h2>
                        </div>
                        <span
                          className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold ${
                            accent === "turq"
                              ? "border-turq/30 bg-turq/10 text-turq"
                              : "border-rojo/30 bg-rojo/10 text-rojo"
                          }`}
                        >
                          {step.duration}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                        {step.description}
                      </p>

                      <div className="my-5 h-px bg-gradient-to-r from-line via-line to-transparent" />

                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                        Qué recibes
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {step.outputs.map((output) => (
                          <li
                            key={output}
                            className="flex items-start gap-2.5 text-sm text-mist/85"
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                accent === "turq" ? "text-turq" : "text-rojo"
                              }`}
                            />
                            {output}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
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

      <CtaBanner
        title={
          <>
            ¿Partimos con una{" "}
            <span className="font-accent font-normal italic text-turq">
              reunión gratis
            </span>
            ?
          </>
        }
        description="Agenda hoy y en menos de 24 horas tendrás una propuesta con alcance, plazos y valor cerrado."
      />
    </>
  );
}
