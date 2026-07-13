import Image from "next/image";
import { Mic, Headphones, Radio, Settings, Users, BookOpen, ArrowRight } from "lucide-react";

const team = [
  {
    name: "Miriam",
    role: "Co-fondatrice & Animatrice principale",
    icon: Mic,
    color: "from-brand-red to-rose-500",
    initials: "M",
    photo: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80",
    bio: "Étudiante passionnée de communication et de journalisme. Miriam est la voix principale des émissions d'information et de la matinale universitaire. Elle assure également la coordination de l'équipe éditoriale.",
    skills: ["Animation", "Journalisme", "Coordination", "Rédaction"],
    emissions: ["Matinale Universitaire", "Campus Actus", "Musique & Détente"],
  },
  {
    name: "Bless",
    role: "Co-fondateur & Responsable technique",
    icon: Settings,
    color: "from-brand-navy to-blue-600",
    initials: "B",
    photo: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&q=80",
    bio: "Étudiant en informatique et passionné de radio numérique. Bless gère l'ensemble de la technique — diffusion, enregistrement, montage audio — et anime les émissions scientifiques et éducatives.",
    skills: ["Technique audio", "Montage", "Diffusion", "Science"],
    emissions: ["Journal du Savoir", "Science & Avenir", "Campus Actus"],
  },
  {
    name: "Équipe Éditoriale",
    role: "Rédaction & Production de contenu",
    icon: BookOpen,
    color: "from-purple-600 to-purple-400",
    initials: "ED",
    bio: "Une équipe de rédacteurs et chroniqueurs étudiants qui contribuent à la richesse du contenu diffusé. Ils recherchent les sujets, préparent les émissions et assurent la qualité éditoriale.",
    skills: ["Recherche", "Rédaction", "Chroniques", "Interviews"],
    emissions: ["Débats & Cultures", "Journal du Savoir", "Actualités"],
  },
  {
    name: "Équipe Technique",
    role: "Son, diffusion & plateforme numérique",
    icon: Headphones,
    color: "from-teal-600 to-teal-400",
    initials: "TK",
    bio: "Les techniciens assurent la qualité sonore des émissions, la maintenance des équipements et la gestion de la plateforme de streaming. Leur travail est essentiel pour une diffusion continue et de qualité.",
    skills: ["Son & mixage", "Streaming", "Web", "Maintenance"],
    emissions: ["Support technique", "Diffusion en direct", "Podcasts"],
  },
  {
    name: "Équipe Communication",
    role: "Marketing & Réseaux sociaux",
    icon: Radio,
    color: "from-brand-gold to-yellow-400",
    initials: "CM",
    bio: "L'équipe communication gère la présence en ligne de la radio, anime les réseaux sociaux, et assure la promotion des émissions et événements auprès de la communauté universitaire.",
    skills: ["Réseaux sociaux", "Design", "Communication", "Marketing"],
    emissions: ["Communication digitale", "Promotion", "Partenariats"],
  },
  {
    name: "Équipe Partenariats",
    role: "Relations extérieures & Sponsors",
    icon: Users,
    color: "from-orange-500 to-orange-400",
    initials: "PR",
    bio: "En charge du développement des partenariats avec les entreprises, associations et institutions. L'équipe partenariats assure la pérennité financière du projet grâce aux contrats de sponsoring et publicité.",
    skills: ["Négociation", "Partenariats", "Sponsoring", "Relations"],
    emissions: ["Développement commercial", "Partenaires institutionnels"],
  },
];

export default function EquipePage() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1600&q=80"
            alt="Équipe"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/95 via-brand-navy/85 to-brand-navy/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">Les personnes</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">Notre équipe</h1>
          <p className="text-white/70 text-lg max-w-xl">
            La web radio U.R. Kim est animée par une équipe d&apos;étudiants passionnés, 
            coordonnée par Miriam et Bless.
          </p>
        </div>
      </section>

      {/* FOUNDERS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Les fondateurs</span>
            <h2 className="text-3xl font-bold text-brand-navy mt-2">Miriam & Bless</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">
              Deux étudiants visionnaires qui ont transformé un constat en projet concret, 
              au service de toute la communauté de l&apos;Université Révérend Kim.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {team.slice(0, 2).map((member) => (
              <div key={member.name} className="rounded-3xl border border-gray-100 shadow-lg overflow-hidden card-hover bg-white">
                {/* Photo header */}
                <div className={`relative h-52 bg-gradient-to-br ${member.color}`}>
                  <Image src={member.photo ?? ""} alt={member.name} fill className="object-cover object-center" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                  <div className={`absolute top-4 right-4 w-10 h-10 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center shadow-lg`}>
                    <member.icon size={18} className="text-white" />
                  </div>
                  <div className="absolute bottom-4 left-5">
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-white/80 text-sm">{member.role}</p>
                  </div>
                </div>
                <div className="px-6 py-5">
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {member.skills.map((s) => (
                      <span key={s} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">{s}</span>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Émissions animées</p>
                    <div className="flex flex-col gap-1.5">
                      {member.emissions.map((e) => (
                        <span key={e} className="text-xs text-brand-navy font-medium flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block flex-shrink-0" />{e}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Other teams */}
          <div className="text-center mb-10">
            <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Les équipes</span>
            <h2 className="text-2xl font-bold text-brand-navy mt-2">Nos équipes spécialisées</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.slice(2).map((member) => {
              const Icon = member.icon;
              return (
                <div key={member.name} className="rounded-2xl border border-gray-100 overflow-hidden card-hover bg-white shadow-sm">
                  <div className={`h-2 bg-gradient-to-r ${member.color}`} />
                  <div className="p-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center mb-4 shadow-md`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <h3 className="font-bold text-brand-navy text-sm mb-0.5">{member.name}</h3>
                    <p className="text-brand-red text-xs font-medium mb-3">{member.role}</p>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-3">{member.bio}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.skills.map((s) => (
                        <span key={s} className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1400&q=80"
            alt="Studio radio"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-navy/90" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <Mic size={40} className="text-brand-gold mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Rejoindre l&apos;équipe</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            La radio est toujours à la recherche de nouveaux talents — animateurs, techniciens, 
            rédacteurs, graphistes. Si vous êtes étudiant à l&apos;U.R. Kim, rejoignez-nous !
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-red text-white font-bold px-8 py-3.5 rounded-full hover:bg-brand-red-dark transition-all hover:scale-105 shadow-xl shadow-brand-red/30"
          >
            Candidater <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
}
