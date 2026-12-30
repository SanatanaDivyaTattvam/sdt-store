'use client';

import React, { useState } from 'react';
import { PRODUCTS, type CategorySlug } from '@/data/products';
import { assetPath } from '@/lib/assets';
import { useStore } from '@/context/StoreContext';

export function LotusKalashEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#2B1810" stroke="#B8862D" strokeWidth="2" />
      <circle cx="32" cy="32" r="26" stroke="#D4911E" strokeWidth="0.75" strokeDasharray="2 2" />
      {/* Sacred Flame / Jyoti */}
      <path
        d="M32 10C32 10 38 17 38 22C38 25.3 35.3 28 32 28C28.7 28 26 25.3 26 22C26 17 32 10 32 10Z"
        fill="#FFD56B"
        stroke="#D4911E"
        strokeWidth="1.2"
      />
      <path
        d="M32 14.5C32 14.5 35 18.5 35 21.5C35 23.2 33.6 24.5 32 24.5C30.4 24.5 29 23.2 29 21.5C29 18.5 32 14.5 32 14.5Z"
        fill="#FFF5D6"
      />
      {/* Mango Leaves */}
      <path d="M24 29C20 26 18 22 21 20C24 22 26 26 27 29" fill="#2D5A36" stroke="#B8862D" strokeWidth="0.8" />
      <path d="M40 29C44 26 46 22 43 20C40 22 38 26 37 29" fill="#2D5A36" stroke="#B8862D" strokeWidth="0.8" />
      {/* Kalash Pot */}
      <path
        d="M23 30H41L39 34C42 36 43 41 40 46C38 49 35 50 32 50C29 50 26 49 24 46C21 41 22 36 25 34L23 30Z"
        fill="url(#sdtBrassGrad)"
        stroke="#FCE8B2"
        strokeWidth="1"
      />
      {/* Lotus Base */}
      <path
        d="M18 52C22 49 27 50 32 53C37 50 42 49 46 52C41 55 36 55 32 55C28 55 23 55 18 52Z"
        fill="#B8862D"
      />
      <defs>
        <linearGradient id="sdtBrassGrad" x1="22" y1="30" x2="42" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0C76E" />
          <stop offset="0.5" stopColor="#B8862D" />
          <stop offset="1" stopColor="#7C5314" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function PadmaCornerFiligree({ position = 'tl' }: { position?: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rotateMap = {
    tl: 'rotate(0)',
    tr: 'rotate(90)',
    br: 'rotate(180)',
    bl: 'rotate(270)',
  };
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className="w-5 h-5 text-[#B8862D]/70 pointer-events-none"
      style={{ transform: rotateMap[position] }}
      aria-hidden="true"
    >
      <path d="M2 2H18M2 2V18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 6C10 6 12 8 12 12C8 12 6 10 6 6Z" fill="currentColor" fillOpacity="0.35" />
      <circle cx="5" cy="5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function BrassRivetCorners() {
  return (
    <>
      <span className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F4D078] to-[#8C5E14] border border-[#5A3A08]/40 shadow-sm pointer-events-none" />
      <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F4D078] to-[#8C5E14] border border-[#5A3A08]/40 shadow-sm pointer-events-none" />
      <span className="absolute bottom-2 left-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F4D078] to-[#8C5E14] border border-[#5A3A08]/40 shadow-sm pointer-events-none" />
      <span className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F4D078] to-[#8C5E14] border border-[#5A3A08]/40 shadow-sm pointer-events-none" />
    </>
  );
}

export function LotusDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 my-2">
      <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#B8862D]" />
      <svg viewBox="0 0 36 20" className="w-8 h-4 text-[#B8862D]" fill="currentColor" aria-hidden="true">
        <path d="M18 2C20 7 22 11 18 16C14 11 16 7 18 2Z" />
        <path d="M18 16C13 14 9 10 8 6C12 8 15 11 18 16Z" opacity="0.7" />
        <path d="M18 16C23 14 27 10 28 6C24 8 21 11 18 16Z" opacity="0.7" />
      </svg>
      {label && <span className="text-xs tracking-[0.2em] uppercase text-[#B8862D] font-semibold">{label}</span>}
      <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#B8862D]" />
    </div>
  );
}

/**
 * Museum-grade devotional SVG artwork for every product category & item.
 * Guarantees crisp rendering on parchment with warm diya-lamp radial glow and zero broken 404 images.
 */
export function ProductArtwork({
  category,
  slug,
  image,
  alt,
  className = 'w-full h-full',
}: {
  category: CategorySlug;
  slug: string;
  image?: string;
  alt?: string;
  className?: string;
}) {
  const { imageOverrides } = useStore();
  const [imgError, setImgError] = useState(false);
  const matchedProduct = PRODUCTS.find((p) => p.slug === slug);
  const overrideUrl = matchedProduct ? imageOverrides[matchedProduct.id] : undefined;
  const imgSrc = overrideUrl || assetPath(image || `/images/products/${slug}.jpg`);

  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-[#F7ECDA] sdt-3d-photo-frame ${className}`}>
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="absolute w-[115%] h-[115%] text-[#B8862D]/20 animate-sdt-mandala pointer-events-none"
        fill="none"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="0.9" />
      </svg>

      {imgError ? (
        <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
          <LotusKalashEmblem className="w-16 h-16" />
          <span className="text-[10px] font-bold text-[#6E1818] mt-1 line-clamp-1">{alt || slug}</span>
        </div>
      ) : (
        <img
          src={imgSrc}
          alt={alt || slug}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover sdt-3d-photo-img relative z-10"
          data-category={category}
        />
      )}

      <div className="sdt-3d-photo-sheen z-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1810]/20 via-transparent to-transparent pointer-events-none z-20" />
    </div>
  );
}
