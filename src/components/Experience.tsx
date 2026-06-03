"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const bentoItems = [
  {
    title: "Celestial Fine Dining",
    subtitle: "A journey of molecular gastronomy, fire, and precision plating.",
    image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200",
    gridClasses: "md:col-span-2 md:row-span-1 h-[350px] md:h-[400px]",
    cursorText: "DINE",
  },
  {
    title: "Live Jazz Lounge",
    subtitle: "Sultry ambient tunes and custom vintage sound acoustics.",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=600",
    gridClasses: "md:col-span-1 md:row-span-1 h-[350px] md:h-[400px]",
    cursorText: "LISTEN",
  },
  {
    title: "Gravity Rooftop",
    subtitle: "Suspended panoramic views of the skyline paired with signature molecular cocktails.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600",
    gridClasses: "md:col-span-1 md:row-span-2 h-[450px] md:h-[600px] lg:h-auto",
    cursorText: "VIEW",
  },
  {
    title: "Private Enclaves",
    subtitle: "Bespoke experiences inside our gold-vault dining chambers, hosted by our chef.",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1200",
    gridClasses: "md:col-span-2 md:row-span-1 h-[350px] md:h-[450px] lg:h-[380px]",
    cursorText: "RESERVE",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 md:px-12 bg-secondary-bg overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-accent-gold/5 rounded-full filter blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Title Block */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold">
            Atmosphere & Rituals
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-soft-white tracking-wider leading-tight">
            Curated Experiences
          </h2>
          <span className="h-[1px] w-20 bg-accent-gold/30 mt-2" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 auto-rows-auto">
          {bentoItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden border border-white/5 bg-[#111111] ${item.gridClasses}`}
              data-cursor-text={item.cursorText}
            >
              {/* Parallax Image container */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <div className="w-full h-full transition-transform duration-[1.2s] ease-out scale-105 group-hover:scale-100 brightness-[0.5] group-hover:brightness-[0.7]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Bottom/Inner glass content card */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent flex flex-col justify-end gap-2 md:gap-3">
                <h3 className="font-serif text-xl md:text-2xl text-soft-white group-hover:text-accent-gold transition-colors duration-300 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm font-sans font-light text-muted-gray leading-relaxed max-w-xl">
                  {item.subtitle}
                </p>

                {/* Subtle detail button pointer */}
                <div className="w-fit flex items-center gap-2 mt-2 group-hover:gap-4 transition-all duration-300">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-accent-gold font-light">Explore</span>
                  <span className="h-[1px] w-4 bg-accent-gold" />
                </div>
              </div>

              {/* Top border shine highlight */}
              <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-gold/25 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
