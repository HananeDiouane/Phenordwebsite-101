import React, { useState, useEffect } from 'react';
import {
  Puzzle, Heart, Brain, PenTool, Download, Star,
  CheckCircle, Smartphone, Mail, Menu, X, ArrowRight,
  ChevronRight, Smile, Settings, Users, ArrowLeft, PlayCircle
} from 'lucide-react';

// --- MASCOT COMPONENT (PHENOR) ---
const PhenorMascot = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <path d="M50 5 C75 5, 95 25, 95 50 C95 75, 80 95, 50 95 C20 95, 5 75, 5 50 C5 25, 25 5, 50 5 Z" fill="#FBBF24" />
    {/* Eyes */}
    <circle cx="35" cy="40" r="10" fill="white" />
    <circle cx="65" cy="40" r="10" fill="white" />
    <circle cx="35" cy="40" r="4" fill="#1E3A8A" />
    <circle cx="65" cy="40" r="4" fill="#1E3A8A" />
    {/* Smile */}
    <path d="M 35 65 Q 50 80 65 65" stroke="#1E3A8A" strokeWidth="5" strokeLinecap="round" fill="none" />
    {/* Little Antenna/Hair */}
    <path d="M 50 5 L 50 -5" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
    <circle cx="50" cy="-8" r="4" fill="#EF4444" />
    {/* Holding a tiny puzzle piece */}
    <rect x="15" y="60" width="20" height="20" rx="4" fill="#3B82F6" transform="rotate(-15 25 70)" />
  </svg>
);

// --- PLAYFUL WAVE DIVIDER ---
const WaveDivider = ({ topColor, bottomColor }) => (
  <svg className={`w-full block`} style={{ backgroundColor: bottomColor }} viewBox="0 0 1440 120" preserveAspectRatio="none">
    <path fill={topColor} fillOpacity="1" d="M0,64L60,69.3C120,75,240,85,360,74.7C480,64,600,32,720,26.7C840,21,960,43,1080,53.3C1200,64,1320,64,1380,64L1440,64L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path>
  </svg>
);

// --- TACTILE BUTTON COMPONENT ---
const Button = ({ children, variant = "primary", className = "", onClick, icon: Icon, type = "button" }) => {
  const baseStyle = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-200 transform active:translate-y-1 active:shadow-none cursor-pointer";
  const variants = {
    primary: "bg-blue-600 text-white shadow-[0_4px_0_#1E3A8A] hover:bg-blue-500 px-8 py-4 text-lg",
    secondary: "bg-yellow-400 text-blue-900 shadow-[0_4px_0_#B45309] hover:bg-yellow-300 px-8 py-4 text-lg",
    outline: "bg-white text-blue-900 border-2 border-blue-900 shadow-[0_4px_0_#1E3A8A] hover:bg-gray-50 px-6 py-3",
    nav: "bg-transparent text-gray-700 hover:text-blue-600 px-4 py-2 hover:bg-blue-50"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
      {Icon && <Icon className="ml-2 w-5 h-5" />}
    </button>
  );
};

