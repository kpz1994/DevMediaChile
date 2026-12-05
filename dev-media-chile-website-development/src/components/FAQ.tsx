import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { faqs } from "../data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeader
            eyebrow="Preguntas frecuentes"
            title={
              <>
                Resolvemos{" "}
                <span className="font-accent font-normal italic text-turq">
                  tus dudas
                </span>
              </>
            }
            description="Las preguntas que nos hacen todos los clientes antes de partir. Si te queda alguna, escríbenos sin compromiso."
          />

          <Reveal delay={0.15}>
            <div className="rounded-3xl border border-line bg-card p-7">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-rojo/25 bg-rojo/10 text-rojo">
                  <MessageCircle className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-mist">
                    ¿Tienes otra pregunta?
                  </h3>
                  <p className="text-sm text-muted">
                    Respondemos en menos de 24 horas.
                  </p>
                </div>
              </div>
              <Link
                to="/contacto"
                className="mt-5 block rounded-full border border-line py-3 text-center text-sm font-semibold text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
              >
                Escríbenos ahora
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={faq.question} delay={index * 0.08}>
                <div
                  className={`overflow-clip rounded-2xl border transition-colors duration-300 ${
                    open ? "border-turq/40 bg-card" : "border-line bg-card/60"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left md:p-6"
                  >
                    <span className="font-display text-base font-semibold text-mist md:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        open
                          ? "rotate-180 border-turq/40 bg-turq/10 text-turq"
                          : "border-line text-muted"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-clip"
                      >
                        <p className="px-5 pb-6 text-sm leading-relaxed text-muted md:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
