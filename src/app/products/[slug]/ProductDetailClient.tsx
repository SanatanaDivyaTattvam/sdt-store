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
  const { addToCart, addBundleToCart, toggleWishlist, isWishlisted, reviews, addReview } = useStore();
  const router = useRouter();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? '');
  const [pincode, setPincode] = useState('');
  const [pincodeMsg, setPincodeMsg] = useState<string | null>(null);
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [vidhiOpen, setVidhiOpen] = useState(true);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [excerptOpen, setExcerptOpen] = useState(false);
  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  const activeVariant = product.variants.find((v) => v.id === variantId) || product.variants[0];
  const displayPrice = activeVariant.salePrice ?? activeVariant.price;
  const wishlisted = isWishlisted(product.id);

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const fbtItems = [product, ...PRODUCTS.filter((p) => p.id !== product.id).slice(0, 2)];
  const fbtTotal = fbtItems.reduce((sum, item) => sum + (item.salePrice ?? item.price), 0);
  const productReviews = reviews.filter((r) => r.approved && r.productId === product.id);

  const handleCheckPincode = async (e: React.FormEvent) => {
    e.preventDefault();
    const pin = pincode.trim();
    if (!/^\d{6}$/.test(pin)) {
      setPincodeMsg(pick('సరైన 6 అంకెల పిన్‌కోడ్ నమోదు చేయండి', 'Please enter a valid 6-digit Indian pincode'));
      return;
    }
    setPincodeLoading(true);
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const json = await res.json();
      const po = json?.[0]?.PostOffice?.[0];
      if (po) {
        const isSouth = ['Telangana', 'Andhra Pradesh', 'Karnataka', 'Tamil Nadu'].includes(po.State);
        setPincodeMsg(
          pick(
            `${po.District}, ${po.State} (${pin}): ${isSouth ? '2–3 రోజుల్లో' : '4–5 రోజుల్లో'} భద్రంగా డెలివరీ చేయబడుతుంది ✓`,
            `${po.District}, ${po.State} (${pin}): ${isSouth ? 'Express 2–3 days' : 'Standard 4–5 days'} Temple-Safe Delivery ✓`
          )
        );
      } else {
        setPincodeMsg(pick(`పిన్‌కోడ్ ${pin}: 4–5 రోజుల్లో డెలివరీ ✓`, `Pincode ${pin}: 4–5 days delivery ✓`));
      }
    } catch {
      const isSouth = /^[56]/.test(pin);
      setPincodeMsg(
        isSouth
          ? pick(`పిన్‌కోడ్ ${pin}: 2–3 రోజుల్లో డెలివరీ ✓`, `Pincode ${pin}: Express 2–3 days delivery ✓`)
          : pick(`పిన్‌కోడ్ ${pin}: 4–5 రోజుల్లో డెలివరీ ✓`, `Pincode ${pin}: Standard 4–5 days delivery ✓`)
      );
    } finally {
      setPincodeLoading(false);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview({
      productId: product.id,
      authorName: revName.trim(),
      city: revCity.trim() || 'India',
      rating: revRating,
      comment: revComment.trim(),
    });
    setRevName('');
    setRevCity('');
    setRevComment('');
  };

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049';
  const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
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
                {product.sattvicPureVeg
                  ? pick('100% సాత్విక శుద్ధ శాకాహారం', 'Sattvic Pure-Veg • No Preservatives')
                  : pick('100% శుద్ధ ఆలయ నాణ్యత', '100% Shuddha Temple Grade')}
              </span>
            )}
            {product.largePrint && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#6E1818] text-[#F4D078] text-xs font-bold">
                {pick('పెద్ద అక్షరాల ముద్రణ (పెద్దల కోసం)', 'Large-Print Elder Friendly')}
              </span>
            )}
            {product.craftOrigin && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D4911E] text-[#2B1810] text-xs font-bold">
                {product.craftOrigin}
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
                disabled={pincodeLoading}
                className="px-4 py-2 rounded-lg bg-[#2B1810] text-[#FCF8F0] text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                {pincodeLoading ? '...' : pick('తనిఖీ', 'Check')}
              </button>
            </form>
            {pincodeMsg && <p className="text-xs font-semibold text-[#2D5A36] font-te">{pincodeMsg}</p>}
          </div>

          {/* Category-Aware Talapatra Details Accordion */}
          <div className="sdt-talapatra-card rounded-2xl p-4 sm:p-5 relative space-y-3">
            <BrassRivetCorners />
            <button
              type="button"
              onClick={() => setVidhiOpen((o) => !o)}
              className="w-full flex items-center justify-between text-left px-2 cursor-pointer"
            >
              <span className="text-base sm:text-lg font-bold text-[#6E1818] font-display-te">
                {product.category === 'traditional-foods'
                  ? pick('పదార్థాలు & నిల్వ కాలం', 'Ingredients & Shelf Life')
                  : product.fabric
                    ? pick('వస్త్ర వివరాలు & సంరక్షణ', 'Fabric & Wash Care')
                    : product.craftOrigin
                      ? pick('హస్తకళా విశిష్టత & భద్రత', 'Craft Origin & Safety')
                      : product.pageCount
                        ? pick('గ్రంథ వివరాలు & నమూనా', 'Book Specs & Preview')
                        : pick('పూజా విధి & శాస్త్ర విశిష్టత', 'Shastra & Pooja Vidhi Usage')}
              </span>
              {vidhiOpen ? <ChevronUp className="w-5 h-5 text-[#6E1818]" /> : <ChevronDown className="w-5 h-5 text-[#6E1818]" />}
            </button>
            {vidhiOpen && (
              <div className="mt-2 pt-3 border-t border-[#C8A972]/60 px-2 text-sm text-[#2B1810] leading-relaxed font-te space-y-2">
                <p>{pick(product.poojaVidhiTe, product.poojaVidhiEn)}</p>
                {product.ingredients && (
                  <p className="text-xs"><strong>Ingredients:</strong> {product.ingredients} • <strong>Shelf Life:</strong> {product.shelfLife}</p>
                )}
                {product.category === 'traditional-foods' && (
                  <div className="mt-2 rounded-xl bg-[#F0FAF2] border border-[#2D5A36]/30 p-3 text-xs text-[#1D4025] space-y-1">
                    <p>
                      <strong>{pick('నిల్వ సూచనలు:', 'Storage Instructions:')}</strong>{' '}
                      {pick('గాలి చొరబడని డబ్బాలో చల్లని, పొడి ప్రదేశంలో నిల్వ చేయండి.', 'Store in a cool, dry place in an airtight container.')}
                    </p>
                    <p>
                      <strong>{pick('అలర్జీ గమనిక:', 'Allergen Notice:')}</strong>{' '}
                      {pick('పల్లీలు, నువ్వులు, గోధుమ, నెయ్యి/పాల పదార్థాలు ప్రాసెస్ చేసే వంటగదిలో తయారు చేయబడింది.', 'Prepared in a kitchen that handles peanuts, sesame, dairy (desi ghee), and wheat.')}
                    </p>
                    <p>
                      <strong>{pick('బెస్ట్ బిఫోర్:', 'Best Before:')}</strong> {product.shelfLife || pick('30 రోజులు (తయారీ తేదీ నుండి)', '30 days from date of packing')}
                    </p>
                    <p>
                      <strong>FSSAI License No.:</strong> Pending / Editable via Admin Store Settings
                    </p>
                  </div>
                )}
                {product.fabric && (
                  <div className="text-xs space-y-1">
                    <p><strong>Fabric:</strong> {product.fabric}</p>
                    <p><strong>Wash Care:</strong> {product.washCare}</p>
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="text-[#6E1818] font-bold underline cursor-pointer"
                    >
                      {pick('సైజు గైడ్ చూడండి →', 'Open Interactive Size Guide →')}
                    </button>
                  </div>
                )}
                {product.craftOrigin && (
                  <p className="text-xs">
                    <strong>Origin:</strong> {product.craftOrigin} • <strong>Age:</strong> {product.ageGroup} • 100% Natural Wood &amp; Non-Toxic Dyes
                  </p>
                )}
                {product.pageCount && (
                  <div className="text-xs space-y-1">
                    <p>
                      <strong>Language:</strong> {product.bookLanguage} • <strong>Pages:</strong> {product.pageCount} • <strong>Binding:</strong> {product.binding}
                    </p>
                    {product.sampleExcerpt && (
                      <button
                        type="button"
                        onClick={() => setExcerptOpen(true)}
                        className="text-[#6E1818] font-bold underline cursor-pointer"
                      >
                        {pick('నమూనా పేజీ / శ్లోకం చదవండి →', 'Read Sample Story / Shloka Excerpt →')}
                      </button>
                    )}
                  </div>
                )}
                <div className="mt-2 pt-2 border-t border-[#C8A972]/40 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#6E4A2E]">
                  <p><strong>{pick('దేశం:', 'Country of Origin:')}</strong> India</p>
                  <p><strong>{pick('ప్యాక్ చేసినవారు:', 'Packed & Marketed by:')}</strong> SDT Store (Hyderabad)</p>
                  <p><strong>{pick('పన్నులు:', 'Taxes:')}</strong> {pick('MRP (అన్ని పన్నులతో సహా)', 'MRP incl. of all taxes')}</p>
                  <p><strong>{pick('విధానం:', 'Policy:')}</strong> {pick('రిటర్న్ / రీప్లేస్‌మెంట్ లేదు', 'No Returns / No Replacements')}</p>
                </div>
              </div>
            )}
          </div>

          {sizeGuideOpen && (
            <div className="fixed inset-0 z-50 bg-[#2B1810]/70 flex items-center justify-center p-4">
              <div className="w-full max-w-md bg-[#FCF8F0] border-2 border-[#B8862D] rounded-2xl p-5 space-y-3">
                <h3 className="text-lg font-bold text-[#6E1818]">{pick('సంప్రదాయ వస్త్ర సైజు గైడ్', 'Heritage Attire Size Guide')}</h3>
                <p className="text-xs text-[#6E4A2E]">Sarees: 5.5m + 0.8m Blouse • Adults Kurta: M(38), L(40), XL(42), XXL(44) • Kids: 2–3Y, 4–6Y, 7–12Y.</p>
                <button type="button" onClick={() => setSizeGuideOpen(false)} className="px-4 py-2 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-xs font-bold cursor-pointer">Close</button>
              </div>
            </div>
          )}

          {excerptOpen && (
            <div className="fixed inset-0 z-50 bg-[#2B1810]/70 flex items-center justify-center p-4">
              <div className="w-full max-w-md sdt-talapatra-card rounded-2xl p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#6E1818] font-display-te">{pick('నమూనా శ్లోకం / కథ', 'Sample Excerpt Preview')}</h3>
                <p className="text-base leading-relaxed text-[#2B1810] font-te bg-[#FCF8F0] p-4 rounded-xl border border-[#C8A972]">{product.sampleExcerpt}</p>
                <button type="button" onClick={() => setExcerptOpen(false)} className="px-4 py-2 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-xs font-bold cursor-pointer">Close</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Frequently Bought Together */}
      <section className="sdt-manuscript-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider font-bold text-[#B8862D]">
              {pick('సంపూర్ణ పూజా కాంబో', 'Sacred Combo')}
            </p>
            <h2 className="text-xl font-bold text-[#6E1818] font-display-te">
              {pick('తరచుగా కలిపి కొనేవి', 'Frequently Bought Together')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => addBundleToCart(fbtItems.map((i) => i.id))}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] text-sm font-bold cursor-pointer"
          >
            {pick(`అన్నీ బ్యాగ్‌లో వేయండి • ${formatINR(fbtTotal)}`, `Add All 3 to Bag • ${formatINR(fbtTotal)}`)}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {fbtItems.map((item) => (
            <Link
              key={`fbt-${item.id}`}
              href={`/products/${item.slug}`}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F6EDE0] border border-[#DCC8A8] hover:border-[#B8862D]"
            >
              <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0">
                <ProductArtwork category={item.category} slug={item.slug} image={item.image} alt={item.nameEn} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#2B1810] truncate font-te">{pick(item.nameTe, item.nameEn)}</p>
                <p className="text-sm font-extrabold text-[#6E1818]">{formatINR(item.salePrice ?? item.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Verified Customer Reviews */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#6E1818] font-display-te">
          {pick('భక్తుల సమీక్షలు', 'Verified Devotee Reviews')} ({productReviews.length})
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            {productReviews.length === 0 ? (
              <div className="sdt-manuscript-card rounded-2xl p-5 text-sm text-[#6E4A2E]">
                {pick('ఈ వస్తువుకు మొదటి సమీక్ష రాయండి.', 'Be the first devotee to review this sacred item.')}
              </div>
            ) : (
              productReviews.map((rev) => (
                <div key={rev.id} className="sdt-manuscript-card rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#6E1818]">{rev.authorName} ({rev.city})</span>
                    <span className="text-[#D4911E] font-bold">{'★'.repeat(rev.rating)}</span>
                  </div>
                  <p className="text-sm text-[#2B1810]">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
          <form onSubmit={handleReviewSubmit} className="lg:col-span-5 sdt-manuscript-card rounded-2xl p-4 space-y-3 h-fit">
            <p className="text-sm font-bold text-[#6E1818]">{pick('మీ అభిప్రాయం రాయండి', 'Write a Review')}</p>
            <input
              type="text"
              required
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              placeholder={pick('మీ పేరు *', 'Your Name *')}
              className="w-full px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={revCity}
                onChange={(e) => setRevCity(e.target.value)}
                placeholder={pick('నగరం', 'City')}
                className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
              />
              <select
                value={revRating}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>{r} ★</option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              required
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder={pick('మీ అనుభవం...', 'Share your experience...')}
              className="w-full px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm cursor-pointer"
            >
              {pick('సమీక్ష సమర్పించండి', 'Submit Review')}
            </button>
          </form>
        </div>
      </section>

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
