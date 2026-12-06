import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={`mb-14 md:mb-16 ${centered ? "flex flex-col items-center text-center" : ""}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-turq/30 bg-turq/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-turq">
        <span className="h-1.5 w-1.5 rounded-full bg-turq" />
        {eyebrow}
      </span>
      <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-mist md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
