"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Share2, Send } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-[#0B0B0B] border-t border-accent-gold/10 pt-20 pb-10 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-2xl tracking-[0.1em] text-soft-white">Lockdown <span className="text-accent-gold font-normal">वाला</span></h3>
            <p className="text-sm font-sans font-light leading-relaxed text-muted-gray">
              Dining beyond the pull of the ordinary. A sensory exploration of fire, molecular gastronomy, and imagination.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Camera, href: "#" },
                { icon: Share2, href: "#" },
                { icon: Send, href: "#" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-accent-gold/20 flex items-center justify-center text-muted-gray hover:text-accent-gold hover:border-accent-gold transition-colors duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg tracking-wider text-accent-gold font-light">HOURS</h4>
            <div className="flex flex-col gap-3 text-sm font-sans font-light text-muted-gray">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Wednesday – Thursday</span>
                <span>18:00 – 23:00</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Friday – Saturday</span>
                <span>17:00 – 00:00</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Sunday Brunch</span>
                <span>12:00 – 16:00</span>
              </div>
              <div className="flex justify-between text-accent-gold/70">
                <span>Monday – Tuesday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg tracking-wider text-accent-gold font-light">EXPLORE</h4>
            <div className="grid grid-cols-2 gap-3 text-sm font-sans font-light">
              <a
                href="#home"
                onClick={(e) => handleScrollToSection(e, "#home")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={(e) => handleScrollToSection(e, "#about")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                About
              </a>
              <a
                href="#menu"
                onClick={(e) => handleScrollToSection(e, "#menu")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                Menu
              </a>
              <a
                href="#experience"
                onClick={(e) => handleScrollToSection(e, "#experience")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                Experience
              </a>
              <a
                href="#chef"
                onClick={(e) => handleScrollToSection(e, "#chef")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                Chef
              </a>
              <a
                href="#gallery"
                onClick={(e) => handleScrollToSection(e, "#gallery")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                Gallery
              </a>
              <a
                href="#reservations"
                onClick={(e) => handleScrollToSection(e, "#reservations")}
                className="text-muted-gray hover:text-soft-white transition-colors duration-300"
              >
                Booking
              </a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg tracking-wider text-accent-gold font-light">NEWSLETTER</h4>
            <p className="text-sm font-sans font-light text-muted-gray">
              Subscribe to unlock private lounge events, chef tasting menus, and secret culinary nights.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-accent-gold/30 focus-within:border-accent-gold pb-1.5 transition-colors duration-300">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none text-soft-white placeholder-muted-gray/50 text-sm font-sans font-light w-full focus:outline-none pr-8 py-1"
                required
              />
              <button
                type="submit"
                className="absolute right-0 text-muted-gray hover:text-accent-gold transition-colors duration-300 p-1"
                aria-label="Subscribe"
              >
                {subscribed ? (
                  <span className="text-[10px] text-accent-gold uppercase tracking-wider font-light">Joined</span>
                ) : (
                  <ArrowRight size={16} />
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-10 text-[11px] font-sans font-light text-muted-gray tracking-wider">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-center md:text-left">
            <span>5TH AVENUE CELESTIAL SUITE, NEW YORK, NY 10001</span>
            <span>+1 (212) 555-8899</span>
            <span>RESERVATIONS@LOCKDOWNWALA.LUXURY</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} LOCKDOWN वाला. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
