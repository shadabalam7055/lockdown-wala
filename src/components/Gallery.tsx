"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800",
    alt: "A5 Wagyu Gold Plating",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800",
    alt: "Chef Garnishing Signature Oyster",
    aspect: "aspect-video md:aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800",
    alt: "Molecular Mixology Pour",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800",
    alt: "Antigravity Celestial Suite",
    aspect: "aspect-video md:aspect-[4/3]",
  },
  {
    src: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800",
    alt: "Ambient Dining Vibe",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800",
    alt: "Deconstructed Golden Sphere Dessert",
    aspect: "aspect-video md:aspect-[3/4]",
  },
];

export default function Gallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  React.useEffect(() => {
    if (activeIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIdx]);

  const openLightbox = (idx: number) => {
    setActiveIdx(idx);
  };

  const closeLightbox = () => {
    setActiveIdx(null);
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((activeIdx + 1) % galleryImages.length);
    }
  };

  return (
    <section id="gallery" className="relative py-24 md:py-32 px-6 md:px-12 bg-secondary-bg overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold">
            Visual Storytelling
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-soft-white tracking-wider leading-tight">
            Lockdown <span className="text-accent-gold font-normal">वाला</span> Gallery
          </h2>
          <span className="h-[1px] w-20 bg-accent-gold/30 mt-2" />
        </div>

        {/* Masonry-like Grid Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => openLightbox(idx)}
              className="relative overflow-hidden border border-white/5 bg-[#111111] cursor-pointer group break-inside-avoid"
              data-cursor-text="ZOOM"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={600}
                className="w-full h-auto object-cover brightness-[0.75] group-hover:brightness-[0.95] group-hover:scale-105 transition-all duration-700 ease-out"
              />

              {/* Hover overlay detail */}
              <div className="absolute inset-0 bg-[#0B0B0B]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 pointer-events-none">
                <span className="text-[9px] uppercase tracking-[0.25em] text-accent-gold mb-1">
                  PLATE & ATMOSPHERE
                </span>
                <span className="font-serif text-base text-soft-white tracking-wide">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[99999] bg-[#0b0b0bc0] backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-soft-white/60 hover:text-accent-gold transition-colors duration-300 p-2 z-[100000]"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            {/* Left Nav Arrow */}
            <button
              onClick={showPrev}
              className="absolute left-6 text-soft-white/60 hover:text-accent-gold transition-colors duration-300 p-3 z-[100000] border border-white/10 rounded-full hover:border-accent-gold/50 bg-[#111/40] backdrop-blur-md"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Right Nav Arrow */}
            <button
              onClick={showNext}
              className="absolute right-6 text-soft-white/60 hover:text-accent-gold transition-colors duration-300 p-3 z-[100000] border border-white/10 rounded-full hover:border-accent-gold/50 bg-[#111/40] backdrop-blur-md"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Central Animated Image Container */}
            <motion.div
              className="max-w-5xl max-h-[80vh] relative flex flex-col items-center justify-center select-none"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
            >
              <Image
                src={galleryImages[activeIdx].src}
                alt={galleryImages[activeIdx].alt}
                width={1200}
                height={800}
                className="max-w-full max-h-[75vh] object-contain border border-accent-gold/20 shadow-2xl brightness-[0.95]"
              />

              {/* Caption */}
              <p className="mt-4 text-sm font-sans font-light tracking-wide text-soft-white/70 italic text-center">
                {galleryImages[activeIdx].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
