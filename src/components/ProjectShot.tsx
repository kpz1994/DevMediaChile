import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCw,
} from "lucide-react";
import type { Project } from "../data";

type ProjectShotProps = {
  project: Project;
  /** Proporción del área de la captura */
  ratio?: "aspect-[4/3]" | "aspect-video";
};

/**
 * Visualización mejorada de un proyecto: la portada real del sitio dentro de un
 * marco de navegador, con la versión móvil real superpuesta en un teléfono.
 * Todo el conjunto enlaza al sitio en vivo; al pasar el cursor la captura hace
 * un zoom leve, un brillo la recorre, el teléfono se eleva y aparece el botón
 * "Visitar sitio". Las capturas viven dentro del proyecto: cargan al instante
 * y no dependen de servicios externos.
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
      className="block bg-surface"
    >
      {/* Barra del navegador */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rojo" />
          <span className="h-2.5 w-2.5 rounded-full bg-mist/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-turq" />
        </span>
        <span
          className="hidden shrink-0 items-center gap-1 text-muted sm:flex"
          aria-hidden="true"
        >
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

      {/* Captura de escritorio + teléfono */}
      <div className={`relative overflow-clip ${ratio}`}>
        <img
          src={project.image}
          alt={`Captura de la portada del sitio ${project.domain}`}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full origin-top object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />

        {/* Viñeta sutil para asentar el teléfono */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent"
        />

        {/* Brillo que recorre la captura al pasar el cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-1000 ease-out group-hover:translate-x-[560%] group-hover:opacity-100"
        />

        {/* Velo inferior al pasar el cursor (para leer el botón) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Botón Visitar sitio (abajo a la izquierda; el teléfono va a la derecha) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[5%] left-[4%] flex translate-y-3 items-center gap-2 rounded-full bg-turq px-5 py-2.5 text-sm font-semibold text-ink opacity-0 shadow-[0_10px_36px_-10px_rgba(11,155,194,0.8)] transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          Visitar sitio
          <ArrowUpRight className="h-4 w-4" />
        </div>

        {/* Teléfono con la versión móvil real */}
        {project.mobile && (
          <div
            aria-hidden="true"
            className="absolute right-[4%] bottom-[5%] hidden w-[24%] max-w-[150px] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[-2.5deg] sm:block"
          >
            <div className="overflow-clip rounded-[1.1rem] border-[3px] border-[#101c26] bg-ink shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] ring-1 ring-mist/15">
              {/* Parlante del teléfono */}
              <div className="flex justify-center bg-[#101c26] py-1">
                <span className="h-1 w-8 rounded-full bg-mist/20" />
              </div>
              <img
                src={project.mobile}
                alt=""
                width={450}
                height={974}
                loading="lazy"
                decoding="async"
                className="aspect-[390/790] w-full object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>
    </a>
  );
}
