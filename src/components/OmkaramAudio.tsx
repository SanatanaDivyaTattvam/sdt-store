'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { useLanguage } from '@/context/LanguageContext';

const STORAGE_KEY = 'sdt_omkaram_muted';
const OMKARAM_VOLUME = 0.6; // 60% volume

export function OmkaramAudio() {
  const { mode } = useLanguage();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Restore saved preference
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        setIsMuted(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Attempt playback at 60% volume and unlock on first user interaction if browser blocks autoplay
  useEffect(() => {
    if (!mounted) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = OMKARAM_VOLUME;
    audio.muted = isMuted;

    if (isMuted) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    let cleanedUp = false;
    const tryPlay = () => {
      if (cleanedUp || isMuted) return;
      audio.volume = OMKARAM_VOLUME;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          if (!cleanedUp) setIsPlaying(true);
        })
        .catch(() => {
          if (!cleanedUp) setIsPlaying(false);
        });
    };

    tryPlay();

    const unlock = () => {
      tryPlay();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });

    return () => {
      cleanedUp = true;
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [mounted, isMuted]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      localStorage.setItem(STORAGE_KEY, String(nextMuted));
    } catch {
      // ignore storage errors
    }

    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = OMKARAM_VOLUME;
    if (nextMuted) {
      audio.muted = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.muted = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const label = isMuted
    ? mode === 'te'
      ? 'ఓంకారం ఆన్'
      : 'Turn on OMKARAM'
    : mode === 'te'
      ? 'ఓంకారం ఆఫ్'
      : 'Turn off OMKARAM';

  const titleText = isMuted
    ? 'Speaker Off — Click to Turn on OMKARAM (60%)'
    : 'Speaker On — Click to Turn off OMKARAM';

  return (
    <>
      <audio
        ref={audioRef}
        src={assetPath('/audio/omkaram.mp3')}
        loop
        preload="auto"
        playsInline
      />

      <button
        type="button"
        onClick={toggleMute}
        title={titleText}
        aria-label={titleText}
        aria-pressed={!isMuted}
        className={`fixed bottom-20 lg:bottom-6 left-3 sm:left-4 z-30 inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border-2 shadow-xl transition-all cursor-pointer hover:scale-105 ${
          isMuted
            ? 'bg-[#2B1810]/95 hover:bg-[#3D1409] text-[#F5D7A1] border-[#B8862D]'
            : 'bg-[#6E1818] hover:bg-[#9E0000] text-[#FFFDF8] border-[#F7C948]'
        }`}
      >
        <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#F7C948]/20 border border-[#F7C948]/60 shrink-0">
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-[#F5D7A1]" />
          ) : (
            <Volume2 className={`w-3.5 h-3.5 text-[#F7C948] ${isPlaying ? 'animate-pulse' : ''}`} />
          )}
        </span>
        <span className="text-[11px] sm:text-xs font-bold tracking-wide whitespace-nowrap">
          {label}
        </span>
      </button>
    </>
  );
}
