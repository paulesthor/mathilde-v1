export default function APropos() {
    return (
        <div className="w-full min-h-screen">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">

                {/* Editorial Layout */}
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                    {/* Large, Organic Photos (Staggered Column) */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-8 md:gap-16">
                        <div className="relative aspect-[3/4] w-full max-w-lg ml-auto">
                            {/* Photo 1: Artisan at work */}
                            <img
                                src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=1200"
                                alt="L'artisane dans son atelier"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-cream/50 backdrop-blur-md z-10 border border-brand-graphite/10 flex items-center justify-center p-4">
                                <span className="font-mono text-sm uppercase tracking-widest text-center">Atelier Paris 11ème</span>
                            </div>
                        </div>

                        <div className="relative aspect-square w-full max-w-md mr-auto mt-0 lg:-mt-32">
                            {/* Photo 2: Details/Tools */}
                            <img
                                src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1200"
                                alt="Outils de tapissier"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Text Biography (Typographic Focus) */}
                    <div className="w-full lg:w-1/2 lg:pt-16 max-w-2xl">
                        <h1 className="text-5xl md:text-7xl font-light uppercase tracking-widest mb-16 leading-tight">
                            L'Art de<br />la Matière
                        </h1>

                        <div className="prose prose-lg prose-p:font-light prose-p:text-brand-graphite prose-p:leading-relaxed prose-p:mb-8 font-sans">
                            <p className="text-2xl font-normal leading-snug mb-12">
                                "C'est dans le silence de l'atelier que la matière prend vie. Chaque geste est un héritage, chaque clou posé raconte une histoire de patience et de précision."
                            </p>

                            <p>
                                Formée aux techniques traditionnelles de la tapisserie en siège et de la décoration, Mathilde Gesta a fondé son atelier indépendant avec une vision singulière : réconcilier le savoir-faire ancestral avec les exigences esthétiques de l'architecture d'intérieur contemporaine.
                            </p>

                            <p>
                                Avant de se consacrer à la tapisserie, son parcours dans le design lui a forgé un regard aiguisé sur les volumes, les proportions et les correspondances de couleurs. Mètre ruban autour du cou, elle sélectionne avec une exigence absolue les matières nobles — crins, toiles de jute, velours de Gênes, laines bouclées — auprès d'éditeurs textiles prestigieux.
                            </p>

                            <p>
                                Chaque restauration ou création sur mesure est envisagée non pas comme une simple exécution technique, mais comme une œuvre sculpturale à part entière, destinée à traverser le temps.
                            </p>

                            <div className="mt-16 pt-16 border-t border-brand-graphite/10">
                                <img
                                    src="/Logo/Gesta - Monogramme.svg"
                                    alt="Signature"
                                    className="h-16 opacity-80"
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
