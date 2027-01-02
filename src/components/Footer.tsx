'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { useStoreConfig } from '@/context/StoreConfigContext';
import { LotusKalashEmblem } from './SacredMotifs';

export function Footer() {
  const { pick } = useLanguage();
  const { toastMessage } = useStore();
  const { isFoodsOnly } = useStoreConfig();

  return (
    <>
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 px-4 py-3 rounded-xl bg-[#2B1810] text-[#FCF8F0] border-2 border-[#B8862D] shadow-2xl text-sm font-semibold max-w-xs">
          {toastMessage}
        </div>
      )}

      <footer className="bg-gradient-to-b from-[#9E0000] to-[#6E0808] text-[#FFFDF8] border-t-4 border-[#F7B733] pb-36 lg:pb-24 mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <LotusKalashEmblem className="w-11 h-11" />
              <div>
                <h3 className="font-display-en text-xl text-[#F4D078]">
                  {isFoodsOnly ? 'SDT Foods' : 'SDT Store'}
                </h3>
                <p className="text-xs text-[#DCC8A8] font-te">
                  {isFoodsOnly
                    ? 'సనాతన దివ్య రుచులు • Sanatana Traditional Foods'
                    : 'సనాతన దివ్య తత్త్వం • Sanatana Divya Tattvam'}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#DCC8A8] leading-relaxed font-te">
              {isFoodsOnly
                ? pick(
                    'అమ్మ చేతి వంట రుచితో, ప్రిజర్వేటివ్స్ లేకుండా గానుగ నూనె మరియు దేశీ ఆవు నెయ్యితో తయారు చేసిన స్వచ్ఛమైన తెలుగు తినుబండారాలు, స్వీట్లు & పచ్చళ్లు.',
                    'Authentic homemade Telugu savouries, sweets, pickles, podis & A2 ghee crafted with wood-pressed oils and zero preservatives.'
                  )
                : pick(
                    'సనాతన ధర్మ సంప్రదాయాలను గౌరవిస్తూ, 100% శుద్ధమైన ఆలయ స్థాయి పూజా సామగ్రిని మీ ఇంటికి భక్తితో అందిస్తున్నాము.',
                    'Preserving Sanatana Dharma traditions by delivering 100% Shuddha, temple-grade pooja samagri and handcrafted brassware to your home mandir.'
                  )}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#F4D078] mb-3 text-sm uppercase tracking-wider">
              {isFoodsOnly
                ? pick('రుచుల విభాగాలు', 'SDT Foods Categories')
                : pick('ప్రధాన వర్గాలు', 'Sacred Categories')}
            </h4>
            {isFoodsOnly ? (
              <ul className="space-y-2 text-sm text-[#DCC8A8]">
                <li>
                  <Link href="/collections?category=traditional-foods&foodSub=foods-savouries" className="hover:text-[#F4D078]">
                    {pick('కారం తినుబండారాలు (చెక్కలు, చక్రాలు)', 'Traditional Savouries (Chekkalu, Chakralu)')}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?category=traditional-foods&foodSub=foods-sweets" className="hover:text-[#F4D078]">
                    {pick('తీపి వంటకాలు (అరిసెలు, సున్నుండలు)', 'Traditional Sweets (Ariselu, Sunnundalu)')}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?category=traditional-foods&foodSub=foods-pickles" className="hover:text-[#F4D078]">
                    {pick('ఆవకాయ & నిల్వ పచ్చళ్లు', 'Authentic Andhra Pickles (Avakaya)')}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?category=traditional-foods&foodSub=foods-podis" className="hover:text-[#F4D078]">
                    {pick('కారం పొడులు & సేంద్రియ నెయ్యి', 'Traditional Podis & A2 Cow Ghee')}
                  </Link>
                </li>
              </ul>
            ) : (
              <ul className="space-y-2 text-sm text-[#DCC8A8]">
                <li>
                  <Link href="/collections?category=daily-pooja" className="hover:text-[#F4D078]">
                    {pick('నిత్య పూజ సామగ్రి', 'Daily Pooja Samagri')}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?category=brass-utensils" className="hover:text-[#F4D078]">
                    {pick('ఇత్తడి దీపాలు & రాగి పాత్రలు', 'Brass & Copperware')}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?category=devotional-idols" className="hover:text-[#F4D078]">
                    {pick('ఆలయ దైవ విగ్రహాలు', 'Temple-Grade Idols')}
                  </Link>
                </li>
                <li>
                  <Link href="/collections?category=vratham-kits" className="hover:text-[#F4D078]">
                    {pick('సంపూర్ణ వ్రత కిట్లు', 'Complete Vratham Kits')}
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <div>
            <h4 className="font-bold text-[#F4D078] mb-3 text-sm uppercase tracking-wider">
              {isFoodsOnly
                ? pick('కస్టమర్ సేవలు', 'Customer Care')
                : pick('భక్తుల సేవలు', 'Devotee Care')}
            </h4>
            <ul className="space-y-2 text-sm text-[#DCC8A8]">
              <li>
                <Link href="/track-order" className="hover:text-[#F4D078]">
                  {pick('ఆర్డర్ ట్రాక్ చేయండి', 'Track Your Order')}
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#F4D078]">
                  {pick('కోరికల జాబితా', 'My Wishlist')}
                </Link>
              </li>
              <li>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049'}?text=${encodeURIComponent('🙏 Namaskaram! I would like to place an order.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4D078]"
                >
                  {pick('WhatsApp ద్వారా ఆర్డర్', 'Order via WhatsApp')}
                </a>
              </li>
              {!isFoodsOnly && (
                <li>
                  <Link href="/collections?occasion=return-gifts" className="hover:text-[#F4D078]">
                    {pick('తాంబూలం గిఫ్ట్ ఆర్డర్లు', 'Bulk Tambulam Gifts')}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-2.5 text-sm text-[#DCC8A8]">
            <h4 className="font-bold text-[#F4D078] mb-3 text-sm uppercase tracking-wider">
              {isFoodsOnly
                ? pick('సంప్రదించండి', 'Food Support')
                : pick('సంప్రదించండి', 'Sanctum Support')}
            </h4>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F4D078] shrink-0" />
              <a href="tel:+919505317049" className="hover:text-[#F4D078] transition-colors">
                +91 9505317049
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#F4D078] shrink-0" />
              <a href="mailto:sanatanadivyatattvam@gmail.com" className="hover:text-[#F4D078] transition-colors break-all">
                sanatanadivyatattvam@gmail.com
              </a>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F4D078] shrink-0 mt-1" />
              <span>Hyderabad, Andhra Pradesh / Telangana, India</span>
            </p>
          </div>
        </div>

        <div className="border-t border-[#B8862D]/30 pt-4 pb-3 px-4 sm:px-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#F6EDE0]/90">
          <Link href="/links" className="hover:text-[#F4D078] font-semibold">{pick('అధికారిక లింకులు', 'Official Links')}</Link>
          <Link href="/ritual-guides" className="hover:text-[#F4D078]">{pick('పంచాంగం', 'Panchangam')}</Link>
          <Link href="/login" className="hover:text-[#F4D078]">{pick('సైన్ ఇన్', 'Sign In')}</Link>
          <Link href="/privacy-policy" className="hover:text-[#F4D078]">{pick('గోప్యతా విధానం', 'Privacy Policy')}</Link>
          <Link href="/terms" className="hover:text-[#F4D078]">{pick('నిబంధనలు', 'Terms & Conditions')}</Link>
          <Link href="/shipping-policy" className="hover:text-[#F4D078]">{pick('షిప్పింగ్', 'Shipping Policy')}</Link>
          <Link href="/refund-policy" className="hover:text-[#F4D078]">{pick('రద్దు విధానం', 'Cancellation Policy')}</Link>
          <Link href="/contact" className="hover:text-[#F4D078]">{pick('సంప్రదించండి', 'Contact Care')}</Link>
        </div>

        <div className="border-t border-[#B8862D]/20 pt-4 pb-2 px-4 sm:px-6 text-center text-xs text-[#DCC8A8]">
          <p className="leading-relaxed">
            © 2027{' '}
            {isFoodsOnly
              ? 'SDT Foods — సనాతన దివ్య రుచులు (Sanatana Traditional Foods)'
              : 'SDT Store — సనాతన దివ్య తత్త్వం (Sanatana Divya Tattvam)'}
            . {pick('సర్వే జనాః సుఖినో భవంతు', 'Sarve Jana Sukhino Bhavantu')}.
          </p>
        </div>
      </footer>
    </>
  );
}
