'use client';

import React from 'react';
import { GhatotkachaFeastScene } from './GhatotkachaFeastScene';

export type TholuSceneKey =
  | 'hero'
  | 'ghatotkacha-feast'
  | 'daily-pooja'
  | 'brass-idols'
  | 'shop-by-deity'
  | 'vratham-kits'
  | 'traditional-foods'
  | 'traditional-attire'
  | 'traditional-toys'
  | 'kids-books'
  | 'elder-books'
  | 'reels'
  | 'mandir-transform'
  | 'bulk-gifts';

/**
 * Shared Tholu Bommalata Puppet & Motif Helpers:
 * Bold dark-sepia outlines (#24110A), vegetable-dye fills, pinhole filigree, and brass pin-rivets.
 */
function PuppetJoint({ cx, cy }: { cx: number; cy: number }) {
  return <circle cx={cx} cy={cy} r="2.6" fill="#F7C948" stroke="#24110A" strokeWidth="1" />;
}

function BambooRod({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#24110A" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />;
}

function PinholeCrown({ cx, cy, fill = '#F7C948' }: { cx: number; cy: number; fill?: string }) {
  return (
    <g>
      <path
        d={`M${cx - 14} ${cy + 6} L${cx - 9} ${cy - 10} L${cx} ${cy - 18} L${cx + 9} ${cy - 10} L${cx + 14} ${cy + 6} Z`}
        fill={fill}
        stroke="#24110A"
        strokeWidth="1.8"
      />
      <circle cx={cx} cy={cy - 7} r="1.5" fill="#FFF3D6" />
      <circle cx={cx - 5} cy={cy - 1} r="1.2" fill="#FFF3D6" />
      <circle cx={cx + 5} cy={cy - 1} r="1.2" fill="#FFF3D6" />
    </g>
  );
}

function PuppetFigure({
  x,
  y,
  robeColor,
  sashColor,
  crownColor = '#F7C948',
  flip = false,
}: {
  x: number;
  y: number;
  robeColor: string;
  sashColor: string;
  crownColor?: string;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`} className="tholu-sway">
      <BambooRod x1={0} y1={48} x2={0} y2={92} />
      <PinholeCrown cx={0} cy={-26} fill={crownColor} />
      {/* Face */}
      <circle cx={0} cy={-10} r="11" fill="#F4A21D" stroke="#24110A" strokeWidth="1.8" />
      <circle cx={4} cy={-12} r="1.8" fill="#24110A" />
      {/* Torso / Robe with pinhole border */}
      <path
        d="M-16 4 L16 4 L22 52 L-22 52 Z"
        fill={robeColor}
        stroke="#24110A"
        strokeWidth="2"
      />
      <path
        d="M-18 46 L18 46"
        stroke="#FFF3D6"
        strokeWidth="1.6"
        strokeDasharray="1.8 3.2"
      />
      {/* Zari Sash */}
      <path d="M-12 6 L14 38" stroke={sashColor} strokeWidth="5" strokeLinecap="round" />
      {/* Articulated Arm */}
      <g className="tholu-arm">
        <path d="M12 10 L32 2 L38 8" stroke="#24110A" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M12 10 L32 2 L38 8" stroke="#F4A21D" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <BambooRod x1={36} y1={8} x2={44} y2={58} />
        <PuppetJoint cx={12} cy={10} />
      </g>
      <PuppetJoint cx={0} cy={3} />
    </g>
  );
}

export function TholuSceneSvg({ scene }: { scene: TholuSceneKey }) {
  if (scene === 'ghatotkacha-feast') {
    return <GhatotkachaFeastScene />;
  }
  return (
    <svg
      viewBox="0 0 960 220"
      className="w-full h-full object-cover"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Floating Embers */}
      <circle cx="140" cy="180" r="2.5" fill="#FFF3D6" className="tholu-ember" />
      <circle cx="480" cy="190" r="3" fill="#FFF3D6" className="tholu-ember" style={{ animationDelay: '1.1s' }} />
      <circle cx="820" cy="175" r="2.5" fill="#FFF3D6" className="tholu-ember" style={{ animationDelay: '2.2s' }} />

      {/* Hanging Sun & Crescent Moon Backdrop */}
      <g transform="translate(80, 56)" className="tholu-spin">
        <circle cx="0" cy="0" r="18" fill="#F7C948" stroke="#24110A" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="24" stroke="#FFF3D6" strokeWidth="1.4" strokeDasharray="3 4" />
      </g>
      <path
        d="M880 34 C866 38 864 60 880 66 C870 58 870 42 880 34 Z"
        fill="#FFF3D6"
        stroke="#24110A"
        strokeWidth="1.4"
      />

      {scene === 'hero' && (
        <g>
          {/* Grand Lotus Prabhavali Center */}
          <path d="M390 210 V105 C390 48 570 48 570 105 V210" fill="none" stroke="#FFF3D6" strokeWidth="3" strokeDasharray="2 4" />
          <PuppetFigure x={190} y={118} robeColor="#0E7C7B" sashColor="#F7C948" />
          <PuppetFigure x={770} y={118} robeColor="#D62828" sashColor="#F7C948" flip />
        </g>
      )}

      {scene === 'daily-pooja' && (
        <g>
          {/* Glowing Multi-Wick Diya & Priest Puppets */}
          <PuppetFigure x={175} y={122} robeColor="#D62828" sashColor="#F4A21D" />
          <PuppetFigure x={785} y={122} robeColor="#2A8C4A" sashColor="#F7C948" flip />
          <g transform="translate(120, 160)" className="tholu-sway">
            <path d="M-16 0 H16 L10 18 H-10 Z" fill="#F7C948" stroke="#24110A" strokeWidth="1.6" />
            <path d="M0 -22 C6 -12 6 -4 0 0 C-6 -4 -6 -12 0 -22 Z" fill="#FFF3D6" />
          </g>
        </g>
      )}

      {scene === 'brass-idols' && (
        <g>
          <path d="M405 205 V100 C405 50 555 50 555 100 V205" stroke="#F7C948" strokeWidth="4" fill="none" />
          <PuppetFigure x={165} y={120} robeColor="#1D3557" sashColor="#F7C948" />
          <PuppetFigure x={795} y={120} robeColor="#0E7C7B" sashColor="#F4A21D" flip />
        </g>
      )}

      {scene === 'shop-by-deity' && (
        <g>
          <g transform="translate(480, 110)" className="tholu-spin">
            <circle cx="0" cy="0" r="88" stroke="#FFF3D6" strokeWidth="1.6" strokeDasharray="4 5" fill="none" />
            <circle cx="0" cy="0" r="66" stroke="#F7C948" strokeWidth="1.5" fill="none" />
          </g>
          <PuppetFigure x={160} y={122} robeColor="#D62828" sashColor="#F7C948" />
          <PuppetFigure x={800} y={122} robeColor="#1D3557" sashColor="#F4A21D" flip />
        </g>
      )}

      {scene === 'vratham-kits' && (
        <g>
          {/* Sacred Yagna Kundam + Rishi Puppets */}
          <PuppetFigure x={180} y={120} robeColor="#F4A21D" sashColor="#D62828" />
          <PuppetFigure x={780} y={120} robeColor="#F4A21D" sashColor="#D62828" flip />
          <g transform="translate(840, 168)">
            <polygon points="-24,0 24,0 16,18 -16,18" fill="#D62828" stroke="#24110A" strokeWidth="1.6" />
            <path d="M0 -24 C8 -12 8 -2 0 0 C-8 -2 -8 -12 0 -24 Z" fill="#FFF3D6" className="tholu-sway" />
          </g>
        </g>
      )}

      {scene === 'traditional-foods' && (
        <g>
          {/* Village Kitchen Host Puppets & Sugarcane */}
          <path d="M110 210 Q118 110 105 45" stroke="#2A8C4A" strokeWidth="5" fill="none" />
          <path d="M850 210 Q842 110 855 45" stroke="#2A8C4A" strokeWidth="5" fill="none" />
          <PuppetFigure x={195} y={122} robeColor="#2A8C4A" sashColor="#F7C948" />
          <PuppetFigure x={765} y={122} robeColor="#D62828" sashColor="#F7C948" flip />
        </g>
      )}

      {scene === 'traditional-attire' && (
        <g>
          {/* Handloom Festive Court Puppets */}
          <PuppetFigure x={180} y={120} robeColor="#D62828" sashColor="#F7C948" />
          <PuppetFigure x={780} y={120} robeColor="#0E7C7B" sashColor="#F7C948" flip />
          <path d="M260 40 Q480 75 700 40" stroke="#FFF3D6" strokeWidth="2" strokeDasharray="3 4" fill="none" />
        </g>
      )}

      {scene === 'traditional-toys' && (
        <g>
          {/* Kondapalli Ambari Elephant & Etikoppaka Parade */}
          <g transform="translate(175, 150)" className="tholu-sway">
            <ellipse cx="0" cy="0" rx="34" ry="22" fill="#0E7C7B" stroke="#24110A" strokeWidth="2" />
            <circle cx="28" cy="-8" r="14" fill="#0E7C7B" stroke="#24110A" strokeWidth="2" />
            <path d="M38 -4 Q48 10 38 22" stroke="#0E7C7B" strokeWidth="7" strokeLinecap="round" fill="none" />
            <rect x="-18" y="-34" width="32" height="16" rx="4" fill="#F7C948" stroke="#24110A" strokeWidth="1.8" />
          </g>
          <PuppetFigure x={790} y={122} robeColor="#D62828" sashColor="#F7C948" flip />
        </g>
      )}

      {scene === 'kids-books' && (
        <g>
          {/* Magical Gurukulam Peacock & Bala Krishna Puppets */}
          <PuppetFigure x={175} y={124} robeColor="#1D3557" sashColor="#F7C948" />
          <g transform="translate(790, 152)" className="tholu-sway">
            <path d="M0 0 C-24 -36 24 -36 0 0 Z" fill="#0E7C7B" stroke="#24110A" strokeWidth="1.8" />
            <circle cx="0" cy="-22" r="2.2" fill="#F7C948" />
            <ellipse cx="0" cy="14" rx="14" ry="18" fill="#2A8C4A" stroke="#24110A" strokeWidth="1.8" />
          </g>
        </g>
      )}

      {scene === 'elder-books' && (
        <g>
          {/* Serene Banyan Gurukulam & Prabhamandala */}
          <path d="M120 210 V90 Q120 30 220 40" stroke="#24110A" strokeWidth="6" fill="none" />
          <path d="M840 210 V90 Q840 30 740 40" stroke="#24110A" strokeWidth="6" fill="none" />
          <PuppetFigure x={190} y={124} robeColor="#F4A21D" sashColor="#FFF3D6" />
          <PuppetFigure x={770} y={124} robeColor="#D62828" sashColor="#F7C948" flip />
        </g>
      )}

      {(scene === 'reels' || scene === 'mandir-transform' || scene === 'bulk-gifts') && (
        <g>
          <PuppetFigure x={180} y={120} robeColor="#0E7C7B" sashColor="#F7C948" />
          <PuppetFigure x={780} y={120} robeColor="#D62828" sashColor="#F7C948" flip />
        </g>
      )}
    </svg>
  );
}
