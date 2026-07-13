"use client";
import { useState } from "react";
import Image from "next/image";
import { Mic, Clock, User, Calendar, Play } from "lucide-react";
import AudioPlayer from "@/components/AudioPlayer";

const schedule = [
  {
    day: "Lundi – Vendredi",
    shows: [
      { time: "07h00 – 09h00", title: "Matinale Universitaire", host: "Miriam", genre: "Information", desc: "Réveillez-vous avec les dernières actualités du campus, les annonces académiques et les nouvelles du monde universitaire.", color: "border-brand-red bg-brand-red/5", img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=120&q=80" },
      { time: "09h30 – 10h30", title: "Langue & Culture", host: "Équipe pédagogique", genre: "Éducation", desc: "Approfondissez vos connaissances linguistiques et culturelles avec des invités spéciaux.", color: "border-brand-navy bg-brand-navy/5", img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=120&q=80" },
      { time: "10h30 – 11h30", title: "Journal du Savoir", host: "Bless", genre: "Éducation", desc: "Chroniques scientifiques, résumés de cours et conseils méthodologiques pour les étudiants.", color: "border-brand-red bg-brand-red/5", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=120&q=80" },
      { time: "12h00 – 13h00", title: "Campus Actus", host: "Miriam & Bless", genre: "Actualités", desc: "Le flash info du midi : résultats, événements à venir, interviews d'étudiants et d'enseignants.", color: "border-brand-navy bg-brand-navy/5", img: "https://images.unsplash.com/photo-1562774053-701939374585?w=120&q=80" },
      { time: "15h00 – 17h00", title: "Débats & Cultures", host: "Équipe", genre: "Culture", desc: "Discussions ouvertes sur les grandes questions de société, de la science et de la culture africaine.", color: "border-brand-red bg-brand-red/5", img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=120&q=80" },
      { time: "17h00 – 18h00", title: "Science & Avenir", host: "Bless", genre: "Science", desc: "Vulgarisation scientifique, innovations technologiques et recherches académiques accessibles à tous.", color: "border-brand-navy bg-brand-navy/5", img: "https://images.unsplash.com/photo-1532094349884-543290849c0b?w=120&q=80" },
      { time: "20h00 – 22h00", title: "Musique & Détente", host: "Miriam", genre: "Musique", desc: "Musiques africaines et mondiales, découvertes d'artistes et playlists thématiques pour finir la journée.", color: "border-brand-red bg-brand-red/5", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=120&q=80" },
    ],
  },
  {
    day: "Week-end",
    shows: [
      { time: "09h00 – 11h00", title: "Magazine du Campus", host: "Équipe", genre: "Magazine", desc: "Grand format hebdomadaire sur la vie universitaire, les portraits d'étudiants et les dossiers de fond.", color: "border-brand-gold bg-brand-gold/5", img: "https://images.unsplash.com/photo-1562774053-701939374585?w=120&q=80" },
      { time: "14h00 – 16h00", title: "Sport & Compétitions", host: "Bless", genre: "Sport", desc: "Résultats sportifs, compétitions inter-universitaires et interviews des athlètes du campus.", color: "border-brand-navy bg-brand-navy/5", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=120&q=80" },
      { time: "17h00 – 19h00", title: "Soirée Culturelle", host: "Miriam", genre: "Culture", desc: "Art, cinéma, littérature et concerts en direct depuis le campus.", color: "border-brand-red bg-brand-red/5", img: "https://images.unsplash.com/photo-1501386761578-eaa54b6c3fe6?w=120&q=80" },
      { time: "20h00 – 23h00", title: "Nuit des Talents", host: "Invités", genre: "Divertissement", desc: "Émission spéciale mettant en avant les talents artistiques des étudiants de l'université.", color: "border-brand-gold bg-brand-gold/5", img: "https://images.unsplash.com/photo-1501386761578-eaa54b6c3fe6?w=120&q=80" },
    ],
  },
];

const genreColors: Record<string, string> = {
  Information: "bg-blue-100 text-blue-700",
  Éducation: "bg-green-100 text-green-700",
  Actualités: "bg-orange-100 text-orange-700",
  Culture: "bg-purple-100 text-purple-700",
  Science: "bg-teal-100 text-teal-700",
  Musique: "bg-pink-100 text-pink-700",
  Magazine: "bg-indigo-100 text-indigo-700",
  Sport: "bg-yellow-100 text-yellow-700",
  Divertissement: "bg-red-100 text-red-700",
};

export default function EmissionsPage() {
  const [playingShow, setPlayingShow] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1600&q=80"
            alt="Studio radio"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/95 via-brand-navy/85 to-brand-navy/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">Programme</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">Nos émissions</h1>
          <p className="text-white/70 text-lg max-w-xl">
            Une programmation riche et variée pour informer, éduquer et divertir 
            la communauté de l&apos;Université Révérend Kim.
          </p>
        </div>
      </section>

      {/* GRILLE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {schedule.map((block) => (
            <div key={block.day} className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <Calendar size={20} className="text-brand-red" />
                <h2 className="text-2xl font-bold text-brand-navy">{block.day}</h2>
                <div className="flex-1 h-px bg-gray-200 ml-2" />
              </div>
              <div className="grid gap-4">
                {block.shows.map((show) => (
                  <div key={show.title} className={`border-l-4 ${show.color} rounded-r-2xl overflow-hidden card-hover`}>
                    <div className="flex items-start gap-4 p-5">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                        <Image src={show.img} alt={show.title} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="flex items-center gap-1 text-gray-500 text-xs">
                            <Clock size={11} /> {show.time}
                          </span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${genreColors[show.genre] || "bg-gray-100 text-gray-600"}`}>
                            {show.genre}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-brand-navy">{show.title}</h3>
                        <p className="text-gray-600 text-sm mt-1 leading-relaxed line-clamp-2">{show.desc}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <div className="hidden sm:flex items-center gap-1.5 text-gray-400">
                          <User size={13} className="text-brand-red" />
                          <span className="text-xs">{show.host}</span>
                        </div>
                        <button
                          onClick={() => setPlayingShow(playingShow === show.title ? null : show.title)}
                          className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
                            playingShow === show.title
                              ? "bg-brand-navy text-white"
                              : "bg-brand-red text-white hover:bg-brand-red-dark hover:scale-105"
                          }`}
                        >
                          <Play size={11} className="fill-white" />
                          {playingShow === show.title ? "Fermer" : "Écouter"}
                        </button>
                      </div>
                    </div>
                    {/* Inline player */}
                    {playingShow === show.title && (
                      <div className="px-5 pb-5">
                        <AudioPlayer
                          src="/podcast.mp3"
                          title={show.title}
                          subtitle={`${show.genre} • ${show.host} • ${show.time}`}
                          compact
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROPOSE */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1400&q=80" alt="Micro" fill className="object-cover" />
          <div className="absolute inset-0 bg-brand-red/90" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <Mic size={40} className="text-white mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Proposez votre émission</h2>
          <p className="text-white/80 mb-6">
            Vous avez une idée d&apos;émission ? La radio est ouverte aux propositions 
            créatives des étudiants et membres de la communauté universitaire.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-brand-red font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            Soumettre une idée
          </a>
        </div>
      </section>
    </div>
  );
}
