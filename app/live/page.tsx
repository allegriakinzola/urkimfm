"use client";
import { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Radio, Users, Clock, Share2 } from "lucide-react";

const programme = [
  { time: "07h00", titre: "Matinale Universitaire", host: "Miriam", actuel: false },
  { time: "10h30", titre: "Journal du Savoir", host: "Bless", actuel: false },
  { time: "12h00", titre: "Campus Actus", host: "Miriam & Bless", actuel: true },
  { time: "15h00", titre: "Débats & Cultures", host: "Équipe", actuel: false },
  { time: "17h00", titre: "Science & Avenir", host: "Bless", actuel: false },
  { time: "20h00", titre: "Musique & Détente", host: "Miriam", actuel: false },
];

export default function LivePage() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-brand-navy-dark">
      {/* HERO LIVE */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-hero opacity-80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-96 h-96 rounded-full border border-brand-red/20 ${playing ? "animate-pulse-slow" : ""}`} />
          <div className={`absolute w-72 h-72 rounded-full border border-brand-red/30 ${playing ? "animate-pulse-slow" : ""}`} style={{ animationDelay: "0.5s" }} />
          <div className={`absolute w-48 h-48 rounded-full border border-brand-red/40 ${playing ? "animate-pulse-slow" : ""}`} style={{ animationDelay: "1s" }} />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          {/* LIVE badge */}
          <div className="inline-flex items-center gap-2 bg-brand-red/30 border border-brand-red/50 px-5 py-2 rounded-full mb-8">
            <span className={`w-2.5 h-2.5 rounded-full bg-brand-red ${playing ? "live-dot" : ""} inline-block`} />
            <span className="text-white font-black tracking-widest text-sm">EN DIRECT</span>
            <span className="text-white/50 text-xs">• U.R. Kim Web Radio</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">Campus Actus</h1>
          <p className="text-white/60 text-lg mb-2">Présenté par <span className="text-brand-gold font-semibold">Miriam & Bless</span></p>
          <p className="text-white/40 text-sm mb-10 flex items-center justify-center gap-1.5">
            <Clock size={13} /> 12h00 – 13h00
          </p>

          {/* Player */}
          <div className="glass rounded-3xl p-8 max-w-md mx-auto">
            {/* Waveform visual */}
            <div className="flex items-center justify-center gap-1 h-12 mb-6">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full transition-all duration-300 ${playing ? "bg-brand-red eq-bar" : "bg-white/20"}`}
                  style={{
                    height: playing ? undefined : `${Math.random() * 20 + 8}px`,
                    animationDelay: `${(i % 5) * 0.15}s`,
                  }}
                />
              ))}
            </div>

            {/* Play button */}
            <button
              onClick={() => setPlaying(!playing)}
              className="w-20 h-20 rounded-full bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center mx-auto mb-6 transition-all hover:scale-110 shadow-xl shadow-brand-red/40"
            >
              {playing ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
            </button>

            {/* Volume */}
            <div className="flex items-center gap-3">
              <button onClick={() => setMuted(!muted)} className="text-white/60 hover:text-white transition-colors">
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                type="range" min={0} max={100} value={muted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 h-1.5 accent-brand-red cursor-pointer"
              />
              <span className="text-white/40 text-xs w-8 text-right">{muted ? "0" : volume}%</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="flex items-center gap-1.5 text-white/50 text-sm justify-center">
                <Users size={14} className="text-brand-red" />
                <span className="text-white font-bold">1 247</span>
              </div>
              <p className="text-white/30 text-xs mt-0.5">Auditeurs en ligne</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <div className="flex items-center gap-1.5 text-white/50 text-sm justify-center">
                <Radio size={14} className="text-brand-gold" />
                <span className="text-white font-bold">24h/7j</span>
              </div>
              <p className="text-white/30 text-xs mt-0.5">Diffusion continue</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <button className="text-center group">
              <div className="flex items-center gap-1.5 text-white/50 text-sm justify-center group-hover:text-white transition-colors">
                <Share2 size={14} className="text-brand-gold group-hover:text-white transition-colors" />
                <span className="text-white font-bold">Partager</span>
              </div>
              <p className="text-white/30 text-xs mt-0.5">Ce flux</p>
            </button>
          </div>
        </div>
      </section>

      {/* PROGRAMME DU JOUR */}
      <section className="py-12 bg-brand-navy flex-1">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Clock size={18} className="text-brand-gold" />
            Programme du jour
          </h2>
          <div className="space-y-2">
            {programme.map((p) => (
              <div
                key={p.titre}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                  p.actuel
                    ? "bg-brand-red/20 border border-brand-red/40"
                    : "bg-white/5 border border-white/5 hover:bg-white/10"
                }`}
              >
                <div className="w-16 text-center flex-shrink-0">
                  <span className={`text-sm font-bold ${p.actuel ? "text-brand-red" : "text-white/40"}`}>{p.time}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm truncate ${p.actuel ? "text-white" : "text-white/70"}`}>{p.titre}</p>
                  <p className="text-white/40 text-xs">{p.host}</p>
                </div>
                {p.actuel && (
                  <div className="flex items-center gap-1.5 bg-brand-red/30 border border-brand-red/50 px-2 py-1 rounded-full flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red live-dot inline-block" />
                    <span className="text-brand-red text-xs font-bold">EN COURS</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
