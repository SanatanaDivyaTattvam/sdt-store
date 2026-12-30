'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function WhatsAppFloat() {
  const { pick } = useLanguage();
  const url = `https://wa.me/919000010808?text=${encodeURIComponent(
    '🙏 Namaskaram SDT Store! I need help with a Pooja order.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-20 lg:bottom-6 right-4 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] border-2 border-[#F4D078] shadow-xl transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5 text-[#F4D078]" />
      <span className="text-xs sm:text-sm font-bold">
        {pick('WhatsApp ఆర్డర్', 'Order on WhatsApp')}
      </span>
    </a>
  );
}
