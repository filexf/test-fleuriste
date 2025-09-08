"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link href="/" className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-serif text-foreground font-medium">
            Fleurs et Couleurs
          </h1>
        </Link>

        {/* Menu pour mobile */}
        <button
          className="md:hidden relative z-10"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-foreground mb-1.5 transition-transform ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-foreground mb-1.5 transition-opacity ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-foreground transition-transform ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>

        {/* Menu pour desktop */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className="text-foreground hover:text-accent transition-colors font-sans font-light"
          >
            Accueil
          </Link>
          <Link
            href="#about"
            className="text-foreground hover:text-accent transition-colors font-sans font-light"
          >
            À propos
          </Link>
          <Link
            href="#gallery"
            className="text-foreground hover:text-accent transition-colors font-sans font-light"
          >
            Galerie
          </Link>
          <Link
            href="#services"
            className="text-foreground hover:text-accent transition-colors font-sans font-light"
          >
            Services
          </Link>
          <Link
            href="#contact"
            className="text-foreground hover:text-accent transition-colors font-sans font-light"
          >
            Contact
          </Link>
        </nav>

        {/* Menu mobile overlay */}
        <div
          className={`fixed inset-0 bg-background flex flex-col items-center justify-center transition-opacity duration-300 md:hidden ${
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col items-center space-y-8 text-lg">
            <Link
              href="/"
              className="text-foreground hover:text-accent transition-colors font-sans"
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="#about"
              className="text-foreground hover:text-accent transition-colors font-sans"
              onClick={() => setIsMenuOpen(false)}
            >
              À propos
            </Link>
            <Link
              href="#gallery"
              className="text-foreground hover:text-accent transition-colors font-sans"
              onClick={() => setIsMenuOpen(false)}
            >
              Galerie
            </Link>
            <Link
              href="#services"
              className="text-foreground hover:text-accent transition-colors font-sans"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="#contact"
              className="text-foreground hover:text-accent transition-colors font-sans"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
