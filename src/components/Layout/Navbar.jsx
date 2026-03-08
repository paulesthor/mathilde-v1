import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../../assets/Gesta - Logo.svg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Réalisations', path: '/realisations' },
        { name: 'Prestations', path: '/prestations' },
        { name: 'Créations', path: '/creations' },
        { name: 'Pièces dispo', path: '/dispo' },
        { name: 'À propos', path: '/about' },
        { name: 'Me contacter', path: '/contact' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-primary text-primary-foreground backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo left */}
                <div className="flex items-center">
                    <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
                        <img src={logo} alt="Gesta Logo" className="h-10 w-auto invert" />

                    </Link>
                </div>

                {/* Desktop Navigation right/center */}
                <div className="hidden md:block">
                    <div className="ml-10 flex items-baseline space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`group relative py-2 text-sm font-medium tracking-wide transition-colors hover:text-white/80 ${location.pathname === link.path ? 'text-white' : 'text-primary-foreground/90'
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-white transition-transform duration-300 ease-out group-hover:scale-x-100 ${location.pathname === link.path ? 'scale-x-100' : ''
                                    }`} />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Mobile menu button */}
                <div className="-mr-2 flex md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="inline-flex items-center justify-center rounded-md p-2 text-primary-foreground hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
                        aria-controls="mobile-menu"
                        aria-expanded="false"
                    >
                        <span className="sr-only">Ouvrir le menu</span>
                        {isOpen ? (
                            <X className="block h-6 w-6" aria-hidden="true" />
                        ) : (
                            <Menu className="block h-6 w-6" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`} id="mobile-menu">
                <div className="space-y-1 bg-primary px-2 pb-3 pt-2 sm:px-3 shadow-lg">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`block rounded-md px-3 py-3 text-base font-medium ${location.pathname === link.path
                                    ? 'bg-white/20 text-white'
                                    : 'text-primary-foreground hover:bg-white/10'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
