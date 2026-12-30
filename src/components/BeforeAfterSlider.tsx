'use client';

import React, { useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { assetPath } from '@/lib/assets';

export function BeforeAfterSlider() {
  const { pick } = useLanguage();
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, pct)));
  };

  return (
    <div className="sdt-manuscript-card rounded-2xl p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B8862D]">
            <Sparkles className="w-3.5 h-3.5" />
            {pick('పూజ గది పరివర్తన', 'Home Sanctum Transformation')}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#6E1818] font-display-te mt-0.5">
            {pick('మీ పూజ గదిని మార్చుకోండి', 'Transform Your Home Mandir')}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#6E4A2E] font-te">
          {pick('తేడా చూడటానికి మధ్య గీతను జరపండి', 'Drag slider to compare Before & After')}
        </p>
      </div>

      <div
        ref={containerRef}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        onPointerDown={(e) => updateFromClientX(e.clientX)}
        className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden border-2 border-[#B8862D] select-none touch-none cursor-ew-resize"
      >
        {/* AFTER: Glowing Brass & Flower Home Sanctum */}
        <div className="absolute inset-0 bg-[#2B1810] flex items-center justify-center">
          <img
            src={assetPath('/images/hero-pooja-table.jpg')}
            alt="SDT Brass Sanctum After"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1810]/50 via-transparent to-transparent" />
          <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#2D5A36] text-[#FCF8F0] text-xs font-bold border border-[#F4D078]">
            {pick('తర్వాత • SDT దివ్య మందిరం', 'After • SDT Brass Sanctum')}
          </span>
        </div>

        {/* BEFORE: Plain Unadorned Shelf */}
        <div
          className="absolute inset-0 bg-[#D8CBB8] flex items-center justify-center overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={assetPath('/images/hero-pooja-table.jpg')}
            alt="Plain Shelf Before"
            className="w-full h-full object-cover grayscale contrast-75 brightness-90 blur-[1px]"
          />
          <div className="absolute inset-0 bg-[#2B1810]/25" />
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#2B1810]/85 text-[#FCF8F0] text-xs font-bold">
            {pick('ముందు • సాధారణ షెల్ఫ్', 'Before • Plain Shelf')}
          </span>
        </div>

        {/* Draggable Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#F4D078] shadow-[0_0_10px_rgba(0,0,0,0.6)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#6E1818] border-2 border-[#F4D078] text-[#FCF8F0] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Accessible Range Input fallback for keyboard/elder users */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-xs font-semibold text-[#6E4A2E]">{pick('ముందు', 'Before')}</span>
        <input
          type="range"
          min={8}
          max={92}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and After Mandir Comparison Slider"
          className="flex-1 accent-[#6E1818] cursor-pointer"
        />
        <span className="text-xs font-semibold text-[#2D5A36]">{pick('తర్వాత', 'After')}</span>
      </div>
    </div>
  );
}
