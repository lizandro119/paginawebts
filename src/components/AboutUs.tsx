import { ShieldCheck, Flame, Cpu, Users } from "lucide-react";
import { motion } from "motion/react";

export default function AboutUs() {
  const values = [
    {
      icon: Flame,
      title: "Pasión Deportiva",
      desc: "Entendemos la mística de cada escudo y camiseta. Diseñamos para que juegues con orgullo.",
    },
    {
      icon: ShieldCheck,
      title: "Telas Tecnológicas",
      desc: "Materiales respirables, elásticos y de alta resistencia al roce e impactos.",
    },
    {
      icon: Cpu,
      title: "Sublimación Digital",
      desc: "Tecnología que fusiona las tintas con la fibra, garantizando colores vivos para siempre.",
    },
    {
      icon: Users,
      title: "Trabajo en Equipo",
      desc: "Acompañamos a tu institución paso a paso, desde la cotización hasta la gran final.",
    },
  ];

  return (
     <section id="nosotros" className="py-24 bg-black relative overflow-hidden border-t border-white/10">
      {/* Visual background decorations - Geometric Balance style */}
      <div className="absolute right-0 top-1/4 w-96 h-96 border border-white/5 rotate-45 pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 border border-white/5 -rotate-12 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Story details */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase font-bold block">
                [ Nosotros • Confección de Campeones ]
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase italic leading-tight">
                PASIÓN POR LA CALIDAD, <br />
                <span className="text-neutral-400">HECHA PARA EL TRIUNFO</span>
              </h2>
            </div>

            <div className="space-y-6 text-neutral-400 text-sm sm:text-base leading-relaxed font-light tracking-wide">
              <p>
                En <strong className="text-white font-semibold font-display">Triunfo Sport</strong> somos especialistas líderes en el diseño y la confección de ropa deportiva personalizada de alto rendimiento. Nuestra misión es dotar a clubes, colegios, empresas, ligas de fútbol, básquet, vóley y agrupaciones de toda índole con indumentaria técnica que inspire seguridad y orgullo.
              </p>
              <p>
                Desde nuestro taller central en <strong className="text-white">Calle Pera con Trinitarias</strong>, trabajamos de manera minuciosa con cada cliente para crear uniformes a la medida que conjuguen ergonomía, telas inteligentes que disipan el calor y diseños gráficos modernos con acabados de costura industrial. No solo hacemos ropa: tejemos el uniforme con el que tu equipo alcanzará la victoria.
              </p>
            </div>

            {/* Quick stats banner */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div className="space-y-1">
                <p className="text-3xl font-display font-black text-white italic">01</p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-450 font-mono">
                  Atención Rápida
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-display font-black text-white italic">100%</p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-450 font-mono">
                  Personalizado
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-display font-black text-white italic">PREMIUM</p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-450 font-mono">
                  Telas Tecnológicas
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Values grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="p-6 bg-neutral-950 hover:bg-neutral-900 border border-white/10 hover:border-white/20 rounded-none transition-all duration-300 group shadow-md"
                  >
                    <div className="bg-neutral-900 group-hover:bg-white text-white group-hover:text-black w-12 h-12 rounded-none flex items-center justify-center mb-5 transition-colors border border-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display font-bold text-base text-white mb-2 uppercase italic tracking-wider">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
