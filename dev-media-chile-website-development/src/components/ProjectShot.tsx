import { Lock } from "lucide-react";
import type { Project } from "../data";

type ProjectShotProps = {
  project: Project;
  /** Proporción del área de la captura */
  ratio?: "aspect-[4/3]" | "aspect-video";
};

/**
 * Captura real de la portada del sitio dentro de un marco de navegador.
 * Las capturas viven dentro del proyecto: cargan al instante y no dependen
 * de servicios externos.
 */
export function ProjectShot({
  project,
  ratio = "aspect-[4/3]",
}: ProjectShotProps) {
  return (
    <div className="bg-surface">
      {/* Barra del navegador */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rojo" />
          <span className="h-2.5 w-2.5 rounded-full bg-mist/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-turq" />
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

      {/* Captura de la portada */}
      <div className={`overflow-clip ${ratio}`}>
        <img
          src={project.image}
          alt={`Captura de la portada del sitio ${project.domain}`}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-full w-full origin-top object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}
