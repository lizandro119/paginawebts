import { useState, useEffect } from "react";
import { MessageSquare, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppButton() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Show initial tooltip after 3 seconds, hide after 10
    const tooltipShowTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    const tooltipHideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 12000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(tooltipShowTimer);
      clearTimeout(tooltipHideTimer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Back to top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            id="floating-back-to-top"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="p-3.5 bg-neutral-900 hover:bg-white text-white hover:text-black rounded-none border border-white/10 hover:border-transparent transition-all duration-300 shadow-xl focus:outline-none"
            aria-label="Volver al inicio de la página"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp button container */}
      <div className="relative group">
        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="absolute right-16 bottom-2 bg-neutral-900 border border-white/10 text-white text-xs px-4 py-2.5 rounded-none shadow-2xl whitespace-nowrap hidden sm:block pointer-events-none"
            >
              <div className="flex flex-col">
                <span className="font-bold text-white">¿Buscas cotizar uniformes?</span>
                <span className="text-[10px] text-neutral-450 mt-0.5">Asesoría directa y mockups gratis</span>
              </div>
              <div className="absolute right-[-6px] top-1/2 transform -translate-y-1/2 w-3 h-3 bg-neutral-900 border-t border-r border-white/10 rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse Ripple Effect square borders - Geometric Balance style */}
        <span className="absolute inset-0 border border-emerald-500/25 animate-ping pointer-events-none" />
        <span className="absolute inset-[-4px] border border-emerald-500/15 animate-pulse pointer-events-none" />

        {/* Real CTA Button Link */}
        <a
          id="global-floating-whatsapp-btn"
          href="https://wa.me/51954133568?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20sus%20prendas%20deportivas."
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTooltip(true)}
          className="flex items-center justify-center p-4 sm:p-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-none shadow-[0_4px_30px_rgba(16,185,129,0.3)] transition-all duration-300 transform hover:-translate-y-1"
          aria-label="Contactar por WhatsApp"
        >
          <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 fill-white" />
        </a>
      </div>
    </div>
  );
}
