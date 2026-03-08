export default function About() {
    return (
        <div className="animate-in fade-in duration-700">
            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-24">

                    {/* Image Side (La "grosse tête") */}
                    <div className="w-full lg:sticky lg:top-24 lg:w-5/12">
                        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                            <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000"
                                alt="Portrait de Mathilde"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Atelier details */}
                        <div className="mt-8 border-t border-border pt-8 text-sm text-muted-foreground">
                            <p className="font-brand text-lg text-foreground mb-4">L'Atelier Gesta</p>
                            <p>Installée au cœur de [Votre Ville], je vous reçois sur rendez-vous pour discuter de vos projets.</p>
                        </div>
                    </div>

                    {/* Content Side ("petit texte où je me présente") */}
                    <div className="w-full lg:w-7/12">
                        <h1 className="font-brand text-5xl font-bold tracking-tighter text-foreground sm:text-6xl mb-12">
                            À propos
                        </h1>

                        <div className="prose prose-lg prose-neutral max-w-none text-muted-foreground">
                            <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-8">
                                Bonjour, je suis Mathilde. Tapissière décoratrice diplômée, je redonne vie au mobilier qui vous tient à cœur.
                            </p>

                            <p>
                                Passionnée par le textile, les couleurs et les objets qui ont une histoire, j'ai créé Gesta Studio avec une conviction : le beau mobilier ne se jette pas, il se réinvente. Mon approche mêle le respect des techniques traditionnelles (crin végétal, ressorts, pose minutieuse) à une esthétique contemporaine et souvent audacieuse.
                            </p>

                            <p>
                                Chaque pièce qui passe les portes de mon atelier est traitée avec le même soin, qu'il s'agisse d'un modeste fauteuil de famille ou d'une belle pièce signée. Je prends le temps de discuter avec vous, de comprendre votre intérieur et vos envies, pour choisir ensemble le tissu parfait parmi une sélection d'éditeurs soigneusement choisis.
                            </p>

                            <h3 className="font-brand text-2xl text-foreground mt-12 mb-6">Mon parcours</h3>
                            <p>
                                Après plusieurs années passées dans [Votre ancien domaine], j'ai décidé de revenir à un travail plus manuel et créatif. Je me suis formée aux techniques traditionnelles et modernes de la tapisserie d'ameublement, obtenant mon diplôme d'artisan. Aujourd'hui, je mets ce savoir-faire au service de vos intérieurs pour créer des espaces qui vous ressemblent.
                            </p>

                            <div className="mt-16 bg-secondary/30 p-8 border-l-4 border-primary">
                                <p className="font-brand text-xl text-foreground mb-4">Ma philosophie</p>
                                <p className="mb-0 text-base">
                                    "Respecter l'héritage du passé tout en osant la couleur et la modernité pour ancrer le meuble dans le présent."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
