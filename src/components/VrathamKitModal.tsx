'use client';

import React, { useEffect, useState } from 'react';
import { ShoppingBag, Sparkles, X } from 'lucide-react';
import { formatINR, PRODUCTS } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { BrassRivetCorners } from './SacredMotifs';

export function VrathamKitModal() {
  const { mode, pick } = useLanguage();
  const { activeBundle, setActiveBundle, addBundleToCart } = useStore();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (activeBundle) {
      setSelectedIds(activeBundle.productIds);
    }
  }, [activeBundle]);

  if (!activeBundle) return null;

  const bundleProducts = activeBundle.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalKitPrice = bundleProducts
    .filter((p) => selectedIds.includes(p.id))
    .reduce((sum, p) => sum + (p.salePrice ?? p.price), 0);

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
            <span>{pick('ఇంటరాక్టివ్ వ్రత కిట్ బిల్డర్', 'Interactive Vratham Kit Builder')}</span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#6E1818] font-display-te">
              {pick(activeBundle.titleTe, activeBundle.titleEn)}
            </h3>
            <p className="text-xs sm:text-sm text-[#6E4A2E] mt-1 font-te">
              {pick(
                'ఇంట్లో ఉన్న వస్తువులను అన్‌చెక్ చేసి, కావాల్సినవి మాత్రమే ఒక క్లిక్‌తో బ్యాగ్‌లో వేయండి.',
                'Uncheck items you already have at home, then add the remaining kit in 1 click.'
              )}
            </p>
          </div>

          <div className="bg-[#FCF8F0]/90 border border-[#C8A972] rounded-xl p-4 space-y-2.5">
            {bundleProducts.map((prod) => {
              const checked = selectedIds.includes(prod.id);
              return (
                <label
                  key={prod.id}
                  className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-[#F6EDE0] cursor-pointer text-sm"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleProduct(prod.id)}
                      className="w-4 h-4 accent-[#6E1818] shrink-0"
                    />
                    <span className={`text-[#2B1810] truncate ${mode !== 'en' ? 'font-te' : ''}`}>
                      {pick(prod.nameTe, prod.nameEn)}
                    </span>
                  </div>
                  <span className="font-bold text-[#6E1818] shrink-0">
                    {formatINR(prod.salePrice ?? prod.price)}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#C8A972]">
            <div>
              <p className="text-xs text-[#6E4A2E]">
                {pick(`ఎంచుకున్నవి (${selectedIds.length})`, `Selected (${selectedIds.length} items)`)}
              </p>
              <p className="text-2xl font-extrabold text-[#6E1818]">{formatINR(totalKitPrice)}</p>
            </div>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => addBundleToCart(selectedIds)}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#6E1818] hover:bg-[#571212] disabled:opacity-50 text-[#FCF8F0] font-bold text-sm inline-flex items-center gap-2 shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#F4D078]" />
              <span>{pick('ఎంచుకున్న కిట్ బ్యాగ్‌లో వేయండి', 'Add Selected Kit to Cart')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
