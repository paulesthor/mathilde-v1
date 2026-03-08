import { useState } from 'react';
import { X, Plus } from 'lucide-react';

export default function Creation() {
    const [selectedItem, setSelectedItem] = useState(null);

    const creations = [
        {
            id: 1,
            title: "Ottoman Sur-mesure 'Vague'",
            image: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=1200",
            description: "Pièce unique dessinée et réalisée entièrement à l'atelier. Piétement en noyer massif, assise sculptée en mousse haute résilience, tissu jacquard abstrait.",
            overlayColor: "bg-brand-rose/20",
            span: "col-span-1 md:col-span-2 row-span-2"
        },
        {
            id: 2,
            title: "Tête de lit 'Nuage'",
            image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=1200",
            description: "Structure cintrée asymétrique recouverte de laine bouclée. Création pensée comme une sculpture murale.",
            overlayColor: "bg-brand-ice/20",
            span: "col-span-1"
        },
        {
            id: 3,
            title: "Banquette de Lecture",
            image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200",
            description: "Banquette suspendue pour niche. Lignes épurées, coussins de dossier cylindriques et velours côtelé vert d'eau.",
            overlayColor: "bg-brand-honey/20",
            span: "col-span-1"
        },
        {
            id: 4,
            title: "Paravent Art Déco",
            image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=1200",
            description: "Paravent 3 feuilles. Structure laiton, panneaux tapissés de soie brodée et gansés d'un passepoil doré.",
            overlayColor: "bg-brand-toffee/20",
            span: "col-span-1 md:col-span-2"
        }
    ];

    return (
        <div className="w-full min-h-screen">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">

                <div className="mb-16 md:mb-24 mt-8 flex flex-col md:flex-row justify-between items-end gap-8">
                    <h1 className="text-5xl md:text-7xl font-light uppercase tracking-widest leading-none">
                        Création<br />Ex Nihilo
                    </h1>
                    <p className="max-w-md text-brand-graphite/70 font-light text-lg">
                        De l'esquisse à la pièce finale. Une sélection d'objets conçus et réalisés entièrement dans notre atelier, où la forme sert la matière.
                    </p>
                </div>

                {/* Asymmetric Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 auto-rows-[300px] md:auto-rows-[400px]">
                    {creations.map((item) => (
                        <div
                            key={item.id}
                            className={`group relative overflow-hidden cursor-pointer ${item.span}`}
                            onClick={() => setSelectedItem(item)}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                            />

                            {/* Interaction Overlay: Text only appears on hover */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 bg-brand-graphite/80 backdrop-blur-sm`}>
                                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out text-center">
                                    <Plus size={32} className="text-brand-cream mx-auto mb-6" strokeWidth={1} />
                                    <h3 className="text-3xl font-light text-white tracking-wide mb-4">{item.title}</h3>
                                    <span className="text-xs font-bold uppercase tracking-widest text-brand-cream/80 border-b border-brand-cream/30 pb-1">
                                        Découvrir l'œuvre
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detail Modal */}
            <div
                className={`fixed inset-0 z-[100] bg-white transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] flex items-stretch ${selectedItem ? 'translate-y-0' : 'translate-y-full'
                    }`}
            >
                <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-8 right-8 z-50 p-4 text-brand-graphite hover:text-brand-marsala transition-colors"
                    aria-label="Fermer"
                >
                    <X size={40} strokeWidth={1} />
                </button>

                {selectedItem && (
                    <div className="w-full flex flex-col md:flex-row h-full">
                        <div className="w-full md:w-1/2 h-1/2 md:h-full relative">
                            <img
                                src={selectedItem.image}
                                alt={selectedItem.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center p-8 md:p-24 bg-brand-cream/30">
                            <div className="max-w-xl">
                                <span className="text-sm font-bold tracking-widest uppercase text-brand-marsala mb-6 block">
                                    Création Unique
                                </span>
                                <h2 className="text-5xl md:text-6xl font-light leading-tight mb-12">
                                    {selectedItem.title}
                                </h2>
                                <div className="w-24 h-px bg-brand-graphite/30 mb-12"></div>
                                <p className="text-xl leading-relaxed font-light text-brand-graphite/90">
                                    {selectedItem.description}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}
