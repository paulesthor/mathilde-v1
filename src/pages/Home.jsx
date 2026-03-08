// Placeholders for now. We will build these properly.
export default function Home() {
    return (
        <div className="flex flex-col animate-in fade-in duration-700">
            {/* Hero Section */}
            <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-secondary/30">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80"
                        alt="Intérieur élégant"
                        className="h-full w-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px]"></div>
                </div>

                <div className="z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-xl bg-background/90 p-8 backdrop-blur-md shadow-2xl">
                        <h1 className="font-brand text-5xl font-bold leading-tight tracking-tighter text-foreground sm:text-6xl">
                            Donner vie à <br />
                            <span className="text-primary italic">vos espaces</span>
                        </h1>
                        <p className="mt-6 text-lg text-muted-foreground">
                            Artisan tapissier et créatrice passionnée, je restaure vos sièges anciens et confectionne sur-mesure pour sublimer votre intérieur avec une touche unique et colorée.
                        </p>
                        <div className="mt-10">
                            <a href="/about" className="group inline-flex items-center justify-center gap-2 border border-primary bg-primary px-8 py-4 text-sm font-medium text-white transition-all hover:bg-transparent hover:text-primary">
                                Découvrir mon univers
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="py-24 bg-background">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center md:text-left mb-16">
                        <h2 className="font-brand text-4xl text-foreground">Dernières réalisations</h2>
                        <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
                            Chaque pièce est unique, travaillée à la main avec passion et minutie.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {/* We will map over actual data here eventually. For V1, static examples. */}
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="group cursor-pointer">
                                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                                    <img
                                        src={`https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800&h=1000`}
                                        alt="Chaise restaurée"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <h3 className="text-lg font-medium text-foreground">Fauteuil Crapaud {item}</h3>
                                    <span className="text-sm text-muted-foreground">Voir plus →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
