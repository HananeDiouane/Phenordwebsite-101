import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import PhenorMascot from '../components/PhenorMascot';
import { Button, BookIcon } from '../components/UI';
import { BLOG_POSTS } from '../data/blogPosts';

export const PageBlogList = ({ navigateTo }) => (
    <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400 py-16 px-4 mb-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-5 left-10 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                <div className="absolute bottom-5 right-10 w-48 h-48 bg-white rounded-full blur-2xl"></div>
            </div>
            <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
                <PhenorMascot className="w-20 h-20 mb-4 animate-wiggle" />
                <h1 className="text-5xl font-black text-blue-900 mb-4">Le Coin des Parents</h1>
                <p className="text-xl text-blue-900/80 max-w-2xl font-medium">Astuces, actualités et conseils d'experts pour accompagner le développement du langage de votre enfant.</p>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {BLOG_POSTS.map(post => (
                    <div key={post.id}
                        className="bg-white rounded-3xl overflow-hidden shadow-sm border-2 border-transparent hover:border-blue-200 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col group"
                        onClick={() => navigateTo('blog', post.id)}>
                        <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 relative overflow-hidden flex items-center justify-center">
                            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-bold text-blue-600 z-10 shadow-sm">
                                {post.category}
                            </div>
                            <div className="w-24 h-24 bg-blue-200/50 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                            <span className="text-5xl absolute">{post.emoji || '📖'}</span>
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <div className="text-gray-400 text-sm mb-3 font-medium">{post.date}</div>
                            <h3 className="text-xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">{post.title}</h3>
                            <p className="text-gray-600 mb-6 flex-1 line-clamp-3">{post.excerpt}</p>
                            <div className="flex items-center text-orange-500 font-bold mt-auto group-hover:translate-x-2 transition-transform">
                                Lire l'article <ArrowRight className="w-5 h-5 ml-2" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const PageBlogPost = ({ post, navigateTo }) => (
    <div className="bg-white min-h-screen pb-20">
        <div className="max-w-4xl mx-auto px-4 pt-12 pb-8">
            <button onClick={() => navigateTo('blog')} className="flex items-center text-blue-600 font-bold hover:text-blue-800 transition mb-8 group cursor-pointer">
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> Retour aux articles
            </button>
            <div className="flex items-center space-x-4 mb-6">
                <span className="bg-blue-100 text-blue-800 font-bold px-4 py-1 rounded-full">{post.category}</span>
                <span className="text-gray-500 font-medium">{post.date}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-8 leading-tight">{post.title}</h1>
        </div>

        <div className="max-w-4xl mx-auto px-4">
            <div className="w-full h-64 md:h-80 bg-gradient-to-br from-yellow-100 to-amber-50 rounded-[2rem] mb-12 flex items-center justify-center border-2 border-yellow-200/50 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-400 rounded-full blur-2xl"></div>
                </div>
                <div className="text-center relative z-10">
                    <span className="text-7xl block mb-2">{post.emoji || '📖'}</span>
                    <PhenorMascot className="w-16 h-16 mx-auto opacity-30" />
                </div>
            </div>

            <div className="prose prose-lg prose-blue max-w-none text-gray-700">
                <p className="text-2xl text-blue-900 font-medium leading-relaxed mb-8">{post.excerpt}</p>
                {post.content.split('\n').map((paragraph, idx) => (
                    paragraph ? <p key={idx} className="mb-6 leading-relaxed text-lg">{paragraph}</p> : <br key={idx} />
                ))}
            </div>

            <div className="mt-16 pt-8 border-t-2 border-gray-100 text-center">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">Cet article vous a plu ? Découvrez l'application !</h3>
                <Button variant="primary">Essayer Phrases en Ordre</Button>
            </div>
        </div>
    </div>
);
