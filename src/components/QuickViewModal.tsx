'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, ShoppingBag, X, Zap } from 'lucide-react';
import { formatINR } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { ProductArtwork } from './SacredMotifs';

export function QuickViewModal() {
  const { pick } = useLanguage();
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const router = useRouter();
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0]?.id ?? '');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const activeVariant =
    quickViewProduct.variants.find((v) => v.id === selectedVariantId) || quickViewProduct.variants[0];
  const price = activeVariant.salePrice ?? activeVariant.price;

  return (
    <div className="fixed inset-0 z-50 bg-[#2B1810]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-2xl bg-[#FCF8F0] border-2 border-[#B8862D] rounded-2xl shadow-2xl overflow-hidden relative">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close Quick View"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#F6EDE0] border border-[#DCC8A8] flex items-center justify-center text-[#2B1810] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square bg-[#F6EDE0] border-b md:border-b-0 md:border-r border-[#DCC8A8]">
            <ProductArtwork category={quickViewProduct.category} slug={quickViewProduct.slug} image={quickViewProduct.image} alt={quickViewProduct.nameEn} />
          </div>

          <div className="p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {quickViewProduct.isShuddhaCertified && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2D5A36] text-[#FCF8F0] text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F4D078]" />
                  {pick('100% శుద్ధ ఆలయ నాణ్యత', '100% Shuddha Temple Grade')}
                </span>
              )}

              <h3 className="text-lg sm:text-xl font-bold text-[#2B1810] font-te">
                {pick(quickViewProduct.nameTe, quickViewProduct.nameEn)}
              </h3>

              <p className="text-sm text-[#6E4A2E] leading-relaxed font-te">
                {pick(quickViewProduct.descTe, quickViewProduct.descEn)}
              </p>

              {/* Variant Selector */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6E4A2E] mb-1.5">
                  {pick('పరిమాణం ఎంచుకోండి', 'Select Size / Pack')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.variants.map((v) => {
                    const selected = v.id === activeVariant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          selected
                            ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]'
                            : 'bg-[#F6EDE0] text-[#2B1810] border-[#C8A972]'
                        }`}
                      >
                        {pick(v.labelTe, v.labelEn)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-2xl font-extrabold text-[#6E1818]">{formatINR(price)}</span>
                {activeVariant.salePrice && activeVariant.salePrice < activeVariant.price && (
                  <span className="text-sm text-[#8A6848] line-through">
                    {formatINR(activeVariant.price)}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, activeVariant.id, 1, true);
                    setQuickViewProduct(null);
                  }}
                  className="min-h-[44px] rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#F4D078]" />
                  <span>{pick('బ్యాగ్‌లో వేయండి', 'Add to Bag')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct.id, activeVariant.id, 1, false);
                    setQuickViewProduct(null);
                    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049';
                    const unitPrice = activeVariant.salePrice ?? activeVariant.price;
                    const text = `🙏 Namaskaram! I want to order: ${quickViewProduct.nameEn} (${activeVariant.labelEn}) - ${formatINR(unitPrice)}`;
                    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
                  }}
                  className="min-h-[44px] rounded-xl border-2 border-[#B8862D] text-[#2B1810] hover:bg-[#F6EDE0] font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-4 h-4 text-[#D4911E]" />
                  <span>{pick('ఇప్పుడే కొనండి', 'Buy Now')}</span>
                </button>
              </div>
              <Link
                href={`/products/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="block text-center text-xs font-semibold text-[#6E1818] hover:underline pt-1"
              >
                {pick('పూర్తి వివరాలు & పూజా విధి చూడండి →', 'View Full Details & Pooja Vidhi →')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
