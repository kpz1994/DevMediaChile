import { Link } from "react-router-dom";
import { ArrowUp, Heart, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

const exploreLinks = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/servicios" },
  { label: "Portafolio", to: "/portafolio" },
  { label: "Planes y precios", to: "/planes" },
  { label: "Nuestro proceso", to: "/proceso" },
  { label: "Contacto", to: "/contacto" },
];

const serviceLinks = [
  "Desarrollo web",
  "Tiendas online",
  "Rediseño web",
  "Publicidad digital",
  "Diseño y branding",
  "SEO y posicionamiento",
];

export function Footer() {
  return (
    <footer className="relative overflow-clip border-t border-line bg-ink-2/60">
      <div className="mx-auto max-w-7xl px-6">
        {/* Columnas */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              Agencia digital chilena de la Región de Coquimbo que une
              programación, publicidad y diseño para hacer crecer tu negocio en
              internet.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Explora
            </h4>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-mist/75 transition-colors hover:text-turq"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Servicios
            </h4>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/servicios"
                    className="text-sm text-mist/75 transition-colors hover:text-turq"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
              Contacto
            </h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href="mailto:creacioneswebcarlos@gmail.com"
                  className="flex items-center gap-3 text-sm break-all text-mist/75 transition-colors hover:text-turq"
                >
                  <Mail className="h-4 w-4 shrink-0 text-turq" />
                  creacioneswebcarlos@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+56966952909"
                  className="flex items-center gap-3 text-sm text-mist/75 transition-colors hover:text-turq"
                >
                  <Phone className="h-4 w-4 shrink-0 text-turq" />
                  +56 9 6695 2909
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-mist/75">
                <MapPin className="h-4 w-4 shrink-0 text-turq" />
                Región de Coquimbo, Chile
              </li>
            </ul>
          </div>
        </div>

        {/* Marca gigante: su tamaño depende del ancho del contenedor (cqw),
            no de la pantalla, así nunca se corta en monitores grandes */}
        <div
          aria-hidden="true"
          className="@container pointer-events-none select-none overflow-clip border-t border-line py-8"
        >
          <p className="bg-gradient-to-r from-turq/25 via-mist/15 to-rojo/25 bg-clip-text text-center font-display text-[12.6cqw] leading-none font-bold tracking-tight whitespace-nowrap text-transparent">
            DEV MEDIA CHILE
          </p>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-line py-7 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Dev Media Chile — Todos los derechos
            reservados.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            Hecho con
            <Heart className="h-3.5 w-3.5 text-rojo" fill="currentColor" />
            en Chile
          </p>
          <Link
            to="/"
            aria-label="Volver al inicio"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:border-turq/50 hover:text-turq"
          >
            <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
