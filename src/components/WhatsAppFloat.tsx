'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function WhatsAppFloat() {
  const { pick } = useLanguage();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049';
  const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    '🙏 Namaskaram SDT Store! I need help with a Pooja order.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-[76px] lg:bottom-5 right-3 sm:right-4 z-30 inline-flex items-center gap-2 p-2.5 sm:px-4 sm:py-2.5 rounded-full bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] border-2 border-[#F2B729] shadow-xl transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 text-[#F2B729]" />
      <span className="hidden sm:inline text-xs sm:text-sm font-bold">
        {pick('WhatsApp ఆర్డర్', 'Order on WhatsApp')}
      </span>
    </a>
  );
}
