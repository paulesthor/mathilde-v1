import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    // Placeholder images for Instagram feed
    const instaImages = [
        "https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1510006851064-e6056cd0e3a8?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=400",
        "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&q=80&w=400"
    ];

    return (
        <footer className="bg-brand-marsala text-brand-cream relative overflow-hidden mt-20 pt-16">
            {/* Subtle background grain/texture could be added here later */}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Instagram Visual Section */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-8">
                        <Instagram size={24} />
                        <h3 className="text-xl font-light tracking-widest uppercase">Latest from Instagram</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {instaImages.map((src, idx) => (
                            <a
                                key={idx}
                                href="#"
                                className="group relative aspect-square overflow-hidden block"
                                aria-label="Instagram post"
                            >
                                <img
                                    src={src}
                                    alt="Upholstery work"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-brand-cobalt/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <Instagram className="text-white drop-shadow-lg" size={32} />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Information Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-brand-cream/20">

                    <div className="lg:col-span-2">
                        <img
                            src="/Logo/Gesta - Monogramme.svg"
                            alt="Gesta Monogram"
                            className="h-16 mb-6 brightness-0 invert opacity-90"
                        />
                        <p className="text-lg leading-relaxed max-w-md font-light">
                            Restoring the soul of antique seating and designing bespoke pieces with authentic craftsmanship.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold tracking-widest uppercase mb-6">Contact</h4>
                        <div className="space-y-4 font-light">
                            <a href="mailto:hello@gesta-tapissiere.fr" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Mail size={18} />
                                hello@gesta-tapissiere.fr
                            </a>
                            <a href="tel:+33600000000" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Phone size={18} />
                                +33 6 00 00 00 00
                            </a>
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="mt-1 flex-shrink-0" />
                                <span>12 Rue des Artisans<br />75011 Paris, France</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold tracking-widest uppercase mb-6">Navigation</h4>
                        <nav className="flex flex-col space-y-3 font-light">
                            <Link to="/realisations" className="hover:text-white transition-colors">Réalisations</Link>
                            <Link to="/prestations" className="hover:text-white transition-colors">Prestations</Link>
                            <Link to="/pieces-dispo" className="hover:text-white transition-colors">Pièces Disponible</Link>
                            <Link to="/a-propos" className="hover:text-white transition-colors">À propos</Link>
                        </nav>
                    </div>

                </div>

                {/* Legal Mentions */}
                <div className="py-8 flex flex-col md:flex-row justify-between items-center text-sm font-light opacity-80">
                    <p>© {new Date().getFullYear()} Gesta Artisane Tapissière. Tous droits réservés.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
                        <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