// --- BLOG POST DATA (8 TEMPLATES) ---
const BLOG_POSTS = [
  {
    id: 1,
    title: "5 astuces pour enseigner la syntaxe à la maison",
    excerpt: "Découvrez des méthodes simples et ludiques pour intégrer la construction de phrases dans votre quotidien avec votre enfant.",
    category: "Parents",
    date: "12 Mai 2026",
    content: "L'apprentissage de la syntaxe ne s'arrête pas à la porte de l'école ou du cabinet d'orthophonie. Voici 5 astuces pour la maison : \n\n1. Verbaliser les actions du quotidien.\n2. Utiliser des images pour structurer la pensée (comme dans Phrases en Ordre).\n3. Lire des histoires en pointant les mots.\n4. Jouer à 'qui fait quoi ?'.\n5. Valoriser chaque tentative de l'enfant sans le corriger brutalement."
  },
  {
    id: 2,
    title: "Pourquoi les pictogrammes aident-ils les enfants autistes ?",
    excerpt: "Plongée au cœur de la pensée visuelle et de l'importance des supports visuels dans le développement du langage.",
    category: "Expertise",
    date: "28 Avril 2026",
    content: "Pour beaucoup d'enfants sur le spectre de l'autisme, le traitement de l'information visuelle est une force. Les pictogrammes offrent une représentation concrète et permanente des mots, contrairement à la parole qui est éphémère. Phrases en Ordre utilise cette force pour rendre la morphosyntaxe accessible, en transformant des concepts abstraits (comme les pronoms ou les prépositions) en blocs visuels manipulables."
  },
  {
    id: 3,
    title: "Créer vos propres phrases : le guide complet",
    excerpt: "Tutoriel pas-à-pas pour utiliser le moteur de personnalisation de l'application et ajouter vos propres images et mots.",
    category: "Tutoriel",
    date: "15 Avril 2026",
    content: "La fonctionnalité la plus appréciée de Phrases en Ordre est sa personnalisation. Voici comment faire :\n\nÉtape 1 : Allez dans la section 'Création' (protégée par un code parental).\nÉtape 2 : Prenez une photo de l'objet ou de la personne (ex: 'Maman' ou 'Doudou').\nÉtape 3 : Associez le mot écrit et enregistrez votre propre voix.\nÉtape 4 : Intégrez ce nouveau bloc dans vos exercices quotidiens !"
  },
  {
    id: 4,
    title: "L'importance de la morphosyntaxe dans le développement",
    excerpt: "Comprendre pourquoi l'ordre des mots est crucial pour se faire comprendre et interagir avec les autres.",
    category: "Expertise",
    date: "02 Avril 2026",
    content: "La morphosyntaxe est l'ensemble des règles qui permettent de combiner les mots pour former des phrases ayant un sens. Sans elle, 'Chien mord homme' et 'Homme mord chien' seraient impossibles à différencier ! Travailler l'ordre des mots permet à l'enfant de dépasser le stade du mot isolé pour exprimer des pensées complexes, ses besoins et ses émotions de manière nuancée."
  },
  {
    id: 5,
    title: "Témoignage : Comment Lucas a dit sa première phrase complète",
    excerpt: "L'histoire touchante de Lucas, 4 ans, et de son parcours avec Phenor et son orthophoniste.",
    category: "Témoignages",
    date: "20 Mars 2026",
    content: "« Avant Phrases en Ordre, Lucas communiquait par mots isolés. Il disait 'Eau' ou 'Gâteau'. Avec sa tablette, il a commencé à glisser le pictogramme 'Je veux' avant l'objet. Un jour, en jouant avec Phenor, il a structuré 'Je veux manger gâteau' à l'écran, puis nous a regardés et l'a prononcé à voix haute. C'était une victoire immense pour notre famille. » - Sophie, maman de Lucas."
  },
  {
    id: 6,
    title: "Nouveautés : Plus de 700 phrases disponibles !",
    excerpt: "Notre dernière mise à jour apporte un contenu massif pour ne jamais manquer d'exercices. Découvrez les nouveaux thèmes.",
    category: "Nouveautés",
    date: "10 Mars 2026",
    content: "Nous avons franchi un cap ! L'application contient désormais plus de 700 phrases pré-configurées, réparties en niveaux de difficulté croissants. Des structures simples (Sujet + Verbe) aux structures complexes intégrant des adjectifs, des prépositions de lieu et des compléments d'objet. De quoi accompagner votre enfant pendant des années !"
  },
  {
    id: 7,
    title: "Orthophonie et outils numériques : un duo gagnant",
    excerpt: "Comment les professionnels intègrent Phrases en Ordre dans leurs séances d'éducation spécialisée.",
    category: "Professionnels",
    date: "25 Février 2026",
    content: "L'écran ne remplace pas l'humain, il l'assiste. De plus en plus d'orthophonistes et d'éducateurs spécialisés utilisent Phrases en Ordre comme outil de médiation. L'aspect ludique de l'application capte l'attention, tandis que le professionnel guide la réflexion, encourage la vocalisation et transfère les acquis de l'écran vers le monde réel."
  },
  {
    id: 8,
    title: "10 activités hors-écran pour compléter l'application",
    excerpt: "Le numérique c'est bien, mais la manipulation c'est indispensable. Nos idées pour prolonger l'apprentissage.",
    category: "Parents",
    date: "14 Février 2026",
    content: "Prolongez l'expérience Phenor dans le monde réel ! \n\n1. Imprimez nos pictogrammes (voir onglet Ressources).\n2. Créez des étiquettes à scratch.\n3. Jouez au facteur : l'enfant doit délivrer un message composé de 3 cartes visuelles.\n4. Cuisinez ensemble en décrivant chaque étape avec la structure 'Je + Verbe + Ingrédient'."
  },
  {
    id: 9,
    title: "Comment intégrer Phrases en Ordre dans le PPS de votre enfant",
    excerpt: "Le Projet Personnalisé de Scolarisation est un levier puissant. Découvrez comment y inclure l'utilisation de notre application pour un suivi cohérent.",
    category: "Professionnels",
    date: "01 Mars 2026",
    content: "Le Projet Personnalisé de Scolarisation (PPS) définit les aménagements et les outils adaptés pour accompagner l'enfant en situation de handicap à l'école. Phrases en Ordre peut y trouver sa place naturellement.\n\n1. Parlez de l'application à l'enseignant référent lors de l'Équipe de Suivi de Scolarisation (ESS).\n2. L'orthophoniste peut rédiger un compte-rendu préconisant l'utilisation d'un outil de morphosyntaxe visuelle sur tablette.\n3. Précisez dans le PPS que l'enfant bénéficie d'un support numérique personnalisé pour la construction de phrases.\n4. En classe, l'AESH peut utiliser l'application comme médiateur lors des activités langagières.\n5. À la maison, les parents prolongent le travail en utilisant les mêmes exercices et pictogrammes personnalisés.\n\nCette triangulation école-orthophoniste-maison assure une cohérence dans l'apprentissage. L'enfant retrouve les mêmes pictogrammes, les mêmes structures et le même compagnon Phenor dans tous ses environnements. C'est la clé d'une généralisation réussie des acquis syntaxiques."
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentPostId, setCurrentPostId] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, currentPostId]);

  const navigateTo = (page, postId = null) => {
    setCurrentPage(page);
    setCurrentPostId(postId);
    setIsMobileMenuOpen(false);
  };

  // --- NAVIGATION COMPONENT ---
  const Navigation = () => (
    <nav className="bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b-2 border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => navigateTo('home')}>
            <PhenorMascot className="w-14 h-14 group-hover:scale-110 transition-transform origin-bottom" />
            <div className="ml-3">
              <span className="block text-2xl font-black text-blue-900 leading-none">phrases</span>
              <span className="block text-2xl font-black text-orange-500 leading-none">en ordre</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            <Button variant="nav" onClick={() => navigateTo('home')}><span className={currentPage === 'home' ? 'text-blue-600 font-bold' : ''}>Accueil</span></Button>
            <Button variant="nav" onClick={() => navigateTo('about')}><span className={currentPage === 'about' ? 'text-blue-600 font-bold' : ''}>Fonctionnalités</span></Button>
            <Button variant="nav" onClick={() => navigateTo('blog')}><span className={currentPage === 'blog' ? 'text-blue-600 font-bold' : ''}>Blog</span></Button>
            <Button variant="nav" onClick={() => navigateTo('resources')}><span className={currentPage === 'resources' ? 'text-blue-600 font-bold' : ''}>Ressources</span></Button>
            <Button variant="nav" onClick={() => navigateTo('contact')}><span className={currentPage === 'contact' ? 'text-blue-600 font-bold' : ''}>Contact</span></Button>
          </div>

          <div className="hidden md:block">
            <Button variant="secondary" onClick={() => alert("Redirection vers les stores...")}>Télécharger l'App</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700 hover:text-blue-600 cursor-pointer">
              {isMobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t-2 border-gray-100 absolute w-full left-0 px-4 pt-2 pb-6 shadow-xl">
          <div className="flex flex-col space-y-3">
            <button onClick={() => navigateTo('home')} className="text-left font-bold text-lg text-blue-900 py-3 border-b border-gray-100 cursor-pointer">Accueil</button>
            <button onClick={() => navigateTo('about')} className="text-left font-bold text-lg text-blue-900 py-3 border-b border-gray-100 cursor-pointer">Fonctionnalités</button>
            <button onClick={() => navigateTo('blog')} className="text-left font-bold text-lg text-blue-900 py-3 border-b border-gray-100 cursor-pointer">Blog</button>
            <button onClick={() => navigateTo('resources')} className="text-left font-bold text-lg text-blue-900 py-3 border-b border-gray-100 cursor-pointer">Ressources</button>
            <button onClick={() => navigateTo('contact')} className="text-left font-bold text-lg text-blue-900 py-3 border-b border-gray-100 cursor-pointer">Contact</button>
            <Button variant="secondary" className="mt-4 w-full" onClick={() => alert("Redirection...")}>Télécharger l'App</Button>
          </div>
        </div>
      )}
    </nav>
  );

  // --- FOOTER COMPONENT ---
  const Footer = () => (
    <footer className="bg-blue-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <PhenorMascot className="w-12 h-12" />
              <div className="ml-3">
                <span className="block text-2xl font-black text-white leading-none">phrases</span>
                <span className="block text-2xl font-black text-orange-400 leading-none">en ordre</span>
              </div>
            </div>
            <p className="text-blue-200 text-lg max-w-sm mb-6">
              L'application de morphosyntaxe ludique et personnalisable pour aider tous les enfants à construire des phrases fonctionnelles.
            </p>
            <div className="flex space-x-4">
              {/* App Store Buttons */}
              <div className="bg-black text-white rounded-xl px-4 py-2 flex items-center cursor-pointer hover:bg-gray-800 transition">
                <Smartphone className="w-6 h-6 mr-2" />
                <div>
                  <div className="text-[10px] leading-none">Télécharger sur</div>
                  <div className="font-bold text-sm leading-none mt-1">App Store</div>
                </div>
              </div>
              <div className="bg-black text-white rounded-xl px-4 py-2 flex items-center cursor-pointer hover:bg-gray-800 transition">
                <PlayCircle className="w-6 h-6 mr-2" />
                <div>
                  <div className="text-[10px] leading-none">DISPONIBLE SUR</div>
                  <div className="font-bold text-sm leading-none mt-1">Google Play</div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4 text-yellow-400">Liens Rapides</h3>
            <ul className="space-y-3">
              <li><button onClick={() => navigateTo('home')} className="text-blue-200 hover:text-white transition cursor-pointer">Accueil</button></li>
              <li><button onClick={() => navigateTo('about')} className="text-blue-200 hover:text-white transition cursor-pointer">La Méthode</button></li>
              <li><button onClick={() => navigateTo('blog')} className="text-blue-200 hover:text-white transition cursor-pointer">Le Blog des Parents</button></li>
              <li><button onClick={() => navigateTo('resources')} className="text-blue-200 hover:text-white transition cursor-pointer">Ressources à imprimer</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4 text-yellow-400">Nous Contacter</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-blue-200"><Mail className="w-5 h-5 mr-2" /> coucou@phrasesenordre.fr</li>
              <li><button onClick={() => navigateTo('contact')} className="text-blue-200 hover:text-white transition underline cursor-pointer">Formulaire de contact</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-800 mt-12 pt-8 text-center text-blue-400 text-sm">
          &copy; {new Date().getFullYear()} Phrases en Ordre. Tous droits réservés. Mascotte Phenor protégée.
        </div>
      </div>
    </footer>
  );

  // --- PAGE: HOME ---
  const PageHome = () => (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-50 pt-16 pb-0 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-24">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 mb-6 shadow-sm border border-blue-100 text-blue-800 font-bold">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span>Recommandé par les orthophonistes</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-blue-900 leading-tight mb-6">
                Construire des phrases devient un <span className="text-orange-500">jeu d'enfant !</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                Apprenez la morphosyntaxe en associant des pictogrammes. Plus de 700 phrases prêtes à l'emploi et une personnalisation totale pour votre enfant.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Button variant="primary" icon={ArrowRight} onClick={() => navigateTo('about')}>Découvrir la méthode</Button>
                <Button variant="outline" onClick={() => alert('Ouverture de la démo...')}>Essayer gratuitement</Button>
              </div>
            </div>

            {/* Hero Image / App Mockup Simulation */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-full">
              {/* Decorative Blobs */}
              <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
              <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>

              {/* Tablet Mockup Container */}
              <div className="relative bg-white p-4 rounded-[3rem] shadow-2xl border-8 border-gray-900 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-blue-50 rounded-[2rem] h-80 overflow-hidden flex flex-col p-6 relative">
                  <div className="flex justify-between items-center mb-8">
                    <PhenorMascot className="w-10 h-10" />
                    <div className="bg-yellow-400 font-bold text-blue-900 px-4 py-1 rounded-full text-sm">Niveau 2</div>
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
                    <div className="bg-red-100 border-2 border-red-400 rounded-xl p-2 flex flex-col items-center w-20 shadow-md cursor-pointer hover:-translate-y-1 transition scale-110 relative z-10">
                      <div className="text-2xl mb-1">🍎</div>
                      <span className="text-xs font-bold text-red-900">la pomme</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <WaveDivider topColor="#eff6ff" bottomColor="#ffffff" />
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-blue-900 mb-4">Pourquoi choisir <span className="text-orange-500">Phrases en Ordre</span> ?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Une méthode visuelle et interactive conçue par des experts de l'éducation et de l'orthophonie.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Value 1 */}
            <div className="text-center p-8 rounded-3xl bg-blue-50 border-2 border-blue-100 hover:border-blue-300 transition-colors">
              <div className="bg-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-6">
                <Puzzle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">700+ Phrases</h3>
              <p className="text-gray-600 text-lg">Une base de données massive classée par difficulté pour un apprentissage progressif de la morphosyntaxe.</p>
            </div>
            {/* Value 2 */}
            <div className="text-center p-8 rounded-3xl bg-yellow-50 border-2 border-yellow-100 hover:border-yellow-300 transition-colors">
              <div className="bg-yellow-400 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                <Settings className="w-10 h-10 text-blue-900" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">100% Personnalisable</h3>
              <p className="text-gray-600 text-lg">Parents et éducateurs : ajoutez vos propres photos, mots et enregistrements vocaux pour un apprentissage sur-mesure.</p>
            </div>
            {/* Value 3 */}
            <div className="text-center p-8 rounded-3xl bg-green-50 border-2 border-green-100 hover:border-green-300 transition-colors">
              <div className="bg-green-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">Conçu pour l'inclusion</h3>
              <p className="text-gray-600 text-lg">L'interface épurée et les retours visuels positifs sont parfaitement adaptés aux enfants TSA ou avec troubles du langage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-orange-500 py-24 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dot-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dot-pattern)" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <PhenorMascot className="w-24 h-24 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
            Prêt à débloquer le super-pouvoir des mots de votre enfant ?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button variant="secondary" onClick={() => alert("Stores")}>Télécharger l'Application</Button>
            <button onClick={() => navigateTo('about')} className="text-white font-bold text-lg hover:underline underline-offset-4 flex items-center cursor-pointer">
              En savoir plus <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  // --- PAGE: ABOUT (Functionalities) ---
  const PageAbout = () => (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-blue-900 py-20 text-center px-4">
        <h1 className="text-5xl font-black text-white mb-6">Comment fonctionne <span className="text-yellow-400">Phrases en Ordre</span> ?</h1>
        <p className="text-xl text-blue-200 max-w-3xl mx-auto">Une application pensée pour transformer l'apprentissage de la grammaire et de la syntaxe en un moment de jeu et de partage.</p>
      </div>

      {/* Feature 1: The 700 Sentences */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <div className="bg-orange-100 rounded-[3rem] p-8 relative">
              <div className="absolute -top-6 -left-6 bg-white rounded-full p-4 shadow-xl">
                <Puzzle className="w-10 h-10 text-orange-500" />
              </div>
              <div className="bg-white rounded-2xl h-64 flex items-center justify-center shadow-inner">
                <div className="text-center">
                  <div className="text-6xl font-black text-orange-500 mb-2">700+</div>
                  <div className="text-xl font-bold text-gray-500">Phrases Classées</div>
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
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-3 shrink-0 mt-1" />
                <span className="text-gray-700 text-lg"><strong>Niveaux progressifs :</strong> Du simple (Sujet + Verbe) au complexe (Sujet + Verbe + COD + Complément de lieu).</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-3 shrink-0 mt-1" />
                <span className="text-gray-700 text-lg"><strong>Catégories thématiques :</strong> Animaux, école, maison, émotions, repas...</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-3 shrink-0 mt-1" />
                <span className="text-gray-700 text-lg"><strong>Audio inclus :</strong> Chaque pictogramme et chaque phrase complétée sont lus à voix haute par l'application.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Feature 2: Customization */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row-reverse items-center gap-16">
            <div className="w-full md:w-1/2">
              <div className="bg-blue-200 rounded-[3rem] p-8 relative">
                <div className="absolute -top-6 -right-6 bg-white rounded-full p-4 shadow-xl">
                  <PenTool className="w-10 h-10 text-blue-600" />
                </div>
                <div className="bg-white rounded-2xl h-64 flex items-center justify-center shadow-inner">
                  <div className="text-center">
                    <div className="text-5xl mb-4">📸 ➜ 🧩</div>
                    <div className="text-lg font-bold text-gray-500">Moteur de Création de Pictogrammes</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl font-black text-blue-900 mb-6">La force de la <span className="text-blue-600">personnalisation</span></h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Chaque enfant est unique. Son environnement l'est aussi. C'est pourquoi nous avons créé un moteur de personnalisation complet, protégé par un espace Parent/Éducateur.
              </p>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100 mb-6">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center"><Smile className="w-5 h-5 text-yellow-500 mr-2" /> Créez son univers</h4>
                <p className="text-gray-600">Prenez en photo le chien de la famille, son doudou préféré ou son école. Ajoutez le texte, enregistrez votre propre voix, et le pictogramme est immédiatement jouable dans les exercices !</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-100">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center"><Users className="w-5 h-5 text-green-500 mr-2" /> Idéal pour les professionnels</h4>
                <p className="text-gray-600">Orthophonistes, créez des listes de vocabulaire spécifiques aux objectifs thérapeutiques de chacun de vos patients.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-black text-blue-900 mb-8">Et Phenor vous accompagne à chaque étape !</h2>
        <PhenorMascot className="w-32 h-32 mx-auto mb-8 animate-bounce" />
        <Button variant="primary" onClick={() => navigateTo('home')}>Retour à l'accueil</Button>
      </section>
    </div>
  );

  // --- PAGE: BLOG ---
  const BookIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );

  const PageBlogList = () => (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-yellow-400 py-16 px-4 mb-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <PhenorMascot className="w-20 h-20 mb-4" />
          <h1 className="text-5xl font-black text-blue-900 mb-4">Le Coin des Parents</h1>
          <p className="text-xl text-blue-900/80 max-w-2xl font-medium">Astuces, actualités et conseils d'experts pour accompagner le développement du langage de votre enfant.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map(post => (
            <div key={post.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border-2 border-transparent hover:border-blue-200 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col group"
              onClick={() => navigateTo('blog', post.id)}>
              <div className="h-48 bg-blue-100 relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-bold text-blue-600 z-10 shadow-sm">
                  {post.category}
                </div>
                {/* Decorative shape inside image placeholder */}
                <div className="w-24 h-24 bg-blue-200 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                <BookIcon className="w-12 h-12 text-blue-300 absolute" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="text-gray-400 text-sm mb-3 font-medium">{post.date}</div>
                <h3 className="text-2xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">{post.title}</h3>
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

  // --- PAGE: SINGLE BLOG POST ---
  const PageBlogPost = ({ post }) => (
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
        {/* Placeholder Cover Image */}
        <div className="w-full h-64 md:h-96 bg-yellow-100 rounded-[2rem] mb-12 flex items-center justify-center border-4 border-yellow-200">
          <PhenorMascot className="w-32 h-32 opacity-50" />
        </div>

        <div className="prose prose-lg prose-blue max-w-none text-gray-700">
          <p className="text-2xl text-blue-900 font-medium leading-relaxed mb-8">
            {post.excerpt}
          </p>
          {/* Render content with line breaks */}
          {post.content.split('\n').map((paragraph, idx) => (
            paragraph ? <p key={idx} className="mb-6 leading-relaxed">{paragraph}</p> : <br key={idx} />
          ))}
        </div>

        <div className="mt-16 pt-8 border-t-2 border-gray-100 text-center">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">Cet article vous a plu ? Découvrez l'application !</h3>
          <Button variant="primary" onClick={() => alert("Store")}>Essayer Phrases en Ordre</Button>
        </div>
      </div>
    </div>
  );

  // --- PAGE: RESOURCES ---
  const PageResources = () => (
    <div className="bg-green-50 min-h-screen pb-24">
      <div className="bg-green-500 py-16 px-4 mb-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-5xl font-black text-white mb-4">Ressources Gratuites</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto font-medium">Téléchargez nos supports PDF pour prolonger l'apprentissage en dehors des écrans.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Resource Card 1 */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border-2 border-transparent hover:border-green-300 transition text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
              <Download className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Pack Pictogrammes Base</h3>
            <p className="text-gray-600 mb-8 flex-1">100 pictogrammes de base (sujets, verbes courants) à imprimer et découper pour créer vos propres phrases sur le frigo.</p>
            <Button variant="outline" className="w-full" onClick={() => alert("Téléchargement du PDF...")}>Télécharger (PDF)</Button>
          </div>

          {/* Resource Card 2 */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border-2 border-transparent hover:border-green-300 transition text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600">
              <Heart className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Guide des Parents</h3>
            <p className="text-gray-600 mb-8 flex-1">Un livret de 15 pages expliquant la méthode de l'application et comment accompagner votre enfant étape par étape.</p>
            <Button variant="outline" className="w-full" onClick={() => alert("Téléchargement du PDF...")}>Télécharger (PDF)</Button>
          </div>

          {/* Resource Card 3 */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border-2 border-transparent hover:border-green-300 transition text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-6 text-yellow-600">
              <Puzzle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Jeux Hors-Écran</h3>
            <p className="text-gray-600 mb-8 flex-1">5 plateaux de jeux de société à imprimer basés sur la mécanique de "Phrases en Ordre". Idéal pour les week-ends !</p>
            <Button variant="outline" className="w-full" onClick={() => alert("Téléchargement du PDF...")}>Télécharger (PDF)</Button>
          </div>
        </div>
      </div>
    </div>
  );

  // --- PAGE: CONTACT ---
  const PageContact = () => (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-black text-blue-900 mb-6">Discutons de <span className="text-orange-500">votre enfant</span>.</h1>
            <p className="text-xl text-gray-600 mb-12">Une question sur l'application ? Un besoin spécifique pour votre cabinet d'orthophonie ? L'équipe Phenor est là pour vous répondre.</p>

            <div className="space-y-8">
              <div className="flex items-center">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg">Email</h4>
                  <p className="text-gray-600">coucou@phrasesenordre.fr</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mr-4">
                  <Smile className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-lg">Réseaux Sociaux</h4>
                  <p className="text-gray-600">@PhrasesEnOrdre (Insta / Facebook)</p>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-blue-50 p-8 rounded-[2rem] flex items-center">
              <PhenorMascot className="w-20 h-20 mr-6 shrink-0" />
              <p className="text-blue-900 font-bold italic">"On répond généralement en moins de 24h, promis !"</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 md:p-10">
            <h3 className="text-3xl font-bold text-blue-900 mb-8">Envoyez-nous un message</h3>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Message envoyé ! Merci de nous avoir contactés."); }}>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Votre profil</label>
                <select className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition text-gray-700">
                  <option>Je suis un parent</option>
                  <option>Je suis orthophoniste / professionnel</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-bold mb-2">Prénom</label>
                  <input type="text" required className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition" placeholder="Jean" />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-2">Email</label>
                  <input type="email" required className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition" placeholder="jean@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Message</label>
                <textarea rows="5" required className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:ring-0 outline-none transition resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <Button type="submit" variant="primary" className="w-full">Envoyer le message</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  // --- ROUTER LOGIC ---
  const renderPage = () => {
    if (currentPage === 'blog' && currentPostId) {
      const post = BLOG_POSTS.find(p => p.id === currentPostId);
      return post ? <PageBlogPost post={post} /> : <PageBlogList />;
    }

    switch (currentPage) {
      case 'home': return <PageHome />;
      case 'about': return <PageAbout />;
      case 'blog': return <PageBlogList />;
      case 'resources': return <PageResources />;
      case 'contact': return <PageContact />;
      default: return <PageHome />;
    }
  };

  return (
    <div className="min-h-screen font-sans bg-white selection:bg-orange-300 selection:text-blue-900 text-base">
      <Navigation />
      <main className="overflow-hidden">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
