"use client";
import { useState } from "react";
import Image from "next/image";
import { Play, Clock, Search, Headphones, Download } from "lucide-react";
import AudioPlayer from "@/components/AudioPlayer";

const categories = ["Tous", "Éducation", "Campus", "Science", "Culture", "Société", "Sport"];

const podcasts = [
  { id: 1, title: "Les Clés de la Réussite Académique", host: "Bless", category: "Éducation", duration: "42 min", ep: "Ep. 12", date: "10 Juil 2025", desc: "Stratégies, méthodes et conseils pratiques pour optimiser vos études universitaires.", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" },
  { id: 2, title: "Vie Étudiante — Conseils & Astuces", host: "Miriam", category: "Campus", duration: "28 min", ep: "Ep. 8", date: "8 Juil 2025", desc: "Tout ce qu'il faut savoir sur la vie quotidienne au campus de l'Université Révérend Kim.", img: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80" },
  { id: 3, title: "Innovation & Technologie", host: "Bless", category: "Science", duration: "35 min", ep: "Ep. 5", date: "5 Juil 2025", desc: "Comment les nouvelles technologies transforment l'économie et la société contemporaine.", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80" },
  { id: 4, title: "Culture Générale — Saison 2", host: "Équipe", category: "Culture", duration: "51 min", ep: "Ep. 3", date: "3 Juil 2025", desc: "Quizz, anecdotes et dossiers pour enrichir votre culture générale.", img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80" },
  { id: 5, title: "L'Avenir du Travail", host: "Miriam", category: "Société", duration: "38 min", ep: "Ep. 6", date: "1 Juil 2025", desc: "Marché de l'emploi, entrepreneuriat et compétences du futur pour les nouvelles générations.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80" },
  { id: 6, title: "Sciences Naturelles", host: "Bless", category: "Science", duration: "45 min", ep: "Ep. 4", date: "28 Juin 2025", desc: "Écologie, biodiversité et enjeux climatiques expliqués simplement.", img: "https://images.unsplash.com/photo-1532094349884-543290849c0b?w=600&q=80" },
  { id: 7, title: "Sport & Compétitions Inter-Universitaires", host: "Équipe Sport", category: "Sport", duration: "25 min", ep: "Ep. 9", date: "25 Juin 2025", desc: "Retours sur les compétitions et interviews des athlètes du campus.", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80" },
  { id: 8, title: "Parentèse Culturelle — Musiques du Monde", host: "Miriam", category: "Culture", duration: "60 min", ep: "Ep. 7", date: "22 Juin 2025", desc: "Voyage sonore à travers les musiques du monde et la culture universelle.", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80" },
];

const catColors: Record<string, string> = {
  Éducation: "bg-green-100 text-green-700",
  Campus: "bg-blue-100 text-blue-700",
  Science: "bg-teal-100 text-teal-700",
  Culture: "bg-purple-100 text-purple-700",
  Société: "bg-orange-100 text-orange-700",
  Sport: "bg-yellow-100 text-yellow-700",
};

export default function PodcastsPage() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [search, setSearch] = useState("");
  const [playingId, setPlayingId] = useState<number | null>(null);

  const filtered = podcasts.filter((p) => {
    const matchCat = activeCategory === "Tous" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.host.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="flex flex-col">
      {/* HERO + FEATURED PLAYER */}
      <section className="bg-hero py-16 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-brand-red/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">À la demande</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">Podcasts</h1>
              <p className="text-white/70 text-lg">
                Réécoutez vos émissions préférées, quand et où vous voulez.
              </p>
            </div>
            {/* Featured Player */}
            <AudioPlayer
              src="/podcast.mp3"
              title="Les Clés de la Réussite Académique"
              subtitle="Ep. 12 • Éducation • 42 min"
            />
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un podcast..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red"
              />
            </div>
            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-brand-red text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PODCAST GRID */}
      <section className="py-12 bg-gray-50 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <Headphones size={48} className="mx-auto mb-3 opacity-40" />
              <p className="text-lg">Aucun podcast trouvé</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((podcast) => (
                <div key={podcast.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover group flex flex-col">
                  {/* Image header */}
                  <div className="relative h-44 overflow-hidden flex-shrink-0">
                    <Image src={podcast.img} alt={podcast.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${catColors[podcast.category] || "bg-gray-100 text-gray-700"}`}>
                      {podcast.category}
                    </span>
                    <span className="absolute top-3 right-3 text-xs font-bold text-white/90">{podcast.ep}</span>
                    <div
                      onClick={() => setPlayingId(playingId === podcast.id ? null : podcast.id)}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all ${
                        playingId === podcast.id ? "bg-brand-navy" : "bg-brand-red"
                      }`}>
                        <Play size={18} className="text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-brand-navy text-sm leading-snug mb-1 line-clamp-2">{podcast.title}</h3>
                    <p className="text-gray-400 text-xs mb-1">{podcast.host} • {podcast.date}</p>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 flex-1">{podcast.desc}</p>

                    {/* Inline player */}
                    {playingId === podcast.id && (
                      <div className="mt-3">
                        <AudioPlayer
                          src="/podcast.mp3"
                          title={podcast.title}
                          subtitle={`${podcast.ep} • ${podcast.host} • ${podcast.duration}`}
                          compact
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                      <span className="flex items-center gap-1 text-gray-400 text-xs">
                        <Clock size={11} /> {podcast.duration}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setPlayingId(playingId === podcast.id ? null : podcast.id)}
                          className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                            playingId === podcast.id
                              ? "bg-brand-navy text-white"
                              : "bg-brand-red text-white hover:bg-brand-red-dark"
                          }`}
                        >
                          <Play size={11} className="fill-white" />
                          {playingId === podcast.id ? "Pause" : "Écouter"}
                        </button>
                        <a href="/podcast.mp3" download className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors">
                          <Download size={13} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
