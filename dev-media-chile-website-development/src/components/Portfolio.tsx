import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Globe } from "lucide-react";
import { projects } from "../data";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { ProjectShot } from "./ProjectShot";

export function Portfolio() {
  return (
    <section
      id="portafolio"
      className="scroll-mt-24 border-y border-line bg-ink-2/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Portafolio"
          title={
            <>
              Proyectos reales,{" "}
              <span className="font-accent font-normal italic text-turq">
                publicados y en línea
              </span>
            </>
          }
          description="Capturas reales de sitios que diseñamos y desarrollamos para clientes de distintas industrias en Chile. Cada proyecto se construye a medida: sin plantillas genéricas ni atajos."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 0.12}
              className={`${index === 1 ? "lg:translate-y-10" : ""} ${
                // En tablet (2 columnas) una última tarjeta impar se centra
                projects.length % 2 === 1 && index === projects.length - 1
                  ? "md:max-lg:col-span-2 md:max-lg:mx-auto md:max-lg:w-[calc(50%-0.75rem)]"
                  : ""
              }`}
            >
              <article className="group flex h-full flex-col overflow-clip rounded-3xl border border-line bg-card transition-all duration-500 hover:-translate-y-2 hover:border-turq/40 hover:shadow-[0_30px_80px_-30px_rgba(11,155,194,0.35)]">
                {/* Captura real del sitio */}
                <ProjectShot project={project} />

                {/* Contenido */}
                <div className="flex flex-1 flex-col border-t border-line p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-turq">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-mist">
                    {project.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 text-[11px] font-medium text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mist transition-colors duration-300 hover:text-turq"
                  >
                    <Globe className="h-4 w-4" />
                    Visitar sitio
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-16 text-center lg:mt-24">
          <Link
            to="/portafolio"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
          >
            Ver portafolio completo
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
