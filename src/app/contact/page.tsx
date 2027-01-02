'use client';

import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-10 border-2 border-[#B8862D] space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('సంప్రదించండి • Devotee Care & Support', 'Contact & Devotee Care')}
          </h1>
          <p className="text-sm text-[#6E4A2E]">
            {pick(
              'మీ ఆర్డర్లు, బల్క్ ఆర్డర్లు లేదా సహాయం కోసం ఎప్పుడైనా సంప్రదించండి.',
              'Reach out anytime for orders, bulk festive gifting, or assistance.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <a
            href="tel:+919505317049"
            className="rounded-2xl bg-[#FCF8F0] border border-[#C8A972] p-4 flex items-center gap-3 hover:border-[#B8862D]"
          >
            <Phone className="w-5 h-5 text-[#6E1818]" />
            <div>
              <p className="text-xs font-bold text-[#6E4A2E]">{pick('ఫోన్', 'Phone')}</p>
              <p className="font-bold text-[#2B1810]">+91 9505317049</p>
            </div>
          </a>

          <a
            href="mailto:sanatanadivyatattvam@gmail.com"
            className="rounded-2xl bg-[#FCF8F0] border border-[#C8A972] p-4 flex items-center gap-3 hover:border-[#B8862D]"
          >
            <Mail className="w-5 h-5 text-[#6E1818]" />
            <div>
              <p className="text-xs font-bold text-[#6E4A2E]">{pick('ఇమెయిల్', 'Email')}</p>
              <p className="font-bold text-[#2B1810] break-all">sanatanadivyatattvam@gmail.com</p>
            </div>
          </a>

          <div className="rounded-2xl bg-[#FCF8F0] border border-[#C8A972] p-4 flex items-center gap-3 sm:col-span-2">
            <MapPin className="w-5 h-5 text-[#6E1818] shrink-0" />
            <div>
              <p className="text-xs font-bold text-[#6E4A2E]">{pick('చిరునామా', 'Location')}</p>
              <p className="font-bold text-[#2B1810]">Hyderabad, Andhra Pradesh / Telangana, India</p>
            </div>
          </div>
        </div>

        <a
          href="https://wa.me/919505317049?text=Namaskaram%20SDT%20Store!%20I%20need%20help%20with%20an%20order."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] font-bold text-sm"
        >
          <MessageCircle className="w-5 h-5" />
          <span>{pick('WhatsApp లో చాట్ చేయండి', 'Chat on WhatsApp')}</span>
        </a>
      </div>
    </div>
  );
}
