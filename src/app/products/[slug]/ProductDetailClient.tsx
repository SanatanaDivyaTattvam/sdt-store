'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronUp,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { formatINR, PRODUCTS } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { BrassRivetCorners, ProductArtwork } from '@/components/SacredMotifs';
import { ProductCard } from '@/components/ProductCard';

export function ProductDetailClient({ slug }: { slug: string }) {
  const { mode, pick } = useLanguage();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const router = useRouter();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? '');
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState<string | null>(null);
  const [vidhiOpen, setVidhiOpen] = useState(true);

  const activeVariant = product.variants.find((v) => v.id === variantId) || product.variants[0];
  const displayPrice = activeVariant.salePrice ?? activeVariant.price;
  const wishlisted = isWishlisted(product.id);

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeMsg(pick('సరైన 6 అంకెల పిన్‌కోడ్ నమోదు చేయండి', 'Please enter a valid 6-digit Indian pincode'));
      return;
    }
    const isSouth = /^[56]/.test(pincode.trim());
    setPincodeMsg(
      isSouth
        ? pick(
            `పిన్‌కోడ్ ${pincode}: 2–3 రోజుల్లో భద్రంగా డెలివరీ చేయబడుతుంది ✓`,
            `Pincode ${pincode}: Express Temple-Safe Delivery in 2–3 days ✓`
          )
        : pick(
            `పిన్‌కోడ్ ${pincode}: 4–5 రోజుల్లో డెలివరీ చేయబడుతుంది ✓`,
            `Pincode ${pincode}: Standard Insured Delivery in 4–5 days ✓`
          )
    );
  };

  const whatsappUrl = `https://wa.me/919000010808?text=${encodeURIComponent(
    `🙏 Namaskaram SDT Store! I want to order: ${product.nameEn} (${activeVariant.labelEn}) - ${formatINR(displayPrice)}`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-12 pb-24">
      <nav className="text-xs sm:text-sm text-[#6E4A2E] flex items-center gap-2">
        <Link href="/" className="hover:text-[#6E1818]">
          {pick('హోమ్', 'Home')}
        </Link>
        <span>/</span>
        <Link href={`/collections?category=${product.category}`} className="hover:text-[#6E1818]">
          {pick('వర్గాలు', 'Collections')}
        </Link>
        <span>/</span>
        <span className="text-[#6E1818] font-semibold truncate font-te">
          {pick(product.nameTe, product.nameEn)}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 sdt-manuscript-card rounded-3xl overflow-hidden aspect-square">
          <ProductArtwork category={product.category} slug={product.slug} image={product.image} alt={product.nameEn} />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {product.isShuddhaCertified && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2D5A36] text-[#FCF8F0] text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F4D078]" />
                {pick('100% శుద్ధ ఆలయ నాణ్యత', '100% Shuddha Temple Grade')}
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCF8F0] border border-[#C8A972] text-xs font-semibold text-[#2B1810]">
              <Star className="w-3.5 h-3.5 fill-[#D4911E] text-[#D4911E]" />
              {product.rating.toFixed(1)} ({product.reviewCount} {pick('సమీక్షలు', 'Reviews')})
            </span>
          </div>

          <div>
            {mode === 'mixed' ? (
              <>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te leading-snug">
                  {product.nameTe}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-[#2B1810] mt-1">{product.nameEn}</p>
              </>
            ) : (
              <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te leading-snug">
                {pick(product.nameTe, product.nameEn)}
              </h1>
            )}
            <p className="text-xs text-[#6E4A2E] mt-1">SKU: {product.sku}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-[#6E1818]">{formatINR(displayPrice)}</span>
            {activeVariant.salePrice && activeVariant.salePrice < activeVariant.price && (
              <span className="text-lg text-[#8A6848] line-through">{formatINR(activeVariant.price)}</span>
            )}
            <span className="text-xs font-semibold text-[#2D5A36]">
              {pick('పన్నులతో సహా', 'Incl. of all taxes')}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#2B1810] leading-relaxed font-te">
            {pick(product.descTe, product.descEn)}
          </p>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6E4A2E]">
              {pick('పరిమాణం / బరువు ఎంచుకోండి', 'Select Weight / Size')}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => {
                const selected = v.id === activeVariant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
                      selected
                        ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]'
                        : 'bg-[#FCF8F0] text-[#2B1810] border-[#C8A972]'
                    }`}
                  >
                    {pick(v.labelTe, v.labelEn)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => addToCart(product.id, activeVariant.id, 1, true)}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-[#F4D078]" />
              <span>{pick('బ్యాగ్‌లో వేయండి', 'Add to Pooja Bag')}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                addToCart(product.id, activeVariant.id, 1, false);
                router.push('/checkout');
              }}
              className="min-h-[48px] px-5 py-3 rounded-xl border-2 border-[#B8862D] bg-[#FCF8F0] hover:bg-[#F6EDE0] text-[#2B1810] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-5 h-5 text-[#D4911E]" />
              <span>{pick('ఇప్పుడే కొనండి', 'Buy Now')}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] font-semibold text-sm inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#F4D078]" />
              <span>{pick('WhatsApp లో ఆర్డర్ చేయండి', 'Order via WhatsApp')}</span>
            </a>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#C8A972] bg-[#FCF8F0] text-[#6E1818] font-semibold text-sm inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#6E1818]' : ''}`} />
              <span>{wishlisted ? pick('సేవ్ అయింది', 'Saved') : pick('సేవ్', 'Save')}</span>
            </button>
          </div>

          <div className="sdt-manuscript-card rounded-2xl p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6E4A2E] inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#2D5A36]" />
              {pick('డెలివరీ అంచనా తనిఖీ చేయండి', 'Check Delivery Estimate')}
            </p>
            <form onSubmit={handleCheckPincode} className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="w-4 h-4 text-[#B8862D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder={pick('పిన్‌కోడ్ (ఉదా: 500001)', 'Enter 6-digit Pincode (e.g. 500001)')}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#2B1810] text-[#FCF8F0] text-sm font-semibold cursor-pointer"
              >
                {pick('తనిఖీ', 'Check')}
              </button>
            </form>
            {pincodeMsg && <p className="text-xs font-semibold text-[#2D5A36] font-te">{pincodeMsg}</p>}
          </div>

          <div className="sdt-talapatra-card rounded-2xl p-4 sm:p-5 relative">
            <BrassRivetCorners />
            <button
              type="button"
              onClick={() => setVidhiOpen((o) => !o)}
              className="w-full flex items-center justify-between text-left px-2 cursor-pointer"
            >
              <span className="text-base sm:text-lg font-bold text-[#6E1818] font-display-te">
                {pick('పూజా విధి & శాస్త్ర విశిష్టత', 'Shastra & Pooja Vidhi Usage')}
              </span>
              {vidhiOpen ? <ChevronUp className="w-5 h-5 text-[#6E1818]" /> : <ChevronDown className="w-5 h-5 text-[#6E1818]" />}
            </button>
            {vidhiOpen && (
              <div className="mt-3 pt-3 border-t border-[#C8A972]/60 px-2 text-sm text-[#2B1810] leading-relaxed font-te">
                {pick(product.poojaVidhiTe, product.poojaVidhiEn)}
              </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('సంబంధిత పూజా వస్తువులు', 'Related Sacred Items')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
