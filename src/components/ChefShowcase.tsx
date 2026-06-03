"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

export default function ChefShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (portraitRef.current && containerRef.current) {
      // Zoom portrait on scroll
      gsap.to(portraitRef.current, {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Scroll trigger text highlight
    if (textRef.current && containerRef.current) {
      const words = textRef.current.querySelectorAll(".quote-word");
      gsap.fromTo(
        words,
        { opacity: 0.15, color: "#A1A1AA" },
        {
          opacity: 1,
          color: "#D4AF37",
          stagger: 0.1,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "bottom 50%",
            scrub: true,
          },
        }
      );
    }
  }, []);

  const quoteText = "Gastronomy is a celestial journey of flavor, tamed by thermal physics, suspended in time, and sculpted by pure imagination.";
  const quoteWords = quoteText.split(" ");

  return (
    <section
      id="chef"
      ref={containerRef}
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 bg-primary-bg overflow-hidden flex items-center"
    >
      {/* Background decorations */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-accent-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Chef Image Column */}
          <div className="lg:col-span-5 relative h-[500px] md:h-[650px] overflow-hidden border border-accent-gold/20 shadow-2xl">
            <div ref={portraitRef} className="absolute inset-0 w-full h-full brightness-[0.7] scale-105">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1000"
                alt="Chef Aurelia Sterling"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
            {/* Dark gradient mapping */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-bg via-transparent to-transparent opacity-60" />

            {/* Custom visual float element */}
            <div className="absolute bottom-6 left-6 p-4 glass-panel border border-white/5 flex flex-col gap-1">
              <span className="text-[9px] uppercase tracking-[0.25em] text-accent-gold">EXECUTIVE CHEF</span>
              <span className="font-serif text-base text-soft-white tracking-wide">Aurelia Sterling</span>
            </div>
          </div>

          {/* Biography and Quote Column */}
          <div className="lg:col-span-7 flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col gap-4">
              <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold">
                The Culinary Mastermind
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-light text-soft-white tracking-wider leading-tight">
                Chef Aurelia Sterling
              </h2>
              <span className="h-[1px] w-20 bg-accent-gold/30 mt-2" />
            </div>

            {/* Quote container - GSAP highlighting */}
            <div className="relative pl-6 md:pl-8 border-l border-accent-gold/30">
              <span className="absolute -left-3 -top-6 text-7xl font-serif text-accent-gold/20 select-none">
                “
              </span>
              <p
                ref={textRef}
                className="font-serif text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed tracking-wide text-muted-gray mb-4 flex flex-wrap gap-x-2.5 gap-y-1.5"
              >
                {quoteWords.map((word, i) => (
                  <span key={i} className="quote-word inline-block select-none transition-colors duration-300">
                    {word}
                  </span>
                ))}
              </p>
            </div>

            {/* Short Biography details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm md:text-base font-sans font-light leading-relaxed text-muted-gray flex flex-col gap-4 max-w-2xl"
            >
              <p>
                Aurelia Sterling is a Michelin-acclaimed alchemist who has spent over 15 years working in elite dining establishments across Paris, Tokyo, and New York. Known for her scientific approach to flavor preservation, she combines chemical dynamics with rustic wood-fire cooking methods.
              </p>
              <p>
                Her philosophy is simple: push the boundaries of culinary physics without compromising the soulful, emotional connection of a perfectly balanced meal. Every season, she curates the Lockdown वाला menu, turning local ingredients into floating sculptures of culinary art.
              </p>
            </motion.div>

            {/* Signature detail */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, delay: 0.5 }}
              className="flex items-center gap-6 mt-4"
            >
              {/* Fake calligraphic signature */}
              <div className="font-serif italic text-2xl md:text-3xl text-accent-gold/80 tracking-widest select-none">
                Aurelia Sterling
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-gray/50">Chef de Cuisine</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
