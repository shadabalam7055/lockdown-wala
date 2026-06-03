import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SignatureMenu from "@/components/SignatureMenu";
import Experience from "@/components/Experience";
import ChefShowcase from "@/components/ChefShowcase";
import Gallery from "@/components/Gallery";
import Testimonial from "@/components/Testimonial";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <SignatureMenu />
        <Experience />
        <ChefShowcase />
        <Gallery />
        <Testimonial />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
