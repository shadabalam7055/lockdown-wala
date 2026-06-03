"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const menuData = {
  starters: [
    {
      title: "Oyster Royale",
      description: "Pacific oysters, champagne infusion, golden pearls, finger lime caviar.",
      price: "$36",
      image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=600",
    },
    {
      title: "Truffle Carpaccio",
      description: "Delicate beef tenderloin, black winter truffle shave, cured egg yolk, caper oil.",
      price: "$32",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600",
    },
    {
      title: "Foie Gras Parfait",
      description: "Smoked liver mousse, aged port glaze, toasted brioche crumbs, elderberry.",
      price: "$40",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600",
    },
  ],
  mains: [
    {
      title: "A5 Miyazaki Wagyu",
      description: "Ultra-premium seared wagyu beef, smoked bone marrow emulsion, chanterelles, gold leaf.",
      price: "$120",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
    },
    {
      title: "Glacier Toothfish",
      description: "Smoked toothfish fillet, sea grapes, saffron butter broth, charred samphire.",
      price: "$78",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600",
    },
    {
      title: "Deconstructed Duck",
      description: "Confit duck leg, sous-vide breast, lavender honey glaze, roasted plum puree.",
      price: "$65",
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=600",
    },
  ],
  desserts: [
    {
      title: "Celestial Sphere",
      description: "Dark chocolate dome, passionfruit core, warm salted espresso caramel wash.",
      price: "$28",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600",
    },
    {
      title: "Smoked Matcha Soufflé",
      description: "Uji matcha soufflé, white sesame gelato, applewood dust infusion.",
      price: "$26",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600",
    },
  ],
  drinks: [
    {
      title: "Nebulous Elixir",
      description: "Smoked botanical gin, butterfly pea tea, elderflower syrup, dry ice mist.",
      price: "$24",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600",
    },
    {
      title: "Hickory Old Fashioned",
      description: "12-year bourbon, angostura bitters, hickory smoke encapsulation, orange peel oil.",
      price: "$26",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600",
    },
  ],
};

type Category = "starters" | "mains" | "desserts" | "drinks";

export default function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState<Category>("starters");

  const categories = [
    { id: "starters", name: "Starters" },
    { id: "mains", name: "Main Courses" },
    { id: "desserts", name: "Desserts" },
    { id: "drinks", name: "Signature Drinks" },
  ];

  return (
    <section id="menu" className="relative py-24 md:py-32 px-6 md:px-12 bg-primary-bg overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Title */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold">
            Gastronomy Showcase
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-soft-white tracking-wider leading-tight">
            Our Signature Creations
          </h2>
          <span className="h-[1px] w-20 bg-accent-gold/30 mt-2" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mb-16 border-b border-white/5 pb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id as Category)}
              className="relative text-[11px] md:text-xs uppercase tracking-[0.2em] font-medium font-sans py-2.5 px-4 focus:outline-none transition-colors duration-300"
              style={{
                color: activeCategory === category.id ? "#D4AF37" : "#A1A1AA",
              }}
            >
              {category.name}
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
            >
              {menuData[activeCategory].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel group relative overflow-hidden flex flex-col h-full bg-[#111111]/40 border border-white/5 hover:border-accent-gold/30 transition-colors duration-500"
                  data-cursor-text="TASTE"
                >
                  {/* Image container */}
                  <div className="relative h-64 md:h-72 w-full overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110 brightness-[0.8] group-hover:brightness-[0.95]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-85" />

                    {/* Gold Shine Hover Overlay */}
                    <div className="shine-hover absolute inset-0 pointer-events-none" />
                  </div>

                  {/* Info Content */}
                  <div className="p-6 md:p-8 flex flex-col justify-between grow gap-6 relative">
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-baseline gap-4">
                        <h3 className="font-serif text-xl text-soft-white group-hover:text-accent-gold transition-colors duration-300 tracking-wide">
                          {item.title}
                        </h3>
                        <span className="font-serif text-lg text-accent-gold font-light shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-xs md:text-sm font-sans font-light leading-relaxed text-muted-gray">
                        {item.description}
                      </p>
                    </div>

                    {/* Accent border highlight inside card */}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-gold transition-all duration-500 group-hover:w-full" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
