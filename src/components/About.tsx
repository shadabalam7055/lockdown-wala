"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

function AnimatedCounter({ value, duration = 2.0 }: { value: number; duration?: number }) {
  const [count, setCount] = React.useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(elementRef, { once: true, margin: "-50px" });

  React.useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    // Calculate increment intervals to ensure it completes in specified duration
    const stepTime = Math.max(Math.floor(totalMiliseconds / end), 30);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={elementRef}>{count}</span>;
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (sectionRef.current) {
      // Parallax scroll on images
      if (image1Ref.current) {
        gsap.to(image1Ref.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (image2Ref.current) {
        gsap.to(image2Ref.current, {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen py-24 md:py-32 px-6 md:px-12 bg-secondary-bg overflow-hidden flex flex-col justify-center"
    >
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold"
            >
              Our Philosophy
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 30 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-light text-soft-white tracking-wide leading-tight -translate-y-[30px]"
            >
              A Symphony of Art, <br />
              <span className="italic font-light text-accent-gold">Fire, & Culinary Physics</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-4 text-sm md:text-base font-sans font-light leading-relaxed text-muted-gray"
            >
              <p>
                At Lockdown वाला, we believe that dining should transcend the physical plate. Founded on the edge of molecular innovation, our team crafts a culinary expedition that challenges your perception of flavor, gravity, and texture.
              </p>
              <p>
                Every dish is a carefully choreographed experiment in taste. Under the guidance of our world-class chefs, fire is tamed, cold is sculpted, and textures are suspended. We source single-origin heirloom ingredients and blend them with cutting-edge gastronomy to create dining events that remain etched in memory.
              </p>
            </motion.div>
          </div>

          {/* Right Parallax Imagery Layout */}
          <div className="lg:col-span-6 relative h-[450px] md:h-[600px] w-full flex items-center justify-center">
            {/* Background Image Container */}
            <div ref={image1Ref} className="absolute left-4 top-4 w-[70%] h-[75%] brightness-[0.7] border border-white/5 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000"
                alt="Lockdown वाला Chef Plating"
                fill
                sizes="(max-width: 768px) 70vw, 35vw"
                className="object-cover object-center"
              />
            </div>

            {/* Foreground Floating Image Container */}
            <div ref={image2Ref} className="absolute right-4 bottom-4 w-[60%] h-[65%] border border-accent-gold/20 shadow-2xl brightness-[0.9] z-10 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000"
                alt="Lockdown वाला Premium Atmosphere"
                fill
                sizes="(max-width: 768px) 60vw, 30vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 border-t border-accent-gold/10 pt-16">
          {[
            { value: 12, label: "Signature Dishes", suffix: "+" },
            { value: 5, label: "Star Experience", suffix: " Star" },
            { value: 8, label: "International Chefs", suffix: "" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="glass-panel p-8 flex flex-col items-center justify-center text-center relative group overflow-hidden"
            >
              {/* Subtle gold line on hover */}
              <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div className="text-4xl md:text-5xl font-serif font-extralight text-accent-gold mb-2 select-none">
                <AnimatedCounter value={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              <div className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted-gray">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
