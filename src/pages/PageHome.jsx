import React from 'react';
import { Star, ArrowRight, ChevronRight, Puzzle, Settings, Brain, Users, Heart, Sparkles } from 'lucide-react';
import PhenorMascot from '../components/PhenorMascot';
import { Button, WaveDivider } from '../components/UI';

const PageHome = ({ navigateTo }) => (
    <div>
        {/* ===== HERO SECTION ===== */}
        <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-16 pb-0 overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-24">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 shadow-sm border border-blue-100 text-blue-800 font-bold">
                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                            <span>Recommandé par les orthophonistes</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black text-blue-900 leading-tight mb-6">
                            Construire des phrases devient un <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">jeu d'enfant !</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                            Apprenez la morphosyntaxe en associant des pictogrammes. Plus de 700 phrases prêtes à l'emploi et une personnalisation totale pour votre enfant.
                        </p>
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                            <Button variant="primary" icon={ArrowRight} onClick={() => navigateTo('about')}>Découvrir la méthode</Button>
                            <Button variant="outline" onClick={() => navigateTo('about')}>Essayer gratuitement</Button>
                        </div>
                    </div>

                    {/* Hero App Mockup */}
                    <div className="relative mx-auto w-full max-w-md lg:max-w-full animate-fade-in-up stagger-2">
                        {/* Decorative Blobs */}
                        <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
                        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
                        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>

                        {/* Tablet Mockup */}
                        <div className="relative bg-white p-4 rounded-[3rem] shadow-2xl border-8 border-gray-900 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[2rem] h-80 overflow-hidden flex flex-col p-6 relative">
                                <div className="flex justify-between items-center mb-8">
                                    <PhenorMascot className="w-10 h-10" />
                                    <div className="bg-yellow-400 font-bold text-blue-900 px-4 py-1 rounded-full text-sm shadow-sm">Niveau 2</div>
                                </div>
                                {/* Sentence Area */}
                                <div className="bg-white rounded-2xl p-4 shadow-inner mb-6 flex space-x-2 border-2 border-dashed border-gray-300 min-h-[5rem]">
                                    <div className="bg-blue-100 border-2 border-blue-400 rounded-xl p-2 flex flex-col items-center w-20">
                                        <div className="text-2xl mb-1">👦</div>
                                        <span className="text-xs font-bold text-blue-900">Le garçon</span>
                                    </div>
                                    <div className="bg-green-100 border-2 border-green-400 rounded-xl p-2 flex flex-col items-center w-20 transform -translate-y-2">
                                        <div className="text-2xl mb-1">🍎</div>
                                        <span className="text-xs font-bold text-green-900">mange</span>
                                    </div>
                                    <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl w-20 flex items-center justify-center">
                                        <span className="text-gray-400 font-bold">?</span>
                                    </div>
                                </div>
                                {/* Choices */}
                                <div className="flex justify-center space-x-4">
                                    <div className="bg-orange-100 border-2 border-orange-400 rounded-xl p-2 flex flex-col items-center w-20 shadow-md cursor-pointer hover:-translate-y-1 transition">
                                        <div className="text-2xl mb-1">🚗</div>
                                        <span className="text-xs font-bold text-orange-900">la voiture</span>
                                    </div>
                                    <div className="bg-red-100 border-2 border-red-400 rounded-xl p-2 flex flex-col items-center w-20 shadow-md cursor-pointer hover:-translate-y-1 transition scale-110 relative z-10 animate-pulse-glow">
                                        <div className="text-2xl mb-1">🍎</div>
                                        <span className="text-xs font-bold text-red-900">la pomme</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <WaveDivider topColor="#eef2ff" bottomColor="#ffffff" />
        </section>

        {/* ===== VALUES SECTION ===== */}
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-blue-900 mb-4">Pourquoi choisir <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Phrases en Ordre</span> ?</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Une méthode visuelle et interactive conçue par des experts de l'éducation et de l'orthophonie.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { icon: Puzzle, title: "700+ Phrases", desc: "Une base de données massive classée par difficulté pour un apprentissage progressif de la morphosyntaxe.", bg: "bg-blue-50", border: "hover:border-blue-300", iconBg: "bg-blue-600", iconColor: "text-white", rotate: "-rotate-6" },
                        { icon: Settings, title: "100% Personnalisable", desc: "Parents et éducateurs : ajoutez vos propres photos, mots et enregistrements vocaux pour un apprentissage sur-mesure.", bg: "bg-yellow-50", border: "hover:border-yellow-300", iconBg: "bg-yellow-400", iconColor: "text-blue-900", rotate: "rotate-3" },
                        { icon: Brain, title: "Conçu pour l'inclusion", desc: "L'interface épurée et les retours visuels positifs sont parfaitement adaptés aux enfants TSA ou avec troubles du langage.", bg: "bg-green-50", border: "hover:border-green-300", iconBg: "bg-green-500", iconColor: "text-white", rotate: "-rotate-3" },
                    ].map((item, i) => (
                        <div key={i} className={`text-center p-8 rounded-3xl ${item.bg} border-2 border-transparent ${item.border} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}>
                            <div className={`${item.iconBg} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform ${item.rotate} shadow-lg`}>
                                <item.icon className={`w-10 h-10 ${item.iconColor}`} />
                            </div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-3">{item.title}</h3>
                            <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-blue-900 mb-4">Ils nous font <span className="text-orange-500">confiance</span></h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Des centaines de familles et professionnels utilisent Phrases en Ordre au quotidien.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: "Sophie M.", role: "Maman de Lucas", text: "Lucas a dit sa première phrase complète après 3 semaines d'utilisation. Un moment magique pour toute notre famille.", stars: 5 },
                        { name: "Dr. Claire B.", role: "Orthophoniste", text: "J'utilise l'application avec tous mes patients autistes. La personnalisation est un atout incroyable pour mes séances.", stars: 5 },
                        { name: "Marc D.", role: "Éducateur spécialisé", text: "Interface intuitive, contenu validé scientifiquement. Le meilleur outil numérique que j'ai trouvé pour la morphosyntaxe.", stars: 5 },
                    ].map((t, i) => (
                        <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                            <div className="flex mb-4">
                                {[...Array(t.stars)].map((_, j) => <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
                            </div>
                            <p className="text-gray-600 text-lg mb-6 italic leading-relaxed">"{t.text}"</p>
                            <div className="flex items-center">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                                    {t.name.charAt(0)}
                                </div>
                                <div className="ml-3">
                                    <div className="font-bold text-blue-900">{t.name}</div>
                                    <div className="text-gray-500 text-sm">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* ===== CTA SECTION ===== */}
        <section id="download" className="bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 py-24 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
                    <defs><pattern id="dot-pattern" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="currentColor" /></pattern></defs>
                    <rect width="100%" height="100%" fill="url(#dot-pattern)" />
                </svg>
            </div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <PhenorMascot className="w-24 h-24 mx-auto mb-6 animate-float" />
                <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
                    Prêt à débloquer le super-pouvoir des mots de votre enfant ?
                </h2>
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <Button variant="secondary">Télécharger l'Application</Button>
                    <button onClick={() => navigateTo('about')} className="text-white font-bold text-lg hover:underline underline-offset-4 flex items-center cursor-pointer">
                        En savoir plus <ChevronRight className="w-5 h-5 ml-1" />
                    </button>
                </div>
            </div>
        </section>
    </div>
);

export default PageHome;
