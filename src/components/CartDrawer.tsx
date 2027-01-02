'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bookmark, Gift, MessageCircle, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import {
  formatINR,
  FREE_SACRED_COIN_THRESHOLD_INR,
  FREE_SHIPPING_THRESHOLD_INR,
} from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { ProductArtwork } from './SacredMotifs';

export function CartDrawer() {
  const { pick } = useLanguage();
  const {
    cart,
    savedForLater,
    giftNote,
    setGiftNote,
    coupons,
    isCartOpen,
    setIsCartOpen,
    getCartItemDetails,
    updateQuantity,
    removeFromCart,
    saveForLater,
    moveToCartFromSaved,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    appliedPromo,
    promoError,
    applyPromoCode,
    removePromoCode,
    amountToFreeShipping,
    amountToSacredCoin,
    hasFreeShipping,
    hasFreeSacredCoin,
    buildWhatsAppOrderUrl,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [showGiftInput, setShowGiftInput] = useState(Boolean(giftNote));

  if (!isCartOpen) return null;

  const shippingPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD_INR) * 100));
  const coinPct = Math.min(100, Math.round((subtotal / FREE_SACRED_COIN_THRESHOLD_INR) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    if (applyPromoCode(promoInput)) {
      setPromoInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2B1810]/65 backdrop-blur-sm">
      <div className="flex-1" onClick={() => setIsCartOpen(false)} />
      <aside className="w-full max-w-md bg-[#FCF8F0] h-full border-l-2 border-[#B8862D] flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 bg-[#2B1810] text-[#FCF8F0] border-b border-[#B8862D]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F4D078]" />
            <h2 className="text-lg font-bold font-te">
              {pick('మీ పూజా బ్యాగ్', 'Your Pooja Bag')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close Pooja Bag"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Free Delivery & Sacred Coin Progress Bars */}
        <div className="p-3.5 bg-[#F6EDE0] border-b border-[#DCC8A8] space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#2B1810] mb-1">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#2D5A36]" />
                {hasFreeShipping && subtotal > 0
                  ? pick('ఉచిత డెలివరీ అర్హత పొందారు! 🎉', 'Free Delivery Unlocked! 🎉')
                  : pick(
                      `ఉచిత డెలివరీకి మరో ${formatINR(amountToFreeShipping)} జోడించండి`,
                      `Add ${formatINR(amountToFreeShipping)} more for Free Delivery`
                    )}
              </span>
              <span className="text-[#6E1818]">{shippingPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#DCC8A8] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#B8862D] to-[#2D5A36] transition-all duration-300"
                style={{ width: `${shippingPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-[#2B1810] mb-1">
              <span className="inline-flex items-center gap-1.5">
                <Gift className="w-4 h-4 text-[#D4911E]" />
                {hasFreeSacredCoin
                  ? pick('ఉచిత పవిత్ర ఇత్తడి నాణెం జోడించబడింది! ✨', 'Free Sacred Brass Coin Unlocked! ✨')
                  : pick(
                      `ఉచిత పవిత్ర నాణెం కోసం మరో ${formatINR(amountToSacredCoin)}`,
                      `Add ${formatINR(amountToSacredCoin)} for Free Sacred Coin (₹1,000+)`
                    )}
              </span>
              <span className="text-[#6E1818]">{coinPct}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#DCC8A8] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D4911E] to-[#6E1818] transition-all duration-300"
                style={{ width: `${coinPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#F6EDE0] border border-[#B8862D] flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-[#B8862D]" />
              </div>
              <p className="text-base font-semibold text-[#2B1810] font-te">
                {pick('మీ పూజా బ్యాగ్ ఖాళీగా ఉంది', 'Your Pooja Bag is empty')}
              </p>
              <Link
                href="/collections"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-semibold text-sm"
              >
                {pick('పూజా సామగ్రి చూడండి', 'Explore Sacred Essentials')}
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const details = getCartItemDetails(item);
              if (!details) return null;
              const { product, variant, unitPrice } = details;
              return (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-3 p-3 rounded-xl bg-[#F6EDE0]/60 border border-[#DCC8A8]"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#DCC8A8] shrink-0">
                    <ProductArtwork category={product.category} slug={product.slug} image={product.image} alt={product.nameEn} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="text-sm font-bold text-[#2B1810] hover:text-[#6E1818] line-clamp-2 font-te"
                    >
                      {pick(product.nameTe, product.nameEn)}
                    </Link>
                    <p className="text-xs text-[#6E4A2E] mt-0.5">
                      {pick(variant.labelTe, variant.labelEn)}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-[#C8A972] rounded-lg bg-[#FCF8F0]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#2B1810] hover:bg-[#F6EDE0] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-sm font-bold text-[#2B1810]">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#2B1810] hover:bg-[#F6EDE0] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-extrabold text-[#6E1818]">
                          {formatINR(unitPrice * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => saveForLater(item.productId, item.variantId)}
                          title={pick('తర్వాత కోసం సేవ్ చేయండి', 'Save for Later')}
                          aria-label="Save for later"
                          className="p-1.5 text-[#8A6848] hover:text-[#B8862D] cursor-pointer"
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          aria-label="Remove item"
                          className="p-1.5 text-[#8A6848] hover:text-[#6E1818] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          {savedForLater.length > 0 && (
            <div className="pt-3 border-t border-[#DCC8A8] space-y-2">
              <p className="text-xs font-bold uppercase text-[#6E4A2E]">
                {pick(`తర్వాత కోసం సేవ్ చేసినవి (${savedForLater.length})`, `Saved for Later (${savedForLater.length})`)}
              </p>
              {savedForLater.map((item) => {
                const details = getCartItemDetails(item);
                if (!details) return null;
                return (
                  <div
                    key={`saved-${item.productId}-${item.variantId}`}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#FCF8F0] border border-[#DCC8A8] text-xs"
                  >
                    <span className="font-semibold text-[#2B1810] truncate font-te">
                      {pick(details.product.nameTe, details.product.nameEn)}
                    </span>
                    <button
                      type="button"
                      onClick={() => moveToCartFromSaved(item.productId, item.variantId)}
                      className="px-2.5 py-1 rounded bg-[#6E1818] text-[#FCF8F0] font-semibold shrink-0 cursor-pointer"
                    >
                      {pick('బ్యాగ్‌కు తరలించు', 'Move to Bag')}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Promo Code & Summary Footer */}
        {cart.length > 0 && (
          <div className="p-4 border-t-2 border-[#DCC8A8] bg-[#F6EDE0] space-y-3">
            <div>
              <button
                type="button"
                onClick={() => setShowGiftInput((s) => !s)}
                className="text-xs font-semibold text-[#6E1818] inline-flex items-center gap-1.5 hover:underline cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5 text-[#B8862D]" />
                {pick('శుభాకాంక్షల సందేశం (Gift Note) జోడించండి', 'Add a Sacred Gift Note')}
              </button>
              {showGiftInput && (
                <input
                  type="text"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder={pick('మీ శుభ సందేశం రాయండి...', 'Write your blessing / gift message...')}
                  className="mt-1.5 w-full px-3 py-1.5 rounded-lg bg-[#FCF8F0] border border-[#C8A972] text-xs text-[#2B1810]"
                />
              )}
            </div>

            {/* Promo Code Form + Tappable Chips */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 text-[#B8862D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={pick('ప్రోమో కోడ్ (SDT10)', 'Promo code (SDT10)')}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#FCF8F0] border border-[#C8A972] text-sm text-[#2B1810] focus:outline-none focus:border-[#6E1818]"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#2B1810] text-[#FCF8F0] text-sm font-semibold hover:bg-[#4A2A1C] cursor-pointer"
              >
                {pick('వర్తించు', 'Apply')}
              </button>
            </form>

            {/* Quick Promo Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              {coupons.slice(0, 2).map((p) => (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => applyPromoCode(p.code)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                    appliedPromo?.code === p.code
                      ? 'bg-[#2D5A36] text-[#FCF8F0] border-[#2D5A36]'
                      : 'bg-[#FCF8F0] text-[#6E1818] border-[#B8862D] hover:bg-[#6E1818] hover:text-[#FCF8F0]'
                  }`}
                >
                  {p.code} ({p.discountPercent}% OFF)
                </button>
              ))}
              {appliedPromo && (
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="text-xs text-[#6E1818] underline ml-auto cursor-pointer"
                >
                  {pick('తొలగించు', 'Remove')}
                </button>
              )}
            </div>
            {promoError && <p className="text-xs text-[#6E1818] font-medium">{promoError}</p>}

            {/* Totals */}
            <div className="space-y-1 text-sm border-t border-[#DCC8A8] pt-2.5">
              <div className="flex justify-between text-[#6E4A2E]">
                <span>{pick('ఉప మొత్తం', 'Subtotal')}</span>
                <span className="font-semibold text-[#2B1810]">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#2D5A36] font-semibold">
                  <span>{pick(`తగ్గింపు (${appliedPromo?.code})`, `Discount (${appliedPromo?.code})`)}</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6E4A2E]">
                <span>{pick('డెలివరీ ఛార్జీ', 'Delivery')}</span>
                <span className="font-semibold text-[#2D5A36]">
                  {shippingFee === 0 ? pick('ఉచితం', 'FREE') : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#2B1810] pt-1 border-t border-[#DCC8A8]">
                <span>{pick('మొత్తం చెల్లించాల్సింది', 'Total Payable')}</span>
                <span className="text-[#6E1818] text-lg">{formatINR(total)}</span>
              </div>
            </div>

            {/* Action Buttons — Local Checkout Disabled; WhatsApp Ordering Active */}
            <div className="grid grid-cols-1 gap-2">
              <a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] rounded-xl bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] font-bold text-sm flex items-center justify-center gap-2 border-2 border-[#F4D078]/80 shadow-md"
              >
                <MessageCircle className="w-5 h-5 text-[#F4D078]" />
                <span>{pick('WhatsApp లో ఆర్డర్ చేయండి', 'Order via WhatsApp')}</span>
              </a>
              <p className="text-[11px] text-center text-[#6E4A2E] leading-snug font-te">
                {pick(
                  'ఆన్‌లైన్ చెకౌట్ / చెల్లింపులు ప్రస్తుతం తాత్కాలికంగా ఆపబడ్డాయి. WhatsApp ద్వారా సులభంగా ఆర్డర్ చేయండి.',
                  'Online checkout & local payments are temporarily paused. Please place your order via WhatsApp.'
                )}
              </p>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
