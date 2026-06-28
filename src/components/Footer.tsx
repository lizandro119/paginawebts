import React from "react";
import { Trophy, ArrowUp, Mail, MapPin, Phone, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-neutral-950 text-neutral-400 border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-6">
            <a href="#inicio" className="flex items-center gap-4 group focus:outline-none">
              <div className="w-8 h-8 bg-white text-black font-black flex items-center justify-center rotate-45 transition-transform group-hover:rotate-135 duration-500 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                <span className="-rotate-45 font-display text-base font-black">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-wider text-white leading-none uppercase italic">
                  Triunfo
                </span>
                <span className="font-display font-medium text-xs tracking-widest text-neutral-450 leading-none uppercase mt-0.5">
                  Sport
                </span>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm font-light tracking-wide">
              Especialistas en confección textil de ropa deportiva personalizada de alta calidad en Cusco, Perú. Diseñamos y fabricamos prendas inteligentes para clubes, colegios e instituciones.
            </p>
            {/* Social media links */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-none bg-neutral-900 hover:bg-white hover:text-black border border-white/10 text-neutral-400 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-none bg-neutral-900 hover:bg-white hover:text-black border border-white/10 text-neutral-400 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wider italic">
              Enlaces rápidos
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-light">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
              </li>
              <li>
                <a href="#productos" className="hover:text-white transition-colors">Productos</a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a>
              </li>
              <li>
                <a href="#elegirnos" className="hover:text-white transition-colors">¿Por qué elegirnos?</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">Galería de fotos</a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors">Contacto directo</a>
              </li>
            </ul>
          </div>

          {/* Direct Address / Quick Contact */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wider italic">
              Datos de contacto
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-neutral-500 shrink-0 mt-0.5" />
                <span>Av. El Sol 450, Cusco, Perú</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-neutral-500 shrink-0" />
                <span>+51 954 133 568</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-neutral-500 shrink-0" />
                <span>contacto@triunfosport.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-neutral-500 gap-4">
          <div>
            <p>© {currentYear} Triunfo Sport. Todos los derechos reservados.</p>
            <p className="mt-1">Confección de ropa deportiva de alta gama. Cusco, Perú.</p>
          </div>

          {/* Back to top button */}
          <button
            id="back-to-top-footer-btn"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-white text-neutral-400 hover:text-black border border-white/10 px-4 py-2.5 rounded-none transition-all duration-300 font-mono text-[10px] uppercase tracking-widest cursor-pointer"
          >
            <span>Volver arriba</span>
            <ArrowUp className="h-4.5 w-4.5 animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
}
