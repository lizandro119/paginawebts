import { useState } from "react";
import { productsData } from "../data";
import { MessageCircle, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProductCarousel from "./ProductCarousel";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = [
    "Todos",
    "Camisetas",
    "Pantalones",
    "Uniformes",
    "Casacas y Busos",
    "Accesorios"
  ];

  const filteredProducts =
    selectedCategory === "Todos"
      ? productsData
      : productsData.filter((product) => product.category === selectedCategory);

  const getWhatsAppLink = (productName: string) => {
    const encodedMessage = encodeURIComponent(
      `Hola, vengo de la página web y deseo consultar sobre la confección de: ${productName}.`
    );
    return `https://wa.me/51954133568?text=${encodedMessage}`;
  };

  return (
    <section id="productos" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Structural Accent Lines */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            [ Equipamiento Oficial • Catálogo ]
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase italic">
            PRENDAS DEPORTIVAS DE ALTA GAMA
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base">
            Explora nuestra línea de confección textil. Desarrollamos indumentaria deportiva con los más altos estándares técnicos de costura, sublimado y telas inteligentes.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              id={`filter-btn-${category.toLowerCase().replace(/\s+/g, "-")}`}
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-none text-xs font-display font-bold uppercase tracking-widest transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-white text-black"
                  : "bg-neutral-950 text-neutral-400 hover:text-white hover:bg-neutral-900 border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <motion.div
          id="products-grid-container"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.article
                id={`product-card-${product.id}`}
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-neutral-900 border border-white/10 hover:border-white/20 rounded-none overflow-hidden transition-all duration-300 shadow-lg"
              >
                {/* Product Image Carousel */}
                <ProductCarousel
                  images={product.images}
                  productName={product.name}
                  category={product.category}
                />

                {/* Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-display font-extrabold text-lg text-white uppercase italic group-hover:text-neutral-200 transition-colors">
                        {product.name}
                      </h3>
                      <span className="font-mono text-xs sm:text-sm font-black text-white shrink-0 bg-white/10 border border-white/15 px-2.5 py-1.5 select-none">
                        S/. {product.price}
                      </span>
                    </div>
                    <p className="text-neutral-450 text-xs sm:text-sm font-light leading-relaxed tracking-wide">
                      {product.description}
                    </p>

                    {/* Features checklist */}
                    <ul className="space-y-2 pt-4 border-t border-white/10">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-neutral-400 font-light">
                          <Check className="h-4 w-4 text-white shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* WhatsApp Action Button */}
                  <a
                    id={`consult-whatsapp-btn-${product.id}`}
                    href={getWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 bg-neutral-950 hover:bg-white text-white hover:text-black py-4 px-6 border border-white/10 rounded-none font-display font-extrabold text-xs uppercase tracking-widest transition-all duration-300"
                  >
                    <MessageCircle className="h-4 w-4 text-white group-hover:text-black" />
                    <span>Consultar prenda</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
