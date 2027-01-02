'use client';

import React from 'react';
import Link from 'next/link';
import { Bookmark, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/data/products';
import { ProductArtwork } from '@/components/SacredMotifs';

export default function CartPage() {
  const { pick } = useLanguage();
  const {
    cart,
    savedForLater,
    giftNote,
    setGiftNote,
    getCartItemDetails,
    updateQuantity,
    removeFromCart,
    saveForLater,
    moveToCartFromSaved,
    removeSavedItem,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    buildWhatsAppOrderUrl,
  } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="border-b border-[#DCC8A8] pb-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            {pick('మీ పూజా సంచి', 'Your Sacred Bag')}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('పూజా బ్యాగ్ & సేవ్ చేసినవి', 'Pooja Bag & Saved Items')}
          </h1>
        </div>
        <Link href="/collections" className="text-sm font-semibold text-[#6E1818] hover:underline">
          {pick('← షాపింగ్ కొనసాగించండి', '← Continue Shopping')}
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="sdt-manuscript-card rounded-2xl p-10 text-center space-y-4">
          <ShoppingBag className="w-10 h-10 text-[#B8862D] mx-auto" />
          <p className="text-base font-semibold text-[#2B1810] font-te">
            {pick('మీ పూజా బ్యాగ్ ఖాళీగా ఉంది.', 'Your Pooja Bag is empty.')}
          </p>
          <Link
            href="/collections"
            className="inline-flex px-6 py-3 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm"
          >
            {pick('పూజా సామగ్రి చూడండి', 'Explore Sacred Catalog')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3">
            {cart.map((item) => {
              const details = getCartItemDetails(item);
              if (!details) return null;
              const { product, variant, unitPrice } = details;
              return (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="sdt-manuscript-card rounded-2xl p-4 flex gap-4 items-center"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-[#DCC8A8] shrink-0">
                    <ProductArtwork category={product.category} slug={product.slug} image={product.image} alt={product.nameEn} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-sm sm:text-base font-bold text-[#2B1810] hover:text-[#6E1818] font-te"
                    >
                      {pick(product.nameTe, product.nameEn)}
                    </Link>
                    <p className="text-xs text-[#6E4A2E]">{pick(variant.labelTe, variant.labelEn)}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <div className="inline-flex items-center border border-[#C8A972] rounded-lg bg-[#F6EDE0]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-sm font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => saveForLater(item.productId, item.variantId)}
                        className="text-xs font-semibold text-[#B8862D] inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        {pick('తర్వాత కోసం సేవ్', 'Save for Later')}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-xs font-semibold text-[#6E1818] inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {pick('తొలగించు', 'Remove')}
                      </button>
                    </div>
                  </div>
                  <div className="text-right font-extrabold text-[#6E1818] text-base sm:text-lg">
                    {formatINR(unitPrice * item.quantity)}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 sdt-talapatra-card rounded-2xl p-5 space-y-4">
            <h2 className="text-lg font-bold text-[#6E1818] font-display-te">
              {pick('ఆర్డర్ సారాంశం', 'Order Summary')}
            </h2>
            <div>
              <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
                {pick('శుభాకాంక్షల సందేశం (Gift Note)', 'Sacred Gift Note (Optional)')}
              </label>
              <input
                type="text"
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder={pick('మీ సందేశం...', 'Add a blessing or gift note...')}
                className="w-full px-3 py-2 rounded-lg bg-[#FCF8F0] border border-[#C8A972] text-xs"
              />
            </div>
            <div className="space-y-1.5 text-sm border-t border-[#C8A972] pt-3">
              <div className="flex justify-between">
                <span>{pick('ఉప మొత్తం', 'Subtotal')}</span>
                <span className="font-semibold">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#2D5A36] font-semibold">
                  <span>{pick('తగ్గింపు', 'Discount')}</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{pick('డెలివరీ', 'Delivery')}</span>
                <span className="font-semibold text-[#2D5A36]">
                  {shippingFee === 0 ? pick('ఉచితం', 'FREE') : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#6E1818] pt-2 border-t border-[#C8A972]">
                <span>{pick('మొత్తం', 'Total')}</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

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
                'ఆన్‌లైన్ చెకౌట్ / చెల్లింపులు ప్రస్తుతం తాత్కాలికంగా ఆపబడ్డాయి. WhatsApp ద్వారా ఆర్డర్ చేయండి.',
                'Online checkout & local payments are temporarily paused. Please place your order via WhatsApp.'
              )}
            </p>
          </aside>
        </div>
      )}

      {savedForLater.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-[#DCC8A8]">
          <h2 className="text-xl font-bold text-[#6E1818] font-display-te">
            {pick('తర్వాత కోసం సేవ్ చేసినవి', 'Saved for Later')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedForLater.map((item) => {
              const details = getCartItemDetails(item);
              if (!details) return null;
              return (
                <div key={`pg-saved-${item.productId}-${item.variantId}`} className="sdt-manuscript-card rounded-xl p-3 flex items-center gap-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                    <ProductArtwork category={details.product.category} slug={details.product.slug} image={details.product.image} alt={details.product.nameEn} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate font-te">{pick(details.product.nameTe, details.product.nameEn)}</p>
                    <p className="text-xs font-bold text-[#6E1818]">{formatINR(details.unitPrice)}</p>
                    <div className="flex gap-2 mt-1.5">
                      <button
                        type="button"
                        onClick={() => moveToCartFromSaved(item.productId, item.variantId)}
                        className="text-xs px-2.5 py-1 rounded bg-[#6E1818] text-[#FCF8F0] font-semibold cursor-pointer"
                      >
                        {pick('బ్యాగ్‌కు తరలించు', 'Move to Bag')}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSavedItem(item.productId, item.variantId)}
                        className="text-xs text-[#6E4A2E] underline cursor-pointer"
                      >
                        {pick('తొలగించు', 'Remove')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
