import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/10 pt-16 pb-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-serif mb-4">Fleurs et Couleurs</h3>
            <p className="text-foreground/80 mb-4 font-light">
              Votre fleuriste artisanal créant des compositions florales uniques
              et personnalisées pour tous vos événements et occasions spéciales.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif mb-4">Horaires</h4>
            <ul className="space-y-2 font-light">
              <li>Lundi - Vendredi: 9h - 19h</li>
              <li>Samedi: 9h - 18h</li>
              <li>Dimanche: 10h - 13h</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif mb-4">Contact</h4>
            <ul className="space-y-2 font-light">
              <li>123 Rue des Fleurs</li>
              <li>75001 Paris</li>
              <li>Tél: 01 23 45 67 89</li>
              <li>Email: contact@fleursetcouleurs.fr</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-foreground/60 mb-4 md:mb-0">
            © {currentYear} Fleurs et Couleurs. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <Link
              href="#"
              className="text-foreground/60 hover:text-accent transition-colors"
            >
              Instagram
            </Link>
            <Link
              href="#"
              className="text-foreground/60 hover:text-accent transition-colors"
            >
              Facebook
            </Link>
            <Link
              href="#"
              className="text-foreground/60 hover:text-accent transition-colors"
            >
              Pinterest
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
