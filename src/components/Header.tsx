import { useState, useEffect } from "react";
import { Menu, X, Phone, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Productos", href: "#productos" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Elegirnos", href: "#elegirnos" },
    { name: "Galería", href: "#galeria" },
    { name: "Contacto", href: "#contacto" },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/90 backdrop-blur-md border-b border-neutral-800/80 py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              id="header-logo-link"
              href="#inicio"
              className="flex items-center gap-4 group focus:outline-none"
            >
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

            {/* Desktop Nav */}
            <nav id="desktop-nav" className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    id={`nav-link-${link.name.toLowerCase()}`}
                    key={link.name}
                    href={link.href}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-none ${
                      isActive
                        ? "text-white bg-neutral-900 border-b-2 border-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <a
                id="header-whatsapp-cta"
                href="https://wa.me/51954133568?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20sus%20prendas%20deportivas."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-transparent text-white border border-white hover:bg-white hover:text-black px-6 py-3 rounded-none font-display font-bold text-xs uppercase tracking-widest transition-all duration-300"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>+51 954 133 568</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-white transition-all"
                aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden border-t border-neutral-800/80 bg-black/95 backdrop-blur-lg overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      id={`mobile-link-${link.name.toLowerCase()}`}
                      key={link.name}
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`block px-4 py-3 rounded-none text-base font-bold uppercase tracking-wider transition-all ${
                        isActive
                          ? "bg-neutral-900 text-white border-l-4 border-white"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
                <div className="pt-4">
                  <a
                    id="mobile-whatsapp-cta"
                    href="https://wa.me/51954133568?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20sus%20prendas%20deportivas."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-white text-black hover:bg-neutral-200 py-3.5 rounded-none font-display font-extrabold uppercase tracking-widest text-sm transition-all shadow-lg w-full"
                  >
                    <Phone className="h-4 w-4" />
                    <span>WhatsApp: +51 954 133 568</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
