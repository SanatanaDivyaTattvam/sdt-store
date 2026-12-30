'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, Play, ShoppingBag } from 'lucide-react';
import { DEVOTIONAL_REELS } from '@/data/content';
import { formatINR, PRODUCTS } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { ProductArtwork } from './SacredMotifs';

export function DevotionalReels() {
  const { pick } = useLanguage();
  const { setQuickViewProduct, addToCart } = useStore();

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            {pick('ఆలయ ఆచారాలు & వీడియోలు', 'Sacred Stories & Rituals')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('SDT భక్తి రీల్స్', 'SDT Devotional Reels')}
          </h2>
        </div>
        <Link
          href="/collections"
          className="text-sm font-semibold text-[#6E1818] hover:text-[#B8862D] shrink-0"
        >
          {pick('అన్నీ చూడండి →', 'View All →')}
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        {DEVOTIONAL_REELS.map((reel) => {
          const product = PRODUCTS.find((p) => p.id === reel.productId);
          if (!product) return null;
          const price = product.salePrice ?? product.price;

          return (
            <div
              key={reel.id}
              className="w-56 sm:w-64 shrink-0 sdt-manuscript-card rounded-2xl overflow-hidden flex flex-col"
            >
              {/* 9:16 Temple-Pillar Framed Video Card */}
              <button
                type="button"
                onClick={() => setQuickViewProduct(product)}
                className="relative aspect-[9/14] w-full bg-[#2B1810] overflow-hidden group text-left cursor-pointer"
              >
                <div className="absolute inset-0 opacity-85">
                  <ProductArtwork category={product.category} slug={product.slug} image={product.image} alt={product.nameEn} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1810] via-[#2B1810]/20 to-transparent" />

                {/* Temple Pillar Side Trim */}
                <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#F4D078] via-[#B8862D] to-[#6E1818]" />
                <div className="absolute inset-y-0 right-0 w-1.5 bg-gradient-to-b from-[#F4D078] via-[#B8862D] to-[#6E1818]" />

                {/* Top Meta */}
                <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-[#FCF8F0]">
                  <span className="px-2 py-0.5 rounded-full bg-[#2B1810]/75 border border-[#B8862D]/60">
                    {reel.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2B1810]/75">
                    <Eye className="w-3 h-3 text-[#F4D078]" />
                    {reel.views}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#6E1818]/90 border-2 border-[#F4D078] text-[#FCF8F0] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-3 left-3.5 right-3.5 text-[#FCF8F0]">
                  <p className="text-sm font-bold leading-snug font-te">
                    {pick(reel.titleTe, reel.titleEn)}
                  </p>
                  <p className="text-[11px] text-[#F4D078] mt-1 line-clamp-2 font-te">
                    {pick(reel.captionTe, reel.captionEn)}
                  </p>
                </div>
              </button>

              {/* Linked Product Tag */}
              <div className="p-3 bg-[#FCF8F0] flex items-center justify-between gap-2 border-t border-[#DCC8A8]">
                <div className="min-w-0">
                  <Link
                    href={`/products/${product.slug}`}
                    className="block text-xs font-bold text-[#2B1810] truncate hover:text-[#6E1818] font-te"
                  >
                    {pick(product.nameTe, product.nameEn)}
                  </Link>
                  <span className="text-sm font-extrabold text-[#6E1818]">{formatINR(price)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(product.id, product.variants[0].id, 1, true)}
                  aria-label="Add featured product to bag"
                  className="w-10 h-10 rounded-xl bg-[#6E1818] text-[#FCF8F0] flex items-center justify-center shrink-0 hover:bg-[#571212] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#F4D078]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
