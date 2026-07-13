"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, RotateCw } from "lucide-react";

interface AudioPlayerProps {
  src?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

function formatTime(s: number): string {
  if (!isFinite(s) || isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function AudioPlayer({
  src = "/podcast.mp3",
  title = "Podcast U.R. Kim Radio",
  subtitle = "Université Révérend Kim",
  compact = false,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("loadedmetadata", onDurationChange);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("canplay", onCanPlay);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("loadedmetadata", onDurationChange);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("canplay", onCanPlay);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !isFinite(duration)) return;
    const newTime = (Number(e.target.value) / 100) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (audioRef.current) {
      audioRef.current.volume = v / 100;
      setIsMuted(v === 0);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) {
      audio.volume = volume / 100;
      audio.muted = false;
      setIsMuted(false);
    } else {
      audio.muted = true;
      setIsMuted(true);
    }
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(duration, audio.currentTime + seconds));
  };

  if (compact) {
    return (
      <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3">
        <audio ref={audioRef} src={src} preload="metadata" />
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center flex-shrink-0 transition-all hover:scale-105"
        >
          {isLoading ? (
            <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause size={14} />
          ) : (
            <Play size={14} className="ml-0.5" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-brand-navy text-xs font-semibold truncate">{title}</p>
          <div className="flex items-center gap-2 mt-1">
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={handleSeek}
              className="flex-1 h-1 accent-brand-red cursor-pointer"
            />
            <span className="text-gray-400 text-xs flex-shrink-0 tabular-nums">
              {formatTime(currentTime)}{duration > 0 && ` / ${formatTime(duration)}`}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-brand-navy to-brand-navy-dark rounded-3xl p-6 shadow-2xl">
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* Title */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1">
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-0.5 bg-brand-red rounded-full eq-bar" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}
          <span className="text-brand-gold text-xs font-bold uppercase tracking-wider">
            {isPlaying ? "En lecture" : "Podcast"}
          </span>
        </div>
        <h3 className="text-white font-bold text-lg leading-tight">{title}</h3>
        <p className="text-white/50 text-sm">{subtitle}</p>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={handleSeek}
          className="w-full h-1.5 accent-brand-red cursor-pointer rounded-full"
          style={{
            background: `linear-gradient(to right, #C41E3A ${progress}%, rgba(255,255,255,0.15) ${progress}%)`,
          }}
        />
        <div className="flex justify-between mt-1.5">
          <span className="text-white/40 text-xs tabular-nums">{formatTime(currentTime)}</span>
          <span className="text-white/40 text-xs tabular-nums">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        {/* Skip back */}
        <button
          onClick={() => skip(-15)}
          className="text-white/50 hover:text-white transition-colors flex flex-col items-center gap-0.5"
          title="Reculer 15s"
        >
          <RotateCcw size={18} />
          <span className="text-xs text-white/40">15</span>
        </button>

        {/* Play / Pause */}
        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-brand-red hover:bg-brand-red-dark text-white flex items-center justify-center transition-all hover:scale-110 shadow-xl shadow-brand-red/30"
        >
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause size={22} />
          ) : (
            <Play size={22} className="ml-1" />
          )}
        </button>

        {/* Skip forward */}
        <button
          onClick={() => skip(15)}
          className="text-white/50 hover:text-white transition-colors flex flex-col items-center gap-0.5"
          title="Avancer 15s"
        >
          <RotateCw size={18} />
          <span className="text-xs text-white/40">15</span>
        </button>
      </div>

      {/* Volume */}
      <div className="flex items-center gap-3 mt-5 pt-5 border-t border-white/10">
        <button onClick={toggleMute} className="text-white/50 hover:text-white transition-colors flex-shrink-0">
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          value={isMuted ? 0 : volume}
          onChange={handleVolume}
          className="flex-1 h-1 accent-brand-red cursor-pointer"
        />
        <span className="text-white/40 text-xs w-8 text-right tabular-nums">{isMuted ? 0 : volume}%</span>
      </div>
    </div>
  );
}
