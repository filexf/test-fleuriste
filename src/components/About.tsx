import Image from "next/image";

const About = () => {
  return (
    <section id="about" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] w-full">
            <Image
              src="https://images.unsplash.com/photo-1628927124199-a8a2a5394392?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Fleuriste arrangeant des fleurs"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-6">
              À propos de Fleurs et Couleurs
            </h2>
            <p className="mb-6 font-light">
              Fondée en 2018, Fleurs et Couleurs est une boutique artisanale
              spécialisée dans la création de compositions florales uniques et
              personnalisées. Notre passion pour les fleurs nous pousse à
              chercher constamment l&apos;excellence et l&apos;originalité dans chacune de
              nos créations.
            </p>
            <p className="mb-6 font-light">
              Nous sélectionnons avec soin des fleurs de saison auprès de
              producteurs locaux, dans le respect de l&apos;environnement et des
              cycles naturels. Cette démarche éco-responsable fait partie
              intégrante de notre philosophie.
            </p>
            <p className="font-light">
              Que ce soit pour un mariage, un événement d&apos;entreprise, ou
              simplement pour embellir votre intérieur, nous mettons notre
              expertise et notre créativité à votre service pour créer des
              arrangements qui reflètent votre personnalité et vos souhaits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
