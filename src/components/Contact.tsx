import React, { useState } from "react";
import { Phone, MapPin, Send, MessageCircle, HelpCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    prenda: "Uniformes Completos",
    quantity: "20 a 50 unidades",
    details: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile WhatsApp pre-filled message text
    const textMessage = `¡Hola Triunfo Sport! Deseo solicitar una cotización con los siguientes detalles:
- *Nombre/Club/Institución:* ${formData.name || "Interesado"}
- *Prenda de Interés:* ${formData.prenda}
- *Cantidad Estimada:* ${formData.quantity}
- *Detalles Adicionales:* ${formData.details || "Deseo recibir asesoramiento técnico sobre telas y diseños."}`;

    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/51954133568?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section id="contacto" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          {/* Left: Contact Info & Maps */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <span className="text-xs font-mono tracking-widest text-neutral-450 uppercase font-bold block">
                [ Ubicación • Cotizaciones ]
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase italic leading-tight">
                VISÍTANOS O CONTACTA <br />
                <span className="text-neutral-400">DESDE CUALQUIER LUGAR</span>
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Estamos ubicados en una zona central y accesible de la ciudad imperial del Cusco. Puedes visitarnos en nuestro taller para revisar muestras físicas de nuestras telas (Dry-Fit, Micro-gofrada, etc.), o solicitar un mockup digital totalmente gratis escribiéndonos por WhatsApp.
              </p>
            </div>

            {/* Direct Info List */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4 p-5 bg-neutral-950 border border-white/10 rounded-none">
                <div className="bg-white text-black p-3 rounded-none flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Dirección Física</h4>
                  <p className="text-neutral-400 text-sm mt-1">Av. El Sol 450, Cusco, Perú</p>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <a
                href="https://wa.me/51954133568"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 bg-neutral-950 border border-white/10 hover:border-white/20 rounded-none transition-all duration-300 group"
              >
                <div className="bg-white group-hover:bg-emerald-500 group-hover:text-white text-black p-3 rounded-none flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider group-hover:text-emerald-400 transition-colors">
                    Atención por WhatsApp
                  </h4>
                  <p className="text-neutral-400 text-sm mt-1">+51 954 133 568</p>
                  <span className="inline-block text-[10px] text-emerald-400 font-mono uppercase tracking-widest mt-1">
                    ● En línea ahora • Respuesta veloz
                  </span>
                </div>
              </a>
            </div>

            {/* Interactive Embedded Google Maps */}
            <div className="w-full h-64 sm:h-80 rounded-none overflow-hidden border border-white/10 bg-neutral-950 relative shadow-inner">
              <iframe
                title="Mapa de ubicación - Triunfo Sport"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15517.062828552187!2d-71.9817441!3d-13.5226394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd6737c3fb55b%3A0x1da025bc4d34f9a0!2sPlaza%20de%20Armas%20de%20Cusco!5e0!3m2!1ses!2spe!4v1719541335680!5m2!1ses!2spe"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              />
            </div>
          </div>

          {/* Right: Instant Quotation Form */}
          <div className="lg:col-span-6">
            <div className="h-full bg-neutral-950 border border-white/10 rounded-none p-6 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] rounded-none blur-2xl" />

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display font-black text-2xl text-white uppercase italic">
                    COTIZADOR DE UNIFORMES
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm">
                    Completa los campos para estimar tu presupuesto y recibir propuestas de diseño digital personalizadas en minutos.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="form-name" className="block text-xs font-mono uppercase tracking-widest text-neutral-400">
                      Nombre / Club o Institución *
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ej: Club Deportivo Los Halcones"
                      className="w-full bg-neutral-900 text-white border border-white/10 focus:border-white rounded-none px-4 py-3.5 text-sm transition-all focus:outline-none"
                    />
                  </div>

                  {/* Prenda Selection */}
                  <div className="space-y-2">
                    <label htmlFor="form-prenda" className="block text-xs font-mono uppercase tracking-widest text-neutral-400">
                      Tipo de Prenda Requerida *
                    </label>
                    <select
                      id="form-prenda"
                      name="prenda"
                      value={formData.prenda}
                      onChange={handleChange}
                      className="w-full bg-neutral-900 text-white border border-white/10 focus:border-white rounded-none px-4 py-3.5 text-sm transition-all focus:outline-none appearance-none"
                    >
                      <option value="Uniformes Completos">Uniformes Completos (Polo + Short + Medias)</option>
                      <option value="Polos Deportivos">Polos Deportivos Personalizados</option>
                      <option value="Shorts Deportivos">Shorts Deportivos</option>
                      <option value="Casacas Deportivas">Casacas Cortaviento / Viaje</option>
                      <option value="Busos Deportivos">Busos / Conjuntos Completos</option>
                      <option value="Medias Deportivas">Medias de Compresión / Fútbol</option>
                      <option value="Banderolas">Banderolas y Estandartes de Barra</option>
                      <option value="Prendas de Confección General">Otras prendas / Confección general</option>
                    </select>
                  </div>

                  {/* Quantity Selection */}
                  <div className="space-y-2">
                    <label htmlFor="form-quantity" className="block text-xs font-mono uppercase tracking-widest text-neutral-400">
                      Cantidad Aproximada *
                    </label>
                    <select
                      id="form-quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full bg-neutral-900 text-white border border-white/10 focus:border-white rounded-none px-4 py-3.5 text-sm transition-all focus:outline-none"
                    >
                      <option value="12 a 20 unidades">De 12 a 20 unidades</option>
                      <option value="20 a 50 unidades">De 20 a 50 unidades</option>
                      <option value="50 a 100 unidades">De 50 a 100 unidades</option>
                      <option value="Más de 100 unidades">Más de 100 unidades (Gran volumen)</option>
                    </select>
                  </div>

                  {/* Message Details */}
                  <div className="space-y-2">
                    <label htmlFor="form-details" className="block text-xs font-mono uppercase tracking-widest text-neutral-400">
                      Detalles del Diseño / Colores
                    </label>
                    <textarea
                      id="form-details"
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Ej: Colores principales azul y blanco, cuello en V, incluir nombres e iniciales en la espalda..."
                      className="w-full bg-neutral-900 text-white border border-white/10 focus:border-white rounded-none px-4 py-3.5 text-sm transition-all focus:outline-none resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-quote-form"
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-3 bg-white text-black hover:bg-neutral-250 py-4.5 rounded-none font-display font-black text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enviar a WhatsApp</span>
                  </button>
                </form>

                {formSubmitted && (
                  <div id="form-success-feedback" className="p-4 bg-neutral-900 border border-white/10 rounded-none text-center">
                    <p className="text-emerald-400 text-xs font-mono uppercase tracking-wider">
                      ¡Redireccionando a WhatsApp!
                    </p>
                    <p className="text-[11px] text-neutral-400 mt-1">
                      Si el chat no se abre automáticamente, haz clic en el botón de enviar nuevamente.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
