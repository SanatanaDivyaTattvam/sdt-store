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
import { CATEGORIES, MEGA_MENU_GROUPS, TRENDING_SEARCHES } from '@/data/content';
import { formatINR, PRODUCTS, type LanguageMode } from '@/data/products';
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

  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fuse = useMemo(
    () =>
      new Fuse(PRODUCTS, {
        keys: [
          { name: 'nameTe', weight: 2 },
          { name: 'nameEn', weight: 2 },
          { name: 'searchKeywords', weight: 2 },
          { name: 'descEn', weight: 1 },
          { name: 'descTe', weight: 1 },
          { name: 'occasions', weight: 1 },
          { name: 'deities', weight: 1 },
          { name: 'fabric', weight: 1 },
          { name: 'craftOrigin', weight: 1 },
          { name: 'ingredients', weight: 1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return PRODUCTS.slice(0, 6);
    return fuse.search(q).map((r) => r.item).slice(0, 8);
  }, [searchQuery, fuse]);

  const marqueeItems = [
    pick('శుభం కలుగుగాక • ₹499+ ఆర్డర్లకు ఉచిత డెలివరీ', 'Shubham Karoti Kalyanam • Free Delivery Above ₹499'),
    pick('₹1,000+ ఆర్డర్లకు ఉచిత పవిత్ర ఇత్తడి నాణెం', 'Free Sacred Brass Coin on ₹1,000+ Orders'),
    pick('100% శుద్ధ ఆలయ నాణ్యత పూజా సామగ్రి', '100% Shuddha Temple-Grade Pooja Samagri'),
    pick('SDT10 కోడ్‌తో 10% తగ్గింపు పొందండి', 'Use Code SDT10 for 10% OFF'),
  ];

  return (
    <>
      {/* 1. Pasupu-Kumkuma Sacred Top Announcement Ribbon */}
      <div className="bg-gradient-to-r from-[#8B1313] via-[#6E1818] to-[#8B1313] text-[#FFFDF5] border-b-2 border-[#F2B729] overflow-hidden py-1.5 text-xs sm:text-sm font-medium">
        <div className="animate-sdt-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 mx-6">
              <span className="text-[#F2B729]">✦</span>
              <span className={mode !== 'en' ? 'font-te' : ''}>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Temple-Style Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FFFCF3]/95 backdrop-blur-md border-b-2 border-[#D48C12] shadow-[0_4px_20px_rgba(139,19,19,0.1)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between gap-2 sm:gap-4 h-16 sm:h-20">
            {/* Left: Mobile menu + Brand Emblem */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-[#D48C12]/60 bg-[#FBF1DA] text-[#8B1313] shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 group">
                <LotusKalashEmblem className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 transition-transform group-hover:scale-105" />
                <div className="min-w-0">
                  <span className="font-display-en block text-base sm:text-2xl font-bold tracking-wide text-[#8B1313] leading-tight">
                    SDT Store
                  </span>
                  <p className="text-[11px] sm:text-xs text-[#6E4A2E] font-te leading-snug truncate">
                    {mode === 'en'
                      ? 'Sanatana Divya Tattvam'
                      : mode === 'te'
                        ? 'సనాతన దివ్య తత్త్వం'
                        : 'సనాతన దివ్య తత్త్వం'}
                  </p>
                </div>
              </Link>
            </div>

            {/* Center: Desktop Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-2">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#FBF1DA] border border-[#D48C12] text-left text-sm text-[#6E4A2E] hover:border-[#8B1313] hover:shadow-sm transition-all cursor-pointer"
              >
                <Search className="w-4 h-4 text-[#8B1313] shrink-0" />
                <span className="truncate font-te">
                  {pick('దీపాలు, పట్టు చీరలు, సున్నుండలు వెతకండి...', 'Search Diyas, Sarees, Sunnundalu, Books...')}
                </span>
              </button>
            </div>

            {/* Right: Desktop 3-Way Language Switcher + Wishlist + Account + Bag */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Desktop/Tablet 3-Way Language Switcher Pill */}
              <div
                role="group"
                aria-label="Language Mode"
                className="hidden sm:inline-flex items-center rounded-full bg-[#FBF1DA] border border-[#D48C12] p-0.5 shadow-inner"
              >
                {LANG_OPTIONS.map((opt) => {
                  const active = mode === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMode(opt.value)}
                      className={`px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#8B1313] text-[#FFFDF5] shadow-sm'
                          : 'text-[#2B140D] hover:text-[#8B1313]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Search Icon */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className="md:hidden min-w-[42px] min-h-[42px] flex items-center justify-center rounded-full border border-[#D48C12]/70 bg-[#FBF1DA] text-[#8B1313]"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative min-w-[44px] min-h-[44px] hidden sm:flex items-center justify-center rounded-full border border-[#D48C12]/70 bg-[#FBF1DA] text-[#8B1313] hover:border-[#8B1313] transition-colors"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#D48C12] text-[#FFFDF5] text-[11px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link
                href="/account"
                aria-label="Devotee Account"
                className="min-w-[44px] min-h-[44px] hidden sm:flex items-center justify-center rounded-full border border-[#D48C12]/70 bg-[#FBF1DA] text-[#8B1313] hover:border-[#8B1313] transition-colors"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Pooja Bag (Cart) */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open Pooja Bag"
                className="relative min-h-[42px] sm:min-h-[44px] px-3 sm:px-4 flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#8B1313] text-[#FFFDF5] hover:bg-[#6C0D0D] transition-colors shadow-sm cursor-pointer border border-[#F2B729]/60"
              >
                <ShoppingBag className="w-5 h-5 text-[#F2B729]" />
                <span className="hidden sm:inline text-sm font-semibold">
                  {pick('పూజా బ్యాగ్', 'Bag')}
                </span>
                <span className="min-w-[20px] h-[20px] px-1 rounded-full bg-[#F2B729] text-[#2B140D] text-xs font-extrabold flex items-center justify-center">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile-only clean sub-bar for 3-Way Language Switcher & Wishlist (zero crowding/cutting) */}
          <div className="sm:hidden flex items-center justify-between gap-2 pb-2 pt-0.5 border-t border-[#E2C58E]/60">
            <div
              role="group"
              aria-label="Mobile Language Mode"
              className="inline-flex items-center rounded-full bg-[#FBF1DA] border border-[#D48C12] p-0.5"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = mode === opt.value;
                return (
                  <button
                    key={`m-${opt.value}`}
                    type="button"
                    onClick={() => setMode(opt.value)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                      active ? 'bg-[#8B1313] text-[#FFFDF5]' : 'text-[#2B140D]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FBF1DA] border border-[#D48C12]/70 text-xs font-semibold text-[#8B1313]"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{wishlist.length}</span>
            </Link>
          </div>

          {/* Desktop Mega-Menu Navigation Bar */}
          <nav
            className="hidden lg:flex items-center justify-between border-t border-[#DCC8A8]/70 py-2 text-sm"
            aria-label="Primary Categories"
          >
            <div className="flex items-center gap-6">
              <Link
                href="/collections"
                className="font-semibold text-[#6E1818] hover:text-[#B8862D] transition-colors py-1"
              >
                {pick('అన్ని వస్తువులు', 'All Sacred Items')}
              </Link>

              {MEGA_MENU_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(group.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={group.href}
                    className="inline-flex items-center gap-1 font-medium text-[#2B1810] hover:text-[#6E1818] py-1 transition-colors"
                  >
                    <span className={mode !== 'en' ? 'font-te' : ''}>
                      {pick(group.labelTe, group.labelEn)}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#B8862D]" />
                  </Link>

                  {activeDropdown === group.id && (
                    <div className="absolute left-0 top-full pt-1 w-72 z-50">
                      <div className="sdt-manuscript-card rounded-xl p-3 space-y-1">
                        {group.links.map((lnk) => (
                          <Link
                            key={lnk.href}
                            href={lnk.href}
                            onClick={() => setActiveDropdown(null)}
                            className="block px-3 py-2 rounded-lg text-sm text-[#2B1810] hover:bg-[#F6EDE0] hover:text-[#6E1818] transition-colors font-te"
                          >
                            {pick(lnk.labelTe, lnk.labelEn)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <Link
                href="/collections?occasion=return-gifts"
                className="font-medium text-[#2B1810] hover:text-[#6E1818] transition-colors py-1"
              >
                {pick('తాంబూలం గిఫ్ట్స్', 'Return Gifts')}
              </Link>
            </div>

            <div className="flex items-center gap-5 text-sm">
              <Link
                href="/#vratham-kits"
                className="inline-flex items-center gap-1.5 text-[#2D5A36] font-semibold hover:underline"
              >
                <Sparkles className="w-4 h-4" />
                <span>{pick('పూజా మార్గదర్శి', 'Ritual Guides')}</span>
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 text-[#6E4A2E] hover:text-[#6E1818] font-medium"
              >
                <PackageSearch className="w-4 h-4" />
                <span>{pick('ఆర్డర్ ట్రాక్', 'Track Order')}</span>
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F6EDE0] border border-[#C8A972] text-[#6E1818] hover:bg-[#6E1818] hover:text-[#FCF8F0] transition-colors"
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
                  'దీపాలు, పసుపు, కుంకుమ, వ్రత కిట్ వెతకండి...',
                  'Search Pasupu, Kamakshi Deepam, Vratham Kits...'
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
                  {TRENDING_SEARCHES.map((chip) => (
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
                    ? pick(`ఫలితాలు (${searchResults.length})`, `Matching Items (${searchResults.length})`)
                    : pick('ప్రముఖ పూజా వస్తువులు', 'Popular Sacred Items')}
                </p>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#6E4A2E] py-4 text-center">
                    {pick('ఫలితాలు లభించలేదు. మరో పదంతో వెతకండి.', 'No matching sacred items found. Try another keyword.')}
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
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/collections?category=${cat.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#DCC8A8] text-xs font-semibold text-[#2B1810] hover:border-[#B8862D] truncate"
                    >
                      {pick(cat.nameTe, cat.nameEn)}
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
                <span className="font-display-en text-lg text-[#F4D078]">SDT Store</span>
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
                  href="/collections"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg font-semibold bg-[#F6EDE0] text-[#6E1818]"
                >
                  {pick('అన్ని పూజా వస్తువులు', 'All Sacred Items')}
                </Link>
                {CATEGORIES.map((cat) => (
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
                <Link
                  href="/checkout"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-[#2B1810]"
                >
                  {pick('చెకౌట్', 'Checkout')}
                </Link>
              </div>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </>
  );
}
