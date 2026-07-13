import Image from "next/image";
import Link from "next/link";
import { Radio, Mic, Headphones, Heart, ArrowRight, Globe, Music, BookOpen } from "lucide-react";

const valeurs = [
  { icon: Radio, title: "Information", desc: "Actualités du campus, annonces académiques et nouvelles en temps réel pour toute la communauté." },
  { icon: Mic, title: "Expression", desc: "Un espace ouvert où chaque étudiant peut prendre la parole, partager ses idées et ses créations." },
  { icon: BookOpen, title: "Éducation", desc: "Émissions culturelles, scientifiques et pédagogiques pour enrichir le quotidien universitaire." },
  { icon: Heart, title: "Culture", desc: "Promotion de la musique, des arts et des traditions culturelles africaines et mondiales." },
];

export default function AProposPage() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=1600&q=80"
            alt="Micro radio"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/95 via-brand-navy/80 to-brand-navy/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">Qui sommes-nous</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">
              La voix du campus, partout dans le monde
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              U.R. Kim Web Radio est la station officielle de l&apos;Université Révérend Kim. 
              Diffusée en ligne 24h/24 et 7j/7, elle rassemble toute la communauté universitaire 
              autour de l&apos;information, de la culture et de l&apos;expression étudiante.
            </p>
            <div className="flex gap-6 mt-8">
              {["5 000+ auditeurs", "6 émissions", "24h/24"].map((s) => (
                <div key={s} className="glass rounded-xl px-4 py-2">
                  <p className="text-white font-bold text-sm">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IDENTITÉ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Notre identité</span>
              <h2 className="text-3xl font-bold text-brand-navy mt-2 mb-5">
                U.R. Kim Web Radio
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Fondée et animée par des étudiants passionnés, U.R. Kim Web Radio est la station 
                  de radio officielle de l&apos;Université Révérend Kim. Elle diffuse en continu des 
                  programmes variés : informations académiques, émissions culturelles, débats, 
                  musiques et podcasts éducatifs.
                </p>
                <p>
                  Accessible depuis n&apos;importe quel appareil connecté à internet, la radio touche 
                  l&apos;ensemble de la communauté universitaire — étudiants, enseignants, personnel 
                  administratif — mais aussi les auditeurs du monde entier intéressés par la vie 
                  de l&apos;université.
                </p>
                <p>
                  Notre programmation est entièrement produite sur le campus, avec des animateurs 
                  étudiants formés à la prise en main de la parole et aux techniques de la radio numérique.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { icon: Globe, label: "Diffusion mondiale" },
                  { icon: Headphones, label: "24h/24 en ligne" },
                  { icon: Music, label: "Musique & culture" },
                  { icon: Mic, label: "Voix étudiantes" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full">
                    <Icon size={14} className="text-brand-red" />
                    <span className="text-sm font-medium text-brand-navy">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{height: 400}}>
                <Image
                  src="https://images.unsplash.com/photo-1516223725307-6f76b9ec8742?w=900&q=80"
                  alt="Studio d'enregistrement"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-brand-gold/60 flex-shrink-0">
                    <Image src="/logo.jpeg" alt="URK" width={64} height={64} className="object-contain" />
                  </div>
                  <div>
                    <p className="text-white font-bold">Université Révérend Kim</p>
                    <p className="text-brand-gold text-sm">Veritas — Libertas</p>
                    <p className="text-white/50 text-xs mt-0.5">Web Radio Officielle</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Ce qui nous guide</span>
            <h2 className="text-3xl font-bold text-brand-navy mt-2">Nos valeurs fondamentales</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valeurs.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover text-center">
                <div className="w-14 h-14 rounded-2xl bg-brand-red/10 flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-brand-red" />
                </div>
                <h3 className="font-bold text-brand-navy text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FRÉQUENCE & DIFFUSION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Diffusion</span>
            <h2 className="text-3xl font-bold text-brand-navy mt-2">Comment nous écouter ?</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Globe, title: "Sur le web", desc: "Écoutez-nous en direct depuis n'importe quel navigateur, sur ordinateur, tablette ou smartphone. Aucune installation requise.", badge: "urkim-radio.net" },
              { icon: Headphones, title: "Application mobile", desc: "Disponible sur Android et iOS, l'application vous permet d'écouter la radio, de consulter le programme et de télécharger des podcasts.", badge: "Bientôt disponible" },
              { icon: Mic, title: "Podcasts à la demande", desc: "Toutes nos émissions sont disponibles en réécoute. Abonnez-vous à nos flux RSS ou retrouvez-nous sur les grandes plateformes de podcasts.", badge: "Spotify · Deezer · RSS" },
            ].map(({ icon: Icon, title, desc, badge }) => (
              <div key={title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 card-hover text-center">
                <div className="w-14 h-14 rounded-2xl bg-brand-navy flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-brand-navy text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>
                <span className="text-xs bg-brand-red/10 text-brand-red font-semibold px-3 py-1.5 rounded-full">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Envie de faire partie de l&apos;équipe ?
          </h2>
          <p className="text-white/60 mb-6">
            Découvrez notre équipe ou contactez-nous pour toute collaboration.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/equipe" className="flex items-center gap-2 bg-brand-red text-white font-bold px-6 py-3 rounded-full hover:bg-brand-red-dark transition-all">
              L&apos;équipe <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="flex items-center gap-2 bg-white/10 text-white border border-white/20 font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-all">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
