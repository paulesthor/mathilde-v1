import { useState } from 'react';
import ImageModal from '../components/UI/ImageModal';

const dispoData = [
    {
        id: 1,
        title: "Chauffeuse Vintage",
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800",
        description: "Superbe chauffeuse des années 70 entièrement restaurée. Assise basse très confortable recouverte d'un tissu Kvadrat chiné jaune moutarde. Piétement en métal laqué noir.",
        details: ["Époque: Années 70", "Tissu: Laine mélangée Kvadrat", "Très bon état général"],
        price: "450 €"
    },
    {
        id: 2,
        title: "Paire de chaises Bistrot",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=800",
        description: "Chaises en bois courbé de style Thonet. Les assises ont été refaites à neuf avec un tissu végétal très frais. Parfait pour réveiller une salle à manger.",
        details: ["Bois vernis d'origine", "Tissu imprimé végétal coton/lin"],
        price: "320 € la paire"
    },
    {
        id: 3,
        title: "Coussin 'Art Déco'",
        image: "https://images.unsplash.com/photo-1574180045003-2b28c2e6f429?auto=format&fit=crop&q=80&w=800",
        description: "Grand coussin décoratif réalisé à partir d'un carré de tissu vintage aux motifs Art Déco bleu canard et doré.",
        details: ["Dimensions: 50x50cm", "Déhoussable", "Nettoyage à sec"],
        price: "65 €"
    }
];

export default function Dispo() {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="animate-in fade-in duration-700 bg-secondary/10">
            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-20 text-center">
                    <h1 className="font-brand text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
                        Pièces dispo
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Mes chine et restaurations prêtes à adopter. Contactez-moi si une pièce vous intéresse.
                    </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {dispoData.map((item) => (
                        <div
                            key={item.id}
                            className="group flex cursor-pointer flex-col bg-background shadow-sm transition-shadow hover:shadow-md"
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                                {/* Price tag */}
                                <div className="absolute right-4 top-4 bg-primary px-3 py-1 text-sm font-medium text-white">
                                    {item.price}
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                    <h2 className="font-brand text-xl text-foreground">{item.title}</h2>
                                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>
                                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-sm font-medium">
                                    <span className="text-primary hover:underline">Voir détails</span>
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
