'use client';

import React from 'react';
import { CheckCircle2, ShoppingBag, Sparkles, X } from 'lucide-react';
import { formatINR, PRODUCTS } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { BrassRivetCorners } from './SacredMotifs';

export function VrathamKitModal() {
  const { mode, pick } = useLanguage();
  const { activeBundle, setActiveBundle, addBundleToCart } = useStore();

  if (!activeBundle) return null;

  const bundleProducts = activeBundle.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalKitPrice = bundleProducts.reduce((sum, p) => sum + (p.salePrice ?? p.price), 0);

  return (
    <div className="fixed inset-0 z-50 bg-[#2B1810]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-xl sdt-talapatra-card rounded-2xl p-5 sm:p-7 relative shadow-2xl max-h-[90vh] overflow-y-auto">
        <BrassRivetCorners />
        <button
          type="button"
          onClick={() => setActiveBundle(null)}
          aria-label="Close Ritual Checklist"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FCF8F0] border border-[#B8862D] flex items-center justify-center text-[#2B1810] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6E1818] text-[#FCF8F0] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#F4D078]" />
            <span>{pick('వేద పండితుల పూజా జాబితా', 'Vedic Ritual Checklist')}</span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#6E1818] font-display-te">
              {pick(activeBundle.titleTe, activeBundle.titleEn)}
            </h3>
            <p className="text-sm text-[#6E4A2E] mt-1 font-te">
              {pick(activeBundle.subtitleTe, activeBundle.subtitleEn)}
            </p>
          </div>

          <div className="bg-[#FCF8F0]/90 border border-[#C8A972] rounded-xl p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6E4A2E]">
              {pick('ఈ కిట్‌లో చేర్చబడిన శుద్ధ సామగ్రి:', 'Included Sacred Essentials:')}
            </p>
            <ul className="space-y-2">
              {activeBundle.checklistTe.map((teItem, idx) => {
                const enItem = activeBundle.checklistEn[idx] ?? '';
                return (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#2B1810]">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A36] shrink-0 mt-1" />
                    <span className={mode !== 'en' ? 'font-te' : ''}>
                      {pick(teItem, enItem)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#C8A972]">
            <div>
              <p className="text-xs text-[#6E4A2E]">{pick('సంపూర్ణ కిట్ ధర', 'Complete Kit Total')}</p>
              <p className="text-2xl font-extrabold text-[#6E1818]">{formatINR(totalKitPrice)}</p>
            </div>
            <button
              type="button"
              onClick={() => addBundleToCart(activeBundle.productIds)}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-bold text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#F4D078]" />
              <span>{pick('పూర్తి కిట్ బ్యాగ్‌లో వేయండి', 'Add Full Kit to Cart')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
