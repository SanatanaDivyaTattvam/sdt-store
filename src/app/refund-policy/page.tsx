'use client';

import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function RefundPolicyPage() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-10 border-2 border-[#B8862D] space-y-5">
        <div className="flex items-center gap-3">
          <RotateCcw className="w-8 h-8 text-[#6E1818]" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('రద్దు & రీఫండ్ విధానం', 'Cancellation & Refund Policy')}
          </h1>
        </div>
        <div className="space-y-4 text-sm sm:text-base text-[#2B1810] leading-relaxed">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              {pick(
                'ఆర్డర్ డిస్పాచ్ (SHIPPED) కాకముందే రద్దు చేసుకోవచ్చు.',
                'Orders may be cancelled anytime before they are dispatched (SHIPPED).'
              )}
            </li>
            <li>
              {pick(
                'డెలివరీ సమయంలో ప్యాకేజీ దెబ్బతిన్న లేదా తప్పు వస్తువు అందినట్లయితే 48 గంటల్లోగా ఫోటోతో మా WhatsApp (+91 9505317049) కు పంపండి.',
                'For damaged parcels or wrong items received, please share a photo on WhatsApp (+91 9505317049) within 48 hours of delivery for a free replacement or refund.'
              )}
            </li>
            <li>
              {pick(
                'ఆరోగ్య భద్రత దృష్ట్యా తెరిచిన ఆహార పదార్థాలు & పచ్చళ్లు తిరిగి తీసుకోబడవు.',
                'For food safety and hygiene reasons, opened perishable food items and pickles cannot be returned unless damaged or expired on arrival.'
              )}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
