import { ArrowRight, MessageSquare, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Video & Image with Dark Vignette */}
      <div className="absolute inset-0 z-0">
        {/* Fallback Image */}
        <img
          src="/src/assets/images/hero_sports_apparel_1782576526158.jpg"
          alt="Triunfo Sport Hero de Alto Rendimiento"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20 scale-105 filter brightness-90 saturate-50 pointer-events-none"
          referrerPolicy="no-referrer"
        />
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 scale-105 filter brightness-75 contrast-105 saturate-[0.6] pointer-events-none transition-opacity duration-1000"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-sewing-machine-operator-at-work-in-a-factory-40342-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/75" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Decorative Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35 pointer-events-none z-1" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-neutral-950 border border-white/10 px-4 py-2 rounded-none text-[10px] font-mono font-bold text-neutral-300 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 bg-white animate-pulse" />
            Confección 100% Personalizada en Ica, Perú
          </div>

          {/* Title */}
          <h1
            id="hero-main-heading"
            className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white tracking-tighter leading-none uppercase italic"
          >
            Prendas que <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-500">
              inspiran victorias
            </span>
          </h1>

          {/* Subtitle */}
          <p
            id="hero-subtitle"
            className="max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base font-light leading-relaxed tracking-widest uppercase"
          >
            Confeccionamos polos, shorts, casacas, busos, medias y uniformes deportivos personalizados con materiales de excelente calidad.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <a
              id="hero-cta-quote"
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 px-8 py-4.5 rounded-none font-display font-black text-xs uppercase tracking-widest transition-all duration-300 w-full sm:w-auto"
            >
              <span>Solicitar cotización</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              id="hero-cta-whatsapp"
              href="https://wa.me/51954133568?text=Hola,%20deseo%20informaci%C3%B3n%20sobre%20sus%20prendas%20deportivas."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-neutral-900 text-white hover:bg-neutral-800 border border-white/10 px-8 py-4.5 rounded-none font-display font-bold text-xs uppercase tracking-widest transition-all duration-300 w-full sm:w-auto"
            >
              <MessageSquare className="h-4 w-4 text-white" />
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating features / trust metrics */}
      <div className="absolute bottom-16 sm:bottom-20 left-0 w-full z-10 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-1 bg-black/90 border border-white/10 p-1 rounded-none shadow-2xl">
          <div className="text-center py-6 bg-neutral-950 border-r border-white/10">
            <p className="text-2xl font-display font-black text-white italic">100%</p>
            <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-mono mt-1">Garantía de Calidad</p>
          </div>
          <div className="text-center py-6 bg-neutral-950 border-r border-white/10">
            <p className="text-2xl font-display font-black text-white italic">ENTREGA RÁPIDA</p>
            <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-mono mt-1">Confección y Despacho</p>
          </div>
          <div className="text-center py-6 bg-neutral-950">
            <p className="text-2xl font-display font-black text-white italic">DISEÑO PROPIO</p>
            <p className="text-[9px] text-neutral-400 uppercase tracking-widest font-mono mt-1">Personalizado a Medida</p>
          </div>
        </div>
      </div>

      {/* Down Arrow Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <a
          id="scroll-to-products"
          href="#productos"
          className="flex flex-col items-center gap-1 text-neutral-500 hover:text-white transition-colors group"
          aria-label="Ver productos"
        >
          <span className="text-[10px] uppercase tracking-widest font-mono group-hover:opacity-100 transition-opacity">Productos</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
