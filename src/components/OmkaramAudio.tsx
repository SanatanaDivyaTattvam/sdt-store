'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { assetPath } from '@/lib/assets';
import { useLanguage } from '@/context/LanguageContext';
import { useStoreConfig } from '@/context/StoreConfigContext';

const STORAGE_KEY_OMKARAM = 'sdt_omkaram_muted';
const STORAGE_KEY_GHATO = 'sdt_ghatotkacha_muted';
const BGM_VOLUME = 0.6; // 60% volume

export function OmkaramAudio() {
  const { mode } = useLanguage();
  const { isFoodsOnly } = useStoreConfig();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const storageKey = isFoodsOnly ? STORAGE_KEY_GHATO : STORAGE_KEY_OMKARAM;
  const audioSrc = assetPath(isFoodsOnly ? '/audio/ghatotkacha.mp3' : '/audio/omkaram.mp3');

  // Restore saved preference and switch/start playback immediately at 60% volume when mode changes
  useEffect(() => {
    let savedMuted = false;
    try {
      savedMuted = localStorage.getItem(storageKey) === 'true';
    } catch {
      // ignore storage errors
    }
    setIsMuted(savedMuted);

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = BGM_VOLUME;
    audio.muted = savedMuted;
    audio.load();

    if (savedMuted) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    let cleanedUp = false;
    const tryPlay = () => {
      if (cleanedUp || audio.muted) return;
      audio.volume = BGM_VOLUME;
      audio
        .play()
        .then(() => {
          if (!cleanedUp) {
            setIsPlaying(true);
            detach();
          }
        })
        .catch(() => {
          if (!cleanedUp) setIsPlaying(false);
        });
    };

    const events = ['pointerdown', 'touchstart', 'mousedown', 'click', 'keydown'] as const;
    const detach = () => {
      events.forEach((ev) => window.removeEventListener(ev, tryPlay));
    };

    tryPlay();
    events.forEach((ev) => window.addEventListener(ev, tryPlay, { passive: true }));

    return () => {
      cleanedUp = true;
      detach();
    };
  }, [storageKey, audioSrc]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      localStorage.setItem(storageKey, String(nextMuted));
    } catch {
      // ignore storage errors
    }

    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = BGM_VOLUME;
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

  const label = isFoodsOnly
    ? isMuted
      ? mode === 'te'
        ? 'ఘటోత్కచ ఆన్'
        : 'Turn on Ghatotkacha'
      : mode === 'te'
        ? 'ఘటోత్కచ ఆఫ్'
        : 'Turn off Ghatotkacha'
    : isMuted
      ? mode === 'te'
        ? 'ఓంకారం ఆన్'
        : 'Turn on OMKARAM'
      : mode === 'te'
        ? 'ఓంకారం ఆఫ్'
        : 'Turn off OMKARAM';

  const titleText = isFoodsOnly
    ? isMuted
      ? 'Speaker Off — Click to Turn on Ghatotkacha (60%)'
      : 'Speaker On — Click to Turn off Ghatotkacha'
    : isMuted
      ? 'Speaker Off — Click to Turn on OMKARAM (60%)'
      : 'Speaker On — Click to Turn off OMKARAM';

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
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
        className={`fixed bottom-[76px] lg:bottom-5 left-3 sm:left-4 z-30 inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border-2 shadow-xl transition-all cursor-pointer hover:scale-105 ${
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
