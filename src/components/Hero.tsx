"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

const PARTICLE_PRESETS = [
  { width: 8, height: 8, top: 15, left: 20 },
  { width: 4, height: 4, top: 45, left: 80 },
  { width: 6, height: 6, top: 75, left: 40 },
  { width: 10, height: 10, top: 25, left: 60 },
  { width: 5, height: 5, top: 85, left: 15 },
  { width: 7, height: 7, top: 60, left: 90 },
  { width: 9, height: 9, top: 10, left: 75 },
  { width: 4, height: 4, top: 90, left: 55 },
  { width: 6, height: 6, top: 35, left: 30 },
  { width: 8, height: 8, top: 50, left: 10 },
  { width: 5, height: 5, top: 70, left: 85 },
  { width: 10, height: 10, top: 80, left: 70 },
  { width: 7, height: 7, top: 40, left: 50 },
  { width: 4, height: 4, top: 20, left: 95 },
  { width: 6, height: 6, top: 95, left: 5 },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const particleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    if (imageRef.current && containerRef.current) {
      // Zoom background image on scroll
      gsap.to(imageRef.current, {
        scale: 1.15,
        y: 80,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Floating particles animations (GSAP)
    if (particleRef.current) {
      const particles = particleRef.current.children;
      Array.from(particles).forEach((particle) => {
        gsap.to(particle, {
          y: "random(-100, 100)",
          x: "random(-50, 50)",
          opacity: "random(0.1, 0.6)",
          duration: "random(4, 8)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }
  }, []);

  const handleScrollDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const nextSection = document.querySelector("#about");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToReservations = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector("#reservations");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector("#menu");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const headingWords = "Dining Beyond Gravity".split(" ");

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-primary-bg"
    >
      {/* Background Image with Zoom Parallax */}
      <div ref={imageRef} className="absolute inset-0 w-full h-[110%] -top-[5%] brightness-[0.4]">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000"
          alt="Lockdown वाला Culinary Experience"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/70 via-transparent to-[#0B0B0B] z-1" />
      <div className="absolute inset-0 bg-radial-gradient(ellipse at center, transparent 30%, #0B0B0B 100%) z-1 opacity-70" />

      {/* Floating Particles/Light Effects */}
      <div ref={particleRef} className="absolute inset-0 z-2 pointer-events-none overflow-hidden">
        {PARTICLE_PRESETS.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-accent-gold/20 filter blur-[2px]"
            style={{
              width: `${p.width}px`,
              height: `${p.height}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
            }}
          />
        ))}
      </div>

      {/* Interactive Background Mouse Glow (Subtle) */}
      <div className="absolute inset-0 z-2 opacity-40 bg-radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 60%) pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Top Gold Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-[1px] w-8 bg-accent-gold/50" />
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-accent-gold font-medium">
            AN IMMERSIVE CULINARY VOYAGE
          </span>
          <span className="h-[1px] w-8 bg-accent-gold/50" />
        </motion.div>

        {/* Massive heading */}
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-extralight tracking-tight text-soft-white mb-8 leading-none flex flex-wrap justify-center gap-x-4 md:gap-x-6 overflow-hidden">
          {headingWords.map((word, index) => (
            <span key={index} className="inline-block overflow-hidden py-1.5">
              <motion.span
                className="inline-block"
                initial={{ y: "100%", rotate: 2 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.2 + index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          className="text-base md:text-xl font-sans font-light tracking-wide text-muted-gray max-w-2xl mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        >
          A luxury culinary experience crafted with art, fire, and imagination.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 items-center z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        >
          <a
            href="#reservations"
            onClick={handleScrollToReservations}
            className="shine-hover bg-accent-gold text-primary-bg text-[11px] font-semibold uppercase tracking-[0.25em] px-8 py-4 hover:bg-white hover:text-black transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-none w-52 sm:w-auto"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            onClick={handleScrollToMenu}
            className="border border-white/20 text-soft-white text-[11px] font-medium uppercase tracking-[0.25em] px-8 py-4 hover:bg-white hover:text-black hover:border-white transition-all duration-500 w-52 sm:w-auto"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.0 }}
      >
        <span className="text-[9px] uppercase tracking-[0.25em] text-muted-gray/70">Scroll Down</span>
        <button
          onClick={handleScrollDown}
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-gray hover:text-accent-gold hover:border-accent-gold/50 transition-all duration-300 group cursor-pointer"
          aria-label="Scroll to next section"
        >
          <motion.div
            animate={{
              y: [0, 4, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ArrowDown size={14} />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
