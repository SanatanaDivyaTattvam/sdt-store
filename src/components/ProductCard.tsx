'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, Eye, Heart, ShoppingBag, ShieldCheck, Zap } from 'lucide-react';
import { formatINR, type Product } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { ProductArtwork } from './SacredMotifs';
import { Tilt3DCard } from './Sacred3D';

export function ProductCard({ product }: { product: Product }) {
  const { mode, pick } = useLanguage();
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const router = useRouter();
  const [addState, setAddState] = useState<'idle' | 'adding' | 'added'>('idle');

  const wishlisted = isWishlisted(product.id);
  const displayPrice = product.salePrice ?? product.price;
  const discountPct =
    product.salePrice && product.salePrice < product.price
      ? Math.round(((product.price - product.salePrice) / product.price) * 100)
      : 0;

  const handleAddToCart = () => {
    if (!product.inStock || addState !== 'idle') return;
    setAddState('adding');
    window.setTimeout(() => {
      addToCart(product.id, product.variants[0].id, 1, false);
      setAddState('added');
      window.setTimeout(() => setAddState('idle'), 1400);
    }, 280);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addToCart(product.id, product.variants[0].id, 1, false);
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049';
    const text = `🙏 Namaskaram! I want to order: ${product.nameEn} (${product.variants[0].labelEn}) - ${formatINR(displayPrice)}`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <Tilt3DCard className="h-full">
      <article className="sdt-manuscript-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full">
      {/* Top Image & Badges */}
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="block aspect-square overflow-hidden">
          <ProductArtwork
            category={product.category}
            slug={product.slug}
            image={product.image}
            alt={product.nameEn}
            className="w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Purity / Discount Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.isShuddhaCertified && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2D5A36] text-[#FCF8F0] text-[11px] font-semibold shadow-sm">
              <ShieldCheck className="w-3 h-3 text-[#F4D078]" />
              <span>{mode === 'en' ? '100% Shuddha' : mode === 'te' ? '100% శుద్ధం' : '100% శుద్ధం'}</span>
            </span>
          )}
          {discountPct > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#D4911E] text-[#2B1810] text-[11px] font-bold shadow-sm">
              -{discountPct}% {mode === 'te' ? 'ఉత్సవ్' : 'Utsav'}
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          className="absolute top-2.5 right-2.5 z-10 w-10 h-10 rounded-full bg-[#FCF8F0]/90 border border-[#DCC8A8] flex items-center justify-center text-[#6E1818] hover:border-[#B8862D] shadow-sm cursor-pointer transition-transform active:scale-95"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#6E1818]' : ''}`} />
        </button>

        {/* Quick View Pill on Hover */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-1.5 rounded-full bg-[#2B1810]/85 text-[#FCF8F0] text-xs font-medium inline-flex items-center gap-1 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-[#F4D078]" />
          <span>{pick('త్వరిత వీక్షణ', 'Quick View')}</span>
        </button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5 min-w-0">
        <div className="min-w-0">
          <Link href={`/products/${product.slug}`} className="block group-hover:text-[#8B1313] transition-colors">
            {mode === 'mixed' ? (
              <>
                <h3 className="font-te text-sm sm:text-base font-bold text-[#2B140D] leading-relaxed">
                  {product.nameTe}
                </h3>
                <p className="text-xs text-[#6E4A2E] mt-0.5 leading-snug">{product.nameEn}</p>
              </>
            ) : mode === 'te' ? (
              <h3 className="font-te text-sm sm:text-base font-bold text-[#2B140D] leading-relaxed">
                {product.nameTe}
              </h3>
            ) : (
              <h3 className="font-body-en text-sm sm:text-base font-bold text-[#2B140D] leading-snug">
                {product.nameEn}
              </h3>
            )}
          </Link>

          {/* Price Row */}
          <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-base sm:text-xl font-extrabold text-[#8B1313]">
              {formatINR(displayPrice)}
            </span>
            {product.salePrice && product.salePrice < product.price && (
              <span className="text-xs sm:text-sm text-[#8A6848] line-through">{formatINR(product.price)}</span>
            )}
            <span className="text-[11px] sm:text-xs text-[#2D5A36] font-semibold ml-auto whitespace-nowrap">
              ★ {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1 min-w-0">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full min-h-[44px] px-2.5 py-2 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              addState === 'added'
                ? 'bg-[#2D5A36] text-[#FFFDF5]'
                : 'bg-[#8B1313] hover:bg-[#6C0D0D] text-[#FFFDF5]'
            }`}
          >
            {addState === 'adding' ? (
              <span>{pick('చేరుస్తున్నాము...', 'Adding...')}</span>
            ) : addState === 'added' ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                <span>{pick('జోడించబడింది', 'Added')}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-[#F2B729] shrink-0" />
                <span className="leading-snug text-center">{pick('బ్యాగ్‌లో వేయండి', 'Add to Bag')}</span>
              </>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] sm:text-xs">
            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 min-w-[76px] min-h-[36px] px-2 py-1.5 rounded-lg border border-[#D48C12] text-[#2B140D] font-semibold hover:bg-[#FBF1DA] inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-[#D48C12] shrink-0" />
              <span className="whitespace-nowrap">{pick('కొనండి', 'Buy Now')}</span>
            </button>
            <Link
              href={`/products/${product.slug}`}
              className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#E2C58E] text-[#6E4A2E] hover:text-[#8B1313] font-medium inline-flex items-center justify-center whitespace-nowrap"
            >
              {pick('వివరాలు', 'Details')}
            </Link>
          </div>
        </div>
      </div>
      </article>
    </Tilt3DCard>
  );
}
