"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Radio } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", sujet: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="flex flex-col">
      {/* HERO */}
      <section className="bg-hero py-24 relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-60 h-60 rounded-full bg-brand-red/10 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-brand-gold text-sm font-bold uppercase tracking-wider">Nous écrire</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-4">Contact</h1>
          <p className="text-white/70 text-lg max-w-xl">
            Une question, une proposition d&apos;émission, un partenariat ? 
            Nous sommes à votre écoute.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Infos */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-brand-navy mb-2">Retrouvez-nous</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  L&apos;équipe de la web radio U.R. Kim est disponible pour toute demande 
                  de collaboration, partenariat ou candidature.
                </p>
              </div>

              {[
                { icon: MapPin, label: "Adresse", value: "Campus Université Révérend Kim, Bâtiment Médias" },
                { icon: Mail, label: "Email", value: "radio@urkm.edu" },
                { icon: Phone, label: "Téléphone", value: "+00 000 000 000" },
                { icon: Radio, label: "Diffusion", value: "24h/24 — 7j/7 en ligne" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-brand-red" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
                    <p className="text-brand-navy font-medium text-sm">{value}</p>
                  </div>
                </div>
              ))}

              {/* Sujets fréquents */}
              <div className="p-5 rounded-2xl bg-brand-navy text-white">
                <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-brand-gold">Sujets fréquents</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  {[
                    "Proposer une émission ou un sujet",
                    "Devenir partenaire ou sponsor",
                    "Rejoindre l'équipe",
                    "Signaler un problème technique",
                    "Demande de couverture médiatique",
                  ].map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 rounded-3xl bg-green-50 border border-green-200">
                  <CheckCircle size={60} className="text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-brand-navy mb-2">Message envoyé !</h3>
                  <p className="text-gray-600 mb-6">
                    Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ nom: "", email: "", sujet: "", message: "" }); }}
                    className="bg-brand-red text-white font-bold px-6 py-2.5 rounded-full hover:bg-brand-red-dark transition-all"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 p-8 rounded-3xl bg-gray-50 border border-gray-100">
                  <h2 className="text-xl font-bold text-brand-navy mb-2">Envoyer un message</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Votre nom *</label>
                      <input
                        type="text" required
                        value={form.nom}
                        onChange={(e) => setForm({ ...form, nom: e.target.value })}
                        placeholder="Nom & Prénom"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Adresse email *</label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sujet *</label>
                    <select
                      required
                      value={form.sujet}
                      onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red bg-white text-gray-700"
                    >
                      <option value="">Choisir un sujet...</option>
                      <option>Proposition d'émission</option>
                      <option>Partenariat / Sponsoring</option>
                      <option>Candidature équipe</option>
                      <option>Problème technique</option>
                      <option>Couverture médiatique</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                    <textarea
                      required rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Décrivez votre demande en détail..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red/30 focus:border-brand-red bg-white resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3.5 rounded-xl transition-all hover:scale-[1.01]"
                  >
                    <Send size={16} /> Envoyer le message
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    Les champs marqués * sont obligatoires. Nous répondons sous 48h.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
