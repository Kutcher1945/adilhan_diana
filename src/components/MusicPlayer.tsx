"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { useLanguage } from "./LanguageProvider";

const FADE_STEP = 0.02;
const FADE_INTERVAL_MS = 150;

export function MusicPlayer() {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Browsers block autoplay, so fade the music in on the visitor's first click.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    let fade: ReturnType<typeof setInterval> | undefined;
    const stopFade = () => clearInterval(fade);

    const handleFirstClick = async (event: MouseEvent) => {
      const isMusicButton = buttonRef.current?.contains(event.target as Node);
      if (isMusicButton || !audio.paused) return;

      audio.volume = 0;
      try {
        await audio.play();
      } catch {
        return; // still blocked; the button remains available
      }
      let volume = 0;
      fade = setInterval(() => {
        volume = Math.min(volume + FADE_STEP, wedding.musicVolume);
        audio.volume = volume;
        if (volume >= wedding.musicVolume) stopFade();
      }, FADE_INTERVAL_MS);
    };

    document.addEventListener("click", handleFirstClick, { once: true });
    audio.addEventListener("pause", stopFade);
    return () => {
      document.removeEventListener("click", handleFirstClick);
      audio.removeEventListener("pause", stopFade);
      stopFade();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    audio.volume = wedding.musicVolume;
    // On failure no "play" event fires, so the button stays in its paused state.
    audio.play().catch(() => {});
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="music-btn"
        aria-label={t.music}
        aria-pressed={isPlaying}
        onClick={toggle}
      >
        {isPlaying ? (
          <span className="music-waves active">
            <span />
            <span />
            <span />
          </span>
        ) : (
          <span className="music-icon">♪</span>
        )}
      </button>
      <audio
        ref={audioRef}
        src={wedding.musicSrc}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </>
  );
}
