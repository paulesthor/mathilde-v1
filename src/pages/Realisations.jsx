import { useState } from 'react';
import ImageModal from '../components/UI/ImageModal';

// Mock data for V1
const realisationsData = [
    {
        id: 1,
        title: "Fauteuil Voltaire revisité",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800&h=1000",
        description: "Restauration complète de l'assise avec une garniture traditionnelle en crin végétal. Tissu d'éditeur aux motifs floraux affirmés pour un contraste saisissant avec la boiserie peinte en noir mat.",
        details: ["Garniture traditionnelle", "Tissu Pierre Frey", "Finition clous apparents"]
    },
    {
        id: 2,
        title: "Paire de Chaises Médaillon",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=800&h=1000",
        description: "Revisite audacieuse d'un classique. Le bois a été laissé brut après aérogommage, contrastant avec un velours de mohair bleu profond.",
        details: ["Bois brut", "Velours Mohair", "Finition double passepoil"]
    },
    {
        id: 3,
        title: "Banquette Napoléon III",
        image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=800&h=1000",
        description: "Création d'une assise sur mesure pour cette structure ancienne. Tissu géométrique très graphique pour moderniser l'ensemble.",
        details: ["Garniture mousse haute résilience", "Tissu graphique"]
    },
    {
        id: 4,
        title: "Fauteuil Club Cuir",
        image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800&h=1000",
        description: "Restauration du cuir d'origine, repigmentation partielle et réfection totale de l'assise pour retrouver le confort moelleux caractéristique du Crapaud.",
        details: ["Cuir d'origine", "Garniture traditionnelle"]
    },
];

export default function Realisations() {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="animate-in fade-in duration-700">
            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-20 text-center">
                    <h1 className="font-brand text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
                        Réalisations
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Découvrez une sélection de projets de restauration et de création. Cliquez sur une image pour explorer les détails du travail accompli.
                    </p>
                </div>

                {/* Masonry-style Grid (simplified with CSS columns) */}
                <div className="columns-1 gap-8 sm:columns-2 lg:columns-3 [&>div:not(:first-child)]:mt-8">
                    {realisationsData.map((item) => (
                        <div
                            key={item.id}
                            className="group break-inside-avoid cursor-pointer"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="relative overflow-hidden bg-muted">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 flex items-center justify-center bg-primary/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="font-brand text-xl text-white">Voir le projet</span>
                                </div>
                            </div>
                            <div className="mt-4">
                                <h3 className="font-brand text-xl text-foreground">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <ImageModal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                item={selectedItem}
            />
        </div>
    );
}
