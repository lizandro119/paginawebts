import { paymentMethodsData } from "../data";
import { Coins, Smartphone, Building2, HelpCircle } from "lucide-react";

const iconMap: { [key: string]: any } = {
  Coins: Coins,
  Smartphone: Smartphone,
  Building2: Building2,
};

export default function PaymentMethods() {
  return (
    <section className="py-20 bg-neutral-950 relative overflow-hidden">
      {/* Divider lines */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-900 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-14">
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            [ Facilidad • Confianza ]
          </span>
          <h2 className="font-display font-black text-2xl sm:text-4xl text-white uppercase italic">
            MÉTODOS DE PAGO DISPONIBLES
          </h2>
          <p className="max-w-xl mx-auto text-neutral-400 text-sm">
            Facilitamos tu proceso de compra. Aceptamos diferentes opciones de pago seguros para iniciar la confección de tu pedido institucional o deportivo.
          </p>
        </div>

        {/* Payments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {paymentMethodsData.map((method, index) => {
            const IconComponent = iconMap[method.iconName] || HelpCircle;
            return (
              <div
                id={`payment-card-${index}`}
                key={index}
                className="flex items-start p-6 sm:p-8 bg-neutral-900 border border-white/10 rounded-none gap-5 group hover:border-white/20 transition-all duration-300"
              >
                {/* Custom Icon Wrapper - Geometric Balance style */}
                <div className="p-4 rounded-none bg-neutral-800 text-white flex items-center justify-center border border-white/10">
                  <IconComponent className="h-5 w-5" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-base text-white uppercase tracking-wider">
                    {method.name}
                  </h3>
                  <p className="text-neutral-450 text-xs leading-relaxed font-light">
                    {method.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informative footnote */}
        <p className="text-center text-[11px] text-neutral-500 font-mono uppercase tracking-widest mt-12">
          * Todo pedido inicia confección con un adelanto del 50% y saldo contra entrega.
        </p>
      </div>
    </section>
  );
}
