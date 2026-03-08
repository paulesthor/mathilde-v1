import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const prestationsData = [
    {
        id: 1,
        title: "1. Rénovation de sièges",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1200",
        description: "Redonnez vie à vos assises anciennes ou abîmées. De la réfection complète en crin végétal à la couverture simple, chaque projet est étudié pour respecter l'histoire du meuble tout en l'adaptant à votre intérieur actuel.",
        details: [
            "Diagnostic et devis personnalisé",
            "Dégarnissage et mise à nu de la carcasse",
            "Restauration des fûts (recollages, petits assemblages)",
            "Garniture traditionnelle (crin, ressorts) ou contemporaine (mousse HR)",
            "Large choix de tissus d'éditeurs",
            "Finition soignée (clous, galon, passepoil)"
        ]
    },
    {
        id: 2,
        title: "2. Rideaux & Voilages",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200",
        description: "Habillez vos fenêtres sur-mesure pour créer une atmosphère unique, filtrer la lumière ou isoler vos pièces. Confection artisanale selon les règles de l'art.",
        details: [
            "Prise de mesures à domicile",
            "Conseil dans le choix des textiles et des tringles",
            "Confection de rideaux doublés ou non, voilages",
            "Différentes finitions de têtes (plis flamands, oeillets, fronces...)",
            "Stores bateaux, panneaux japonais"
        ]
    },
    {
        id: 3,
        title: "3. Confection sur mesure",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200",
        description: "Des créations textiles personnalisées pour parfaire votre décoration et apporter du confort à chaque recoin de votre intérieur.",
        details: [
            "Coussins décoratifs personnalisés",
            "Banettes de fenêtres et sur-matelas",
            "Têtes de lit tapissées",
            "Jetés de lit et plaids",
            "Housses sur-mesure"
        ]
    }
];

export default function Prestations() {
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    return (
        <div className="animate-in fade-in duration-700">
            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-20 text-center">
                    <h1 className="font-brand text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
                        Prestations
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Un savoir-faire artisanal dédié à la préservation et à la sublimation de votre intérieur. Découvrez nos domaines d'expertise.
                    </p>
                </div>

                {/* Services List */}
                <div className="space-y-12 lg:space-y-24">
                    {prestationsData.map((item, index) => (
                        <div
                            key={item.id}
                            className={`flex flex-col gap-8 lg:items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
                        >
                            {/* Image Side */}
                            <div className="w-full lg:w-1/2">
                                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-full w-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full lg:w-1/2 lg:px-12">
                                <div
                                    className="group cursor-pointer"
                                    onClick={() => toggleExpand(item.id)}
                                >
                                    <div className="flex items-center justify-between border-b border-border pb-6">
                                        <h2 className="font-brand text-3xl text-foreground transition-colors group-hover:text-primary">
                                            {item.title}
                                        </h2>
                                        {expandedId === item.id ? (
                                            <ChevronUp className="h-6 w-6 text-primary" />
                                        ) : (
                                            <ChevronDown className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-primary" />
                                        )}
                                    </div>

                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${expandedId === item.id ? 'grid-rows-[1fr] pt-6 opacity-100' : 'grid-rows-[0fr] opacity-0'
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="text-lg text-muted-foreground">
                                                {item.description}
                                            </p>
                                            <ul className="mt-6 list-inside list-disc text-muted-foreground space-y-2">
                                                {item.details.map((detail, idx) => (
                                                    <li key={idx}>{detail}</li>
                                                ))}
                                            </ul>
                                            <div className="mt-8">
                                                <a href="/contact" className="inline-flex items-center text-primary font-medium hover:underline">
                                                    Demander un devis →
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
