import { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';

export default function PiecesDispo() {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const products = [
        {
            id: 1,
            name: "Fauteuil Voltaire revisité",
            price: "1 250 €",
            image: "https://images.unsplash.com/photo-1598300042247-f3162356ceba?auto=format&fit=crop&q=80&w=800",
            description: "Boiserie laquée noir mat. Tissu éditeur Dedar motif géométrique. Confort ferme. Pièce unique entièrement restaurée à la main.",
            status: "Disponible"
        },
        {
            id: 2,
            name: "Paire de chaises Bauhaus",
            price: "850 €",
            image: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800",
            description: "Structure tubulaire chromée d'origine polie. Assise et dossier en cuir patiné 'Toffee Brown'. Vendues en paire.",
            status: "Disponible"
        },
        {
            id: 3,
            name: "Pouf carré capitonné",
            price: "450 €",
            image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
            description: "Création d'atelier. Tissu en velours côtelé 'Ice Blue'. Finition simple passepoil. Idéal comme assise d'appoint ou repose-pieds.",
            status: "Disponible"
        },
        {
            id: 4,
            name: "Tête de lit tressée",
            price: "980 €",
            image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800",
            description: "Tête de lit pour literie 160cm. Lanières de cuir et de lin tressées à la main. Fixation murale incluse.",
            status: "Vendu",
            soldOut: true
        }
    ];

    return (
        <div className="w-full min-h-screen">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-16">

                <div className="flex flex-col items-center mb-24 text-center">
                    <h1 className="text-4xl md:text-5xl font-light tracking-wide uppercase mb-6">Pièces Disponibles</h1>
                    <p className="text-brand-graphite/70 font-light max-w-xl">
                        Acquérez nos créations exclusives et nos pièces anciennes restaurées. Chaque objet est unique et témoigne de notre savoir-faire.
                    </p>
                </div>

                {/* Minimalist E-commerce Catalog */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className={`group flex flex-col ${product.soldOut ? 'opacity-60 grayscale' : 'cursor-pointer'}`}
                            onClick={() => !product.soldOut && setSelectedProduct(product)}
                        >
                            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-white">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className={`w-full h-full object-cover transition-all duration-[800ms] ${!product.soldOut ? 'group-hover:scale-105 group-hover:opacity-90' : ''
                                        }`}
                                />
                                {!product.soldOut && (
                                    <div className="absolute inset-0 bg-brand-slate/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                )}
                                {product.soldOut && (
                                    <div className="absolute top-4 right-4 bg-brand-graphite text-white px-4 py-1 text-xs font-bold tracking-widest uppercase">
                                        Vendu
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col text-center">
                                <h3 className="text-lg font-light mb-2">{product.name}</h3>
                                <span className="text-sm font-bold tracking-widest text-brand-marsala">{product.price}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Product Detail Modal */}
            <div
                className={`fixed inset-0 z-[100] bg-white/95 backdrop-blur-sm transition-opacity duration-300 flex items-center justify-center p-4 md:p-8 ${selectedProduct ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
            >
                <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-6 right-6 p-2 text-brand-graphite hover:bg-brand-graphite/5 rounded-full transition-colors z-50"
                    aria-label="Fermer"
                >
                    <X size={32} strokeWidth={1} />
                </button>

                {selectedProduct && (
                    <div className="w-full max-w-5xl bg-brand-cream/20 flex flex-col md:flex-row border border-brand-graphite/10 shadow-2xl relative overflow-hidden">
                        <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-[600px] shrink-0">
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
                            <span className="text-xs font-bold uppercase tracking-widest text-green-600 mb-4 inline-block">
                                En stock — Expédition sous 48h
                            </span>
                            <h2 className="text-3xl md:text-5xl font-light mb-6">{selectedProduct.name}</h2>
                            <span className="text-2xl font-bold text-brand-marsala mb-8">{selectedProduct.price}</span>

                            <p className="text-brand-graphite/80 font-light leading-relaxed mb-12">
                                {selectedProduct.description}
                            </p>

                            <div className="mt-auto">
                                <button className="w-full flex items-center justify-center gap-3 bg-brand-graphite text-white py-5 px-8 font-bold text-sm tracking-widest uppercase hover:bg-brand-marsala transition-colors duration-300 group">
                                    <ShoppingBag size={20} className="transform group-hover:-translate-y-1 transition-transform" />
                                    Demander une réservation
                                </button>
                                <p className="text-center text-xs font-light text-brand-graphite/50 mt-4">
                                    Paiement sécurisé sur facture. Livraison sur devis.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}
