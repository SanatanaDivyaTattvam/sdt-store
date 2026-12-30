'use client';

import React, { useState } from 'react';
import { CheckCircle2, PackageCheck, Search, Truck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function TrackOrderPage() {
  const { pick } = useLanguage();
  const [orderId, setOrderId] = useState('SDT-2026-108');
  const [searchedId, setSearchedId] = useState<string | null>('SDT-2026-108');

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setSearchedId(orderId.trim().toUpperCase());
  };

  const steps = [
    {
      te: 'ఆర్డర్ నిర్ధారించబడింది',
      en: 'Order Confirmed & Blessed at Sanctum Hub',
      time: 'Day 1 • 09:30 AM',
      done: true,
    },
    {
      te: 'శుద్ధ ఆలయ ప్యాకింగ్ పూర్తయింది',
      en: 'Shuddha Temple-Safe Packaging Completed',
      time: 'Day 1 • 04:15 PM',
      done: true,
    },
    {
      te: 'రవాణాలో ఉంది (తిరుపతి → మీ నగరం)',
      en: 'In Transit via Insured Courier',
      time: 'Day 2 • 08:00 AM',
      done: true,
    },
    {
      te: 'డెలివరీ కోసం బయలుదేరింది',
      en: 'Out for Delivery',
      time: 'Expected Tomorrow',
      done: false,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="text-center space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
          {pick('ఆర్డర్ స్థితి', 'Order Status Lookup')}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
          {pick('మీ ఆర్డర్‌ను ట్రాక్ చేయండి', 'Track Your Sacred Order')}
        </h1>
      </div>

      <form onSubmit={handleTrack} className="sdt-manuscript-card rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#B8862D] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder={pick('ఆర్డర్ ID నమోదు చేయండి (ఉదా: SDT-2026-108)', 'Enter Order ID (e.g. SDT-2026-108)')}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm font-semibold text-[#2B1810]"
          />
        </div>
        <button
          type="submit"
          className="min-h-[46px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-bold text-sm cursor-pointer"
        >
          {pick('స్థితి చూడండి', 'Track Order')}
        </button>
      </form>

      {searchedId && (
        <div className="sdt-talapatra-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C8A972] pb-3">
            <div>
              <p className="text-xs text-[#6E4A2E]">{pick('ఆర్డర్ సంఖ్య', 'Order Reference')}</p>
              <p className="text-lg font-extrabold text-[#6E1818]">{searchedId}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2D5A36] text-[#FCF8F0] text-xs font-semibold">
              <Truck className="w-3.5 h-3.5 text-[#F4D078]" />
              {pick('రవాణాలో ఉంది', 'In Transit')}
            </span>
          </div>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    step.done ? 'bg-[#2D5A36] text-[#FCF8F0]' : 'bg-[#DCC8A8] text-[#6E4A2E]'
                  }`}
                >
                  {step.done ? <CheckCircle2 className="w-4 h-4" /> : <PackageCheck className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2B1810] font-te">{pick(step.te, step.en)}</p>
                  <p className="text-xs text-[#6E4A2E]">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
