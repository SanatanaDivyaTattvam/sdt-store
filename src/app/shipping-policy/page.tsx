'use client';

import React from 'react';
import { Truck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ShippingPolicyPage() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-10 border-2 border-[#B8862D] space-y-5">
        <div className="flex items-center gap-3">
          <Truck className="w-8 h-8 text-[#6E1818]" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('షిప్పింగ్ & డెలివరీ విధానం', 'Shipping & Delivery Policy')}
          </h1>
        </div>
        <div className="space-y-4 text-sm sm:text-base text-[#2B1810] leading-relaxed">
          <p>
            {pick(
              'హైదరాబాద్, తెలంగాణ & ఆంధ్రప్రదేశ్ ప్రాంతాలకు 2–4 రోజుల్లో, ప్రధాన మెట్రో నగరాలకు 3–5 రోజుల్లో, భారతదేశంలోని ఇతర ప్రాంతాలకు 5–7 పని దినాల్లో డెలివరీ చేస్తాము.',
              'We ship across India via trusted courier partners: 2–4 days within Hyderabad, Telangana & Andhra Pradesh; 3–5 days for major metros; and 5–7 business days for the rest of India.'
            )}
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              {pick(
                '₹499 లేదా అంతకంటే ఎక్కువ ఆర్డర్లకు ఉచిత డెలివరీ.',
                'Free Delivery on all orders above ₹499.'
              )}
            </li>
            <li>
              {pick(
                'అన్ని సంప్రదాయ ఆహార పదార్థాలు & పచ్చళ్లు లీక్-ప్రూఫ్ ఫుడ్-గ్రేడ్ ప్యాకేజింగ్‌లో పంపబడతాయి.',
                'All traditional snacks and pickles are packed in leak-proof, food-grade hygienic packaging.'
              )}
            </li>
            <li>
              {pick(
                'ఆర్డర్ పంపిన తర్వాత WhatsApp ద్వారా ట్రాకింగ్ వివరాలు పంపబడతాయి.',
                'Tracking details are shared on WhatsApp as soon as your parcel is dispatched.'
              )}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
