import { ArrowUpRight } from "lucide-react";
import { heroStats, projects } from "../data";
import { PageHeader } from "../components/PageHeader";
import { Reveal } from "../components/Reveal";
import { CtaBanner } from "../components/CtaBanner";
import { ProjectShot } from "../components/ProjectShot";

export default function Portafolio() {
  return (
    <>
      <PageHeader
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

      {/* Banda de estadísticas */}
      <section className="border-b border-line bg-ink-2/40 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-bold text-turq md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Proyectos */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-6 md:space-y-28">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={project.name}>
                <article className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  {/* Captura real dentro de un marco de navegador */}
                  <div
                    className={`overflow-clip rounded-3xl border border-line shadow-2xl shadow-black/40 transition-colors duration-500 group-hover:border-turq/40 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <ProjectShot project={project} ratio="aspect-video" />
                  </div>

                  {/* Contenido */}
                  <div className={reversed ? "lg:order-1" : ""}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-turq">
                      {project.category}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-mist md:text-4xl">
                      {project.name}
                    </h2>
                    <p className="mt-4 max-w-xl leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link mt-8 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
                    >
                      Visitar {project.domain}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title={
          <>
            Tu proyecto podría ser{" "}
            <span className="font-accent font-normal italic text-turq">
              el próximo
            </span>
          </>
        }
        description="Escríbenos y te mostramos cómo se vería tu negocio con un sitio web a la altura."
      />
    </>
  );
}
