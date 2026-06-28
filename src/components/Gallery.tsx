import { useState } from "react";
import { galleryItemsData } from "../data";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["Todos", "Camisetas", "Uniformes", "Casacas y Busos", "Pantalones"];

  const filteredItems =
    selectedCategory === "Todos"
      ? galleryItemsData
      : galleryItemsData.filter((item) => item.category === selectedCategory);

  const openLightbox = (id: string) => {
    const index = galleryItemsData.findIndex((item) => item.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryItemsData.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryItemsData.length) % galleryItemsData.length);
    }
  };

  return (
    <section id="galeria" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            [ Orgullo Triunfo • Galería ]
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase italic">
            NUESTRAS PRENDAS EN LA CANCHA
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-400 text-sm sm:text-base">
            Fotografías reales de uniformes confeccionados para equipos de fútbol, básquetbol, vóley y agrupaciones institucionales de primer nivel.
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              id={`gallery-filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-none text-xs font-display font-bold uppercase tracking-widest transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-white text-black"
                  : "bg-neutral-950 text-neutral-400 hover:text-white border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Gallery Grid */}
        <motion.div
          id="gallery-items-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                id={`gallery-item-card-${item.id}`}
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(item.id)}
                className="group relative aspect-square overflow-hidden bg-neutral-950 rounded-none border border-white/10 cursor-pointer"
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <div className="bg-white/10 backdrop-blur-md p-2 rounded-none border border-white/10 text-white">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-350">
                      {item.category}
                    </span>
                    <h3 className="font-display font-black text-lg text-white uppercase italic">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            id="gallery-lightbox-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              id="close-lightbox-btn"
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-neutral-450 hover:text-white bg-neutral-900 p-3.5 rounded-none border border-white/10 transition-colors z-50 focus:outline-none"
              aria-label="Cerrar galería"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Navigation buttons */}
            <button
              id="prev-lightbox-btn"
              onClick={prevImage}
              className="absolute left-4 sm:left-6 text-neutral-450 hover:text-white bg-neutral-900 p-3.5 rounded-none border border-white/10 transition-colors z-40 focus:outline-none"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              id="next-lightbox-btn"
              onClick={nextImage}
              className="absolute right-4 sm:right-6 text-neutral-450 hover:text-white bg-neutral-900 p-3.5 rounded-none border border-white/10 transition-colors z-40 focus:outline-none"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Photo & Info Panel */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl w-full flex flex-col items-center gap-4"
            >
              <div className="relative max-h-[70vh] rounded-none overflow-hidden border border-white/10">
                <img
                  src={galleryItemsData[lightboxIndex].image}
                  alt={galleryItemsData[lightboxIndex].title}
                  className="max-h-[70vh] object-contain w-auto max-w-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Info */}
              <div className="text-center space-y-1">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                  {galleryItemsData[lightboxIndex].category}
                </span>
                <h3 className="font-display font-black text-xl text-white uppercase italic">
                  {galleryItemsData[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
