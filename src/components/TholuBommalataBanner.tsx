'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { assetPath } from '@/lib/assets';
import { TholuSceneSvg, type TholuSceneKey } from './tholu-scenes/TholuSceneRegistry';
import { GhatotkachaFeastScene } from './tholu-scenes/GhatotkachaFeastScene';

export interface TholuBommalataBannerProps {
  scene: TholuSceneKey;
  badgeTe: string;
  badgeEn: string;
  titleTe: string;
  titleEn: string;
  descTe: string;
  descEn: string;
  ctaHref?: string;
  ctaTe?: string;
  ctaEn?: string;
  compact?: boolean;
}

export function TholuBommalataBanner({
  scene,
  badgeTe,
  badgeEn,
  titleTe,
  titleEn,
  descTe,
  descEn,
  ctaHref,
  ctaTe = 'అన్నీ చూడండి',
  ctaEn = 'View All',
  compact = false,
}: TholuBommalataBannerProps) {
  const { mode, pick } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`tholu-theater flex flex-col ${inView ? '' : 'tholu-paused'}`}
    >
      {/* Unobstructed Animated Puppet Stage */}
      <div
        className={`relative w-full overflow-hidden ${
          compact
            ? 'h-[180px] sm:h-[240px] md:h-[280px]'
            : 'h-[230px] sm:h-[330px] md:h-[410px]'
        }`}
      >
        {/* Backlit Oil-Lamp Glow */}
        <div className="tholu-backlight" />

        {/* Top Mango-Leaf Marigold Toranam & Swaying Brass Bells */}
        <svg
          viewBox="0 0 960 34"
          className="absolute top-0 inset-x-0 w-full h-6 sm:h-7 z-20 pointer-events-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0 H960 V10 Q480 26 0 10 Z" fill="#2A8C4A" stroke="#24110A" strokeWidth="1.2" />
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 30 + i * 60;
            return (
              <g key={i}>
                <circle cx={x} cy={13} r="6.5" fill="#F4A21D" stroke="#24110A" strokeWidth="1" />
                {i % 3 === 1 && (
                  <path
                    d={`M${x - 4} 18 L${x + 4} 18 L${x + 6} 27 H${x - 6} Z`}
                    fill="#F7C948"
                    stroke="#24110A"
                    strokeWidth="1"
                    className="tholu-bell"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Bespoke 8s/60fps Animated Puppet Scene */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {scene === 'ghatotkacha-feast' ? (
            <GhatotkachaFeastScene />
          ) : !videoFailed ? (
            <video
              ref={videoRef}
              src={assetPath(`/videos/puppets/${scene}.mp4`)}
              aria-label={titleEn}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover object-[50%_22%]"
              onError={() => setVideoFailed(true)}
            />
          ) : (
            <TholuSceneSvg scene={scene} />
          )}
        </div>

        {/* Left-Anchored Cartouche on Desktop for Ghatotkacha Feast (Never Blocks Puppet or Flying Snacks) */}
        {scene === 'ghatotkacha-feast' && (
          <div className="hidden md:flex absolute inset-y-0 left-0 z-30 items-center pl-6 pr-4 w-[44%] pointer-events-auto">
            <div className="rounded-2xl bg-[#24110A]/90 backdrop-blur-sm border-2 border-[#F7C948] p-5 shadow-2xl space-y-2.5">
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#9E0000] border border-[#F7C948] text-[#F7C948] text-[11px] font-bold">
                {pick(badgeTe, badgeEn)}
              </span>
              <h2 className="text-xl lg:text-2xl font-bold text-[#FFF3D6] leading-snug">
                {mode === 'te' ? (
                  <span className="font-display-te">{titleTe}</span>
                ) : mode === 'en' ? (
                  <span className="font-display-en">{titleEn}</span>
                ) : (
                  <span className="font-te">
                    {titleTe} • {titleEn}
                  </span>
                )}
              </h2>
              <p className="text-xs lg:text-sm text-[#F5D7A1] font-te leading-relaxed">
                {pick(descTe, descEn)}
              </p>
              {ctaHref && (
                <div className="pt-1">
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7C948] hover:bg-[#F4A21D] text-[#24110A] text-xs font-extrabold transition-colors shadow-md"
                  >
                    <span>{pick(ctaTe, ctaEn)} →</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Sleek Bottom-Docked Bilingual Cartouche (Hidden on md+ for ghatotkacha-feast since left-docked above) */}
      <div
        className={`relative z-30 border-t-2 border-[#F7C948] bg-gradient-to-r from-[#24110A] via-[#3A190E] to-[#24110A] px-4 sm:px-6 py-3 sm:py-3.5 ${
          scene === 'ghatotkacha-feast' ? 'md:hidden' : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="space-y-1 text-center sm:text-left">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#9E0000] border border-[#F7C948] text-[#F7C948] text-[11px] font-bold">
              {pick(badgeTe, badgeEn)}
            </span>

            <h2 className="text-base sm:text-xl font-bold text-[#FFF3D6] leading-snug">
              {mode === 'te' ? (
                <span className="font-display-te">{titleTe}</span>
              ) : mode === 'en' ? (
                <span className="font-display-en">{titleEn}</span>
              ) : (
                <span className="font-te">{titleTe} • {titleEn}</span>
              )}
            </h2>

            <p className="text-xs sm:text-sm text-[#F5D7A1] font-te leading-relaxed">
              {pick(descTe, descEn)}
            </p>
          </div>

          {ctaHref && (
            <div className="shrink-0 flex justify-center sm:justify-end">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F7C948] hover:bg-[#F4A21D] text-[#24110A] text-xs font-extrabold transition-colors shadow-md"
              >
                <span>{pick(ctaTe, ctaEn)} →</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
