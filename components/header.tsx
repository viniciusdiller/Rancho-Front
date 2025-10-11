"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking");
    bookingSection?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/Logo_AFG.jpg"
              alt="Logo"
              width={50}
              height={50}
            ></Image>
            <div className="text-2xl font-serif font-bold text-primary">
              Rancho AFG
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#aulas"
              className="text-foreground hover:text-primary transition-colors"
            >
              Nossas Aulas
            </Link>
            <Link
              href="/o-rancho"
              className="text-foreground hover:text-primary transition-colors"
            >
              O Rancho
            </Link>
          </nav>
          <div className="flex gap-3.5">
            <Button
              onClick={scrollToBooking}
              className="hidden md:flex bg-primary  hover:bg-accent/90 text-accent-foreground hover:cursor-pointer hover:scale-110 transition-all duration-300"
            >
              Agendar Agora
            </Button>
            <Button
              asChild
              className="hidden md:flex bg-primary hover:bg-accent/90 text-accent-foreground hover:cursor-pointer hover:scale-110 transition-all duration-300"
            >
              <Link href="/aluno/login">
                <LogIn />
                Sou Aluno
              </Link>
            </Button>
            <Button
              asChild
              className="hidden md:flex bg-primary hover:bg-accent/90 text-accent-foreground hover:cursor-pointer hover:scale-110 transition-all duration-300"
            >
              <Link href="/admin/login">
                <LogIn />
                Sou Professor
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link
              href="/#aulas"
              className="text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nossas Aulas
            </Link>
            <Link
              href="/o-rancho"
              className="text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              O Rancho
            </Link>
            <Link
              href="/aluno/login"
              className="text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sou Aluno
            </Link>
            <Link
              href="/admin/login"
              className="text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sou Professor
            </Link>
            <Button
              onClick={scrollToBooking}
              className="bg-accent hover:bg-accent/90 text-accent-foreground w-full"
            >
              Agendar Agora
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
