import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center">
      {/* Image de fond */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1556712691-5c39e0e32a8e?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Bouquet de fleurs colorées"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30 z-10"></div>
      </div>

      {/* Contenu */}
      <div className="container mx-auto relative z-20 px-4 text-white">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-serif mb-6">
            Artisanat floral et compositions uniques
          </h2>
          <p className="text-lg md:text-xl mb-8 font-light">
            Des créations florales élégantes et personnalisées pour tous vos
            événements et occasions spéciales.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#contact"
              className="bg-accent hover:bg-accent/90 text-white py-3 px-8 inline-block text-center transition-colors"
            >
              Nous contacter
            </Link>
            <Link
              href="#gallery"
              className="border border-white hover:bg-white/10 text-white py-3 px-8 inline-block text-center transition-colors"
            >
              Découvrir nos créations
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
