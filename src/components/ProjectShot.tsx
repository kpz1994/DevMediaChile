import { ArrowUpRight, ChevronLeft, ChevronRight, Lock, RotateCw } from "lucide-react";
import type { Project } from "../data";

type ProjectShotProps = {
  project: Project;
  /** Proporción del área de la captura */
  ratio?: "aspect-[4/3]" | "aspect-video";
};

/**
 * Captura real de la portada del sitio dentro de un marco de navegador.
 * Toda la captura enlaza al sitio en vivo; al pasar el mouse la imagen hace
 * zoom, cruza un brillo y aparece el botón "Visitar sitio". Las capturas viven
 * dentro del proyecto: cargan al instante y no dependen de servicios externos.
 */
export function ProjectShot({
  project,
  ratio = "aspect-[4/3]",
}: ProjectShotProps) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visitar el sitio ${project.domain}`}
      className="group/shot relative block bg-surface"
    >
      {/* Barra del navegador */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rojo" />
          <span className="h-2.5 w-2.5 rounded-full bg-mist/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-turq" />
        </span>
        <span className="hidden shrink-0 items-center gap-1 text-muted sm:flex" aria-hidden="true">
          <ChevronLeft className="h-3.5 w-3.5" />
          <ChevronRight className="h-3.5 w-3.5" />
          <RotateCw className="h-3 w-3" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-ink px-3 py-1 text-[11px] font-medium text-muted">
          <Lock className="h-3 w-3 shrink-0 text-turq" aria-hidden="true" />
          <span className="truncate">{project.domain}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-turq">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-turq" />
          En línea
        </span>
      </div>

      {/* Captura de la portada con interacción */}
      <div className={`relative overflow-clip ${ratio}`}>
        <img
          src={project.image}
          alt={`Captura de la portada del sitio ${project.domain}`}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full origin-top object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.06]"
        />

        {/* Brillo que cruza la captura al pasar el mouse */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover/shot:translate-x-full"
        />

        {/* Velo inferior + botón "Visitar sitio" */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/85 via-ink/25 to-transparent opacity-0 transition-opacity duration-500 group-hover/shot:opacity-100"
        >
          <span className="mb-6 flex translate-y-3 items-center gap-2 rounded-full bg-turq px-5 py-2.5 text-sm font-semibold text-ink opacity-0 shadow-[0_10px_36px_-10px_rgba(11,155,194,0.8)] transition-all duration-500 group-hover/shot:translate-y-0 group-hover/shot:opacity-100">
            Visitar sitio
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </span>
      </div>
    </a>
  );
}
