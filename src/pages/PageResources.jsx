import React from 'react';
import { Download, Heart, Puzzle } from 'lucide-react';
import { Button } from '../components/UI';

const PageResources = () => {
    const resources = [
        { icon: Download, title: "Pack Pictogrammes Base", desc: "100 pictogrammes de base (sujets, verbes courants) à imprimer et découper pour créer vos propres phrases sur le frigo.", iconBg: "bg-green-100", iconColor: "text-green-600" },
        { icon: Heart, title: "Guide des Parents", desc: "Un livret de 15 pages expliquant la méthode de l'application et comment accompagner votre enfant étape par étape.", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
        { icon: Puzzle, title: "Jeux Hors-Écran", desc: "5 plateaux de jeux de société à imprimer basés sur la mécanique de \"Phrases en Ordre\". Idéal pour les week-ends !", iconBg: "bg-yellow-100", iconColor: "text-yellow-600" },
    ];

    return (
        <div className="bg-gradient-to-b from-green-50 to-emerald-50 min-h-screen pb-24">
            <div className="bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 py-16 px-4 mb-12 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-5 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <h1 className="text-5xl font-black text-white mb-4">Ressources Gratuites</h1>
                    <p className="text-xl text-green-100 max-w-2xl mx-auto font-medium">Téléchargez nos supports PDF pour prolonger l'apprentissage en dehors des écrans.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resources.map((res, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border-2 border-transparent hover:border-green-300 hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center hover:-translate-y-1">
                            <div className={`w-20 h-20 ${res.iconBg} rounded-full flex items-center justify-center mb-6 ${res.iconColor}`}>
                                <res.icon className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-blue-900 mb-3">{res.title}</h3>
                            <p className="text-gray-600 mb-8 flex-1 leading-relaxed">{res.desc}</p>
                            <Button variant="outline" className="w-full !text-green-600 !border-green-600 hover:!bg-green-50">Télécharger (PDF)</Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PageResources;
