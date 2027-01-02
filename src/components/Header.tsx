'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import {
  ChevronDown,
  Heart,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { useStoreConfig } from '@/context/StoreConfigContext';
import { CATEGORIES, FOOD_SUBCATEGORIES, FOOD_TRENDING_SEARCHES, HUBS, MEGA_MENU_GROUPS, TRENDING_SEARCHES } from '@/data/content';
import { formatINR, PRODUCTS, type LanguageMode } from '@/data/products';
import { calculatePanchangam } from '@/lib/panchangamEngine';
import { LotusKalashEmblem, ProductArtwork } from './SacredMotifs';

const LANG_OPTIONS: { value: LanguageMode; label: string }[] = [
  { value: 'mixed', label: 'తెలుగు + EN' },
  { value: 'te', label: 'తెలుగు' },
  { value: 'en', label: 'EN' },
];

export function Header() {
  const { mode, setMode, pick } = useLanguage();
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    setQuickViewProduct,
  } = useStore();
  const { isFoodsOnly, isCategoryVisible, isFoodSubcategoryVisible, isProductVisible } = useStoreConfig();

  const [searchQuery, setSearchQuery] = useState('');
  const [desktopSearchFocused, setDesktopSearchFocused] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const visibleProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === 'traditional-foods' && isProductVisible(p)),
    [isProductVisible]
  );
  const activeTrending = FOOD_TRENDING_SEARCHES;
  const visibleFoodSubs = useMemo(
    () => FOOD_SUBCATEGORIES.filter((s) => isFoodSubcategoryVisible(s.slug)),
    [isFoodSubcategoryVisible]
  );
  const visibleMegaGroups = useMemo(() => {
    return MEGA_MENU_GROUPS.filter((g) => {
      if (g.id === 'ritual-guides') return !isFoodsOnly;
      const hub = HUBS.find((h) => h.slug === g.id);
      if (!hub) return true;
      return hub.categories.some((c) => isCategoryVisible(c));
    });
  }, [isFoodsOnly, isCategoryVisible]);

  const fuse = useMemo(
    () =>
      new Fuse(visibleProducts, {
        keys: [
          { name: 'nameTe', weight: 2 },
          { name: 'nameEn', weight: 2 },
          { name: 'searchKeywords', weight: 2 },
          { name: 'descEn', weight: 1 },
          { name: 'descTe', weight: 1 },
          { name: 'ingredients', weight: 1 },
        ],
        threshold: 0.32,
        ignoreLocation: true,
      }),
    [visibleProducts]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return visibleProducts.slice(0, 6);
    return fuse.search(q).map((r) => r.item).filter((p) => p.category === 'traditional-foods').slice(0, 8);
  }, [searchQuery, fuse, visibleProducts]);

  const todayPanchangam = useMemo(() => calculatePanchangam(new Date()), []);

  const marqueeItems = isFoodsOnly
    ? [
        pick('శుభం కలుగుగాక • ₹499+ ఆర్డర్లకు ఉచిత డెలివరీ', 'Shubham • Free Delivery Above ₹499'),
        pick('100% స్వచ్ఛమైన అమ్మ చేతి తెలుగు రుచులు', '100% Homemade Telugu Snacks & Pickles'),
        pick('ప్రిజర్వేటివ్స్ లేని గానుగ నూనె & దేశీ ఆవు నెయ్యి', 'Zero Preservatives • Wood-Pressed Oils & A2 Ghee'),
        pick('WhatsApp ద్వారా సులభంగా ఆర్డర్ చేయండి', 'Order Easily via WhatsApp'),
      ]
    : [
        pick('శుభం కలుగుగాక • ₹499+ ఆర్డర్లకు ఉచిత డెలివరీ', 'Shubham Karoti Kalyanam • Free Delivery Above ₹499'),
        pick('₹1,000+ ఆర్డర్లకు ఉచిత పవిత్ర ఇత్తడి నాణెం', 'Free Sacred Brass Coin on ₹1,000+ Orders'),
        pick('100% శుద్ధ ఆలయ నాణ్యత పూజా సామగ్రి', '100% Shuddha Temple-Grade Pooja Samagri'),
        pick('SDT10 కోడ్‌తో 10% తగ్గింపు పొందండి', 'Use Code SDT10 for 10% OFF'),
      ];

  return (
    <>
      {/* 1. Crimson Kumkuma Top Announcement Bar + Live Panchangam Pill */}
      <div className="bg-[#9E0000] text-[#FFFFFF] border-b border-[#F7B733] flex items-center justify-between gap-2 px-2 sm:px-4 py-1 text-xs sm:text-sm font-medium">
        <div className="overflow-hidden flex-1 py-0.5">
          <div className="animate-sdt-marquee whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-3 mx-6">
                <span className="text-[#F7B733]">✦</span>
                <span className={mode !== 'en' ? 'font-te' : ''}>{item}</span>
              </span>
            ))}
          </div>
        </div>
        <Link
          href="/ritual-guides"
          className="hidden md:inline-flex items-center gap-1.5 shrink-0 px-3 py-0.5 rounded-full bg-[#F7B733] text-[#3D1409] text-[11px] font-bold hover:bg-[#FFFDF8] transition-colors whitespace-nowrap"
        >
          <span>
            {pick(
              `నేడు: ${todayPanchangam.tithi.te} • ${todayPanchangam.nakshatram.te} • పంచాంగం →`,
              `Today: ${todayPanchangam.tithi.en} • ${todayPanchangam.nakshatram.en} →`
            )}
          </span>
        </Link>
      </div>

      {/* 2. Saffron-Gold Sunburst Sticky Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-[#F7B733] via-[#E5841A] to-[#C95B0C] border-b-4 border-[#9E0000] shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between gap-2 sm:gap-3 h-16 sm:h-20">
            {/* Left: Mobile menu + Brand Emblem (strictly never shrinks or overlaps) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#FFFFFF]/60 bg-[#9E0000] text-[#FFFFFF] shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
                <LotusKalashEmblem className="w-10 h-10 sm:w-12 sm:h-12 min-w-[40px] min-h-[40px] shrink-0 transition-transform group-hover:scale-105" />
                <div className="shrink-0">
                  <span className="font-display-en block text-base sm:text-xl font-bold tracking-wide text-[#9E0000] drop-shadow-[0_1px_0_rgba(255,255,255,0.6)] leading-none whitespace-nowrap">
                    {isFoodsOnly ? 'SDT Foods' : 'SDT Store'}
                  </span>
                  <p className="text-[10px] sm:text-xs text-[#3D1409] font-bold font-te leading-tight whitespace-nowrap mt-0.5">
                    {isFoodsOnly
                      ? mode === 'en'
                        ? 'Sanatana Traditional Foods'
                        : 'సనాతన దివ్య రుచులు'
                      : mode === 'en'
                        ? 'Sanatana Divya Tattvam'
                        : 'సనాతన దివ్య తత్త్వం'}
                  </p>
                </div>
              </Link>
            </div>

            {/* Center: Expanded Live Search Bar on Big Screens (lg: 1024px+ without overlapping) */}
            <div className="hidden lg:block flex-1 max-w-md mx-2 min-w-0 relative">
              <div className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#FFFDF8] border-2 border-[#9E0000]/50 focus-within:border-[#9E0000] shadow-sm">
                <Search className="w-4 h-4 text-[#9E0000] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setDesktopSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setDesktopSearchFocused(false), 180)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setDesktopSearchFocused(true);
                  }}
                  placeholder={pick(
                    'చెక్కలు, సున్నుండలు, ఆవకాయ, పొడులు వెతకండి...',
                    'Search Chekkalu, Sunnundalu, Avakaya, Podis...'
                  )}
                  className="flex-1 min-w-0 bg-transparent text-sm text-[#3D1409] placeholder:text-[#6E4A2E] focus:outline-none font-te"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-[#9E0000] font-semibold shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {desktopSearchFocused && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-[#FFFDF8] border-2 border-[#D48C12] rounded-2xl shadow-2xl p-3 space-y-2 max-h-[70vh] overflow-y-auto">
                  <div className="flex flex-wrap gap-1.5 pb-2 border-b border-[#E5B87A]/60">
                    {activeTrending.slice(0, 4).map((chip) => (
                      <button
                        key={`dt-${chip.query}`}
                        type="button"
                        onMouseDown={() => setSearchQuery(chip.query)}
                        className="px-2.5 py-1 rounded-full bg-[#FBF1DA] border border-[#D48C12]/60 text-[11px] font-semibold text-[#3D1409] hover:bg-[#9E0000] hover:text-[#FFFFFF] cursor-pointer"
                      >
                        {pick(chip.te, chip.en)}
                      </button>
                    ))}
                  </div>
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-[#6E4A2E] py-3 text-center">
                      {pick('ఫలితాలు లభించలేదు.', 'No matching items found.')}
                    </p>
                  ) : (
                    searchResults.slice(0, 5).map((p) => (
                      <Link
                        key={`ds-${p.id}`}
                        href={`/products/${p.slug}`}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#FBF1DA] transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[#E5B87A]">
                          <ProductArtwork category={p.category} slug={p.slug} image={p.image} alt={p.nameEn} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#3D1409] truncate font-te">{pick(p.nameTe, p.nameEn)}</p>
                          <p className="text-xs font-extrabold text-[#9E0000]">{formatINR(p.salePrice ?? p.price)}</p>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Desktop 3-Way Language Switcher Pill (lg: 1024px+ only; below lg it sits in sub-bar) */}
              <div
                role="group"
                aria-label="Language Mode"
                className="hidden lg:inline-flex items-center rounded-full bg-[#FFFDF8] border border-[#9E0000] p-0.5 shadow-inner shrink-0"
              >
                {LANG_OPTIONS.map((opt) => {
                  const active = mode === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMode(opt.value)}
                      className={`px-2 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#9E0000] text-[#FFFFFF] shadow-sm'
                          : 'text-[#3D1409] hover:text-[#9E0000]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Icon (< 1024px) */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[#9E0000]/50 bg-[#FFFDF8] text-[#9E0000] shrink-0 cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist (lg+) */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative w-10 h-10 hidden lg:flex items-center justify-center rounded-full border border-[#9E0000]/50 bg-[#FFFDF8] text-[#9E0000] hover:border-[#9E0000] transition-colors shrink-0"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#9E0000] text-[#FFFFFF] text-[11px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account (lg+) */}
              <Link
                href="/account"
                aria-label="Devotee Account"
                className="w-10 h-10 hidden lg:flex items-center justify-center rounded-full border border-[#9E0000]/50 bg-[#FFFDF8] text-[#9E0000] hover:border-[#9E0000] transition-colors shrink-0"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Pooja Bag (Cart) */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open Pooja Bag"
                className="relative h-10 px-3 sm:px-4 flex items-center gap-1.5 rounded-full bg-[#9E0000] text-[#FFFFFF] hover:bg-[#7A0000] transition-colors shadow-sm cursor-pointer border border-[#FFFDF8]/60 shrink-0 whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-[#F7B733] shrink-0" />
                <span className="hidden sm:inline text-xs sm:text-sm font-semibold">
                  {mode === 'te' ? 'బ్యాగ్' : 'Bag'}
                </span>
                <span className="min-w-[20px] h-[20px] px-1 rounded-full bg-[#F7B733] text-[#3D1409] text-xs font-extrabold flex items-center justify-center">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile & Tablet clean sub-bar (< 1024px) */}
          <div className="lg:hidden flex items-center justify-between gap-2 pb-2 pt-1 border-t border-[#9E0000]/20">
            <div
              role="group"
              aria-label="Mobile Language Mode"
              className="inline-flex items-center rounded-full bg-[#FFFDF8] border border-[#9E0000] p-0.5 shrink-0"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = mode === opt.value;
                return (
                  <button
                    key={`m-${opt.value}`}
                    type="button"
                    onClick={() => setMode(opt.value)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                      active ? 'bg-[#9E0000] text-[#FFFFFF]' : 'text-[#3D1409]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFDF8] border border-[#9E0000] text-xs font-semibold text-[#9E0000] shrink-0"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{wishlist.length}</span>
            </Link>
          </div>

          {/* Desktop Mega-Menu Navigation Bar */}
          <nav
            className="hidden lg:flex items-center justify-between bg-[#9E0000] text-[#FFFFFF] -mx-6 px-6 py-2 text-sm"
            aria-label="Primary Categories"
          >
            <div className="flex items-center gap-5">
              <Link
                href={isFoodsOnly ? '/collections?category=traditional-foods' : '/collections'}
                className="font-semibold text-[#F7B733] hover:text-[#FFFFFF] transition-colors py-1 whitespace-nowrap"
              >
                {isFoodsOnly ? pick('అన్ని రుచులు', 'All SDT Foods') : pick('అన్ని వస్తువులు', 'All Sacred Items')}
              </Link>

              {isFoodsOnly
                ? visibleFoodSubs.map((sub) => (
                    <Link
                      key={sub.slug}
                      href={`/collections?category=traditional-foods&foodSub=${sub.slug}`}
                      className="font-medium text-[#FFFFFF] hover:text-[#F7B733] py-1 transition-colors whitespace-nowrap"
                    >
                      <span className={mode !== 'en' ? 'font-te' : ''}>
                        {pick(sub.nameTe, sub.nameEn)}
                      </span>
                    </Link>
                  ))
                : visibleMegaGroups.map((group) => (
                    <div
                      key={group.id}
                      className="relative"
                      onMouseEnter={() => setActiveDropdown(group.id)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <Link
                        href={group.href}
                        className="inline-flex items-center gap-1 font-medium text-[#FFFFFF] hover:text-[#F7B733] py-1 transition-colors whitespace-nowrap"
                      >
                        <span className={mode !== 'en' ? 'font-te' : ''}>
                          {pick(group.labelTe, group.labelEn)}
                        </span>
                        <ChevronDown className="w-3.5 h-3.5 text-[#F7B733]" />
                      </Link>

                      {activeDropdown === group.id && (
                        <div className="absolute left-0 top-full pt-1 w-72 z-50">
                          <div className="sdt-manuscript-card rounded-xl p-3 space-y-1">
                            {group.links.map((lnk) => (
                              <Link
                                key={lnk.href}
                                href={lnk.href}
                                onClick={() => setActiveDropdown(null)}
                                className="block px-3 py-2 rounded-lg text-sm text-[#3D1409] hover:bg-[#F5D7A1]/40 hover:text-[#9E0000] transition-colors font-te"
                              >
                                {pick(lnk.labelTe, lnk.labelEn)}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
            </div>

            <div className="flex items-center gap-4 text-sm">
              <Link
                href="/ritual-guides"
                className="inline-flex items-center gap-1.5 text-[#F7B733] font-semibold hover:underline whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>{pick('పూజా విధానం & పంచాంగం', 'Ritual Guides')}</span>
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 text-[#FFFFFF] hover:text-[#F7B733] font-medium"
              >
                <PackageSearch className="w-4 h-4" />
                <span>{pick('ఆర్డర్ ట్రాక్', 'Track Order')}</span>
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFFDF8] text-[#9E0000] hover:bg-[#F7B733] transition-colors"
              >
                <span>{pick('అడ్మిన్', 'Admin')}</span>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Live Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-[#2B1810]/70 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-10 sm:pt-16">
          <div className="w-full max-w-2xl bg-[#FCF8F0] border-2 border-[#B8862D] rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 p-4 border-b border-[#DCC8A8] bg-[#F6EDE0]">
              <Search className="w-5 h-5 text-[#6E1818] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pick(
                  'చెక్కలు, సున్నుండలు, ఆవకాయ, పొడులు వెతకండి...',
                  'Search Chekkalu, Sunnundalu, Avakaya, Podis...'
                )}
                className="flex-1 bg-transparent text-base text-[#2B1810] placeholder:text-[#8A6848] focus:outline-none font-te"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs px-2 py-1 rounded bg-[#DCC8A8]/50 text-[#2B1810]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-[#DCC8A8]/50 text-[#2B1810]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 max-h-[75vh] overflow-y-auto space-y-5">
              {/* Trending Search Chips */}
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#6E4A2E] mb-2">
                  {pick('ట్రెండింగ్ శోధనలు', 'Trending Searches')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeTrending.map((chip) => (
                    <button
                      key={chip.query}
                      type="button"
                      onClick={() => setSearchQuery(chip.query)}
                      className="px-3 py-1.5 rounded-full text-xs sm:text-sm bg-[#F6EDE0] border border-[#C8A972] text-[#2B1810] hover:bg-[#6E1818] hover:text-[#FCF8F0] transition-colors cursor-pointer"
                    >
                      {pick(chip.te, chip.en)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Matching Products */}
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#6E4A2E] mb-2">
                  {searchQuery
                    ? pick(`ఫలితాలు (${searchResults.length})`, `Matching Foods (${searchResults.length})`)
                    : pick('ప్రముఖ తెలుగు రుచులు', 'Popular SDT Foods')}
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#6E4A2E] py-4 text-center">
                    {pick('రుచులు లభించలేదు. చెక్కలు, సున్నుండలు లేదా ఆవకాయ అని వెతకండి.', 'No matching food items found. Try Chekkalu, Sunnundalu, or Avakaya.')}
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {searchResults.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-3 p-2.5 rounded-xl border border-[#DCC8A8] bg-[#FCF8F0] hover:border-[#B8862D] transition-colors"
                      >
                        <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#DCC8A8]">
                          <ProductArtwork category={p.category} slug={p.slug} image={p.image} alt={p.nameEn} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/products/${p.slug}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="block text-sm font-semibold text-[#2B1810] hover:text-[#6E1818] truncate font-te"
                          >
                            {pick(p.nameTe, p.nameEn)}
                          </Link>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-sm font-bold text-[#6E1818]">
                              {formatINR(p.salePrice ?? p.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setIsSearchOpen(false);
                                setQuickViewProduct(p);
                              }}
                              className="text-xs font-semibold text-[#B8862D] hover:underline"
                            >
                              {pick('చూడండి', 'Quick View')}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Popular Categories Shortcuts */}
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-[#6E4A2E] mb-2">
                  {pick('ప్రధాన వర్గాలు', 'Popular Categories')}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {visibleFoodSubs.map((sub) => (
                    <Link
                      key={sub.slug}
                      href={`/collections?category=traditional-foods&foodSub=${sub.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#DCC8A8] text-xs font-semibold text-[#2B1810] hover:border-[#B8862D] truncate"
                    >
                      {sub.emoji} {pick(sub.nameTe, sub.nameEn)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#2B1810]/70 backdrop-blur-sm lg:hidden flex">
          <div className="w-80 max-w-[85vw] bg-[#FCF8F0] h-full border-r-2 border-[#B8862D] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-[#DCC8A8] bg-[#2B1810] text-[#FCF8F0]">
              <div className="flex items-center gap-2">
                <LotusKalashEmblem className="w-8 h-8" />
                <div>
                  <span className="font-display-en text-lg text-[#F4D078] block leading-none">
                    {isFoodsOnly ? 'SDT Foods' : 'SDT Store'}
                  </span>
                  <span className="text-[10px] text-[#DCC8A8] font-te">
                    {isFoodsOnly ? 'సనాతన దివ్య రుచులు' : 'సనాతన దివ్య తత్త్వం'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto flex-1">
              <div className="space-y-1">
                <Link
                  href={isFoodsOnly ? '/collections?category=traditional-foods' : '/collections'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg font-semibold bg-[#F6EDE0] text-[#6E1818]"
                >
                  {isFoodsOnly ? pick('అన్ని SDT ఫుడ్స్ రుచులు', 'All SDT Foods & Snacks') : pick('అన్ని పూజా వస్తువులు', 'All Sacred Items')}
                </Link>
                {isFoodsOnly
                  ? visibleFoodSubs.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/collections?category=traditional-foods&foodSub=${sub.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#2B1810] hover:bg-[#F6EDE0] font-te"
                      >
                        <span className="text-base">{sub.emoji}</span>
                        <span>{pick(sub.nameTe, sub.nameEn)}</span>
                      </Link>
                    ))
                  : CATEGORIES.filter((cat) => isCategoryVisible(cat.slug)).map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/collections?category=${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#2B1810] hover:bg-[#F6EDE0]"
                      >
                        {pick(cat.nameTe, cat.nameEn)}
                      </Link>
                    ))}
              </div>

              <div className="border-t border-[#DCC8A8] pt-3 space-y-1">
                <Link
                  href="/ritual-guides"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-bold text-[#6E1818] bg-[#FFF4D6] font-te"
                >
                  <Sparkles className="w-4 h-4 text-[#D4911E]" />
                  <span>{pick('పూజా విధానం & పంచాంగం', 'Ritual Guides & Panchangam')}</span>
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#2B1810]"
                >
                  {pick('కోరికల జాబితా', 'My Wishlist')} ({wishlist.length})
                </Link>
                <Link
                  href="/track-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#2B1810]"
                >
                  {pick('ఆర్డర్ ట్రాక్ చేయండి', 'Track Order')}
                </Link>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049'}?text=${encodeURIComponent('🙏 Namaskaram! I would like to place an order.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#2D5A36]"
                >
                  {pick('WhatsApp లో ఆర్డర్ చేయండి', 'Order via WhatsApp')}
                </a>
              </div>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </>
  );
}
