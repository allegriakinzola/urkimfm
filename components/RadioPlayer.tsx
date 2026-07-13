"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Radio, ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const STREAM_URL = ""; // À remplir avec l'URL du flux audio

export default function RadioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentShow = {
    title: "Matinale Universitaire",
    host: "Miriam & Bless",
    genre: "Information",
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v / 100;
  };

  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 z-50 transition-all duration-300",
      "bg-brand-navy-dark/98 backdrop-blur-xl border-t border-white/10 shadow-2xl"
    )}>
      {/* Compact bar always visible */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Station info */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-brand-red/20 border-2 border-brand-red flex items-center justify-center">
                <Radio size={16} className="text-brand-red" />
              </div>
              {isPlaying && (
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-brand-navy-dark live-dot" />
              )}
            </div>
            <div className="min-w-0 hidden sm:block">
              <p className="text-white text-sm font-semibold truncate">{currentShow.title}</p>
              <p className="text-white/50 text-xs truncate">{currentShow.host} • {currentShow.genre}</p>
            </div>
          </div>

          {/* Equalizer (visible when playing) */}
          {isPlaying && (
            <div className="hidden md:flex items-end gap-0.5 h-6">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-brand-red rounded-full eq-bar"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Volume */}
            <div className="hidden sm:flex items-center gap-2">
              <button onClick={toggleMute} className="text-white/70 hover:text-white transition-colors">
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                onChange={handleVolume}
                className="w-20 h-1 accent-brand-red cursor-pointer"
              />
            </div>

            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center transition-all hover:scale-110 flex-shrink-0"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
            </button>

            {/* Live badge */}
            <div className="flex items-center gap-1.5 bg-brand-red/20 border border-brand-red/40 px-2 py-1 rounded-full">
              <span className={cn("w-1.5 h-1.5 rounded-full bg-brand-red", isPlaying && "live-dot")} />
              <span className="text-brand-red text-xs font-bold">LIVE</span>
            </div>

            {/* Expand toggle */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-white/50 hover:text-white transition-colors hidden sm:block"
            >
              {isExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
            </button>
          </div>
        </div>

        {/* Expanded panel */}
        {isExpanded && (
          <div className="pb-4 border-t border-white/10 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Émission en cours</p>
              <p className="text-white font-medium">{currentShow.title}</p>
              <p className="text-white/60">Présenté par {currentShow.host}</p>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Station</p>
              <p className="text-white font-medium">U.R. Kim Web Radio</p>
              <p className="text-white/60">Université Révérend Kim</p>
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Prochaine émission</p>
              <p className="text-white font-medium">Journal Universitaire</p>
              <p className="text-white/60">14h00 • Info & Actus</p>
            </div>
          </div>
        )}
      </div>

      {STREAM_URL && (
        <audio ref={audioRef} src={STREAM_URL} preload="none" />
      )}
    </div>
  );
}
