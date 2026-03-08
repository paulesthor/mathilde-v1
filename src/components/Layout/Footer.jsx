import { Instagram } from 'lucide-react';

export default function Footer() {
    // Mock Instagram feed images for V1
    const igImages = [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=300&h=300',
        'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=300&h=300',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=300&h=300',
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=300&h=300',
    ];

    return (
        <footer className="mt-auto border-t border-border bg-background pt-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Instagram Banner Section - Like the tetedafficheshop inspiration */}
                <div className="mb-16">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="font-brand text-2xl tracking-tighter text-foreground">
                            Suivez-nous sur Instagram
                        </h3>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            <Instagram className="h-5 w-5 transition-transform group-hover:-translate-y-1" />
                            <span>@gesta_studio</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
                        {igImages.map((src, idx) => (
                            <a
                                key={idx}
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative overflow-hidden bg-muted pb-[100%]"
                            >
                                <img
                                    src={src}
                                    alt={`Instagram feed ${idx + 1}`}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                                    <Instagram className="h-8 w-8 text-white" />
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col items-center justify-between border-t border-border py-8 md:flex-row">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Gesta Studio. Tous droits réservés.
                    </p>
                    <div className="mt-4 flex space-x-6 md:mt-0">
                        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                            Mentions légales
                        </a>
                        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                            Politique de confidentialité
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
