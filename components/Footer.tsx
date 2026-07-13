import Link from "next/link";
import Image from "next/image";
import { Radio, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy-dark text-white border-t border-white/10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold/60">
                <Image src="/logo.jpeg" alt="U.R. Kim" fill className="object-cover" />
              </div>
              <div>
                <p className="font-bold text-base">U.R. Kim Web Radio</p>
                <p className="text-brand-gold text-xs">La voix de l'université</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              La web radio officielle de l&apos;Université Révérend Kim, votre source d&apos;information,
              de culture et d&apos;expression universitaire.
            </p>
            <div className="flex gap-3 mt-4">
              {[
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-red flex items-center justify-center transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-brand-gold text-sm uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Accueil", href: "/" },
                { label: "À propos", href: "/a-propos" },
                { label: "Émissions", href: "/emissions" },
                { label: "Podcasts", href: "/podcasts" },
                { label: "Actualités", href: "/actualites" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/60 hover:text-brand-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Émissions */}
          <div>
            <h3 className="font-semibold text-brand-gold text-sm uppercase tracking-wider mb-4">Émissions</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Matinale Universitaire",
                "Journal du Savoir",
                "Campus Actus",
                "Débats & Cultures",
                "Science & Avenir",
                "Musique & Détente",
              ].map((e) => (
                <li key={e}>
                  <Link href="/emissions" className="text-white/60 hover:text-brand-gold transition-colors">
                    {e}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-brand-gold text-sm uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-white/60">
                <MapPin size={14} className="text-brand-red mt-0.5 flex-shrink-0" />
                <span>Université Révérend Kim, Campus principal</span>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Mail size={14} className="text-brand-red flex-shrink-0" />
                <a href="mailto:radio@urkm.edu" className="hover:text-brand-gold transition-colors">
                  radio@urkm.edu
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Phone size={14} className="text-brand-red flex-shrink-0" />
                <span>+00 000 000 000</span>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Radio size={14} className="text-brand-red flex-shrink-0" />
                <span>Diffusion 24h/24 en ligne</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Université Révérend Kim Web Radio. Tous droits réservés.</p>
          <p>Animée par <span className="text-brand-gold">Miriam & Bless</span></p>
        </div>
      </div>
    </footer>
  );
}
