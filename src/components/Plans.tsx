import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, SearchCheck } from "lucide-react";
import {
  marketingPlans,
  redesignPlan,
  webPlans,
  type Plan,
} from "../data";
import { AddPlanButton } from "../cart/AddToCart";
import { productId } from "../cart/catalog";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type TabId = "web" | "rediseño" | "marketing";

const tabs: { id: TabId; label: string }[] = [
  { id: "web", label: "Sitios Web" },
  { id: "rediseño", label: "Rediseño Web" },
  { id: "marketing", label: "Marketing & Ads" },
];

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-500 ${
        plan.popular
          ? "border-turq/50 bg-gradient-to-b from-turq/10 via-card to-card shadow-[0_36px_100px_-32px_rgba(11,155,194,0.5)] lg:scale-[1.04]"
          : "border-line bg-card hover:border-mist/25"
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-turq px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] whitespace-nowrap text-ink">
          Más elegido
        </span>
      )}

      <h3 className="font-display text-xl font-bold text-mist">{plan.name}</h3>
      <p className="mt-2 min-h-[42px] text-sm leading-relaxed text-muted">
        {plan.tagline}
      </p>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="font-display text-4xl font-bold tracking-tight text-mist md:text-[2.75rem]">
          {plan.price}
        </span>
        <span className="text-sm font-bold text-turq">+IVA</span>
        <span className="text-xs font-medium uppercase tracking-wider text-muted">
          {plan.period}
        </span>
      </div>

      <div className="my-7 h-px bg-gradient-to-r from-line via-line to-transparent" />

      <ul className="flex-1 space-y-3.5">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-sm text-mist/85"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-turq" />
            {feature}
          </li>
        ))}
      </ul>

      <AddPlanButton productId={productId(plan.name)} prominent={plan.popular} />
    </motion.article>
  );
}

function RedesignLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-6 lg:grid-cols-[1.55fr_1fr]"
    >
      {/* Plan principal */}
      <article className="relative flex flex-col rounded-3xl border border-turq/50 bg-gradient-to-b from-turq/10 via-card to-card p-8 shadow-[0_36px_100px_-32px_rgba(11,155,194,0.45)] md:p-10">
        <span className="absolute -top-4 left-8 rounded-full bg-turq px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
          Diagnóstico gratuito incluido
        </span>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-mist md:text-3xl">
              {redesignPlan.name}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {redesignPlan.tagline}
            </p>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="font-display text-4xl font-bold tracking-tight text-mist md:text-5xl">
              {redesignPlan.price}
            </span>
            <span className="text-sm font-bold text-turq">+IVA</span>
            <span className="text-xs font-medium uppercase tracking-wider text-muted">
              {redesignPlan.period}
            </span>
          </div>
        </div>

        <div className="my-7 h-px bg-gradient-to-r from-turq/40 via-line to-transparent" />

        <ul className="grid flex-1 gap-3.5 sm:grid-cols-2">
          {redesignPlan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-sm text-mist/85"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-turq" />
              {feature}
            </li>
          ))}
        </ul>

        <AddPlanButton productId={productId(redesignPlan.name)} prominent />
      </article>

      {/* Panel de diagnóstico */}
      <aside className="flex flex-col rounded-3xl border border-line bg-card p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rojo/25 bg-rojo/10 text-rojo">
          <SearchCheck className="h-6 w-6" strokeWidth={1.7} />
        </span>
        <h4 className="mt-5 font-display text-xl font-bold text-mist">
          Diagnóstico sin costo
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Antes de cotizar, auditamos tu sitio actual y te entregamos un
          informe claro con:
        </p>
        <ul className="mt-5 flex-1 space-y-3.5">
          {redesignPlan.diagnosis?.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-mist/85"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-rojo" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-xl border border-line bg-ink/60 p-4 text-xs leading-relaxed text-muted">
          Sin compromiso: el informe es tuyo aunque decidas no rediseñar con
          nosotros.
        </p>
      </aside>
    </motion.div>
  );
}

export function Plans({ withHeader = true }: { withHeader?: boolean }) {
  const [active, setActive] = useState<TabId>("web");
  const plans = active === "web" ? webPlans : marketingPlans;

  return (
    <section
      id="planes"
      className="scroll-mt-24 border-y border-line bg-ink-2/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {withHeader && (
          <SectionHeader
            align="center"
            eyebrow="Planes y precios"
            title={
              <>
                Precios claros,{" "}
                <span className="font-accent font-normal italic text-rojo">
                  sin letra chica
                </span>
              </>
            }
            description="Planes estándar al mercado chileno, en pesos chilenos y con todo incluido. Elige por dónde partir."
          />
        )}

        {/* Selector de categorías */}
        <Reveal className="mb-5 flex justify-center">
          <div className="inline-flex rounded-full border border-line bg-surface p-1.5">
            {tabs.map((tab) => {
              const selected = active === tab.id;
              // En celular se usan etiquetas cortas para que quepan en una línea
              const shortLabels: Record<TabId, string> = {
                web: "Sitios",
                "rediseño": "Rediseño",
                marketing: "Marketing",
              };
              const color = selected
                ? "text-ink"
                : "text-muted hover:text-mist";
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  aria-label={tab.label}
                  className="relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap outline-none md:px-6"
                >
                  {selected && (
                    <motion.span
                      layoutId="plan-pill"
                      className="absolute inset-0 rounded-full bg-turq"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={`relative z-10 text-[13px] transition-colors duration-300 sm:hidden ${color}`}
                  >
                    {shortLabels[tab.id]}
                  </span>
                  <span
                    className={`relative z-10 hidden transition-colors duration-300 sm:inline ${color}`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
        <Reveal className="mb-12 text-center">
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            Agrega uno o más planes al carrito y envíanos tu pedido por WhatsApp.
          </p>
        </Reveal>

        {/* Tarjetas */}
        <AnimatePresence mode="wait">
          {active === "rediseño" ? (
            <RedesignLayout key="rediseño" />
          ) : (
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8"
            >
              {plans.map((plan, index) => (
                <PlanCard key={plan.name} plan={plan} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal delay={0.2} className="mt-14 text-center">
          <p className="mx-auto max-w-2xl text-xs leading-relaxed text-muted">
            * Precios en pesos chilenos (CLP) más IVA (19%). Los planes de
            desarrollo web incluyen dominio .cl y hosting durante el primer
            año. El plan de rediseño incluye migración sin cortes. Los planes
            de marketing no incluyen el presupuesto de pauta publicitaria. Se
            emite boleta o factura electrónica según corresponda.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
