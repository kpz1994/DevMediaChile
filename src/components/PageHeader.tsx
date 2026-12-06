import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-clip border-b border-line pt-36 pb-14 md:pt-44 md:pb-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,black,transparent)]" />
      <div className="absolute -top-24 left-1/4 h-80 w-80 animate-drift rounded-full bg-turq/10 blur-[120px]" />
      <div className="absolute top-10 right-0 h-72 w-72 animate-drift-alt rounded-full bg-rojo/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.span
          variants={item}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 rounded-full border border-turq/30 bg-turq/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-turq"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-turq" />
          {eyebrow}
        </motion.span>

        <motion.h1
          variants={item}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-mist md:text-6xl"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            variants={item}
            initial="hidden"
            animate="visible"
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
