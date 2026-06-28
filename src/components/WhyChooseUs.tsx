import { benefitsData } from "../data";
import { Award, Palette, Zap, HeartHandshake, ShieldCheck, History } from "lucide-react";

const iconMap: { [key: string]: any } = {
  Award: Award,
  Palette: Palette,
  Zap: Zap,
  HeartHandshake: HeartHandshake,
  ShieldCheck: ShieldCheck,
  History: History,
};

export default function WhyChooseUs() {
  return (
    <section id="elegirnos" className="py-24 bg-black relative overflow-hidden border-t border-white/10">
      {/* Decorative Elements - Geometric Balance style */}
      <div className="absolute top-1/2 left-0 w-80 h-80 border border-white/5 rotate-45 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            [ Garantía • Valor Añadido ]
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase italic">
            ¿POR QUÉ ELEGIR TRIUNFO SPORT?
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base font-light tracking-wide">
            Garantizamos una experiencia sin contratiempos, cuidando desde la selección de la fibra de tela hasta los detalles de embalaje y despacho final.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsData.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon] || Award;
            return (
              <div
                id={`benefit-card-${index}`}
                key={index}
                className="group relative p-8 bg-neutral-950 border border-white/10 hover:border-white/20 rounded-none transition-all duration-300 shadow-lg overflow-hidden"
              >
                {/* Accent Background Grid - Geometric Balance style */}
                <div className="absolute -right-6 -bottom-6 w-24 h-24 border border-white/5 rotate-12 transition-colors duration-300" />

                <div className="relative z-10 space-y-6">
                  {/* Icon Box */}
                  <div className="inline-flex items-center justify-center bg-neutral-900 text-white p-3.5 rounded-none border border-white/10 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  {/* Title and Description */}
                  <div className="space-y-3">
                    <h3 className="font-display font-black text-lg text-white uppercase italic tracking-wider">
                      {benefit.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
