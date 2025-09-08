import Image from "next/image";

const Gallery = () => {
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1700142611715-8a023c5eb8c5?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Bouquet élégant de fleurs blanches",
      category: "Bouquets",
    },
    {
      src: "https://images.unsplash.com/photo-1623429618173-cf8f64a9ed95?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Pivoines roses délicates",
      category: "Fleurs de saison",
    },
    {
      src: "https://images.unsplash.com/photo-1458122989516-8ef176c56d91?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Tulipes variées en bouquet",
      category: "Compositions",
    },
    {
      src: "https://images.unsplash.com/photo-1644248423441-bc7c5dcebeb6?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Roses en bouquet",
      category: "Roses",
    },
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      alt: "Composition florale pour mariage",
      category: "Mariages",
    },
    {
      src: "https://images.unsplash.com/photo-1711290556044-d1b07c65049d?q=80&w=1626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Bouquet champêtre coloré",
      category: "Compositions",
    },
  ];

  return (
    <section id="gallery" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif mb-3 text-center">
          Notre Galerie
        </h2>
        <p className="text-center mb-12 max-w-2xl mx-auto text-foreground/80 font-light">
          Découvrez nos créations florales, chacune reflétant notre passion pour
          l&apos;art floral et notre engagement pour la qualité et
          l&apos;originalité.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden">
              <div className="relative h-80 w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                /> 
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <span className="text-primary text-sm uppercase tracking-wider">
                    {image.category}
                  </span>
                  <h3 className="text-white text-lg font-serif">{image.alt}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
