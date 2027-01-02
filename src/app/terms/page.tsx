'use client';

import React from 'react';
import { FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function TermsPage() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-10 border-2 border-[#B8862D] space-y-5">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-[#6E1818]" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('నిబంధనలు & షరతులు • Terms & Conditions', 'Terms & Conditions')}
          </h1>
        </div>
        <div className="space-y-4 text-sm sm:text-base text-[#2B1810] leading-relaxed">
          <p>
            {pick(
              'SDT Store / SDT Foods (సనాతన దివ్య తత్త్వం) వెబ్‌సైట్‌ను ఉపయోగించడం ద్వారా మీరు ఈ నిబంధనలకు అంగీకరిస్తున్నారు.',
              'By browsing or ordering through SDT Store / SDT Foods (Sanatana Divya Tattvam), you agree to these terms.'
            )}
          </p>
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#6E1818]">{pick('1. ఉత్పత్తుల ధరలు & లభ్యత', '1. Pricing & Availability')}</h2>
            <p>
              {pick(
                'అన్ని ధరలు భారతీయ రూపాయిలలో (₹) చూపబడతాయి. తాజా వంటకాలు మరియు సీజనల్ వస్తువుల లభ్యత మారవచ్చు.',
                'All prices are displayed in Indian Rupees (INR). Freshly prepared foods and artisanal items are subject to availability.'
              )}
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#6E1818]">{pick('2. WhatsApp ఆర్డరింగ్', '2. WhatsApp Ordering')}</h2>
            <p>
              {pick(
                'ప్రస్తుతం అన్ని ఆర్డర్లు మా అధికారిక WhatsApp (+91 9505317049) ద్వారా ధృవీకరించబడతాయి.',
                'Orders are currently confirmed directly with our team via official WhatsApp (+91 9505317049) before dispatch.'
              )}
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#6E1818]">{pick('3. న్యాయ పరిధి', '3. Governing Law')}</h2>
            <p>
              {pick(
                'ఈ నిబంధనలు భారతదేశ చట్టాలకు మరియు హైదరాబాద్ (తెలంగాణ) న్యాయస్థానాల పరిధికి లోబడి ఉంటాయి.',
                'These terms are governed by the laws of India, subject to the exclusive jurisdiction of Hyderabad, Telangana.'
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
