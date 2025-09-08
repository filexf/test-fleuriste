import Image from "next/image";

const Services = () => {
  const services = [
    {
      title: "Bouquets & Compositions",
      description:
        "Des bouquets élégants et des compositions florales pour tous les jours ou occasions spéciales.",
      icon: "/icons/bouquet.svg",
      imageSrc:
        "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Mariages & Événements",
      description:
        "Des créations florales sur mesure pour rendre votre événement inoubliable.",
      icon: "/icons/wedding.svg",
      imageSrc:
        "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    },
    {
      title: "Décoration d&apos;Intérieur",
      description:
        "Des plantes et arrangements floraux pour embellir votre espace de vie ou de travail.",
      icon: "/icons/interior.svg",
      imageSrc:
        "https://images.unsplash.com/photo-1655197077485-f0b6ad471c3c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Ateliers & Cours",
      description:
        "Apprenez l&apos;art floral avec nos ateliers et cours pour tous les niveaux.",
      icon: "/icons/workshop.svg",
      imageSrc:
        "https://images.unsplash.com/photo-1708519655503-f8b8a08bdf35?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif mb-3 text-center">
          Nos Services
        </h2>
        <p className="text-center mb-12 max-w-2xl mx-auto text-foreground/80 font-light">
          Découvrez notre gamme complète de services floraux, adaptés à tous vos
          besoins et occasions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-background flex flex-col md:flex-row overflow-hidden rounded shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="md:w-1/3 relative h-64 md:h-auto">
                <Image
                  src={service.imageSrc}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="md:w-2/3 p-6 flex flex-col justify-center">
                <h3 className="text-xl font-serif mb-3">{service.title}</h3>
                <p className="text-foreground/80 font-light">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
