import { Calendar, ArrowRight, Tag } from "lucide-react";
import Link from "next/link";

const actus = [
  {
    id: 1, category: "Académique", date: "12 Juil 2025", tag: "Urgent",
    title: "Résultats des examens semestriels disponibles",
    excerpt: "Les résultats des examens du second semestre sont désormais disponibles sur le portail étudiant. Les étudiants sont invités à consulter leurs relevés et à contacter leurs responsables pédagogiques pour toute réclamation.",
    color: "bg-blue-50 border-blue-200",
  },
  {
    id: 2, category: "Événement", date: "10 Juil 2025", tag: "À venir",
    title: "Grande Journée Portes Ouvertes — 20 Juillet 2025",
    excerpt: "L'Université Révérend Kim organise sa Journée Portes Ouvertes annuelle. Venez découvrir nos filières, rencontrer les enseignants et visiter les installations du campus.",
    color: "bg-green-50 border-green-200",
  },
  {
    id: 3, category: "Radio", date: "8 Juil 2025", tag: "Nouveau",
    title: "Lancement officiel de la web radio U.R. Kim",
    excerpt: "C'est avec fierté que nous annonçons le lancement officiel de la web radio de l'Université Révérend Kim, portée par les étudiants Miriam et Bless. Écoutez-nous en direct 24h/24 sur notre plateforme en ligne.",
    color: "bg-red-50 border-red-200",
  },
  {
    id: 4, category: "Bourse", date: "5 Juil 2025", tag: "Opportunité",
    title: "Appel à candidatures — Bourses d'excellence 2025-2026",
    excerpt: "L'université ouvre les candidatures pour les bourses d'excellence académique. Les dossiers sont à déposer avant le 31 juillet auprès du service des affaires académiques.",
    color: "bg-yellow-50 border-yellow-200",
  },
  {
    id: 5, category: "Santé", date: "3 Juil 2025", tag: "Info",
    title: "Campagne de sensibilisation santé sur le campus",
    excerpt: "En partenariat avec le ministère de la santé, l'université organise une semaine de sensibilisation à la santé étudiante du 15 au 20 juillet. Dépistages gratuits et consultations médicales disponibles.",
    color: "bg-purple-50 border-purple-200",
  },
  {
    id: 6, category: "Sport", date: "1 Juil 2025", tag: "Résultat",
    title: "L'équipe de football inter-universitaire championne !",
    excerpt: "L'équipe de football de l'U.R. Kim remporte le championnat inter-universitaire de la région. Félicitations à tous les joueurs et au corps encadrant pour cette performance remarquable.",
    color: "bg-orange-50 border-orange-200",
  },
];

const tagColors: Record<string, string> = {
  Urgent: "bg-red-100 text-red-700",
  "À venir": "bg-blue-100 text-blue-700",
  Nouveau: "bg-green-100 text-green-700",
  Opportunité: "bg-yellow-100 text-yellow-700",
  Info: "bg-purple-100 text-purple-700",
  Résultat: "bg-orange-100 text-orange-700",
};

export default function ActualitesPage() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="bg-hero py-24 relative overflow-hidden">
        <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">Info campus</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">Actualités</h1>
          <p className="text-white/70 text-lg max-w-xl">
            Restez informés de toutes les nouvelles de l&apos;Université Révérend Kim — 
            événements, résultats, annonces et bien plus.
          </p>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-brand-navy to-brand-navy-dark text-white border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-brand-red/10 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full">À LA UNE</span>
                <span className="text-white/50 text-sm flex items-center gap-1"><Calendar size={12} /> 12 Juil 2025</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">Lancement officiel de la web radio U.R. Kim</h2>
              <p className="text-white/70 leading-relaxed max-w-2xl">
                Après plusieurs mois de préparation, la web radio de l&apos;Université Révérend Kim est 
                officiellement lancée. Portée par les étudiants Miriam et Bless, elle représente 
                une nouvelle ère de communication et d&apos;expression pour toute la communauté universitaire.
              </p>
              <Link href="#" className="inline-flex items-center gap-2 mt-4 bg-brand-red text-white font-semibold px-5 py-2.5 rounded-full hover:bg-brand-red-dark transition-all text-sm">
                Lire la suite <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {actus.map((actu) => (
              <article key={actu.id} className={`rounded-2xl border p-5 card-hover ${actu.color}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                    <Calendar size={12} />
                    {actu.date}
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/70 text-gray-600 border border-gray-200">
                      <Tag size={10} className="inline mr-1" />{actu.category}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tagColors[actu.tag] || "bg-gray-100 text-gray-600"}`}>
                      {actu.tag}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-brand-navy text-base mb-2 leading-snug">{actu.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{actu.excerpt}</p>
                <Link href="#" className="inline-flex items-center gap-1 mt-4 text-brand-red text-sm font-semibold hover:gap-2 transition-all">
                  Lire plus <ArrowRight size={12} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
