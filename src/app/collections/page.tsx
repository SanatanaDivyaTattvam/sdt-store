'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CATEGORIES, DEITIES } from '@/data/content';
import { PRODUCTS, type CategorySlug, type DeityTag, type OccasionTag } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { SacredMandalaBackdrop } from '@/components/Sacred3D';

type PriceTier = 'all' | 'in-stock' | 'under-500' | '500-1000' | 'above-1000';
type SortMode = 'recommended' | 'price-asc' | 'price-desc' | 'newest';

function CollectionsContent() {
  const searchParams = useSearchParams();
  const { pick } = useLanguage();

  const initialCategory = (searchParams.get('category') as CategorySlug | 'all') || 'all';
  const initialDeity = (searchParams.get('deity') as DeityTag) || 'all';
  const initialOccasion = (searchParams.get('occasion') as OccasionTag | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [deity, setDeity] = useState<DeityTag>(initialDeity);
  const [occasion, setOccasion] = useState<OccasionTag | 'all'>(initialOccasion);
  const [priceTier, setPriceTier] = useState<PriceTier>('all');
  const [sortBy, setSortBy] = useState<SortMode>('recommended');
  const [keyword, setKeyword] = useState(initialQuery);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    if (keyword.trim()) {
      const q = keyword.trim().toLowerCase();
      list = list.filter((p) =>
        [p.nameTe, p.nameEn, p.descTe, p.descEn, ...p.searchKeywords].join(' ').toLowerCase().includes(q)
      );
    }

    if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }
    if (deity !== 'all') {
      list = list.filter((p) => p.deities.includes(deity));
    }
    if (occasion !== 'all') {
      list = list.filter((p) => p.occasions.includes(occasion));
    }
    if (priceTier === 'in-stock') {
      list = list.filter((p) => p.inStock);
    } else if (priceTier === 'under-500') {
      list = list.filter((p) => (p.salePrice ?? p.price) < 500);
    } else if (priceTier === '500-1000') {
      list = list.filter((p) => {
        const pr = p.salePrice ?? p.price;
        return pr >= 500 && pr <= 1000;
      });
    } else if (priceTier === 'above-1000') {
      list = list.filter((p) => (p.salePrice ?? p.price) > 1000);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    } else if (sortBy === 'newest') {
      list.reverse();
    } else {
      list.sort((a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)));
    }

    return list;
  }, [category, deity, occasion, priceTier, sortBy, keyword]);

  const resetAll = () => {
    setCategory('all');
    setDeity('all');
    setOccasion('all');
    setPriceTier('all');
    setKeyword('');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="relative rounded-2xl overflow-hidden border border-[#B8862D]/70 bg-gradient-to-r from-[#FCF8F0] via-[#F7ECDA] to-[#FCF8F0] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shadow-md animate-sdt-unveil">
        <SacredMandalaBackdrop className="absolute -right-24 -top-24 opacity-50" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            {pick('సనాతన దివ్య తత్త్వం', 'SDT Sacred Catalog')}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('పూజా సామగ్రి & ఇత్తడి కళాఖండాలు', 'Sacred Pooja & Brassware Collection')}
          </h1>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <span className="text-sm font-semibold text-[#6E4A2E]">
            {pick(`${filtered.length} వస్తువులు`, `${filtered.length} Items`)}
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-sm font-semibold text-[#2B1810]"
          >
            <option value="recommended">{pick('సిఫార్సు చేసినవి', 'Recommended')}</option>
            <option value="price-asc">{pick('ధర: తక్కువ నుండి ఎక్కువ', 'Price: Low to High')}</option>
            <option value="price-desc">{pick('ధర: ఎక్కువ నుండి తక్కువ', 'Price: High to Low')}</option>
            <option value="newest">{pick('కొత్తవి', 'Newest')}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-5 sdt-manuscript-card rounded-2xl p-4 h-fit">
          <div className="flex items-center justify-between border-b border-[#DCC8A8] pb-2">
            <span className="inline-flex items-center gap-2 font-bold text-sm text-[#6E1818]">
              <SlidersHorizontal className="w-4 h-4" />
              {pick('ఫిల్టర్లు', 'Filters')}
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="text-xs font-semibold text-[#B8862D] hover:underline cursor-pointer"
            >
              {pick('రీసెట్', 'Reset')}
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#6E4A2E] mb-1.5">
              {pick('పదంతో వెతకండి', 'Keyword')}
            </label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder={pick('ఉదా: దీపం, పసుపు...', 'e.g. Deepam, Pasupu...')}
              className="w-full px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm text-[#2B1810]"
            />
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">
              {pick('వర్గం', 'Category')}
            </p>
            <div className="space-y-1.5 text-sm">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`w-full text-left px-3 py-1.5 rounded-lg cursor-pointer ${
                  category === 'all' ? 'bg-[#6E1818] text-[#FCF8F0] font-semibold' : 'hover:bg-[#F6EDE0]'
                }`}
              >
                {pick('అన్ని వర్గాలు', 'All Categories')}
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCategory(c.slug)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg font-te cursor-pointer ${
                    category === c.slug ? 'bg-[#6E1818] text-[#FCF8F0] font-semibold' : 'hover:bg-[#F6EDE0]'
                  }`}
                >
                  {pick(c.nameTe, c.nameEn)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">
              {pick('దైవం', 'Deity')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setDeity('all')}
                className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                  deity === 'all' ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#F6EDE0] border-[#C8A972]'
                }`}
              >
                {pick('అందరూ', 'All')}
              </button>
              {DEITIES.map((d) => (
                <button
                  key={d.tag}
                  type="button"
                  onClick={() => setDeity(d.tag)}
                  className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer font-te ${
                    deity === d.tag ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#F6EDE0] border-[#C8A972]'
                  }`}
                >
                  {pick(d.nameTe, d.nameEn)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">
              {pick('ధర పరిధి', 'Price Tier')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { k: 'all', te: 'అన్నీ', en: 'All' },
                  { k: 'in-stock', te: 'స్టాక్‌లో', en: 'In Stock' },
                  { k: 'under-500', te: '₹500 లోపు', en: 'Under ₹500' },
                  { k: '500-1000', te: '₹500–₹1,000', en: '₹500–₹1,000' },
                  { k: 'above-1000', te: '₹1,000+', en: 'Above ₹1,000' },
                ] as { k: PriceTier; te: string; en: string }[]
              ).map((t) => (
                <button
                  key={t.k}
                  type="button"
                  onClick={() => setPriceTier(t.k)}
                  className={`px-2.5 py-1 rounded-full text-xs border cursor-pointer ${
                    priceTier === t.k ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#F6EDE0] border-[#C8A972]'
                  }`}
                >
                  {pick(t.te, t.en)}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="sdt-manuscript-card rounded-2xl p-10 text-center space-y-3">
              <p className="text-base font-semibold text-[#2B1810] font-te">
                {pick('మీరు ఎంచుకున్న ఫిల్టర్లకు వస్తువులు లేవు.', 'No sacred items match these filters.')}
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="px-5 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-sm font-semibold cursor-pointer"
              >
                {pick('అన్నీ చూపించు', 'Show All Products')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-12 text-center">Loading SDT Catalog...</div>}>
      <CollectionsContent />
    </Suspense>
  );
}
