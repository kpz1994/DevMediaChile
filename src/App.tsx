import { Route, Routes } from "react-router-dom";
import { MotionConfig, motion, useScroll } from "framer-motion";
import { AppRouter } from "./router";
import { ErrorBoundary, SiteFallback } from "./components/ErrorBoundary";
import { ScrollToTop } from "./components/ScrollToTop";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { DevIA } from "./components/chatbot/DevIA";
import { CartProvider } from "./cart/CartContext";
import { CartDrawer } from "./cart/CartDrawer";
import { CartToast } from "./cart/CartToast";
import Home from "./pages/Home";
import Servicios from "./pages/Servicios";
import Portafolio from "./pages/Portafolio";
import Planes from "./pages/Planes";
import Proceso from "./pages/Proceso";
import Contacto from "./pages/Contacto";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 right-0 left-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-turq via-turq-soft to-rojo"
    />
  );
}

export default function App() {
  return (
    <ErrorBoundary fallback={<SiteFallback />}>
      {/* reducedMotion="user": respeta la preferencia de menos movimiento */}
      <MotionConfig reducedMotion="user">
        <AppRouter>
          <CartProvider>
            <ScrollToTop />
            <ScrollProgress />
            <div className="bg-noise pointer-events-none fixed inset-0 z-[90] opacity-[0.05]" />
            <div className="relative min-h-screen bg-ink font-body text-mist">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/servicios" element={<Servicios />} />
                  <Route path="/portafolio" element={<Portafolio />} />
                  <Route path="/planes" element={<Planes />} />
                  <Route path="/proceso" element={<Proceso />} />
                  <Route path="/contacto" element={<Contacto />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </main>
              <Footer />
              {/* El asistente es un extra: si fallara, el sitio sigue funcionando */}
              <ErrorBoundary>
                <DevIA />
              </ErrorBoundary>
            </div>
            {/* El carrito es un extra: si fallara, el sitio sigue funcionando */}
            <ErrorBoundary>
              <CartDrawer />
            </ErrorBoundary>
            <ErrorBoundary>
              <CartToast />
            </ErrorBoundary>
          </CartProvider>
        </AppRouter>
      </MotionConfig>
    </ErrorBoundary>
  );
}
