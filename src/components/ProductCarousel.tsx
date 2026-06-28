import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductCarouselProps {
  images: string[];
  productName: string;
  category: string;
}

export default function ProductCarousel({ images, productName, category }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleNext = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleDotClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex(index);
  };

  // Autoplay functionality: cycle every 4 seconds, pausing when hovered
  useEffect(() => {
    if (isHovered) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      return;
    }

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, isHovered, images.length]);

  return (
    <div
      className="relative aspect-4/3 w-full overflow-hidden bg-neutral-950 group/carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Category Tag */}
      <span className="absolute top-4 left-4 z-20 bg-black/95 border border-white/15 text-white font-mono text-[9px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-none">
        {category}
      </span>

      {/* Image Container with premium cross-fade transition */}
      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`Confección de ${productName} - Vista ${currentIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-95"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>

      {/* Subtle bottom gradient overlay for visual hierarchy */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent pointer-events-none z-10" />

      {/* Arrow Navigation (fades in on hover on desktop, always visible on mobile) */}
      <div className="absolute inset-0 flex items-center justify-between px-3 z-20 pointer-events-none">
        <button
          onClick={handlePrev}
          className="pointer-events-auto h-8 w-8 bg-black/80 hover:bg-white text-white hover:text-black border border-white/10 flex items-center justify-center transition-all duration-300 cursor-pointer md:opacity-0 md:group-hover/carousel:opacity-100 shadow-md"
          aria-label="Imagen anterior"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={handleNext}
          className="pointer-events-auto h-8 w-8 bg-black/80 hover:bg-white text-white hover:text-black border border-white/10 flex items-center justify-center transition-all duration-300 cursor-pointer md:opacity-0 md:group-hover/carousel:opacity-100 shadow-md"
          aria-label="Siguiente imagen"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-1.5 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => handleDotClick(idx, e)}
            className={`h-1 transition-all duration-300 rounded-none cursor-pointer ${
              idx === currentIndex ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Ir a imagen ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
