'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStoreConfig, type FoodSubcategorySlug } from '@/context/StoreConfigContext';
import { CATEGORIES, DEITIES, FOOD_SUBCATEGORIES, HUBS } from '@/data/content';
import {
  getFoodSubcategory,
  getProductHub,
  PRODUCTS,
  type CategorySlug,
  type DeityTag,
  type HubSlug,
  type OccasionTag,
} from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { TholuBommalataBanner } from '@/components/TholuBommalataBanner';
import type { TholuSceneKey } from '@/components/tholu-scenes/TholuSceneRegistry';

type PriceTier = 'all' | 'in-stock' | 'under-500' | '500-1000' | 'above-1000';
type SortMode = 'recommended' | 'price-asc' | 'price-desc' | 'newest';

function CollectionsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { pick } = useLanguage();
  const { isFoodsOnly, isCategoryVisible, isFoodSubcategoryVisible, isProductVisible } = useStoreConfig();

  const initialHub = (searchParams.get('hub') as HubSlug | 'all') || 'all';
  const initialCategory = (searchParams.get('category') as CategorySlug | 'all') || 'all';
  const initialFoodSub = (searchParams.get('foodSub') as FoodSubcategorySlug | 'all') || 'all';
  const initialDeity = (searchParams.get('deity') as DeityTag) || 'all';
  const initialOccasion = (searchParams.get('occasion') as OccasionTag | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [hub, setHub] = useState<HubSlug | 'all'>(initialHub);
  const [category, setCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [foodSub, setFoodSub] = useState<FoodSubcategorySlug | 'all'>(initialFoodSub);
  const [deity, setDeity] = useState<DeityTag>(initialDeity);
  const [occasion, setOccasion] = useState<OccasionTag | 'all'>(initialOccasion);
  const [genderAge, setGenderAge] = useState<'all' | 'women' | 'men' | 'girls' | 'boys'>('all');
  const [largePrintOnly, setLargePrintOnly] = useState(false);
  const [sattvicOnly, setSattvicOnly] = useState(false);
  const [priceTier, setPriceTier] = useState<PriceTier>('all');
  const [sortBy, setSortBy] = useState<SortMode>('recommended');
  const [keyword, setKeyword] = useState(initialQuery);

  // Redirect cleanly to Home if a disabled category or food subcategory URL is visited directly
  useEffect(() => {
    if (category !== 'all' && !isCategoryVisible(category)) {
      router.replace('/');
      return;
    }
    if (foodSub !== 'all' && !isFoodSubcategoryVisible(foodSub)) {
      router.replace('/');
    }
  }, [category, foodSub, isCategoryVisible, isFoodSubcategoryVisible, router]);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(isProductVisible);

    if (keyword.trim()) {
      const q = keyword.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.category === 'traditional-foods' &&
          [p.nameTe, p.nameEn, p.descTe, p.descEn, p.ingredients || '', ...p.searchKeywords]
            .join(' ')
            .toLowerCase()
            .includes(q)
      );
    }

    if (hub !== 'all') {
      list = list.filter((p) => getProductHub(p.category) === hub);
    }
    if (category !== 'all') {
      list = list.filter((p) => p.category === category);
    }
    if (foodSub !== 'all') {
      list = list.filter((p) => getFoodSubcategory(p) === foodSub);
    }
    if (deity !== 'all') {
      list = list.filter((p) => p.deities.includes(deity));
    }
    if (occasion !== 'all') {
      list = list.filter((p) => p.occasions.includes(occasion));
    }
    if (genderAge !== 'all') {
      list = list.filter((p) => p.genderAge === genderAge);
    }
    if (largePrintOnly) {
      list = list.filter((p) => p.largePrint);
    }
    if (sattvicOnly) {
      list = list.filter((p) => p.sattvicPureVeg);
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
  }, [isProductVisible, hub, category, foodSub, deity, occasion, genderAge, largePrintOnly, sattvicOnly, priceTier, sortBy, keyword]);

  const resetAll = () => {
    setHub('all');
    setCategory('all');
    setFoodSub('all');
    setDeity('all');
    setOccasion('all');
    setGenderAge('all');
    setLargePrintOnly(false);
    setSattvicOnly(false);
    setPriceTier('all');
    setKeyword('');
  };

  const activeScene: TholuSceneKey =
    isFoodsOnly || category === 'traditional-foods' || hub === 'traditional-foods'
      ? 'ghatotkacha-feast'
      : category === 'daily-pooja'
        ? 'daily-pooja'
        : category === 'brass-utensils' || category === 'devotional-idols'
          ? 'brass-idols'
          : category === 'vratham-kits' || category === 'photo-frames'
            ? 'vratham-kits'
            : category === 'womens-attire' || category === 'mens-attire' || category === 'kids-attire' || hub === 'heritage-attire'
              ? 'traditional-attire'
              : category === 'kids-toys'
                ? 'traditional-toys'
                : category === 'kids-books'
                  ? 'kids-books'
                  : category === 'elders-books' || hub === 'spiritual-books'
                    ? 'elder-books'
                    : 'hero';

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-6">
      <TholuBommalataBanner
        scene={activeScene}
        compact
        badgeTe={isFoodsOnly ? '100% స్వచ్ఛమైన సంప్రదాయ రుచులు' : 'సనాతన దివ్య తత్త్వం • 82+ వస్తువులు'}
        badgeEn={isFoodsOnly ? 'SDT Foods • No Preservatives' : 'SDT Sanatana Lifestyle • 82+ Items'}
        titleTe={isFoodsOnly ? 'SDT ఫుడ్స్ • చెక్కలు, సున్నుండలు & ఆవకాయ' : 'పూజ, వస్త్రాలు, ఆహారాలు, బొమ్మలు & గ్రంథాలు'}
        titleEn={isFoodsOnly ? 'SDT Foods — Authentic Telugu Snacks & Pickles' : 'Sacred Pooja, Attire, Foods, Toys & Books'}
        descTe={
          isFoodsOnly
            ? 'కారం తినుబండారాలు, తీపి వంటకాలు, నిల్వ పచ్చళ్లు, కారం పొడులు & దేశీ ఆవు నెయ్యి'
            : '100% శుద్ధ ఆలయ సామగ్రి, చేనేత వస్త్రాలు, సాత్విక ఆహారాలు, కొండపల్లి బొమ్మలు & పెద్దల గ్రంథాలు'
        }
        descEn={
          isFoodsOnly
            ? 'Filter across Savouries, Sweets, Authentic Pickles, Podis & Organic Staples'
            : 'Filter across all enabled departments by Hub, Deity, Attire, Large-Print & Price Tier'
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-sm font-bold text-[#9E0000]">
          {pick(
            `${filtered.length} వస్తువులు లభించాయి`,
            `${filtered.length} ${isFoodsOnly ? 'Delicious Items' : 'Sacred Items'} Found`
          )}
        </span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortMode)}
          className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FFFDF8] border border-[#D48C12] text-sm font-semibold text-[#3D1409]"
        >
          <option value="recommended">{pick('సిఫార్సు చేసినవి', 'Recommended')}</option>
          <option value="price-asc">{pick('ధర: తక్కువ నుండి ఎక్కువ', 'Price: Low to High')}</option>
          <option value="price-desc">{pick('ధర: ఎక్కువ నుండి తక్కువ', 'Price: High to Low')}</option>
          <option value="newest">{pick('కొత్తవి', 'Newest')}</option>
        </select>
      </div>

      {/* Quick Hub / Food Subcategory Pills */}
      {isFoodsOnly ? (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => {
              setFoodSub('all');
              setCategory('all');
            }}
            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer ${
              foodSub === 'all' ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#FCF8F0] border-[#C8A972]'
            }`}
          >
            {pick('అన్ని రుచులు', 'All SDT Foods')}
          </button>
          {FOOD_SUBCATEGORIES.filter((s) => isFoodSubcategoryVisible(s.slug)).map((sub) => (
            <button
              key={sub.slug}
              type="button"
              onClick={() => setFoodSub(sub.slug)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer font-te ${
                foodSub === sub.slug ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#FCF8F0] border-[#C8A972]'
              }`}
            >
              {sub.emoji} {pick(sub.nameTe, sub.nameEn)}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => {
              setHub('all');
              setCategory('all');
            }}
            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer ${
              hub === 'all' ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#FCF8F0] border-[#C8A972]'
            }`}
          >
            {pick('అన్ని విభాగాలు', 'All Hubs')}
          </button>
          {HUBS.filter((h) => h.categories.some((c) => isCategoryVisible(c))).map((h) => (
            <button
              key={h.slug}
              type="button"
              onClick={() => {
                setHub(h.slug);
                setCategory('all');
              }}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer font-te ${
                hub === h.slug ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#FCF8F0] border-[#C8A972]'
              }`}
            >
              {pick(h.nameTe, h.nameEn)}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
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

          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder={pick('ఉదా: చెక్కలు, సున్నుండలు, ఆవకాయ...', 'Search Chekkalu, Sunnundalu, Avakaya...')}
            className="w-full px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm text-[#2B1810]"
          />

          {/* Department List */}
          <div>
            <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">
              {isFoodsOnly ? pick('రుచుల విభాగం', 'Food Category') : pick('విభాగం', 'Department')}
            </p>
            <div className="space-y-1 text-xs sm:text-sm max-h-56 overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  if (isFoodsOnly) setFoodSub('all');
                }}
                className={`w-full text-left px-3 py-1.5 rounded-lg cursor-pointer ${
                  (isFoodsOnly ? foodSub === 'all' : category === 'all')
                    ? 'bg-[#6E1818] text-[#FCF8F0] font-semibold'
                    : 'hover:bg-[#F6EDE0]'
                }`}
              >
                {isFoodsOnly ? pick('అన్ని రుచులు', 'All SDT Foods') : pick('అన్ని విభాగాలు', 'All Departments')}
              </button>
              {isFoodsOnly
                ? FOOD_SUBCATEGORIES.filter((s) => isFoodSubcategoryVisible(s.slug)).map((sub) => (
                    <button
                      key={sub.slug}
                      type="button"
                      onClick={() => setFoodSub(sub.slug)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg cursor-pointer font-te ${
                        foodSub === sub.slug ? 'bg-[#6E1818] text-[#FCF8F0] font-semibold' : 'hover:bg-[#F6EDE0]'
                      }`}
                    >
                      {sub.emoji} {pick(sub.nameTe, sub.nameEn)}
                    </button>
                  ))
                : CATEGORIES.filter((c) => isCategoryVisible(c.slug)).map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => {
                    setCategory(c.slug);
                    setHub('all');
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded-lg font-te cursor-pointer ${
                    category === c.slug ? 'bg-[#6E1818] text-[#FCF8F0] font-semibold' : 'hover:bg-[#F6EDE0]'
                  }`}
                >
                  {pick(c.nameTe, c.nameEn)}
                </button>
              ))}
            </div>
          </div>

          {/* Attire Gender/Age Filter (hidden in SDT Foods mode) */}
          {!isFoodsOnly && (
            <div>
              <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">{pick('వస్త్రాల వర్గం', 'Attire For')}</p>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'women', 'men', 'girls', 'boys'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGenderAge(g)}
                    className={`px-2.5 py-1 rounded-full text-xs border capitalize cursor-pointer ${
                      genderAge === g ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#F6EDE0] border-[#C8A972]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Special Badges Toggles */}
          <div className="space-y-2 border-t border-[#DCC8A8] pt-3 text-xs font-semibold">
            {!isFoodsOnly && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={largePrintOnly}
                  onChange={(e) => setLargePrintOnly(e.target.checked)}
                  className="accent-[#6E1818]"
                />
                <span>{pick('పెద్ద అక్షరాల పుస్తకాలు', 'Large-Print Elder Books')}</span>
              </label>
            )}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={sattvicOnly}
                onChange={(e) => setSattvicOnly(e.target.checked)}
                className="accent-[#2D5A36]"
              />
              <span>{pick('100% సాత్విక ఆహారాలు', 'Sattvic Pure-Veg Foods')}</span>
            </label>
          </div>

          {/* Deity Filter (hidden in SDT Foods mode) */}
          {!isFoodsOnly && (
            <div>
              <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">{pick('దైవం', 'Deity')}</p>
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
          )}

          {/* Price Tier */}
          <div>
            <p className="text-xs font-bold uppercase text-[#6E4A2E] mb-2">{pick('ధర పరిధి', 'Price Tier')}</p>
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

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="sdt-manuscript-card rounded-2xl p-10 text-center space-y-3">
              <p className="text-base font-semibold text-[#2B1810] font-te">
                {pick('మీరు ఎంచుకున్న ఫిల్టర్లకు వస్తువులు లేవు.', 'No items match these filters.')}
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
