import {
  Boxes,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode,
  Flame,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Leaf,
  Megaphone,
  PenTool,
  Rocket,
  Server,
  ShoppingBag,
  Store,
  Target,
  Terminal,
  TrendingUp,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";

type TechItem = {
  name: string;
  icon: LucideIcon;
  accent: "turq" | "rojo";
};

/* ------------------------- Stack de desarrollo ------------------------- */

const devStack: TechItem[] = [
  { name: "React", icon: Braces, accent: "turq" },
  { name: "Node.js", icon: Code2, accent: "rojo" },
  { name: "Python", icon: Terminal, accent: "turq" },
  { name: "TypeScript", icon: FileCode, accent: "rojo" },
  { name: "JavaScript", icon: Cpu, accent: "turq" },
  { name: "PHP", icon: Server, accent: "rojo" },
  { name: "Laravel", icon: Layers, accent: "turq" },
  { name: "Vue.js", icon: Boxes, accent: "rojo" },
  { name: "Next.js", icon: Rocket, accent: "turq" },
  { name: "WordPress", icon: Globe, accent: "rojo" },
];

/* --------------------- Plataformas y herramientas ---------------------- */

const toolsStack: TechItem[] = [
  { name: "Shopify", icon: Store, accent: "turq" },
  { name: "WooCommerce", icon: ShoppingBag, accent: "rojo" },
  { name: "MySQL", icon: Database, accent: "turq" },
  { name: "PostgreSQL", icon: HardDrive, accent: "rojo" },
  { name: "MongoDB", icon: Leaf, accent: "turq" },
  { name: "Firebase", icon: Flame, accent: "rojo" },
  { name: "Docker", icon: Container, accent: "turq" },
  { name: "Git & GitHub", icon: GitBranch, accent: "rojo" },
  { name: "AWS", icon: Cloud, accent: "turq" },
  { name: "Tailwind CSS", icon: Wind, accent: "rojo" },
  { name: "Figma", icon: PenTool, accent: "turq" },
  { name: "Google Ads", icon: Target, accent: "rojo" },
  { name: "Meta Ads", icon: Megaphone, accent: "turq" },
  { name: "Analytics", icon: TrendingUp, accent: "rojo" },
];

/* ------------------------------ Fila tech ------------------------------ */

function TechRow({
  items,
  reverse = false,
}: {
  items: TechItem[];
  reverse?: boolean;
}) {
  const row = reverse ? [...items].reverse() : items;
  return (
    <div className="relative overflow-clip">
      <div
        className={`flex w-max animate-marquee hover:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1}>
            {row.map((tech) => {
              const Icon = tech.icon;
              return (
                <span
                  key={`${copy}-${tech.name}`}
                  className="mr-4 flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-card px-5 py-3 transition-colors duration-300 hover:border-turq/50"
                >
                  <Icon
                    className={`h-4 w-4 ${
                      tech.accent === "turq" ? "text-turq" : "text-rojo"
                    }`}
                    strokeWidth={1.8}
                  />
                  <span className="text-sm font-semibold whitespace-nowrap text-mist/85">
                    {tech.name}
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- Sección ------------------------------ */

export function TechStack() {
  return (
    <section className="relative overflow-clip border-b border-line py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-12 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-turq/30 bg-turq/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-turq">
            <span className="h-1.5 w-1.5 rounded-full bg-turq" />
            Stack tecnológico
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-mist md:text-4xl">
            Las tecnologías que{" "}
            <span className="font-accent font-normal italic text-turq">
              dominamos
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Elegimos la herramienta correcta para cada proyecto: desde el
            desarrollo backend y las bases de datos, hasta el diseño y la
            pauta publicitaria.
          </p>
        </Reveal>
      </div>

      <div className="relative space-y-4 md:space-y-5">
        {/* Fundidos laterales */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent md:w-32" />

        <TechRow items={devStack} />
        <TechRow items={toolsStack} reverse />
      </div>
    </section>
  );
}
