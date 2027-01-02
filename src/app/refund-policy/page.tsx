'use client';

import React from 'react';
import { Ban, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function RefundPolicyPage() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-10 border-2 border-[#B8862D] space-y-5">
        <div className="flex items-center gap-3">
          <Ban className="w-8 h-8 text-[#6E1818]" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('రద్దు విధానం • రిటర్న్ & రీప్లేస్‌మెంట్ లేవు', 'Cancellation Policy (No Returns / No Replacements)')}
          </h1>
        </div>

        <div className="rounded-2xl bg-[#FFF8EB] border border-[#D4911E]/50 p-4 text-sm sm:text-base font-semibold text-[#6E1818]">
          {pick(
            'గమనిక: ప్రస్తుతం మా వద్ద రిటర్న్ లేదా రీప్లేస్‌మెంట్ విధానం అందుబాటులో లేదు. ఆర్డర్ పంపబడిన (SHIPPED) తర్వాత అన్ని కొనుగోళ్లు తుది (Final) అవుతాయి.',
            'Important Notice: We currently do not offer returns or replacements. All sales are final once an order is dispatched.'
          )}
        </div>

        <div className="space-y-4 text-sm sm:text-base text-[#2B1810] leading-relaxed">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              {pick(
                'ఆర్డర్ డిస్పాచ్ (SHIPPED) కాకముందే మాత్రమే రద్దు చేసుకోవచ్చు.',
                'Orders may be cancelled only before they are dispatched (SHIPPED).'
              )}
            </li>
            <li>
              {pick(
                'ప్రతి వస్తువు పరిశుభ్రత & నాణ్యత తనిఖీ తర్వాతే సురక్షితంగా ప్యాక్ చేసి పంపబడుతుంది.',
                'Every order is carefully quality-checked and hygienically packed before dispatch.'
              )}
            </li>
            <li>
              {pick(
                'ఆర్డర్‌కు సంబంధించిన ఏవైనా సందేహాల కోసం దయచేసి WhatsApp (+91 9505317049) లో మమ్మల్ని సంప్రదించండి.',
                'For any questions regarding your order before dispatch, please reach out directly on WhatsApp (+91 9505317049).'
              )}
            </li>
          </ul>
        </div>

        <a
          href="https://wa.me/919505317049?text=Namaskaram%20SDT%20Store!%20I%20have%20a%20question%20about%20my%20order."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] font-bold text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{pick('WhatsApp సపోర్ట్', 'Contact WhatsApp Support')}</span>
        </a>
      </div>
    </div>
  );
}
