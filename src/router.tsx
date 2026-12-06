import type { ReactNode } from "react";
import { HashRouter, MemoryRouter } from "react-router-dom";

/**
 * Las rutas con "#" (HashRouter) permiten compartir enlaces y usar el botón
 * "atrás" del navegador. Pero cuando el sitio se muestra dentro de un marco
 * aislado (vista previa embebida, srcdoc, blob) el navegador bloquea el
 * historial y un clic en el menú puede sacar al visitante del sitio.
 *
 * Por eso se comprueba primero si el historial funciona: si no, se navega en
 * memoria y el sitio sigue operando con normalidad.
 */
function canUseHashRouting(): boolean {
  try {
    const { protocol, href } = window.location;
    if (protocol !== "http:" && protocol !== "https:" && protocol !== "file:") {
      return false;
    }
    // Prueba real: cambiar solo el fragmento y restaurar la URL original.
    window.history.replaceState(window.history.state, "", "#/__dmc");
    window.history.replaceState(window.history.state, "", href);
    return true;
  } catch {
    return false;
  }
}

const hashRouting = canUseHashRouting();

export function AppRouter({ children }: { children: ReactNode }) {
  return hashRouting ? (
    <HashRouter>{children}</HashRouter>
  ) : (
    <MemoryRouter>{children}</MemoryRouter>
  );
}
