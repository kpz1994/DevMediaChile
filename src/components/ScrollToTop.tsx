import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles: Record<string, string> = {
  "/": "Dev Media Chile — Programación, Publicidad y Diseño",
  "/servicios": "Servicios — Dev Media Chile",
  "/portafolio": "Portafolio — Dev Media Chile",
  "/planes": "Planes y Precios — Dev Media Chile",
  "/proceso": "Nuestro Proceso — Dev Media Chile",
  "/contacto": "Contacto — Dev Media Chile",
};

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Salto inmediato: cada página nueva parte desde arriba, sin recorrido
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.title = titles[pathname] ?? titles["/"];
  }, [pathname]);

  return null;
}
