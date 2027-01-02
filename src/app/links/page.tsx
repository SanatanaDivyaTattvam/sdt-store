'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Calendar, ExternalLink, MessageCircle, PlaySquare, ShoppingBag, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { calculatePanchangam } from '@/lib/panchangamEngine';
import { LotusKalashEmblem } from '@/components/SacredMotifs';

export default function LinksHubPage() {
  const { pick } = useLanguage();
  const today = useMemo(() => calculatePanchangam(new Date()), []);

  const links = [
    {
      href: '/collections?category=traditional-foods&utm_source=social&utm_medium=links&utm_campaign=foods',
      titleTe: 'SDT ఫుడ్స్ — తెలుగు పిండివంటలు & ఆవకాయ',
      titleEn: 'Shop SDT Foods — Snacks, Sweets & Pickles',
      icon: ShoppingBag,
      accent: 'bg-[#6E1818] text-[#FCF8F0] border-[#F7C948]',
    },
    {
      href: '/ritual-guides?utm_source=social&utm_medium=links&utm_campaign=panchangam',
      titleTe: `నేటి పంచాంగం: ${today.tithi.te} • ${today.nakshatram.te}`,
      titleEn: `Today's Panchangam: ${today.tithi.en} • ${today.nakshatram.en}`,
      icon: Calendar,
      accent: 'bg-[#FCF8F0] text-[#6E1818] border-[#B8862D]',
    },
    {
      href: '/collections?category=traditional-foods&foodSub=foods-pickles&utm_source=social&utm_medium=links',
      titleTe: 'ఆవకాయ, గోంగూర & నిల్వ పచ్చళ్లు',
      titleEn: 'Authentic Andhra Pickles (Avakaya & Gongura)',
      icon: Sparkles,
      accent: 'bg-[#FCF8F0] text-[#2B1810] border-[#C8A972]',
    },
    {
      href: '/collections?category=traditional-foods&foodSub=foods-sweets&utm_source=social&utm_medium=links',
      titleTe: 'బెల్లం అరిసెలు, సున్నుండలు & పూతరేకులు',
      titleEn: 'Homemade Sweets — Ariselu, Sunnundalu & Laddu',
      icon: Sparkles,
      accent: 'bg-[#FCF8F0] text-[#2B1810] border-[#C8A972]',
    },
  ];

  return (
    <div className="min-h-screen px-4 py-10 sm:py-14 flex items-center justify-center">
      <div className="w-full max-w-md sdt-talapatra-card rounded-3xl p-6 sm:p-8 border-2 border-[#B8862D] space-y-5 text-center">
        <div className="flex flex-col items-center gap-2">
          <LotusKalashEmblem className="w-16 h-16" />
          <h1 className="font-display-en text-2xl font-bold text-[#6E1818]">SDT Store &amp; SDT Foods</h1>
          <p className="text-xs sm:text-sm text-[#6E4A2E] font-te">
            {pick(
              'సనాతన దివ్య తత్త్వం • అధికారిక లింకులు',
              'Sanatana Divya Tattvam • Official Links'
            )}
          </p>
        </div>

        <div className="space-y-3">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm hover:scale-[1.01] transition-transform font-te ${item.accent}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{pick(item.titleTe, item.titleEn)}</span>
              </Link>
            );
          })}

          <a
            href="https://wa.me/919505317049?text=Namaskaram%20SDT%20Store!%20I%20came%20from%20your%20YouTube%20/%20Instagram%20link."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] border-2 border-[#F7C948] font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>{pick('WhatsApp లో ఆర్డర్ చేయండి', 'Order Directly on WhatsApp')}</span>
          </a>

          <a
            href="https://www.youtube.com/@SanatanaDivyaTattvam"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#9E0000] hover:bg-[#7A0000] text-[#FFFFFF] border-2 border-[#F7C948] font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm"
          >
            <PlaySquare className="w-5 h-5 shrink-0" />
            <span>YouTube • @SanatanaDivyaTattvam</span>
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              href="https://www.instagram.com/sanatanadivyatattvam/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FCF8F0] hover:bg-[#F6EDE0] text-[#6E1818] border border-[#B8862D] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/SanatanaDivyaTattvam/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FCF8F0] hover:bg-[#F6EDE0] text-[#6E1818] border border-[#B8862D] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>Facebook</span>
            </a>
            <a
              href="https://www.threads.com/@sanatanadivyatattvam"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FCF8F0] hover:bg-[#F6EDE0] text-[#6E1818] border border-[#B8862D] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              <span>Threads</span>
            </a>
          </div>
        </div>

        <p className="text-[11px] text-[#6E4A2E] pt-1">
          Hyderabad, Telangana / Andhra Pradesh, India • Pan-India Shipping
        </p>
      </div>
    </div>
  );
}
