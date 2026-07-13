import Link from "next/link";
import Image from "next/image";
import { Play, Radio, Mic, Headphones, BookOpen, Users, TrendingUp, ArrowRight, Clock, Music } from "lucide-react";

const emissions = [
  { title: "Matinale Universitaire", time: "07h00 – 09h00", host: "Miriam", genre: "Information", color: "bg-brand-red", img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80" },
  { title: "Journal du Savoir", time: "10h00 – 11h00", host: "Bless", genre: "Éducation", color: "bg-brand-navy", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" },
  { title: "Campus Actus", time: "12h00 – 13h00", host: "Miriam & Bless", genre: "Actualités", color: "bg-brand-red", img: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80" },
  { title: "Débats & Cultures", time: "15h00 – 17h00", host: "Équipe", genre: "Culture", color: "bg-brand-navy", img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80" },
  { title: "Science & Avenir", time: "17h00 – 18h00", host: "Bless", genre: "Science", color: "bg-brand-red", img: "https://images.unsplash.com/photo-1532094349884-543290849c0b?w=600&q=80" },
  { title: "Musique & Détente", time: "20h00 – 22h00", host: "Miriam", genre: "Musique", color: "bg-brand-navy", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80" },
];

const stats = [
  { icon: Users, value: "5 000+", label: "Auditeurs" },
  { icon: Mic, value: "6", label: "Émissions" },
  { icon: Headphones, value: "24h/24", label: "En direct" },
  { icon: BookOpen, value: "100+", label: "Podcasts" },
];

const podcasts = [
  { title: "Les Clés de la Réussite", duration: "42 min", ep: "Ep. 12", category: "Éducation", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80" },
  { title: "Vie Étudiante, Conseils & Astuces", duration: "28 min", ep: "Ep. 8", category: "Campus", img: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80" },
  { title: "Innovation & Technologie", duration: "35 min", ep: "Ep. 5", category: "Science", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80" },
  { title: "Culture Générale — Saison 2", duration: "51 min", ep: "Ep. 3", category: "Culture", img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative bg-hero min-h-[92vh] flex items-center overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-red/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-navy-light/5 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 bg-brand-red/20 border border-brand-red/40 px-4 py-1.5 rounded-full mb-6">
              <span className="live-dot w-2 h-2 rounded-full bg-brand-red inline-block" />
              <span className="text-brand-red text-sm font-bold tracking-wide">EN DIRECT MAINTENANT</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              La voix de{" "}
              <span className="text-gradient">l&apos;Université</span>{" "}
              Révérend Kim
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
              Information, culture, science et expression étudiante — disponibles 24h/24, 
              depuis votre campus et partout dans le monde.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/live"
                className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-lg shadow-brand-red/30"
              >
                <Play size={18} className="fill-white" />
                Écouter en direct
              </Link>
              <Link
                href="/podcasts"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full border border-white/20 transition-all hover:scale-105"
              >
                <Headphones size={18} />
                Nos podcasts
              </Link>
            </div>

            {/* Current show */}
            <div className="mt-10 glass rounded-2xl p-4 flex items-center gap-4 max-w-sm">
              <div className="w-12 h-12 rounded-full bg-brand-red/30 border border-brand-red flex items-center justify-center flex-shrink-0">
                <Radio size={20} className="text-brand-red" />
              </div>
              <div className="min-w-0">
                <p className="text-white/50 text-xs uppercase tracking-wider">À l&apos;antenne</p>
                <p className="text-white font-semibold text-sm truncate">Matinale Universitaire</p>
                <p className="text-white/60 text-xs">Miriam & Bless</p>
              </div>
              <div className="flex items-end gap-0.5 h-6 ml-auto flex-shrink-0">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-1 bg-brand-red rounded-full eq-bar" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
          </div>

          {/* Hero image — studio */}
          <div className="hidden lg:block relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10" style={{height: 420}}>
              <Image
                src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=900&q=80"
                alt="Studio radio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy/20 to-transparent" />
              {/* floating badge */}
              <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red flex items-center justify-center flex-shrink-0">
                  <Radio size={22} className="text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-white font-bold text-sm">En ce moment à l&apos;antenne</p>
                  <p className="text-white/60 text-xs">Matinale Universitaire • Miriam</p>
                </div>
                <div className="flex items-end gap-0.5 h-6 flex-shrink-0">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 bg-brand-red rounded-full eq-bar" style={{animationDelay:`${i*0.15}s`}} />
                  ))}
                </div>
              </div>
            </div>
            {/* Logo badge */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-brand-navy border-2 border-brand-gold/50 shadow-xl flex items-center justify-center overflow-hidden">
              <Image src="/logo.jpeg" alt="URK" width={60} height={60} className="object-contain" />
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 card-hover">
                <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} className="text-brand-red" />
                </div>
                <p className="text-3xl font-extrabold text-brand-navy mb-1">{value}</p>
                <p className="text-gray-500 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-red text-sm font-bold uppercase tracking-wider">La radio du campus</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-navy mt-2 mb-4">
                Votre station, en ligne 24h/24
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                U.R. Kim Web Radio diffuse en continu des émissions d&apos;information, de culture, 
                de science et de musique, animées par des étudiants passionnés de l&apos;Université Révérend Kim.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Accessible depuis n&apos;importe quel appareil connecté, la radio accompagne la communauté 
                universitaire au quotidien — sur le campus et partout dans le monde.
              </p>
              <Link
                href="/a-propos"
                className="inline-flex items-center gap-2 text-brand-red font-semibold hover:gap-3 transition-all"
              >
                En savoir plus <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl" style={{height:360}}>
              <Image
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=900&q=80"
                alt="Studio d'enregistrement"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3">
                {[
                  { icon: Radio, title: "Information" },
                  { icon: Mic, title: "Expression" },
                  { icon: BookOpen, title: "Éducation" },
                  { icon: Music, title: "Musique & Culture" },
                ].map(({ icon: Icon, title }) => (
                  <div key={title} className="glass rounded-xl p-3 flex items-center gap-2">
                    <Icon size={14} className="text-brand-gold flex-shrink-0" />
                    <span className="text-white text-xs font-semibold">{title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÉMISSIONS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Programme</span>
              <h2 className="text-3xl font-bold text-brand-navy mt-1">Nos émissions</h2>
            </div>
            <Link href="/emissions" className="text-brand-red font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              Voir tout <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {emissions.map((e) => (
              <div key={e.title} className="rounded-2xl border border-gray-100 overflow-hidden card-hover bg-white shadow-sm">
                <div className="relative h-44">
                  <Image src={e.img} alt={e.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <span className={`absolute top-3 left-3 text-xs text-white font-bold px-2.5 py-1 rounded-full ${e.color}`}>{e.genre}</span>
                  <p className="absolute bottom-3 left-3 right-3 font-bold text-white text-sm leading-tight">{e.title}</p>
                </div>
                <div className="px-4 py-3 flex items-center justify-between">
                  <p className="text-gray-500 text-xs flex items-center gap-1">
                    <Clock size={10} /> {e.time}
                  </p>
                  <p className="text-brand-navy text-xs font-medium">{e.host}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PODCASTS */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-brand-red text-sm font-bold uppercase tracking-wider">À la demande</span>
              <h2 className="text-3xl font-bold text-brand-navy mt-1">Derniers podcasts</h2>
            </div>
            <Link href="/podcasts" className="text-brand-red font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              Tous les podcasts <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {podcasts.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover group cursor-pointer">
                <div className="relative h-40 overflow-hidden">
                  <Image src={p.img} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-bold bg-white/90 text-brand-navy px-2.5 py-1 rounded-full">{p.category}</span>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-brand-red/90 flex items-center justify-center shadow-lg">
                      <Play size={16} className="text-white fill-white ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-brand-red text-xs font-medium mb-1">{p.ep}</p>
                  <p className="text-brand-navy font-bold text-sm leading-snug line-clamp-2">{p.title}</p>
                  <p className="text-gray-400 text-xs mt-2 flex items-center gap-1">
                    <Clock size={10} /> {p.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-red to-brand-red-dark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Vous souhaitez participer ?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Rejoignez l&apos;aventure U.R. Kim Web Radio — proposez vos émissions, 
            devenez partenaire, ou simplement écoutez et partagez.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-brand-red font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-all hover:scale-105"
            >
              Nous contacter
            </Link>
            <Link
              href="/partenaires"
              className="bg-white/20 text-white font-semibold px-8 py-3 rounded-full border border-white/30 hover:bg-white/30 transition-all"
            >
              Devenir partenaire
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
