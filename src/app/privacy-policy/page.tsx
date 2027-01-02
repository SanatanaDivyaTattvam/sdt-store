'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPolicyPage() {
  const { pick } = useLanguage();
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14 space-y-6">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-10 border-2 border-[#B8862D] space-y-5">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-[#6E1818]" />
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('గోప్యతా విధానం • Privacy Policy', 'Privacy Policy')}
          </h1>
        </div>
        <p className="text-sm text-[#6E4A2E]">
          {pick(
            'చివరిగా అప్‌డేట్ చేయబడింది: జనవరి 2027 • SDT Store / SDT Foods (సనాతన దివ్య తత్త్వం)',
            'Last updated: January 2027 • SDT Store / SDT Foods (Sanatana Divya Tattvam)'
          )}
        </p>
        <div className="space-y-4 text-sm sm:text-base text-[#2B1810] leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#6E1818]">{pick('1. సేకరించే సమాచారం', '1. Information We Collect')}</h2>
            <p>
              {pick(
                'మీ ఆర్డర్‌ను పంపించడానికి మేము మీ పేరు, మొబైల్ నంబర్, ఇమెయిల్, మరియు షిప్పింగ్ చిరునామాను మాత్రమే సేకరిస్తాము. మీ బ్యాగ్ మరియు భాష ఎంపికలు మీ బ్రౌజర్ లోకల్ స్టోరేజ్‌లో సేవ్ చేయబడతాయి.',
                'We collect only the information needed to fulfill your order and support you: full name, mobile number, email address, and shipping address. Your Pooja Bag, wishlist, and language preference are stored securely in your browser local storage.'
              )}
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#6E1818]">{pick('2. DPDP చట్టం ప్రకారం మీ హక్కులు', '2. Your Rights (India DPDP Act)')}</h2>
            <p>
              {pick(
                'మీరు ఎప్పుడైనా మీ ఖాతా పేజీ (/account) నుండి మీ డేటాను JSON రూపంలో డౌన్‌లోడ్ చేసుకోవచ్చు లేదా మీ ఖాతాను శాశ్వతంగా తొలగించవచ్చు.',
                'You may export your profile, cart, and wishlist data as JSON or permanently delete your account at any time from your Account page (/account).'
              )}
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="font-bold text-[#6E1818]">{pick('3. సంప్రదించండి', '3. Contact for Privacy')}</h2>
            <p>
              Email: <strong>sanatanadivyatattvam@gmail.com</strong> • WhatsApp: <strong>+91 9505317049</strong>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
