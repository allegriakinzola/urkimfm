import Link from "next/link";
import { Building2, Handshake, Megaphone, TrendingUp, ArrowRight, CheckCircle } from "lucide-react";

const offres = [
  {
    icon: Megaphone,
    titre: "Publicité",
    couleur: "from-brand-red to-rose-500",
    prix: "À partir de 300$",
    desc: "Diffusion de messages publicitaires pour promouvoir vos produits et services auprès de la communauté universitaire.",
    avantages: [
      "Spots publicitaires de 30 à 60 secondes",
      "Diffusion jusqu'à 5 fois par jour",
      "Cible : étudiants et personnel universitaire",
      "Rapport de diffusion mensuel",
    ],
  },
  {
    icon: Handshake,
    titre: "Parrainage (Sponsoring)",
    couleur: "from-brand-navy to-blue-600",
    prix: "À partir de 200$ / émission",
    desc: "Soutenez financièrement ou matériellement une émission et bénéficiez d'une visibilité tout au long de sa diffusion.",
    avantages: [
      "Mention de votre marque à chaque diffusion",
      "Logo sur notre site et réseaux sociaux",
      "Interview ou reportage sur votre activité",
      "Visibilité lors des événements du campus",
    ],
  },
  {
    icon: TrendingUp,
    titre: "Partenariat Stratégique",
    couleur: "from-brand-gold to-yellow-500",
    prix: "Sur devis",
    desc: "Établissez une relation de collaboration durable avec la web radio pour des projets communs et une visibilité maximale.",
    avantages: [
      "Co-production d'émissions thématiques",
      "Présence à tous les événements universitaires",
      "Accès exclusif à notre base d'auditeurs",
      "Plan de communication personnalisé",
    ],
  },
];

const partenaires = [
  { nom: "Université Révérend Kim", type: "Institutionnel", initiales: "URK" },
  { nom: "Ministère de l'Éducation", type: "Gouvernemental", initiales: "MIN" },
  { nom: "Entreprises Locales", type: "Privé", initiales: "ENT" },
  { nom: "ONG & Associations", type: "Société civile", initiales: "ONG" },
  { nom: "Médias Partenaires", type: "Médias", initiales: "MED" },
  { nom: "Bailleurs de Fonds", type: "International", initiales: "INT" },
];

export default function PartenairesPage() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="bg-hero py-24 relative overflow-hidden">
        <div className="absolute -bottom-20 right-10 w-80 h-80 rounded-full bg-brand-gold/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">Collaborer avec nous</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">Partenaires</h1>
          <p className="text-white/70 text-lg max-w-xl">
            Rejoignez notre réseau de partenaires et bénéficiez d&apos;une visibilité unique auprès 
            de la communauté universitaire de l&apos;Université Révérend Kim.
          </p>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: "5 000+", label: "Auditeurs actifs" },
              { value: "24h/24", label: "Diffusion continue" },
              { value: "6", label: "Émissions régulières" },
              { value: "100%", label: "Audience universitaire" },
            ].map(({ value, label }) => (
              <div key={label} className="p-4">
                <p className="text-3xl font-black text-brand-navy mb-1">{value}</p>
                <p className="text-gray-500 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Nos offres</span>
            <h2 className="text-3xl font-bold text-brand-navy mt-2">Formules de partenariat</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">
              Trois axes principaux pour gagner en visibilité — tout est négociable selon vos besoins.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {offres.map((offre) => {
              const Icon = offre.icon;
              return (
                <div key={offre.titre} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden card-hover">
                  <div className={`h-28 bg-gradient-to-br ${offre.couleur} flex items-center justify-between p-6`}>
                    <div>
                      <p className="text-white/70 text-xs uppercase tracking-wider">Offre</p>
                      <h3 className="text-white font-bold text-xl">{offre.titre}</h3>
                    </div>
                    <Icon size={36} className="text-white/30" />
                  </div>
                  <div className="p-6">
                    <p className="text-brand-red font-bold text-lg mb-3">{offre.prix}</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{offre.desc}</p>
                    <ul className="space-y-2.5">
                      {offre.avantages.map((a) => (
                        <li key={a} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <CheckCircle size={15} className="text-green-500 flex-shrink-0 mt-0.5" />
                          {a}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-6 flex items-center justify-center gap-2 w-full bg-gray-900 hover:bg-brand-red text-white font-bold py-3 rounded-xl transition-all text-sm"
                    >
                      Nous contacter <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-gray-500 text-sm mt-8">
            <strong>N.B.</strong> : Tout est négociable en fonction de la catégorie et des moyens du client. 
            Contactez-nous pour un devis personnalisé.
          </p>
        </div>
      </section>

      {/* PARTENAIRES ACTUELS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-brand-red text-sm font-bold uppercase tracking-wider">Ils nous font confiance</span>
            <h2 className="text-3xl font-bold text-brand-navy mt-2">Nos partenaires</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {partenaires.map((p) => (
              <div key={p.nom} className="rounded-2xl border border-gray-100 p-4 text-center card-hover bg-gray-50">
                <div className="w-14 h-14 rounded-xl bg-brand-navy/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-brand-navy font-black text-sm">{p.initiales}</span>
                </div>
                <p className="font-semibold text-brand-navy text-xs leading-tight">{p.nom}</p>
                <p className="text-gray-400 text-xs mt-1">{p.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Building2 size={48} className="text-brand-gold mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Intéressé par un partenariat ?
          </h2>
          <p className="text-white/60 mb-6">
            Contactez notre équipe partenariats pour discuter des modalités et construire 
            ensemble un programme de visibilité adapté à vos besoins.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-red text-white font-bold px-8 py-3 rounded-full hover:bg-brand-red-dark transition-all hover:scale-105"
          >
            Démarrer une collaboration <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
