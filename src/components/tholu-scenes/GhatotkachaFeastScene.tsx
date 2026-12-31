'use client';

import React from 'react';

/**
 * Animated Mayabazar ("Vivaha Bhojanambu") Ghatotkacha Tholu Bommalata Feast Scene.
 * 60 FPS GPU-only SVG + CSS animations; auto-paused via `.tholu-paused` when offscreen.
 */
export function GhatotkachaFeastScene() {
  return (
    <svg
      viewBox="0 0 960 360"
      className="w-full h-full"
      preserveAspectRatio="xMaxYMid slice"
      aria-label="Mayabazar Ghatotkacha Tholu Bommalata Feast Animation"
    >
      <defs>
        <radialGradient id="ghatoLampGlow" cx="68%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#FFF3D6" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#F7C948" stopOpacity="0.55" />
          <stop offset="75%" stopColor="#B84B14" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3D100A" stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id="ghatoDhoti" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D62828" />
          <stop offset="100%" stopColor="#8C1212" />
        </linearGradient>
        <linearGradient id="ghatoCrown" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3D6" />
          <stop offset="45%" stopColor="#F7C948" />
          <stop offset="100%" stopColor="#B8862D" />
        </linearGradient>
      </defs>

      {/* Warm Backlit Leather Screen Backdrop */}
      <rect width="960" height="360" fill="url(#ghatoLampGlow)" />

      {/* Hanging Temple Oil Lamps */}
      {[430, 895].map((lx, idx) => (
        <g key={lx} className={idx === 0 ? 'tholu-bell' : 'tholu-bell-delay'}>
          <line x1={lx} y1="0" x2={lx} y2="62" stroke="#24110A" strokeWidth="2" />
          <path d={`M${lx - 14} 62 Q${lx} 78 ${lx + 14} 62 Z`} fill="#F7C948" stroke="#24110A" strokeWidth="1.6" />
          <ellipse cx={lx} cy="56" rx="5" ry="9" fill="#FFF3D6" opacity="0.95" />
        </g>
      ))}

      {/* Wooden Stage Floor */}
      <rect x="0" y="305" width="960" height="55" fill="#3B180E" stroke="#24110A" strokeWidth="2" />
      <line x1="0" y1="308" x2="960" y2="308" stroke="#F7C948" strokeWidth="2" opacity="0.75" />

      {/* =====================================================================
          GRAND TELUGU FEAST SPREAD (Banana Leaf, Brass Platters & Pickle Jaadi)
         ===================================================================== */}
      <g transform="translate(465, 250)">
        {/* Ceramic Avakaya Pickle Jaadi */}
        <g transform="translate(-52, 8)">
          <path
            d="M-16 0 L16 0 L20 38 Q0 46 -20 38 Z"
            fill="#FFF3D6"
            stroke="#24110A"
            strokeWidth="2"
          />
          <rect x="-18" y="8" width="36" height="12" fill="#9E0000" stroke="#24110A" strokeWidth="1.2" />
          <text x="0" y="17" textAnchor="middle" fontSize="8" fill="#F7C948" fontWeight="bold">
            ఆవకాయ
          </text>
        </g>

        {/* Large Fresh Banana Leaf */}
        <path
          d="M-10 38 Q85 16 185 38 Q170 64 85 68 Q5 64 -10 38 Z"
          fill="#2A8C4A"
          stroke="#24110A"
          strokeWidth="2.2"
        />
        <path d="M-2 42 Q85 38 175 42" stroke="#8CE09A" strokeWidth="1.5" fill="none" opacity="0.7" />

        {/* Brass Platter 1: Golden Laddus & Sunnundalu */}
        <g transform="translate(36, 36)">
          <ellipse cx="0" cy="10" rx="34" ry="10" fill="#F7C948" stroke="#24110A" strokeWidth="1.8" />
          <circle cx="-12" cy="3" r="8" fill="#F4A21D" stroke="#24110A" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="8.5" fill="#F7C948" stroke="#24110A" strokeWidth="1.4" />
          <circle cx="12" cy="3" r="8" fill="#D47510" stroke="#24110A" strokeWidth="1.4" />
          <circle cx="-6" cy="-7" r="7.5" fill="#F7C948" stroke="#24110A" strokeWidth="1.4" />
          <circle cx="7" cy="-6" r="7.5" fill="#F4A21D" stroke="#24110A" strokeWidth="1.4" />
        </g>

        {/* Brass Platter 2: Chekkalu, Chakralu & Bellam Ariselu */}
        <g transform="translate(118, 38)">
          <ellipse cx="0" cy="10" rx="38" ry="10" fill="#F7C948" stroke="#24110A" strokeWidth="1.8" />
          <ellipse cx="-14" cy="2" rx="11" ry="6" fill="#E0912B" stroke="#24110A" strokeWidth="1.4" />
          <ellipse cx="10" cy="2" rx="12" ry="6" fill="#C95B0C" stroke="#24110A" strokeWidth="1.4" />
          <circle cx="-2" cy="-5" r="8" fill="none" stroke="#F4A21D" strokeWidth="3.2" />
          <circle cx="-2" cy="-5" r="8" fill="none" stroke="#24110A" strokeWidth="1" />
        </g>
      </g>

      {/* =====================================================================
          GHATOTKACHA THOLU BOMMALATA PUPPET (Joyously Feasting on Right)
         ===================================================================== */}
      <g transform="translate(765, 196)" className="ghato-joy-nod">
        {/* Bamboo Control Rod */}
        <line x1="0" y1="90" x2="0" y2="165" stroke="#24110A" strokeWidth="3" opacity="0.65" />

        {/* Radiant Perforated Halo */}
        <circle cx="0" cy="-68" r="56" fill="#D62828" fillOpacity="0.22" stroke="#F7C948" strokeWidth="2.2" strokeDasharray="5 4" />

        {/* Crossed Legs & Royal Crimson Silk Dhoti */}
        <path
          d="M-78 86 Q0 58 78 86 L68 112 Q0 120 -68 112 Z"
          fill="url(#ghatoDhoti)"
          stroke="#24110A"
          strokeWidth="2.4"
        />
        <path d="M-58 104 Q0 112 58 104" stroke="#FFF3D6" strokeWidth="2" strokeDasharray="4 4" fill="none" />

        {/* Broad Heroic Torso & Happy Belly */}
        <ellipse cx="0" cy="30" rx="58" ry="52" fill="#D98A4E" stroke="#24110A" strokeWidth="2.4" />
        {/* Sacred Yagnopaveetam & Golden Garland */}
        <path d="M-36 -10 Q0 28 38 62" stroke="#FFF3D6" strokeWidth="3" fill="none" />
        <path d="M-28 -14 Q0 24 28 -14" stroke="#F7C948" strokeWidth="5" fill="none" />
        <circle cx="0" cy="14" r="6" fill="#9E0000" stroke="#F7C948" strokeWidth="1.6" />

        {/* Left Arm (Raised in Delight with Brass Pin-Rivet Joint) */}
        <g transform="translate(46, 8)" className="tholu-arm-wave">
          <path d="M0 0 L34 -22 L44 -48" stroke="#D98A4E" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M0 0 L34 -22 L44 -48" stroke="#24110A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="0" r="4" fill="#F7C948" stroke="#24110A" strokeWidth="1.4" />
          <circle cx="34" cy="-22" r="3.5" fill="#F7C948" stroke="#24110A" strokeWidth="1.4" />
        </g>

        {/* Right Arm (Patting Belly Joyously) */}
        <g transform="translate(-44, 10)" className="ghato-belly-pat">
          <path d="M0 0 L-18 24 L14 34" stroke="#D98A4E" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M0 0 L-18 24 L14 34" stroke="#24110A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="0" r="4" fill="#F7C948" stroke="#24110A" strokeWidth="1.4" />
        </g>

        {/* Head & Upper Face */}
        <g transform="translate(0, -64)">
          {/* Ornate Perforated Gold Crown */}
          <path
            d="M-34 -18 L-26 -54 L-10 -44 L0 -70 L10 -44 L26 -54 L34 -18 Z"
            fill="url(#ghatoCrown)"
            stroke="#24110A"
            strokeWidth="2.2"
          />
          <circle cx="0" cy="-42" r="3" fill="#FFF3D6" />
          <circle cx="-16" cy="-32" r="2.2" fill="#FFF3D6" />
          <circle cx="16" cy="-32" r="2.2" fill="#FFF3D6" />
          <circle cx="0" cy="-24" r="3.2" fill="#9E0000" />

          {/* Upper Head */}
          <path
            d="M-32 -18 Q0 -28 32 -18 L34 12 Q0 20 -34 12 Z"
            fill="#D98A4E"
            stroke="#24110A"
            strokeWidth="2.4"
          />
          {/* Tilak */}
          <path d="M-3 -14 L0 -4 L3 -14 Z" fill="#9E0000" />
          {/* Happy Squinting Eyes */}
          <path d="M-20 -2 Q-13 -9 -6 -2" stroke="#24110A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M6 -2 Q13 -9 20 -2" stroke="#24110A" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* Twirled Handlebar Mustache */}
          <path
            d="M-2 8 Q-16 2 -30 10 Q-22 18 -10 12 M2 8 Q16 2 30 10 Q22 18 10 12"
            fill="#24110A"
          />

          {/* Open Mouth Interior (Visible when jaw drops) */}
          <ellipse cx="-6" cy="18" rx="18" ry="12" fill="#5A0B0B" stroke="#24110A" strokeWidth="1.6" />

          {/* Articulated Hinged Lower Jaw (Opens & Chews Rhythmically) */}
          <g transform="translate(8, 14)" className="ghato-jaw-chew">
            <path
              d="M-34 0 Q-8 24 18 6 L16 -4 Q-10 4 -34 0 Z"
              fill="#C87A40"
              stroke="#24110A"
              strokeWidth="2.2"
            />
            <circle cx="14" cy="-2" r="3" fill="#F7C948" stroke="#24110A" strokeWidth="1.2" />
          </g>
        </g>
      </g>

      {/* =====================================================================
          SIGNATURE SELF-FLYING SNACKS ALONG CURVED PARABOLIC ARCS
          Snacks lift off platters (left-center) -> fly straight into Ghatotkacha's mouth!
         ===================================================================== */}
      {/* 1. Golden Boondi Laddu */}
      <g className="ghato-fly-1">
        <circle cx="0" cy="0" r="11" fill="#F7C948" stroke="#24110A" strokeWidth="2" />
        <circle cx="-3" cy="-3" r="2" fill="#FFF3D6" />
        <circle cx="4" cy="2" r="1.8" fill="#D47510" />
      </g>

      {/* 2. Crispy Chekkalu */}
      <g className="ghato-fly-2">
        <ellipse cx="0" cy="0" rx="13" ry="8" fill="#E0912B" stroke="#24110A" strokeWidth="1.8" />
        <circle cx="-4" cy="-1" r="1.5" fill="#2A8C4A" />
        <circle cx="4" cy="2" r="1.5" fill="#9E0000" />
      </g>

      {/* 3. Spiral Chakralu */}
      <g className="ghato-fly-3">
        <circle cx="0" cy="0" r="11" fill="none" stroke="#F4A21D" strokeWidth="4" />
        <circle cx="0" cy="0" r="11" fill="none" stroke="#24110A" strokeWidth="1.4" />
        <circle cx="0" cy="0" r="5" fill="none" stroke="#24110A" strokeWidth="1.2" />
      </g>

      {/* 4. Bellam Ariselu */}
      <g className="ghato-fly-4">
        <ellipse cx="0" cy="0" rx="13" ry="7.5" fill="#B85314" stroke="#24110A" strokeWidth="1.8" />
        <circle cx="-4" cy="0" r="1.2" fill="#FFF3D6" />
        <circle cx="0" cy="-2" r="1.2" fill="#FFF3D6" />
        <circle cx="5" cy="1" r="1.2" fill="#FFF3D6" />
      </g>

      {/* 5. Minapa Sunnundalu */}
      <g className="ghato-fly-5">
        <circle cx="0" cy="0" r="10" fill="#C9933B" stroke="#24110A" strokeWidth="1.8" />
        <circle cx="-3" cy="-3" r="2.2" fill="#FFF3D6" opacity="0.8" />
      </g>

      {/* Golden Sparkle Bursts near Ghatotkacha's Mouth */}
      <g transform="translate(755, 146)" className="tholu-ember">
        <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z" fill="#FFF3D6" stroke="#F7C948" strokeWidth="1" />
      </g>
      <g transform="translate(725, 128)" className="tholu-ember-delay">
        <path d="M0 -7 L1.5 -1.5 L7 0 L1.5 1.5 L0 7 L-1.5 1.5 L-7 0 L-1.5 -1.5 Z" fill="#F7C948" />
      </g>
    </svg>
  );
}
