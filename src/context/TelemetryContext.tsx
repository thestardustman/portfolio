"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { withBasePath } from "@/lib/basePath";

export type ThemeMode = "light" | "dark";

interface TelemetryContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  togglePlay: () => Promise<void>;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  isIgniting: boolean;
  triggerIgnition: () => Promise<void>;
}

const TelemetryContext = createContext<TelemetryContextValue | null>(null);

export function TelemetryProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.2);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isIgniting, setIsIgniting] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ignitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rhine-dossier-theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      } else {
        setTheme("light");
        document.documentElement.dataset.theme = "light";
      }
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("rhine-dossier-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    audioEl.volume = isMuted ? 0 : volume;
    audioEl.muted = isMuted;
  }, [volume, isMuted]);

  const togglePlay = useCallback(async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (!audioEl.paused) {
      audioEl.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audioEl.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const setVolume = useCallback(
    (vol: number) => {
      const clamped = Math.min(1, Math.max(0, vol));
      setVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const triggerIgnition = useCallback(async () => {
    if (ignitionTimeoutRef.current) clearTimeout(ignitionTimeoutRef.current);
    setIsIgniting(true);

    ignitionTimeoutRef.current = setTimeout(() => {
      setIsIgniting(false);
    }, 2500);

    const audioEl = audioRef.current;
    if (audioEl && audioEl.paused) {
      const targetVol = isMuted ? 0 : volume;
      audioEl.volume = Math.min(0.08, targetVol);
      try {
        await audioEl.play();
        setIsPlaying(true);
        let step = 0;
        const fadeTimer = setInterval(() => {
          step += 1;
          if (!audioRef.current || step >= 10) {
            if (audioRef.current) {
              audioRef.current.volume = isMuted ? 0 : volume;
            }
            clearInterval(fadeTimer);
            return;
          }
          audioRef.current.volume = targetVol * (step / 10);
        }, 55);
      } catch {
        // Browser autoplay policy fallback
      }
    }
  }, [isMuted, volume]);

  useEffect(() => {
    return () => {
      if (ignitionTimeoutRef.current) clearTimeout(ignitionTimeoutRef.current);
    };
  }, []);

  return (
    <TelemetryContext.Provider
      value={{
        theme,
        toggleTheme,
        isPlaying,
        volume,
        isMuted,
        currentTime,
        duration,
        togglePlay,
        setVolume,
        toggleMute,
        isIgniting,
        triggerIgnition,
      }}
    >
      <audio
        ref={audioRef}
        src={withBasePath(PROFILE_DATA.audioTrack.path)}
        loop
        preload="metadata"
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
        onCanPlay={(e) => {
          if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      {children}
    </TelemetryContext.Provider>
  );
}

export function useTelemetry() {
  const ctx = useContext(TelemetryContext);
  if (!ctx) {
    throw new Error("useTelemetry must be used inside TelemetryProvider");
  }
  return ctx;
}
