'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { assetPath } from '@/lib/assets';
import { TholuSceneSvg, type TholuSceneKey } from './tholu-scenes/TholuSceneRegistry';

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
  const [inView, setInView] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`tholu-theater ${compact ? 'min-h-[148px] sm:min-h-[168px]' : 'min-h-[175px] sm:min-h-[205px]'} ${
        inView ? '' : 'tholu-paused'
      }`}
    >
      {/* Backlit Oil-Lamp Glow */}
      <div className="tholu-backlight" />

      {/* Crimson Stage Side Curtains */}
      <div className="tholu-curtain-left hidden sm:block" />
      <div className="tholu-curtain-right hidden sm:block" />

      {/* Top Mango-Leaf Marigold Toranam & Swaying Brass Bells */}
      <svg
        viewBox="0 0 960 34"
        className="absolute top-0 inset-x-0 w-full h-7 z-20 pointer-events-none"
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

      {/* Bespoke Animated Puppet Scene (Real Puppet Video-to-WebP with SVG Fallback) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {!imgFailed ? (
          <img
            src={assetPath(`/images/puppets/${scene}.webp`)}
            alt={titleEn}
            className="w-full h-full object-cover opacity-90"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <TholuSceneSvg scene={scene} />
        )}
      </div>

      {/* Crisp High-Contrast Bilingual Cartouche */}
      <div className="relative z-30 flex items-center justify-center px-4 sm:px-10 py-6 sm:py-8">
        <div className="w-full max-w-2xl rounded-2xl bg-[#24110A]/82 backdrop-blur-sm border-2 border-[#F7C948] px-4 sm:px-6 py-3.5 sm:py-4 text-center shadow-2xl space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#9E0000] border border-[#F7C948] text-[#F7C948] text-[11px] font-bold">
            {pick(badgeTe, badgeEn)}
          </span>

          <h2 className="text-lg sm:text-2xl font-bold text-[#FFF3D6] leading-snug">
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

          {ctaHref && (
            <div className="pt-1">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F7C948] hover:bg-[#F4A21D] text-[#24110A] text-xs font-extrabold transition-colors"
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
