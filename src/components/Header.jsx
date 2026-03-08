import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isHidden, setIsHidden] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Add slight background when scrolled
            if (currentScrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }

            // Hide header on scroll down, show on scroll up (with a threshold)
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsHidden(true); // Scrolling down
            } else if (currentScrollY < lastScrollY) {
                setIsHidden(false); // Scrolling up
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Réalisations', path: '/realisations' },
        { name: 'Prestations', path: '/prestations' },
        { name: 'Création', path: '/creation' },
        { name: 'Pièces dispo', path: '/pieces-dispo' },
        { name: 'À propos', path: '/a-propos' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${isHidden && !isMenuOpen ? '-translate-y-full' : 'translate-y-0'
                } ${isScrolled ? 'bg-white/95 backdrop-blur-none border-b border-brand-cream/50 shadow-sm' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <img
                            src="/Logo/Gesta - Monogramme.svg"
                            alt="Gesta Monogram"
                            className="h-10 w-10 transition-transform duration-300 group-hover:scale-105"
                        />
                        <img
                            src="/Logo/Gesta - Logo.svg"
                            alt="Gesta Tapisserie"
                            className="h-8 hidden sm:block object-contain group-hover:opacity-80 transition-opacity duration-300"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-300 hover:text-brand-cobalt ${location.pathname === link.path ? 'text-brand-marsala' : 'text-brand-graphite'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/contact"
                            className="ml-4 px-6 py-3 bg-brand-graphite text-white text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:bg-brand-marsala hover:-translate-y-0.5"
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-brand-graphite hover:text-brand-marsala transition-colors duration-200"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Overlay */}
            <div
                className={`fixed inset-0 bg-brand-cream z-40 md:hidden transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                style={{ top: '6rem' }} // Below the header
            >
                <nav className="flex flex-col h-full items-center pt-20 gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`text-3xl font-light tracking-wide transition-colors duration-300 hover:text-brand-cobalt ${location.pathname === link.path ? 'text-brand-marsala font-medium' : 'text-brand-graphite'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/contact"
                        className="mt-8 px-12 py-4 bg-brand-graphite text-white text-xl font-bold tracking-widest uppercase transition-colors duration-300 hover:bg-brand-marsala"
                    >
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    );
}
