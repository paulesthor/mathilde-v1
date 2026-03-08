import { useState } from 'react';
import ImageModal from '../components/UI/ImageModal';

const creationsData = [
    {
        id: 1,
        title: "Coussin Boudoir Terrazzo",
        image: "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?auto=format&fit=crop&q=80&w=800",
        description: "Création originale confectionnée à partir de chutes de tissus d'éditeurs haut de gamme. Chaque coussin est une pièce unique aux motifs géométriques et colorés.",
        details: ["Dimensions: 40x40cm", "Enveloppe: Mélange lin et velours", "Garnissage: Plumes de canard", "Finition: Passepoil contrastant"]
    },
    {
        id: 2,
        title: "Pouf Champignon",
        image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800",
        description: "Petit pouf d'appoint créé de toutes pièces. Structure en bois, garniture en mousse haute résilience, recouvert d'un tissu texturé bouclette très tendance.",
        details: ["Diamètre: 45cm", "Hauteur: 40cm", "Tissu bouclette écru", "Assise ferme et confortable"]
    },
    {
        id: 3,
        title: "Tête de Lit 'Aube'",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800",
        description: "Création sur-mesure d'une tête de lit tapissée. Lignes asymétriques et velours côtelé pour apporter chaleur et caractère à la chambre à coucher.",
        details: ["Pour lit 160cm", "Fixation murale invisible", "Velours côtelé moutarde"]
    }
];

export default function Creations() {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="animate-in fade-in duration-700">
            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-20 text-center">
                    <h1 className="font-brand text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
                        Créations
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Des objets nés de mon imagination, façonnés à la main dans mon atelier.
                    </p>
                </div>

                {/* Grid Display */}
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
                    {creationsData.map((item) => (
                        <div
                            key={item.id}
                            className="group cursor-pointer"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="relative aspect-square overflow-hidden bg-muted">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-[2px]">
                                    <span className="font-brand text-xl text-white">Découvrir</span>
                                </div>
                            </div>
                            <div className="mt-6 flex flex-col justify-between md:flex-row md:items-end">
                                <div>
                                    <h2 className="font-brand text-2xl text-foreground">{item.title}</h2>
                                    <p className="mt-2 text-muted-foreground line-clamp-2 max-w-sm">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ImageModal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                item={selectedItem}
            />
        </div>
    );
}
