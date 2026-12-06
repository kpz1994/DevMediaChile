import { useEffect, useState } from "react";
import { animate, motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play, TrendingUp } from "lucide-react";
import { LogoMark } from "./Logo";
import { ParticleField } from "./ParticleField";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Contador animado para las estadísticas */
function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{display}</span>;
}

const stats = [
  { value: 40, prefix: "+", suffix: "", label: "Proyectos entregados" },
  { value: 3, prefix: "", suffix: " en 1", label: "Servicios en una agencia" },
  { value: 10, prefix: "", suffix: " días", label: "Entrega promedio" },
  { value: 24, prefix: "", suffix: " hrs", label: "Tiempo de respuesta" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-clip pt-[130px] pb-16 md:pt-[170px] md:pb-24"
    >
      {/* Resplandores en movimiento */}
      <div className="absolute -top-32 -left-32 h-[440px] w-[440px] animate-drift rounded-full bg-turq/15 blur-[140px]" />
      <div className="absolute top-1/3 -right-40 h-[440px] w-[440px] animate-drift-alt rounded-full bg-rojo/10 blur-[150px]" />

      {/* Aurora futurista: luz cónica rotatoria */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2">
        <div
          className="h-full w-full animate-aurora rounded-full opacity-25 blur-[110px]"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(11,155,194,0.55) 70deg, transparent 140deg, rgba(255,92,92,0.4) 250deg, transparent 320deg)",
          }}
        />
      </div>

      {/* Red de partículas tecnológica */}
      <div className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]">
        <ParticleField className="h-full w-full" />
      </div>

      {/* Grilla */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]" />

      {/* Líneas de escaneo */}
      <div className="absolute inset-x-0 top-0 h-px animate-scan bg-gradient-to-r from-transparent via-turq/40 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px animate-scan [animation-delay:4s] bg-gradient-to-r from-transparent via-rojo/25 to-transparent" />

      {/* Piso holográfico en perspectiva (la grilla avanza hacia el visitante) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] overflow-clip [mask-image:linear-gradient(to_top,black_35%,transparent)]">
        <div className="absolute -inset-x-1/2 -top-[80%] bottom-0 origin-bottom [transform:perspective(750px)_rotateX(62deg)]">
          <div className="bg-grid-floor animate-grid-floor absolute inset-x-0 -top-14 bottom-0" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Columna izquierda */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap text-muted">
              <span className="h-2 w-2 shrink-0 animate-pulse-ring rounded-full bg-turq" />
              <span>
                Agencia digital ·{" "}
                <span className="hidden min-[440px]:inline">Región de </span>
                Coquimbo
              </span>
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-[clamp(2.7rem,6.2vw,5.1rem)] font-bold leading-[0.98] tracking-tight text-mist"
          >
            PROGRAMAMOS
            <span className="block text-stroke">DISEÑAMOS</span>
            <span className="block">
              <span className="font-accent font-normal italic text-rojo">
                &amp;
              </span>{" "}
              PUBLICITAMOS
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            Somos <span className="font-semibold text-mist">Dev Media Chile</span>:
            la agencia que une código, diseño y marketing para convertir tu idea
            en un sitio web rápido, una marca memorable y campañas que venden.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contacto"
              className="group inline-flex items-center gap-2.5 rounded-full bg-turq px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:bg-turq-soft hover:shadow-[0_14px_44px_-12px_rgba(11,155,194,0.7)]"
            >
              Cotiza tu proyecto
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/planes"
              className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-mist transition-all duration-300 hover:border-turq/60 hover:text-turq"
            >
              Ver planes y precios
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-bold text-turq md:text-3xl">
                  {stat.prefix}
                  <CountUp value={stat.value} />
                  {stat.suffix}
                </p>
                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Columna derecha: composición visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden h-[540px] lg:block"
          aria-hidden="true"
        >
          {/* Insignia circular rotatoria */}
          <div className="absolute -top-5 right-4 z-20 h-32 w-32">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full animate-rotate-slow"
            >
              <defs>
                <path
                  id="dmc-circle"
                  d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
                />
              </defs>
              <text
                className="fill-mist/60 font-display text-[9px] font-semibold uppercase"
                style={{ letterSpacing: "2.4px" }}
              >
                <textPath href="#dmc-circle">
                  Dev Media Chile · Programación · Diseño ·
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <LogoMark size={36} />
            </div>
          </div>

          {/* Ventana de código */}
          <div className="absolute top-12 left-0 w-[400px] animate-float overflow-clip rounded-2xl border border-line bg-surface/90 shadow-2xl shadow-black/60 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-rojo" />
              <span className="h-3 w-3 rounded-full bg-mist/25" />
              <span className="h-3 w-3 rounded-full bg-turq" />
              <span className="ml-3 rounded-md bg-ink px-3 py-1 text-[11px] font-medium text-muted">
                devmedia.cl
              </span>
            </div>
            <pre className="overflow-clip p-5 font-mono text-[12.5px] leading-[1.7]">
              <code>
                <span className="block text-muted">
                  {"<!-- Dev Media Chile -->"}
                </span>
                <span className="block text-turq">{"<agencia"}</span>
                <span className="block">
                  {"  nombre="}
                  <span className="text-rojo-soft">{'"Dev Media Chile"'}</span>
                </span>
                <span className="block">{"  servicios={["}</span>
                <span className="block text-mist">{'    "programación",'}</span>
                <span className="block text-mist">{'    "publicidad",'}</span>
                <span className="block text-mist">{'    "diseño"'}</span>
                <span className="block">{"  ]}"}</span>
                <span className="block">
                  {"  entrega="}
                  <span className="text-rojo-soft">{'"a tiempo"'}</span>
                </span>
                <span className="block">
                  <span className="text-turq">{"/>"}</span>
                  <span className="ml-1.5 inline-block h-4 w-2.5 translate-y-0.5 animate-blink bg-turq/80" />
                </span>
              </code>
            </pre>
          </div>

          {/* Tarjeta de analítica */}
          <div className="absolute bottom-2 -left-2 w-[260px] animate-float-slow rotate-[-5deg] rounded-2xl border border-line bg-surface/90 p-5 shadow-2xl shadow-black/50 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Crecimiento web
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-turq/15 px-2.5 py-1 text-[11px] font-bold text-turq">
                <TrendingUp className="h-3 w-3" />
                +247%
              </span>
            </div>
            <div className="mt-4 flex h-20 items-end gap-1.5">
              {[35, 55, 42, 68, 58, 82, 100].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm ${
                    i === 6 ? "bg-rojo" : "bg-turq/60"
                  }`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Chips flotantes */}
          <div className="absolute top-2 left-6 animate-float rounded-xl border border-turq/30 bg-turq/10 px-4 py-2 font-mono text-sm font-semibold text-turq backdrop-blur">
            {"</>"}
          </div>
          <div className="absolute right-8 bottom-24 animate-float-slow rounded-xl border border-rojo/30 bg-rojo/10 px-4 py-2.5 text-rojo backdrop-blur">
            <Play className="h-4 w-4" fill="currentColor" />
          </div>

          {/* Resplandor central */}
          <div className="absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-turq/10 blur-[120px]" />
        </motion.div>
      </div>
    </section>
  );
}
