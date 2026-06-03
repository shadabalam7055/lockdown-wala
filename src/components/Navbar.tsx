"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Experience", href: "#experience" },
  { name: "Chef", href: "#chef" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reservations", href: "#reservations" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6 md:px-12 ${
          isScrolled ? "glass-nav py-4" : "bg-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleScrollToSection(e, "#home")}
            className="text-xl md:text-2xl font-serif font-light tracking-[0.1em] text-soft-white hover:text-accent-gold transition-colors duration-300 flex items-center gap-1"
          >
            Lockdown <span className="text-accent-gold font-normal">वाला</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="relative text-[11px] uppercase tracking-[0.15em] text-muted-gray hover:text-soft-white transition-colors duration-300 group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Reservation Button CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#reservations"
              onClick={(e) => handleScrollToSection(e, "#reservations")}
              className="shine-hover border border-accent-gold text-accent-gold text-[10px] md:text-[11px] uppercase tracking-[0.2em] px-6 py-2.5 hover:bg-accent-gold hover:text-primary-bg transition-all duration-500 font-medium"
            >
              Reserve a Table
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-soft-white hover:text-accent-gold transition-colors duration-300 focus:outline-none p-1"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0B0B0B] flex flex-col justify-between p-8 pt-28 md:p-16 md:pt-36"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Animated Links */}
            <div className="flex flex-col gap-6 md:gap-8">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ x: 80, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * idx, duration: 0.5, ease: "easeOut" }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollToSection(e, link.href)}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide text-soft-white hover:text-accent-gold hover:italic transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Mobile Footer Area */}
            <div className="flex flex-col gap-4 border-t border-white/10 pt-8">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-gray">
                Experience Luxury fine dining
              </div>
              <a
                href="#reservations"
                onClick={(e) => handleScrollToSection(e, "#reservations")}
                className="inline-block text-center border border-accent-gold text-accent-gold text-[11px] uppercase tracking-[0.2em] py-3.5 hover:bg-accent-gold hover:text-primary-bg transition-all duration-500 w-full"
              >
                Reserve a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
