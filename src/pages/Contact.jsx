import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Using simple mailto for V1 as agreed in the plan
        const subject = `Nouveau contact depuis le site Gesta - ${formData.prenom} ${formData.nom}`;
        const body = `Nom: ${formData.nom}
Prénom: ${formData.prenom}
Email: ${formData.email}
Téléphone: ${formData.telephone}

Message:
${formData.message}`;

        window.location.href = `mailto:contact@gesta-studio.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="animate-in fade-in duration-700">
            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

                <div className="mb-20 text-center">
                    <h1 className="font-brand text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
                        Me contacter
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Un projet de restauration, une confection sur-mesure ou une question sur une pièce disponible ? Parlons-en.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

                    {/* Contact Details */}
                    <div className="flex flex-col justify-center space-y-12">
                        <div>
                            <h2 className="font-brand text-3xl text-foreground mb-8">Coordonnées</h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4 text-muted-foreground transition-colors hover:text-primary">
                                    <Mail className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                                    <div>
                                        <p className="font-medium text-foreground">Email</p>
                                        <a href="mailto:contact@gesta-studio.com" className="hover:underline">contact@gesta-studio.com</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 text-muted-foreground transition-colors hover:text-primary">
                                    <Phone className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                                    <div>
                                        <p className="font-medium text-foreground">Téléphone</p>
                                        <a href="tel:+33600000000" className="hover:underline">06 00 00 00 00</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 text-muted-foreground">
                                    <MapPin className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                                    <div>
                                        <p className="font-medium text-foreground">Atelier</p>
                                        <p>123 Rue de l'Atelier<br />75000 Paris</p>
                                        <p className="mt-2 text-sm italic">Sur rendez-vous uniquement</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-secondary/20 p-8 sm:p-12">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="prenom" className="text-sm font-medium text-foreground">Prénom</label>
                                    <input
                                        type="text"
                                        id="prenom"
                                        name="prenom"
                                        required
                                        value={formData.prenom}
                                        onChange={handleChange}
                                        className="w-full border-b border-border bg-transparent pb-2 pt-1 text-foreground transition-colors focus:border-primary focus:outline-none"
                                        placeholder="Jane"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="nom" className="text-sm font-medium text-foreground">Nom</label>
                                    <input
                                        type="text"
                                        id="nom"
                                        name="nom"
                                        required
                                        value={formData.nom}
                                        onChange={handleChange}
                                        className="w-full border-b border-border bg-transparent pb-2 pt-1 text-foreground transition-colors focus:border-primary focus:outline-none"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border-b border-border bg-transparent pb-2 pt-1 text-foreground transition-colors focus:border-primary focus:outline-none"
                                        placeholder="jane@example.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="telephone" className="text-sm font-medium text-foreground">Téléphone</label>
                                    <input
                                        type="tel"
                                        id="telephone"
                                        name="telephone"
                                        value={formData.telephone}
                                        onChange={handleChange}
                                        className="w-full border-b border-border bg-transparent pb-2 pt-1 text-foreground transition-colors focus:border-primary focus:outline-none"
                                        placeholder="06..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 pt-4">
                                <label htmlFor="message" className="text-sm font-medium text-foreground">Comment puis-je vous aider ?</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full resize-none border-b border-border bg-transparent pb-2 pt-4 text-foreground transition-colors focus:border-primary focus:outline-none"
                                    placeholder="Décrivez votre projet..."
                                />
                            </div>

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    className="w-full bg-primary px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-primary/90"
                                >
                                    Envoyer ma demande
                                </button>
                                <p className="mt-4 text-center text-xs text-muted-foreground">
                                    * Ce formulaire ouvrira votre application mail par défaut (pour la version 1).
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
