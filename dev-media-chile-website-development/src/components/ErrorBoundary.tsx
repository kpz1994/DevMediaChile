import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Qué mostrar si algo falla. Por defecto, nada. */
  fallback?: ReactNode;
};

type State = { failed: boolean };

/**
 * Aísla los errores de una parte de la interfaz para que un fallo puntual
 * (por ejemplo en un widget) nunca deje todo el sitio en blanco.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("[Dev Media Chile] Error de interfaz:", error);
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null;
    return this.props.children;
  }
}

/** Pantalla de respaldo para un error general del sitio. */
export function SiteFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="font-display text-2xl font-bold text-mist">
        Dev Media Chile
      </p>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
        Algo no cargó como debía. Recarga la página o escríbenos directo por
        WhatsApp.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="cursor-pointer rounded-full bg-turq px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-turq-soft"
        >
          Recargar página
        </button>
        <a
          href="https://wa.me/56966952909"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-mist transition-colors hover:border-turq/60 hover:text-turq"
        >
          WhatsApp +56 9 6695 2909
        </a>
      </div>
    </div>
  );
}
