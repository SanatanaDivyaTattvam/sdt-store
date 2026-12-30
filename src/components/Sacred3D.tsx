'use client';

import React, { useRef, useState } from 'react';

/**
 * Multi-ring 3D-tilted Sacred Lotus & Sri-Chakra Mandala Backdrop
 * Pure SVG + GPU CSS animations for 60fps fluid mobile/desktop rendering.
 */
export function SacredMandalaBackdrop({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden flex items-center justify-center ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div className="relative w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] flex items-center justify-center">
        {/* Outer Sacred Lotus Petal Ring */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full animate-sdt-mandala text-[#B8862D]/25"
          fill="none"
        >
          <circle cx="200" cy="200" r="188" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="168" stroke="currentColor" strokeWidth="1" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <g key={i} transform={`rotate(${angle} 200 200)`}>
                <path
                  d="M200 18C210 38 210 56 200 72C190 56 190 38 200 18Z"
                  fill="currentColor"
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeWidth="0.9"
                />
              </g>
            );
          })}
        </svg>

        {/* Inner Counter-Rotating Geometric Yantra Ring */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full animate-sdt-mandala-reverse text-[#6E1818]/20"
          fill="none"
        >
          <circle cx="200" cy="200" r="126" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 5" />
          <polygon
            points="200,74 309,263 91,263"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <polygon
            points="200,326 91,137 309,137"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 360) / 8;
            return (
              <g key={i} transform={`rotate(${angle} 200 200)`}>
                <path
                  d="M200 94C207 110 207 124 200 136C193 124 193 110 200 94Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
              </g>
            );
          })}
          <circle cx="200" cy="200" r="24" stroke="#B8862D" strokeWidth="1.5" />
        </svg>

        {/* Warm Diya Core Pulse */}
        <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(212,145,30,0.22)_0%,transparent_70%)] animate-sdt-diya" />
      </div>
    </div>
  );
}

/**
 * Fluid 3D Perspective Tilt Card with dynamic Golden Diya Sheen on pointer move.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 7,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * intensity;
    const ry = (px - 0.5) * intensity;

    setStyle({
      transform: `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px) scale3d(1.015, 1.015, 1.015)`,
      transition: 'transform 120ms ease-out',
    });
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
      transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={style}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {/* Golden Diya Sheen Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: sheen.active ? 1 : 0,
          background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(244, 208, 120, 0.22), transparent 55%)`,
        }}
      />
    </div>
  );
}
