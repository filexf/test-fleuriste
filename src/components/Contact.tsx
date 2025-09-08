"use client";

import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous implémenteriez la logique d'envoi du formulaire
    console.log("Form submitted:", formData);
    alert("Merci pour votre message ! Nous vous contacterons bientôt.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif mb-3 text-center">
            Contactez-nous
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-foreground/80 font-light">
            Nous sommes à votre disposition pour répondre à toutes vos questions
            et vous aider à créer l&apos;arrangement floral parfait pour votre
            occasion.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-serif mb-4">
                Informations de contact
              </h3>
              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-semibold">Adresse</h4>
                  <p className="font-light">123 Rue des Fleurs, 75001 Paris</p>
                </div>
                <div>
                  <h4 className="font-semibold">Téléphone</h4>
                  <p className="font-light">01 23 45 67 89</p>
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="font-light">contact@fleursetcouleurs.fr</p>
                </div>
                <div>
                  <h4 className="font-semibold">Horaires d&apos;ouverture</h4>
                  <p className="font-light">
                    Lundi - Vendredi: 9h - 19h
                    <br />
                    Samedi: 9h - 18h
                    <br />
                    Dimanche: 10h - 13h
                  </p>
                </div>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block mb-1 font-light">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-foreground/20 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block mb-1 font-light">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-foreground/20 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block mb-1 font-light">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-foreground/20 focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block mb-1 font-light">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-foreground/20 focus:border-accent focus:outline-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-white py-3 px-8 transition-colors"
                >
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
