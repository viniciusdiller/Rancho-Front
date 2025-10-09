"use client";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking");
    bookingSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Cavalo-Tornado.jpg"
          alt="Rancho AFG"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 text-balance">
          Aulas de Equitação que Conectam Você à Natureza
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty">
          Agende sua experiência no Rancho AFG e descubra a paixão por cavalgar
        </p>
        <Button
          onClick={scrollToBooking}
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 hover:cursor-pointer hover:scale-110 transition-all duration-300"
        >
          Ver Aulas Disponíveis
        </Button>
      </div>
    </section>
  );
}
