import React, { useState } from 'react';
import { Menu, X, Smartphone, PlayCircle } from 'lucide-react';
import PhenorMascot from './PhenorMascot';
import { Button } from './UI';

export const Navigation = ({ currentPage, navigateTo }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleNav = (page) => {
        navigateTo(page);
        setIsMobileMenuOpen(false);
    };

    const navItems = [
        { id: 'home', label: 'Accueil' },
        { id: 'about', label: 'Fonctionnalités' },
        { id: 'blog', label: 'Blog' },
        { id: 'resources', label: 'Ressources' },
        { id: 'contact', label: 'Contact' },
    ];

    return (
        <nav id="main-nav" className="glass sticky top-0 z-50 border-b border-gray-200/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <div className="flex items-center cursor-pointer group" onClick={() => handleNav('home')}>
                        <PhenorMascot className="w-12 h-12 group-hover:scale-110 transition-transform origin-bottom duration-300" />
                        <div className="ml-3">
                            <span className="block text-xl font-black text-blue-900 leading-none tracking-tight">phrases</span>
                            <span className="block text-xl font-black text-orange-500 leading-none tracking-tight">en ordre</span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleNav(item.id)}
                                className={`px-4 py-2 rounded-xl font-bold transition-all duration-200 cursor-pointer ${currentPage === item.id
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50/50'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="hidden md:block">
                        <Button variant="secondary" onClick={() => window.open('#download', '_self')}>
                            Télécharger l'App
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-700 hover:text-blue-600 p-2 rounded-xl hover:bg-blue-50 transition cursor-pointer"
                        >
                            {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden glass border-t border-gray-200/50 absolute w-full left-0 px-4 pt-2 pb-6 shadow-2xl animate-fade-in-up" style={{ animationDuration: '0.3s' }}>
                    <div className="flex flex-col space-y-1">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => handleNav(item.id)}
                                className={`text-left font-bold text-lg py-3 px-4 rounded-xl transition cursor-pointer ${currentPage === item.id ? 'text-blue-600 bg-blue-50' : 'text-blue-900 hover:bg-blue-50'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                        <Button variant="secondary" className="mt-4 w-full" onClick={() => window.open('#download', '_self')}>
                            Télécharger l'App
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export const Footer = ({ navigateTo }) => (
    <footer id="footer" className="bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white pt-16 pb-8 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center mb-6">
                        <PhenorMascot className="w-12 h-12" />
                        <div className="ml-3">
                            <span className="block text-2xl font-black text-white leading-none">phrases</span>
                            <span className="block text-2xl font-black text-orange-400 leading-none">en ordre</span>
                        </div>
                    </div>
                    <p className="text-blue-200 text-lg max-w-sm mb-6 leading-relaxed">
                        L'application de morphosyntaxe ludique et personnalisable pour aider tous les enfants à construire des phrases fonctionnelles.
                    </p>
                    <div className="flex space-x-4">
                        <div className="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2.5 flex items-center cursor-pointer transition-all duration-300 border border-white/10">
                            <Smartphone className="w-6 h-6 mr-2" />
                            <div>
                                <div className="text-[10px] leading-none opacity-70">Télécharger sur</div>
                                <div className="font-bold text-sm leading-none mt-1">App Store</div>
                            </div>
                        </div>
                        <div className="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2.5 flex items-center cursor-pointer transition-all duration-300 border border-white/10">
                            <PlayCircle className="w-6 h-6 mr-2" />
                            <div>
                                <div className="text-[10px] leading-none opacity-70">DISPONIBLE SUR</div>
                                <div className="font-bold text-sm leading-none mt-1">Google Play</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold text-xl mb-4 text-yellow-400">Liens Rapides</h3>
                    <ul className="space-y-3">
                        {['home', 'about', 'blog', 'resources'].map(page => (
                            <li key={page}>
                                <button
                                    onClick={() => navigateTo(page)}
                                    className="text-blue-200 hover:text-white transition-colors cursor-pointer hover:translate-x-1 inline-block transform duration-200"
                                >
                                    {page === 'home' ? 'Accueil' : page === 'about' ? 'La Méthode' : page === 'blog' ? 'Le Blog des Parents' : 'Ressources à imprimer'}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-xl mb-4 text-yellow-400">Nous Contacter</h3>
                    <ul className="space-y-3">
                        <li className="text-blue-200">✉️ contact@phenord.com</li>
                        <li>
                            <button onClick={() => navigateTo('contact')} className="text-blue-200 hover:text-white transition underline underline-offset-4 cursor-pointer">
                                Formulaire de contact
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/10 mt-12 pt-8 text-center text-blue-400 text-sm">
                © {new Date().getFullYear()} Phrases en Ordre — phenord.com. Tous droits réservés. Mascotte Phenor protégée.
            </div>
        </div>
    </footer>
);
