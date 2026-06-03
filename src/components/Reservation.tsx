"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, Clock, ShieldCheck } from "lucide-react";

export default function Reservation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState("20:00");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const times = ["18:00", "18:30", "19:30", "20:00", "20:30", "21:30", "22:00"];
  const guestOptions = [1, 2, 3, 4, 5, 6];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedRef = "AG-" + Math.floor(Math.random() * 900000 + 100000);
      setBookingRef(generatedRef);
    }, 2000);
  };

  return (
    <section id="reservations" className="relative py-24 md:py-32 px-6 md:px-12 bg-secondary-bg overflow-hidden flex items-center justify-center">
      {/* Background visual details */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-accent-gold/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent-gold/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-accent-gold">
            Exclusivity & Reservation
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-soft-white tracking-wider leading-tight">
            Secure Your Presence
          </h2>
          <p className="text-xs md:text-sm font-sans font-light text-muted-gray max-w-md mt-1 leading-relaxed">
            Reservations open 30 days in advance. Private lounge suites available upon consultation.
          </p>
          <span className="h-[1px] w-20 bg-accent-gold/30 mt-2" />
        </div>

        {/* Form panel container */}
        <div className="relative glass-panel bg-[#111111]/40 border border-white/5 p-8 md:p-12 shadow-2xl min-h-[480px]">
          <AnimatePresence mode="wait">
            {!bookingRef ? (
              <motion.form
                key="booking-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-8"
              >
                {/* Inputs Row 1: Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Name field */}
                  <div className="relative group">
                    <input
                      type="text"
                      id="booking-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder=" "
                      className="peer w-full bg-transparent border-b border-white/10 py-2.5 text-soft-white focus:outline-none focus:border-accent-gold/80 transition-colors font-sans text-sm font-light"
                    />
                    <label
                      htmlFor="booking-name"
                      className="absolute left-0 top-3 text-muted-gray/50 text-xs md:text-sm font-sans font-light uppercase tracking-wider transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4.5 peer-focus:text-xs peer-focus:text-accent-gold/80 peer-[:not(:placeholder-shown)]:-top-4.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-gold/80"
                    >
                      Your Full Name
                    </label>
                  </div>

                  {/* Email field */}
                  <div className="relative group">
                    <input
                      type="email"
                      id="booking-email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=" "
                      className="peer w-full bg-transparent border-b border-white/10 py-2.5 text-soft-white focus:outline-none focus:border-accent-gold/80 transition-colors font-sans text-sm font-light"
                    />
                    <label
                      htmlFor="booking-email"
                      className="absolute left-0 top-3 text-muted-gray/50 text-xs md:text-sm font-sans font-light uppercase tracking-wider transition-all duration-300 pointer-events-none peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4.5 peer-focus:text-xs peer-focus:text-accent-gold/80 peer-[:not(:placeholder-shown)]:-top-4.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-accent-gold/80"
                    >
                      Email Address
                    </label>
                  </div>
                </div>

                {/* Inputs Row 2: Date Picker */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                  {/* Custom Date Input */}
                  <div className="relative flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-muted-gray/60 font-sans font-light flex items-center gap-2">
                      <Calendar size={12} className="text-accent-gold" /> Preferred Date
                    </span>
                    <input
                      type="date"
                      required
                      value={date}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="bg-transparent border border-white/10 focus:border-accent-gold/80 rounded-none px-4 py-2.5 text-soft-white text-sm font-sans font-light focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Guests selections */}
                  <div className="relative flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-muted-gray/60 font-sans font-light flex items-center gap-2">
                      <User size={12} className="text-accent-gold" /> Number of Guests
                    </span>
                    <div className="flex gap-2 justify-between">
                      {guestOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setGuests(opt)}
                          className={`grow py-2 border transition-all duration-300 text-xs font-sans font-light ${
                            guests === opt
                              ? "bg-accent-gold text-primary-bg border-accent-gold font-medium"
                              : "border-white/10 hover:border-accent-gold/50 text-soft-white"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Input Row 3: Time Selections */}
                <div className="relative flex flex-col gap-3">
                  <span className="text-[10px] uppercase tracking-wider text-muted-gray/60 font-sans font-light flex items-center gap-2">
                    <Clock size={12} className="text-accent-gold" /> Preferred Seating Time
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {times.map((tSlot) => (
                      <button
                        key={tSlot}
                        type="button"
                        onClick={() => setTime(tSlot)}
                        className={`px-4 py-2 border transition-all duration-300 text-xs font-sans font-light ${
                          time === tSlot
                            ? "bg-accent-gold text-primary-bg border-accent-gold font-medium"
                            : "border-white/10 hover:border-accent-gold/50 text-soft-white"
                        }`}
                      >
                        {tSlot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit CTA button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="shine-hover w-full bg-accent-gold text-primary-bg py-4 uppercase tracking-[0.25em] text-[11px] font-semibold transition-all duration-500 hover:bg-white hover:text-black shadow-[0_0_20px_rgba(212,175,55,0.2)] disabled:opacity-50 mt-4"
                >
                  {isSubmitting ? "Processing Request..." : "Request Reservation"}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="flex flex-col items-center justify-center text-center h-[350px] gap-6"
              >
                <div className="w-16 h-16 rounded-full border border-accent-gold flex items-center justify-center text-accent-gold mb-2">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-soft-white tracking-wide">
                  Reservation Requested
                </h3>
                <div className="flex flex-col gap-1 text-sm font-sans font-light text-muted-gray max-w-md">
                  <p>
                    Thank you, <strong className="text-soft-white font-medium">{name}</strong>. Your request for{" "}
                    <strong className="text-soft-white font-medium">{guests} guest{guests > 1 ? "s" : ""}</strong> on{" "}
                    <strong className="text-soft-white font-medium">{date}</strong> at{" "}
                    <strong className="text-soft-white font-medium">{time}</strong> has been logged.
                  </p>
                  <p className="mt-2 text-xs">
                    A confirmation email and dining details have been dispatched to {email}.
                  </p>
                </div>

                {/* Booking Code */}
                <div className="border border-accent-gold/20 px-6 py-3 bg-[#0B0B0B]/50 flex flex-col gap-1 items-center">
                  <span className="text-[9px] uppercase tracking-widest text-muted-gray">REFERENCE CODE</span>
                  <span className="font-serif text-lg text-accent-gold tracking-[0.1em] font-medium uppercase select-all">
                    {bookingRef}
                  </span>
                </div>

                <button
                  onClick={() => setBookingRef(null)}
                  className="text-xs uppercase tracking-[0.2em] text-accent-gold hover:text-white transition-colors duration-300 font-light border-b border-accent-gold/20 pb-0.5"
                >
                  Request Another Booking
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
