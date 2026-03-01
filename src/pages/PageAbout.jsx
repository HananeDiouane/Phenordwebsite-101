import React from 'react';
import { CheckCircle, Puzzle, PenTool, Smile, Users } from 'lucide-react';
import PhenorMascot from '../components/PhenorMascot';
import { Button } from '../components/UI';

const PageAbout = ({ navigateTo }) => (
    <div className="bg-white">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-950 to-indigo-900 py-20 text-center px-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-400 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-blue-400 rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10">
                <h1 className="text-5xl font-black text-white mb-6">Comment fonctionne <span className="text-yellow-400">Phrases en Ordre</span> ?</h1>
                <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">Une application pensée pour transformer l'apprentissage de la grammaire et de la syntaxe en un moment de jeu et de partage.</p>
            </div>
        </div>

        {/* Feature 1: The 700 Sentences */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="w-full md:w-1/2">
                    <div className="bg-gradient-to-br from-orange-100 to-amber-50 rounded-[3rem] p-8 relative shadow-lg">
                        <div className="absolute -top-6 -left-6 bg-white rounded-full p-4 shadow-xl">
                            <Puzzle className="w-10 h-10 text-orange-500" />
                        </div>
                        <div className="bg-white rounded-2xl h-64 flex items-center justify-center shadow-inner">
                            <div className="text-center">
                                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 mb-2">700+</div>
                                <div className="text-xl font-bold text-gray-500">Phrases Classées</div>
                                <div className="flex justify-center gap-2 mt-4">
                                    {['🏠', '🐶', '🍎', '📚', '⚽'].map((e, i) => (
                                        <span key={i} className="text-3xl animate-float" style={{ animationDelay: `${i * 0.3}s` }}>{e}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full md:w-1/2">
                    <h2 className="text-4xl font-black text-blue-900 mb-6">Un catalogue inépuisable de <span className="text-orange-500">700 phrases</span></h2>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                        Pour qu'un enfant généralise une règle syntaxique, il a besoin de répétition et de variété. L'application intègre de base une bibliothèque massive de phrases structurées et validées par des orthophonistes.
                    </p>
                    <ul className="space-y-4">
                        {[
                            { bold: "Niveaux progressifs :", text: "Du simple (Sujet + Verbe) au complexe (Sujet + Verbe + COD + Complément de lieu)." },
                            { bold: "Catégories thématiques :", text: "Animaux, école, maison, émotions, repas..." },
                            { bold: "Audio inclus :", text: "Chaque pictogramme et chaque phrase complétée sont lus à voix haute par l'application." },
                        ].map((item, i) => (
                            <li key={i} className="flex items-start">
                                <CheckCircle className="w-6 h-6 text-green-500 mr-3 shrink-0 mt-1" />
                                <span className="text-gray-700 text-lg"><strong className="text-blue-900">{item.bold}</strong> {item.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

        {/* Feature 2: Customization */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <div className="bg-gradient-to-br from-blue-200 to-blue-100 rounded-[3rem] p-8 relative shadow-lg">
                            <div className="absolute -top-6 -right-6 bg-white rounded-full p-4 shadow-xl">
                                <PenTool className="w-10 h-10 text-blue-600" />
                            </div>
                            <div className="bg-white rounded-2xl h-64 flex items-center justify-center shadow-inner">
                                <div className="text-center">
                                    <div className="text-5xl mb-4">📸 ➜ 🧩</div>
                                    <div className="text-lg font-bold text-gray-500">Créez vos pictogrammes</div>
                                    <div className="text-sm text-gray-400 mt-1">Photo, texte et voix personnalisés</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl font-black text-blue-900 mb-6">La force de la <span className="text-blue-600">personnalisation</span></h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            Chaque enfant est unique. Son environnement l'est aussi. C'est pourquoi nous avons créé un moteur de personnalisation complet, protégé par un espace Parent/Éducateur.
                        </p>
                        <div className="space-y-4">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
                                <h4 className="font-bold text-blue-900 mb-2 flex items-center"><Smile className="w-5 h-5 text-yellow-500 mr-2" /> Créez son univers</h4>
                                <p className="text-gray-600">Prenez en photo le chien de la famille, son doudou préféré ou son école. Ajoutez le texte, enregistrez votre propre voix, et le pictogramme est immédiatement jouable !</p>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
                                <h4 className="font-bold text-blue-900 mb-2 flex items-center"><Users className="w-5 h-5 text-green-500 mr-2" /> Idéal pour les professionnels</h4>
                                <p className="text-gray-600">Orthophonistes, créez des listes de vocabulaire spécifiques aux objectifs thérapeutiques de chacun de vos patients.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 text-center max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-black text-blue-900 mb-8">Et Phenor vous accompagne à chaque étape !</h2>
            <PhenorMascot className="w-32 h-32 mx-auto mb-8 animate-float" />
            <Button variant="primary" onClick={() => navigateTo('home')}>Retour à l'accueil</Button>
        </section>
    </div>
);

export default PageAbout;
