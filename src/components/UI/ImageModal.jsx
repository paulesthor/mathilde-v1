import { X } from 'lucide-react';
import { useEffect } from 'react';

export default function ImageModal({ isOpen, onClose, item }) {
    // Prevent scrolling on body when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden bg-background shadow-2xl animate-in zoom-in-95 duration-200 md:flex-row">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition-colors hover:bg-black/40 md:right-6 md:top-6"
                >
                    <X className="h-6 w-6" />
                    <span className="sr-only">Fermer</span>
                </button>

                {/* Image Area */}
                <div className="bg-muted md:w-2/3">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="h-[40vh] w-full object-cover md:h-full md:min-h-[60vh]"
                    />
                </div>

                {/* Text Area */}
                <div className="flex flex-col justify-center p-8 md:w-1/3 md:p-12">
                    <h2 className="font-brand text-3xl text-foreground">{item.title}</h2>
                    <div className="mt-6 space-y-4 text-muted-foreground">
                        <p>{item.description}</p>
                        {item.details && (
                            <ul className="list-inside list-disc space-y-2">
                                {item.details.map((detail, idx) => (
                                    <li key={idx}>{detail}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                    {item.price && (
                        <div className="mt-8 border-t border-border pt-8">
                            <span className="font-brand text-2xl text-foreground">{item.price}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
