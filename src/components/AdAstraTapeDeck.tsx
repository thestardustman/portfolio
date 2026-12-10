"use client";

import React from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useTelemetry } from "@/context/TelemetryContext";

function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/**
 * Minimal Dieter Rams / Braun-inspired charcoal hardware audio bar.
 * #1A1B1E matte housing, #F0EFEA ink, #E65525 Play/Pause actuator, #32A89C live LED dot.
 */
export function AdAstraTapeDeck() {
  const {
    isPlaying,
    volume,
    isMuted,
    currentTime,
    duration,
    togglePlay,
    setVolume,
    toggleMute,
  } = useTelemetry();

  return (
    <aside
      aria-label="Ad Astra Audio Bar"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-40 h-10 bg-[#1A1B1E] text-[#F0EFEA] border border-[#343740] px-2.5 sm:px-3 inline-flex items-center justify-between sm:justify-start gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => void togglePlay()}
          aria-label={isPlaying ? "Pause Ad Astra" : "Play Ad Astra"}
          className="w-6 h-6 flex items-center justify-center bg-[#E65525] text-[#F0EFEA] hover:bg-[#cf491d] transition-colors cursor-pointer shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-3 h-3" />
          ) : (
            <Play className="w-3 h-3" />
          )}
        </button>

        {/* Subtle 6px machined status LED dot (Aerospace Teal when transmitting) */}
        <span
          aria-hidden="true"
          className={`status-led inline-block w-1.5 h-1.5 shrink-0 transition-colors ${
            isPlaying ? "bg-[#32A89C]" : "bg-[#4A4D55]"
          }`}
        />

        <span className="text-[12px] font-medium text-[#F0EFEA] whitespace-nowrap shrink-0">
          {PROFILE_DATA.audioTrack.title}
        </span>

        <span className="font-mono text-[11px] text-[#9A9CA3] tabular-nums shrink-0">
          {formatTimecode(currentTime)}
          <span className="hidden sm:inline"> / {formatTimecode(duration)}</span>
        </span>
      </div>

      {/* Hairline Volume Control */}
      <div className="flex items-center gap-2 shrink-0 pl-2.5 border-l border-[#2F3238]">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          className="text-[#9A9CA3] hover:text-[#F0EFEA] transition-colors cursor-pointer"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label="Audio output volume"
          className="braun-slider-charcoal w-12 sm:w-20"
        />
      </div>
    </aside>
  );
}
