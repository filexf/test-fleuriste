"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen lg:h-screen flex items-center overflow-hidden">
      {/* Arrière-plan avec dégradé */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-green-50"></div>

      {/* Image de fond avec parallaxe */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80"
          alt="Atelier de fleuriste avec arrangements floraux"
          fill
          priority
          className="object-cover opacity-20 scale-110"
          sizes="100vw"
        />
      </div>

      {/* Éléments décoratifs flottants */}
      <div className="absolute inset-0 z-10 hidden lg:block">
        <div className="absolute top-20 left-10 w-32 h-32 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            alt="Fleur décorative"
            fill
            className="object-cover rounded-full animate-pulse"
            sizes="128px"
          />
        </div>
        <div className="absolute bottom-32 right-16 w-24 h-24 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1455659817273-f96807779a8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            alt="Fleur décorative"
            fill
            className="object-cover rounded-full animate-bounce"
            sizes="96px"
          />
        </div>
      </div>

      {/* Contenu principal */}
      <div className="container mx-auto relative z-20 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-16 md:py-20 lg:min-h-screen lg:py-0">
          {/* Contenu textuel */}
          <div
            className={`transform transition-all duration-1000 ${
              isLoaded
                ? "translate-x-0 opacity-100"
                : "-translate-x-full opacity-0"
            }`}
          >
            <div className="mb-4 lg:mb-6">
              <span className="inline-block bg-accent/10 text-accent px-3 py-1.5 lg:px-4 lg:py-2 rounded-full text-xs lg:text-sm font-medium mb-4">
                ✨ Artisan Fleuriste depuis 2018
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif mb-4 lg:mb-6 leading-tight">
              <span className="text-accent">Fleurs et</span>
              <br />
              <span className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-secondary">
                Couleurs
              </span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl mb-6 lg:mb-8 text-foreground/80 font-light leading-relaxed">
              Créations florales uniques et personnalisées pour sublimer vos
              moments précieux
            </p>

            {/* Statistiques */}
            <div className="grid grid-cols-3 gap-4 lg:gap-6 mb-8 lg:mb-10">
              <div className="text-center">
                <div className="text-xl lg:text-2xl font-serif text-accent">
                  500+
                </div>
                <div className="text-xs lg:text-sm text-foreground/60">
                  Créations
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl lg:text-2xl font-serif text-accent">
                  6
                </div>
                <div className="text-xs lg:text-sm text-foreground/60">
                  Années d&apos;expérience
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl lg:text-2xl font-serif text-accent">
                  100%
                </div>
                <div className="text-xs lg:text-sm text-foreground/60">
                  Satisfaction
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 my-4">
              <Link
                href="#contact"
                className="group bg-accent hover:bg-accent/90 text-black py-3 lg:py-4 px-6 lg:px-8 rounded-full inline-flex items-center justify-center text-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-sm lg:text-base"
              >
                <span>Créer ma composition</span>
                <svg
                  className="ml-2 w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <Link
                href="#gallery"
                className="group border-2 border-secondary hover:bg-secondary/10 text-secondary py-3 lg:py-4 px-6 lg:px-8 rounded-full inline-flex items-center justify-center text-center transition-all duration-300 transform hover:scale-105 text-sm lg:text-base"
              >
                <span>Découvrir nos œuvres</span>
                <svg
                  className="ml-2 w-4 h-4 lg:w-5 lg:h-5 group-hover:rotate-12 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Image principale */}
          <div
            className={`relative transform transition-all duration-1000 delay-300 ${
              isLoaded
                ? "translate-x-0 opacity-100"
                : "translate-x-full opacity-0"
            } order-first lg:order-last`}
          >
            <div className="relative max-w-md mx-auto lg:max-w-none">
              {/* Carte principale */}
              <div className="relative bg-white rounded-2xl lg:rounded-3xl shadow-2xl p-4 lg:p-8 transform rotate-1 lg:rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="relative h-64 sm:h-80 lg:h-96 w-full rounded-xl lg:rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Bouquet artisanal élégant"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-3 lg:mt-4 text-center">
                  <h3 className="font-serif text-lg lg:text-xl text-foreground">
                    Création du jour
                  </h3>
                  <p className="text-foreground/60 text-sm">
                    Bouquet printemps 2025
                  </p>
                </div>
              </div>

              {/* Carte secondaire flottante */}
              <div className="absolute -top-4 -right-4 lg:-top-6 lg:-right-6 bg-white rounded-xl lg:rounded-2xl shadow-xl p-2 lg:p-4 transform -rotate-3 lg:-rotate-6 hover:rotate-0 transition-transform duration-300">
                <div className="relative h-16 w-16 lg:h-24 lg:w-24 rounded-lg lg:rounded-xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1455659817273-f96807779a8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                    alt="Détail floral"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 64px, 96px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicateur de scroll */}
      <div className="absolute bottom-4 lg:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Link
          href="#about"
          className="flex flex-col items-center text-foreground/60 hover:text-foreground transition-colors"
        >
          <span className="text-xs lg:text-sm mb-1 lg:mb-2">Découvrir</span>
          <svg
            className="w-5 h-5 lg:w-6 lg:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
