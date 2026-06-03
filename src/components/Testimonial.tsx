"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Lord Julian Vance",
    role: "Culinary Connoisseur",
    quote:
      "An otherworldly gastronomic journey. The Miyazaki Wagyu was like tasting fire and celestial physics in perfect harmony. Visually spectacular and unmatched.",
    stars: 5,
  },
  {
    name: "Dr. Victoria Sterling",
    role: "Food Scientist & Critic",
    quote:
      "Each course was a delicate suspended sculpture of flavor. The smoked Glacier Toothfish literally redefined seafood for me. Absolute Michelin-level mastery.",
    stars: 5,
  },
  {
    name: "Chef Harrison Reed",
    role: "Gastronomic Publisher",
    quote:
      "A masterclass in molecular precision. Aurelia Sterling manages to respect classic roots while defying physical gravity. The single best meal of the decade.",
    stars: 5,
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(timer);
  }, [index]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      filter: "blur(4px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      filter: "blur(4px)",
      transition: { duration: 0.6, ease: [0.7, 0, 0.84, 0] as const },
    }),
  };

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 bg-primary-bg overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[600px] bg-accent-gold/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold">
            Voices of Acclaim
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-soft-white tracking-wider leading-tight">
            Guest Testimonials
          </h2>
          <span className="h-[1px] w-20 bg-accent-gold/30 mt-2" />
        </div>

        {/* Testimonial slider container */}
        <div className="relative glass-panel bg-[#111111]/30 p-8 md:p-16 border border-white/5 shadow-2xl flex flex-col items-center text-center select-none overflow-hidden min-h-[300px]">
          {/* Subtle gold line border animation */}
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-gold to-transparent opacity-30 animate-pulse" />

          {/* Slide item animation wrapper */}
          <div className="w-full relative grow flex flex-col justify-center items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex flex-col items-center gap-6 md:gap-8"
              >
                {/* Gold Stars */}
                <div className="flex gap-1 justify-center">
                  {Array.from({ length: testimonials[index].stars }).map((_, sIdx) => (
                    <motion.div
                      key={sIdx}
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.1 * sIdx, type: "spring", stiffness: 300 }}
                    >
                      <Star size={16} className="fill-accent-gold text-accent-gold" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-light text-soft-white italic leading-relaxed max-w-2xl">
                  “{testimonials[index].quote}”
                </blockquote>

                {/* Author Info */}
                <div className="flex flex-col gap-1">
                  <cite className="not-italic font-serif text-lg text-accent-gold tracking-wide">
                    {testimonials[index].name}
                  </cite>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-muted-gray">
                    {testimonials[index].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-6 mt-12 z-20">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-gray hover:text-accent-gold hover:border-accent-gold/40 transition-colors duration-300 bg-[#0B0B0B]/30 backdrop-blur"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Slider Dots */}
            <div className="flex gap-2.5">
              {testimonials.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => {
                    setDirection(dotIdx > index ? 1 : -1);
                    setIndex(dotIdx);
                  }}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    index === dotIdx ? "w-6 bg-accent-gold" : "w-2.5 bg-white/20"
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-gray hover:text-accent-gold hover:border-accent-gold/40 transition-colors duration-300 bg-[#0B0B0B]/30 backdrop-blur"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
