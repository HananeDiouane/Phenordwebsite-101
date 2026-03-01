import React from 'react';
import { Mail, Smile } from 'lucide-react';
import PhenorMascot from '../components/PhenorMascot';
import { Button } from '../components/UI';

const PageContact = () => (
    <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h1 className="text-5xl font-black text-blue-900 mb-6">
                        Discutons de <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">votre enfant</span>.
                    </h1>
                    <p className="text-xl text-gray-600 mb-12 leading-relaxed">Une question sur l'application ? Un besoin spécifique pour votre cabinet d'orthophonie ? L'équipe Phenor est là pour vous répondre.</p>

                    <div className="space-y-8">
                        <div className="flex items-center group">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4 group-hover:scale-110 transition-transform">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-blue-900 text-lg">Email</h4>
                                <p className="text-gray-600">contact@phenord.com</p>
                            </div>
                        </div>
                        <div className="flex items-center group">
                            <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mr-4 group-hover:scale-110 transition-transform">
                                <Smile className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-blue-900 text-lg">Réseaux Sociaux</h4>
                                <p className="text-gray-600">@PhrasesEnOrdre (Instagram / Facebook)</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-[2rem] flex items-center border border-blue-100">
                        <PhenorMascot className="w-20 h-20 mr-6 shrink-0 animate-wiggle" />
                        <p className="text-blue-900 font-bold italic text-lg">"On répond généralement en moins de 24h, promis !"</p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 md:p-10">
                    <h3 className="text-3xl font-bold text-blue-900 mb-8">Envoyez-nous un message</h3>
                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message envoyé ! Merci de nous avoir contactés."); }}>
                        <div>
                            <label htmlFor="contact-profile" className="block text-gray-700 font-bold mb-2">Votre profil</label>
                            <select id="contact-profile" className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition text-gray-700">
                                <option>Je suis un parent</option>
                                <option>Je suis orthophoniste / professionnel</option>
                                <option>Autre</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="contact-name" className="block text-gray-700 font-bold mb-2">Prénom</label>
                                <input id="contact-name" type="text" required className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition" placeholder="Jean" />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="block text-gray-700 font-bold mb-2">Email</label>
                                <input id="contact-email" type="email" required className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition" placeholder="jean@email.com" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="contact-message" className="block text-gray-700 font-bold mb-2">Message</label>
                            <textarea id="contact-message" rows="5" required className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                        </div>
                        <Button type="submit" variant="primary" className="w-full">Envoyer le message</Button>
                    </form>
                </div>
            </div>
        </div>
    </div>
);

export default PageContact;
