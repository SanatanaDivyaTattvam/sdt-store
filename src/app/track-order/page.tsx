'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ExternalLink, PackageCheck, Search, Truck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore, type OrderStatus } from '@/context/StoreContext';
import { formatINR } from '@/data/products';

const STATUS_SEQUENCE: OrderStatus[] = ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED'];

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const { pick } = useLanguage();
  const { orders } = useStore();

  const [orderId, setOrderId] = useState(searchParams.get('id') || 'SDT-2026-108');
  const [contact, setContact] = useState('');
  const [searchedId, setSearchedId] = useState(searchParams.get('id') || 'SDT-2026-108');

  const matchedOrder = orders.find((o) => {
    const idMatch = o.id.toUpperCase() === searchedId.trim().toUpperCase();
    if (!contact.trim()) return idMatch;
    const c = contact.trim().toLowerCase();
    return idMatch && (o.phone.includes(c) || (o.email || '').toLowerCase().includes(c));
  });

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setSearchedId(orderId.trim().toUpperCase());
  };

  const currentIdx = matchedOrder ? STATUS_SEQUENCE.indexOf(matchedOrder.orderStatus) : -1;

  const timelineSteps = [
    { key: 'PLACED', te: 'ఆర్డర్ నమోదైంది', en: 'Order Placed' },
    { key: 'CONFIRMED', te: 'నిర్ధారించబడింది', en: 'Confirmed & Verified' },
    { key: 'PACKED', te: 'శుద్ధ ఆలయ ప్యాకింగ్', en: 'Temple-Safe Packed' },
    { key: 'SHIPPED', te: 'రవాణాలో ఉంది', en: 'Shipped via Courier' },
    { key: 'DELIVERED', te: 'డెలివరీ పూర్తయింది', en: 'Delivered' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="text-center space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
          {pick('ఆర్డర్ స్థితి', 'Public Order Tracking')}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
          {pick('మీ ఆర్డర్‌ను ట్రాక్ చేయండి', 'Track Your Sacred Order')}
        </h1>
      </div>

      <form onSubmit={handleTrack} className="sdt-manuscript-card rounded-2xl p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-5 relative">
          <Search className="w-4 h-4 text-[#B8862D] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder={pick('ఆర్డర్ ID (SDT-2026-108)', 'Order ID (e.g. SDT-2026-108)')}
            className="w-full pl-10 pr-3 py-3 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm font-semibold"
          />
        </div>
        <div className="sm:col-span-4">
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={pick('మొబైల్ / ఈమెయిల్ (ఐచ్ఛికం)', 'Mobile / Email (Optional)')}
            className="w-full px-3.5 py-3 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
          />
        </div>
        <button
          type="submit"
          className="sm:col-span-3 min-h-[46px] px-4 py-3 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-bold text-sm cursor-pointer"
        >
          {pick('స్థితి చూడండి', 'Track Order')}
        </button>
      </form>

      {!matchedOrder ? (
        <div className="sdt-manuscript-card rounded-2xl p-6 text-center text-sm text-[#6E4A2E]">
          {pick('ఆర్డర్ కనుగొనబడలేదు. దయచేసి ఆర్డర్ ID సరిచూడండి (ఉదా: SDT-2026-108).', 'No matching order found. Try SDT-2026-108.')}
        </div>
      ) : (
        <div className="sdt-talapatra-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C8A972] pb-3">
            <div>
              <p className="text-xs text-[#6E4A2E]">{pick('ఆర్డర్ సంఖ్య', 'Order Reference')}</p>
              <p className="text-lg font-extrabold text-[#6E1818]">
                {matchedOrder.id} • {formatINR(matchedOrder.totalPayable)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2D5A36] text-[#FCF8F0] text-xs font-semibold">
              <Truck className="w-3.5 h-3.5 text-[#F4D078]" />
              {matchedOrder.orderStatus}
            </span>
          </div>

          <div className="space-y-4">
            {timelineSteps.map((step, i) => {
              const done = currentIdx >= i;
              return (
                <div key={step.key} className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      done ? 'bg-[#2D5A36] text-[#FCF8F0]' : 'bg-[#DCC8A8] text-[#6E4A2E]'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : <PackageCheck className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#2B1810] font-te">{pick(step.te, step.en)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {matchedOrder.trackingId && (
            <div className="p-3.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>
                <strong>{matchedOrder.courierName || 'Courier'}:</strong> {matchedOrder.trackingId}
              </span>
              {matchedOrder.trackingUrl && (
                <a
                  href={matchedOrder.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#6E1818] hover:underline"
                >
                  <span>{pick('కొరియర్ ట్రాకింగ్', 'Track on Courier Site')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-12 text-center">Loading Order Tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
