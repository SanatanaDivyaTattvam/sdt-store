'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Flame,
  Frame,
  Gift,
  Lamp,
  MessageCircle,
  PackageCheck,
  Puzzle,
  ShieldCheck,
  Shirt,
  Sparkles,
  Star,
  Truck,
  Utensils,
  Wind,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, DEITIES, DEVOTEE_REVIEWS, HUBS, POOJA_BUNDLES, TRENDING_SEARCHES } from '@/data/content';
import { getProductHub, PRODUCTS, type DeityTag, type HubSlug } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { DevotionalReels } from '@/components/DevotionalReels';
import { BrassRivetCorners, LotusDivider, ProductArtwork } from '@/components/SacredMotifs';
import { SacredMandalaBackdrop } from '@/components/Sacred3D';
import { TholuBommalataBanner } from '@/components/TholuBommalataBanner';
import { assetPath } from '@/lib/assets';

type PriceFilter = 'all' | 'in-stock' | 'under-500' | '500-1000' | 'above-1000';
type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'newest';

function CategoryIcon({ name }: { name: string }) {
  const cls = 'w-6 h-6 text-[#6E1818]';
  switch (name) {
    case 'flame':
      return <Flame className={cls} />;
    case 'lamp':
      return <Lamp className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'frame':
      return <Frame className={cls} />;
    case 'wind':
      return <Wind className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
    case 'shirt':
      return <Shirt className={cls} />;
    case 'puzzle':
      return <Puzzle className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    default:
      return <Gift className={cls} />;
  }
}

export default function HomePage() {
  const { mode, pick } = useLanguage();
  const { setActiveBundle, setIsSearchOpen, submitBulkInquiry } = useStore();

  const [selectedHub, setSelectedHub] = useState<HubSlug | 'all'>('all');
  const [selectedDeity, setSelectedDeity] = useState<DeityTag>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [bulkForm, setBulkForm] = useState({
    name: '',
    phone: '',
    occasion: 'Varalakshmi Vratham / Tambulam',
    quantity: 50,
    eventDate: '',
    notes: '',
  });
  const [bulkSubmitted, setBulkSubmitted] = useState(false);

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkForm.name.trim() || !bulkForm.phone.trim()) return;
    submitBulkInquiry(bulkForm);
    setBulkSubmitted(true);
    setBulkForm({ name: '', phone: '', occasion: 'Varalakshmi Vratham / Tambulam', quantity: 50, eventDate: '', notes: '' });
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedHub !== 'all') {
      list = list.filter((p) => getProductHub(p.category) === selectedHub);
    }

    if (selectedDeity !== 'all') {
      list = list.filter((p) => p.deities.includes(selectedDeity));
    }

    if (priceFilter === 'in-stock') {
      list = list.filter((p) => p.inStock);
    } else if (priceFilter === 'under-500') {
      list = list.filter((p) => (p.salePrice ?? p.price) < 500);
    } else if (priceFilter === '500-1000') {
      list = list.filter((p) => {
        const pr = p.salePrice ?? p.price;
        return pr >= 500 && pr <= 1000;
      });
    } else if (priceFilter === 'above-1000') {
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

    return list.slice(0, 8);
  }, [selectedHub, selectedDeity, priceFilter, sortBy]);

  const filterPills: { key: PriceFilter; te: string; en: string }[] = [
    { key: 'all', te: 'అన్నీ', en: 'All' },
    { key: 'in-stock', te: 'స్టాక్‌లో', en: 'In Stock' },
    { key: 'under-500', te: '₹500 లోపు', en: 'Under ₹500' },
    { key: '500-1000', te: '₹500–₹1,000', en: '₹500–₹1,000' },
    { key: 'above-1000', te: '₹1,000+', en: 'Above ₹1,000' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-10 sm:space-y-14">
      {/* 3. Auspicious Quick-Search Chips */}
      <section aria-label="Quick Search Topics" className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {TRENDING_SEARCHES.map((chip) => (
          <Link
            key={chip.query}
            href={`/collections?q=${encodeURIComponent(chip.query)}`}
            className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#FCF8F0] border border-[#B8862D]/70 text-xs sm:text-sm font-semibold text-[#2B1810] hover:bg-[#6E1818] hover:text-[#FCF8F0] transition-colors font-te"
          >
            ✦ {pick(chip.te, chip.en)}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#F6EDE0] border border-[#DCC8A8] text-xs sm:text-sm font-medium text-[#6E1818] cursor-pointer"
        >
          {pick('ఇంకా వెతకండి...', 'More Search...')}
        </button>
      </section>

      {/* 4. Hero Banner with Tholu Bommalata Welcome Stage */}
      <TholuBommalataBanner
        scene="hero"
        badgeTe="సనాతన దివ్య తత్త్వం • తోలుబొమ్మలాట ఉత్సవం"
        badgeEn="Sanatana Divya Tattvam • Sacred Heritage"
        titleTe="పవిత్ర ఆలయ శుద్ధత మీ ఇంట"
        titleEn="Bring Sacred Temple Purity Home"
        descTe="నిత్య పూజలు, ఇత్తడి దీపాలు, పట్టు వస్త్రాలు, సంప్రదాయ ఆహారాలు, కొండపల్లి బొమ్మలు & పెద్దల భక్తి గ్రంథాలు"
        descEn="Pure Pooja Samagri, Brassware, Handloom Attire, Traditional Telugu Foods, Kondapalli Toys & Large-Print Scriptures"
        ctaHref="/collections"
        ctaTe="అన్ని విభాగాలు చూడండి"
        ctaEn="Explore All 52+ Items"
      />

      {/* Hero Photographic Showcase */}
      <section className="relative rounded-3xl overflow-hidden border-2 border-[#B8862D] shadow-2xl bg-[#FCF8F0] animate-sdt-unveil">
        <SacredMandalaBackdrop className="absolute -left-24 -top-24 opacity-60" />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
          {/* Left Content Column */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4 bg-gradient-to-br from-[#FCF8F0] via-[#F7ECDA] to-[#F3E2C7]">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#6E1818] text-[#F4D078] text-xs font-semibold shadow-sm">
              <span>ॐ</span>
              <span className={mode !== 'en' ? 'font-te' : ''}>
                {pick('సనాతన దివ్య తత్త్వం • నిత్య పూజా సామగ్రి', 'Sanatana Divya Tattvam • Daily Pooja Essentials')}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#6E1818] leading-tight">
              {mode === 'te' ? (
                <span className="font-display-te block">పవిత్ర ఆలయ శుద్ధత మీ ఇంట</span>
              ) : mode === 'en' ? (
                <span className="font-display-en block">Bring Sacred Temple Purity Home</span>
              ) : (
                <>
                  <span className="font-display-te block text-2xl sm:text-4xl">పవిత్ర ఆలయ శుద్ధత మీ ఇంట</span>
                  <span className="font-display-en block text-xl sm:text-3xl text-[#2B1810] mt-1">
                    Daily Pooja Essentials
                  </span>
                </>
              )}
            </h1>

            {/* Haldi-Yellow Brushstroke Highlight Pill (Matching Reference Image 2) */}
            <div className="inline-block self-start px-4 py-1.5 rounded-lg bg-[#F4C44E] text-[#2B1810] font-bold text-sm sm:text-base shadow-sm font-te">
              {pick('శాంతి, ఐశ్వర్యం & శుభ ఫలితాల కోసం', 'For Peace, Prosperity & Positivity')}
            </div>

            {/* 3-Pillar Purity Strip (Matching Reference Image 1) */}
            <div className="grid grid-cols-3 gap-2 px-3 py-2.5 rounded-xl bg-[#FCF8F0]/90 border border-[#C8A972] text-[11px] sm:text-xs font-semibold text-[#2B1810]">
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-full bg-[#6E1818] text-[#F4D078] flex items-center justify-center shrink-0">✦</span>
                <span className="leading-tight font-te">{pick('100% శుద్ధం', 'Pure & Authentic')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-full bg-[#2D5A36] text-[#F4D078] flex items-center justify-center shrink-0">✓</span>
                <span className="leading-tight font-te">{pick('ఆలయ నాణ్యత', 'Temple Quality')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-full bg-[#B8862D] text-[#FCF8F0] flex items-center justify-center shrink-0">ॐ</span>
                <span className="leading-tight font-te">{pick('నిత్య పూజకు', 'Every Day Pooja')}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/collections?category=daily-pooja"
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] border border-[#B8862D] font-bold text-sm sm:text-base inline-flex items-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <span>{pick('నిత్య పూజ సామగ్రి', 'Shop Daily Essentials')}</span>
                <ArrowRight className="w-4 h-4 text-[#F4D078]" />
              </Link>
              <a
                href="#vratham-kits"
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#FCF8F0] hover:bg-[#F6EDE0] text-[#6E1818] border-2 border-[#B8862D] font-bold text-sm sm:text-base inline-flex items-center gap-2"
              >
                <span>{pick('వ్రత కిట్లు చూడండి', 'Shop by Vratham')}</span>
              </a>
            </div>
          </div>

          {/* Right Real-World 3D Animated Photographic Showcase — Sri Venkateswara Swamy Kalyanam */}
          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[360px] lg:min-h-[430px] bg-[#2B1810] overflow-hidden sdt-3d-photo-frame group">
            <img
              src={assetPath('/images/hero-venkateswara-kalyanam.jpg')}
              alt="Sri Venkateswara Swamy Kalyanam — SDT Store"
              className="w-full h-full object-cover object-center sdt-3d-photo-img"
            />
            <div className="sdt-3d-photo-sheen" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F3E2C7]/40 via-transparent to-transparent lg:block hidden pointer-events-none" />
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#2B1810]/85 border border-[#F4D078] text-[#F4D078] text-xs font-semibold animate-sdt-float">
              {pick('శ్రీ వేంకటేశ్వర కళ్యాణం • SDT Store', 'Sri Venkateswara Kalyanam • SDT Store')}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Shop by Deity & Tradition Strip */}
      <section className="space-y-4">
        <TholuBommalataBanner
          scene="shop-by-deity"
          compact
          badgeTe="దైవ సంప్రదాయం"
          badgeEn="Devotional Traditions"
          titleTe="దైవాల వారీగా ఎంచుకోండి"
          titleEn="Shop by Deity & Tradition"
          descTe="శివుడు, వేంకటేశ్వరుడు, లక్ష్మీదేవి, గణపతి, హనుమాన్ & దుర్గామాత ఆరాధన సామగ్రి"
          descEn="Curated sacred essentials for Shiva, Sri Venkateswara, Lakshmi, Ganesha, Hanuman & Devi worship"
        />

        <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar py-2">
          <button
            type="button"
            onClick={() => setSelectedDeity('all')}
            className="shrink-0 flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 flex items-center justify-center sdt-medallion-3d ${
                selectedDeity === 'all'
                  ? 'bg-[#6E1818] border-[#F4D078] text-[#FCF8F0] shadow-lg scale-105'
                  : 'bg-[#FCF8F0] border-[#B8862D] text-[#6E1818] hover:border-[#6E1818]'
              }`}
            >
              <span className="text-xl font-bold">ॐ</span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#2B1810] font-te">
              {pick('అందరు దైవాలు', 'All Deities')}
            </span>
          </button>

          {DEITIES.map((d) => {
            const active = selectedDeity === d.tag;
            return (
              <button
                key={d.tag}
                type="button"
                onClick={() => setSelectedDeity(active ? 'all' : d.tag)}
                className="shrink-0 flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 flex flex-col items-center justify-center p-1 sdt-medallion-3d ${
                    active
                      ? 'bg-[#6E1818] border-[#F4D078] text-[#FCF8F0] shadow-lg scale-105'
                      : 'bg-[#FCF8F0] border-[#B8862D] text-[#2B1810] hover:border-[#6E1818]'
                  }`}
                >
                  <span className="text-lg font-bold text-[#D4911E]">✦</span>
                  <span className="text-[9px] text-center leading-tight opacity-85 line-clamp-1">{d.mantra}</span>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#2B1810] font-te">
                  {pick(d.nameTe, d.nameEn)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. Popular Categories (Tholu Bommalata + TTD Cards) */}
      <section className="space-y-4">
        <TholuBommalataBanner
          scene="daily-pooja"
          compact
          badgeTe="10 ప్రధాన విభాగాలు"
          badgeEn="10 Sacred Departments"
          titleTe="ప్రధాన పూజా & జీవనశైలి వర్గాలు"
          titleEn="Popular Departments"
          descTe="నిత్య పూజ నుండి పట్టు చీరలు, సున్నుండలు, కొండపల్లి బొమ్మలు & పెద్దల పుస్తకాల వరకు"
          descEn="From Daily Pooja & Brassware to Handloom Sarees, Telugu Sweets, Wooden Toys & Elder Scriptures"
          ctaHref="/collections"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections?category=${cat.slug}`}
              className="rounded-xl p-3.5 sm:p-4 bg-gradient-to-r from-[#9E2812] via-[#B23D17] to-[#8C210E] text-[#FFFFFF] border border-[#F7B733]/50 shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all group flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-[#FFFFFF] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <CategoryIcon name={cat.icon} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#FFFFFF] font-te leading-snug">
                    {pick(cat.nameTe, cat.nameEn)}
                  </h3>
                  <p className="text-[11px] text-[#FFE8C2] mt-0.5 line-clamp-1 font-te">
                    {pick(cat.subtitleTe, cat.subtitleEn)}
                  </p>
                </div>
              </div>

              <span className="text-xs font-bold text-[#F7B733] shrink-0 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6B. Numbered "Pooja Required Materials" Visual Grid */}
      <section className="sdt-manuscript-card rounded-3xl p-5 sm:p-8 space-y-5">
        <TholuBommalataBanner
          scene="brass-idols"
          compact
          badgeTe="సంపూర్ణ పూజకు అవసరమైనవి"
          badgeEn="Essential Temple & Pooja Materials"
          titleTe="పూజా ఆవశ్యక సామగ్రి"
          titleEn="Pooja Required Materials"
          descTe="కలశం, పసుపు, కుంకుమ, కర్పూరం, గట్టి వత్తులు, ఆవు నెయ్యి, ఇత్తడి దీపం & గంట"
          descEn="Kalasham, Pasupu, Kumkum, Bhimseni Camphor, Wicks, Cow Ghee, Brass Diya & Garuda Bell"
        />

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
          {PRODUCTS.slice(0, 12).map((item, idx) => (
            <Link
              key={item.id}
              href={`/products/${item.slug}`}
              className="group flex flex-col items-center text-center gap-2 p-2 rounded-xl hover:bg-[#F6EDE0] transition-colors"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#C8A972] group-hover:border-[#6E1818] shadow-sm transition-transform group-hover:scale-105">
                <ProductArtwork
                  category={item.category}
                  slug={item.slug}
                  image={item.image}
                  alt={item.nameEn}
                />
              </div>
              <div className="flex items-start gap-1 text-xs font-semibold text-[#2B1810] leading-snug font-te">
                <span className="w-4 h-4 rounded-full bg-[#6E1818] text-[#FCF8F0] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="line-clamp-2 text-left">{pick(item.nameTe, item.nameEn)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Filterable Multi-Category Shelf */}
      <section className="space-y-5">
        <TholuBommalataBanner
          scene={
            selectedHub === 'traditional-foods'
              ? 'traditional-foods'
              : selectedHub === 'heritage-attire'
                ? 'traditional-attire'
                : selectedHub === 'toys-kids-books'
                  ? 'traditional-toys'
                  : selectedHub === 'spiritual-books'
                    ? 'elder-books'
                    : 'brass-idols'
          }
          compact
          badgeTe="సనాతన జీవనశైలి విభాగాలు"
          badgeEn="Multi-Category Heritage Marketplace"
          titleTe="పూజ, ఆహారాలు, వస్త్రాలు, బొమ్మలు & గ్రంథాలు"
          titleEn="Curated Heritage Essentials"
          descTe="ధర, దైవం లేదా విభాగం ఆధారంగా మీకు కావలసిన వస్తువులను వెంటనే ఎంచుకోండి"
          descEn="Filter across all 52+ items by Department Hub, Deity, Stock & Price Tier"
        />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="sr-only">
            <h2>{pick('పూజ, ఆహారాలు, వస్త్రాలు, బొమ్మలు & గ్రంథాలు', 'Curated Heritage Essentials')}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setSelectedHub('all')}
                className={`shrink-0 min-h-[36px] px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                  selectedHub === 'all' ? 'bg-[#2B1810] text-[#F4D078] border-[#2B1810]' : 'bg-[#FCF8F0] border-[#C8A972]'
                }`}
              >
                {pick('అన్నీ', 'All Hubs')}
              </button>
              {HUBS.map((h) => (
                <button
                  key={h.slug}
                  type="button"
                  onClick={() => setSelectedHub(h.slug)}
                  className={`shrink-0 min-h-[36px] px-3 py-1 rounded-full text-xs font-bold border cursor-pointer font-te ${
                    selectedHub === h.slug ? 'bg-[#2B1810] text-[#F4D078] border-[#2B1810]' : 'bg-[#FCF8F0] border-[#C8A972]'
                  }`}
                >
                  {pick(h.nameTe, h.nameEn)}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {filterPills.map((pill) => {
                const active = priceFilter === pill.key;
                return (
                  <button
                    key={pill.key}
                    type="button"
                    onClick={() => setPriceFilter(pill.key)}
                    className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]'
                        : 'bg-[#FCF8F0] text-[#2B1810] border-[#C8A972] hover:border-[#6E1818]'
                    }`}
                  >
                    {pick(pill.te, pill.en)}
                  </button>
                );
              })}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort Products"
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-xs sm:text-sm font-semibold text-[#2B1810] focus:outline-none focus:border-[#6E1818]"
            >
              <option value="recommended">{pick('సిఫార్సు చేసినవి', 'Recommended')}</option>
              <option value="price-asc">{pick('ధర: తక్కువ నుండి ఎక్కువ', 'Price: Low to High')}</option>
              <option value="price-desc">{pick('ధర: ఎక్కువ నుండి తక్కువ', 'Price: High to Low')}</option>
              <option value="newest">{pick('కొత్తవి', 'Newest')}</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="sdt-manuscript-card rounded-2xl p-8 text-center space-y-3">
            <p className="text-base font-semibold text-[#2B1810] font-te">
              {pick('ఈ ఫిల్టర్లకు వస్తువులు లభించలేదు.', 'No items match the selected filter.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDeity('all');
                setPriceFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-sm font-semibold cursor-pointer"
            >
              {pick('ఫిల్టర్లు రీసెట్ చేయండి', 'Reset Filters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="text-center pt-2">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#B8862D] bg-[#FCF8F0] hover:bg-[#6E1818] hover:text-[#FCF8F0] text-[#6E1818] font-bold text-sm transition-colors"
          >
            <span>{pick('మొత్తం 24+ పూజా వస్తువులు చూడండి', 'Explore Full 24+ Item Catalog')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 8. Shop by Pooja & Vratham (Talapatra Palm-Leaf Cards) */}
      <section id="vratham-kits" className="space-y-4">
        <TholuBommalataBanner
          scene="vratham-kits"
          compact
          badgeTe="తాళపత్ర పూజా జాబితాలు"
          badgeEn="Talapatra Ritual Checklists"
          titleTe="పూజలు & పండుగల వారీగా సంపూర్ణ కిట్లు"
          titleEn="Shop by Pooja, Vratham & Festival"
          descTe="గృహప్రవేశం, వరలక్ష్మీ వ్రతం, నామకరణం & పెద్దల కానుకల కోసం 1-క్లిక్ కిట్ బిల్డర్"
          descEn="Interactive 1-click checklist builder for Gruhapravesham, Varalakshmi Vratham, Naming & Elder Gifting"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {POOJA_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="sdt-talapatra-card rounded-2xl p-5 sm:p-6 relative flex flex-col justify-between gap-4"
            >
              <BrassRivetCorners />
              <div className="space-y-1.5 px-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#6E1818] text-[#F4D078] text-xs font-bold">
                  {pick(`${bundle.itemCount} శుద్ధ వస్తువులు`, `${bundle.itemCount} Sacred Items`)}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#2B1810] font-display-te">
                  {pick(bundle.titleTe, bundle.titleEn)}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E4A2E] font-te">
                  {pick(bundle.subtitleTe, bundle.subtitleEn)}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 px-2 pt-2 border-t border-[#C8A972]/60">
                <button
                  type="button"
                  onClick={() => setActiveBundle(bundle)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>{pick('పూర్తి కిట్ చూడండి', 'View Full Kit')}</span>
                  <ArrowRight className="w-4 h-4 text-[#F4D078]" />
                </button>
                <Link
                  href={`/collections?occasion=${bundle.occasion}`}
                  className="text-xs font-semibold text-[#6E1818] hover:underline"
                >
                  {pick('వస్తువులు చూడండి', 'Browse Items')}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. SDT Devotional Reels */}
      <section className="space-y-4">
        <TholuBommalataBanner
          scene="reels"
          compact
          badgeTe="సూత్రధారుని భక్తి కథనాలు"
          badgeEn="Sutradhara Devotional Reels"
          titleTe="SDT భక్తి రీల్స్ & పూజా విధానం"
          titleEn="SDT Devotional Reels & Craft Stories"
          descTe="దీపారాధన, ఆత్రేయపురం పూతరేకులు, కొండపల్లి బొమ్మలు & పెద్ద అక్షరాల గీత విశేషాలు"
          descEn="Watch traditional ritual walkthroughs & artisan stories linked directly to each product"
        />
        <DevotionalReels />
      </section>

      {/* 10. Transform Your Home Mandir (Before/After Slider) */}
      <section className="space-y-4">
        <TholuBommalataBanner
          scene="mandir-transform"
          compact
          badgeTe="పూజ గది పరివర్తన"
          badgeEn="Sanctum Transformation"
          titleTe="మీ పూజ గదిని దివ్యంగా మార్చుకోండి"
          titleEn="Transform Your Home Mandir"
          descTe="సాధారణ షెల్ఫ్ నుండి ప్రకాశవంతమైన ఇత్తడి దీపాల ఆలయ మందిరంగా మార్పును చూడండి"
          descEn="Drag the slider to compare a plain shelf transformed into a glowing brass sanctum"
        />
        <BeforeAfterSlider />
      </section>

      {/* 10B. Bulk / Tambulam Return-Gift Inquiry Form */}
      <section className="space-y-4">
        <TholuBommalataBanner
          scene="bulk-gifts"
          compact
          badgeTe="వివాహం & వ్రత తాంబూలం"
          badgeEn="Weddings & Auspicious Return Gifts"
          titleTe="బల్క్ తాంబూలం గిఫ్ట్ ఆర్డర్లు"
          titleEn="Bulk Tambulam Return-Gift Inquiry"
          descTe="25+ తాంబూలం సెట్లకు ప్రత్యేక రాయితీ మరియు శుభ ప్యాకింగ్"
          descEn="Custom pasupu-kumkum & brass Tambulam potli gifting for weddings and vrathams"
        />
        <div className="sdt-talapatra-card rounded-3xl p-5 sm:p-8 relative space-y-4">
        <BrassRivetCorners />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center px-2">
          <div className="lg:col-span-5 space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#6E1818] text-[#F4D078] text-xs font-bold">
              {pick('వివాహం & వ్రత తాంబూలం', 'Weddings, Gruhapravesham & Vrathams')}
            </span>
            <h2 className="text-2xl font-bold text-[#6E1818] font-display-te">
              {pick('బల్క్ తాంబూలం గిఫ్ట్ ఆర్డర్లు', 'Bulk Tambulam Return-Gift Inquiry')}
            </h2>
            <p className="text-sm text-[#2B1810] font-te">
              {pick(
                '25+ తాంబూలం సెట్లకు ప్రత్యేక రాయితీ మరియు కస్టమ్ పసుపు-కుంకుమ బరణి ప్యాకింగ్.',
                'Special devotee pricing for 25+ Tambulam potli sets with custom pasupu-kumkum & brass gifting.'
              )}
            </p>
          </div>
          <form onSubmit={handleBulkSubmit} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={bulkForm.name}
              onChange={(e) => setBulkForm({ ...bulkForm, name: e.target.value })}
              placeholder={pick('మీ పేరు *', 'Your Name *')}
              className="px-3.5 py-2.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-sm"
            />
            <input
              type="tel"
              required
              value={bulkForm.phone}
              onChange={(e) => setBulkForm({ ...bulkForm, phone: e.target.value })}
              placeholder={pick('మొబైల్ / WhatsApp నంబర్ *', 'Phone / WhatsApp *')}
              className="px-3.5 py-2.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-sm"
            />
            <input
              type="text"
              value={bulkForm.occasion}
              onChange={(e) => setBulkForm({ ...bulkForm, occasion: e.target.value })}
              placeholder={pick('కార్యక్రమం (ఉదా: వ్రతం, వివాహం)', 'Occasion (Vratham / Wedding)')}
              className="px-3.5 py-2.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-sm"
            />
            <input
              type="number"
              min={10}
              value={bulkForm.quantity}
              onChange={(e) => setBulkForm({ ...bulkForm, quantity: Number(e.target.value) })}
              placeholder={pick('సెట్ల సంఖ్య', 'Quantity (Sets)')}
              className="px-3.5 py-2.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-sm"
            />
            <button
              type="submit"
              className="sm:col-span-2 min-h-[44px] rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-bold text-sm cursor-pointer"
            >
              {bulkSubmitted
                ? pick('ధన్యవాదాలు! త్వరలో సంప్రదిస్తాము ✓', 'Inquiry Received! We will WhatsApp you shortly ✓')
                : pick('కోటేషన్ అభ్యర్థించండి', 'Request Bulk Tambulam Quote')}
            </button>
          </form>
        </div>
        </div>
      </section>

      {/* 11. Devotee Reviews & 4 Brass Trust Pillars */}
      <section className="space-y-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            {pick('భక్తుల అనుభవాలు', 'Devotee Blessings & Trust')}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('భక్తుల విశ్వాసం', 'Trusted by Devotional Families')}
          </h2>
          <LotusDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DEVOTEE_REVIEWS.map((rev) => (
            <div key={rev.id} className="sdt-manuscript-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-1 text-[#D4911E]">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#2B1810] leading-relaxed font-te">
                “{pick(rev.quoteTe, rev.quoteEn)}”
              </p>
              <div className="pt-2 border-t border-[#DCC8A8] text-xs">
                <p className="font-bold text-[#6E1818] font-te">{pick(rev.nameTe, rev.nameEn)}</p>
                <p className="text-[#6E4A2E]">{pick(rev.cityTe, rev.cityEn)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              icon: ShieldCheck,
              te: '100% శుద్ధ ఆలయ నాణ్యత',
              en: '100% Shuddha Authentic Quality',
            },
            {
              icon: PackageCheck,
              te: 'భద్రమైన ఆలయ శైలి ప్యాకింగ్',
              en: 'Safe Temple-Grade Packaging',
            },
            {
              icon: Truck,
              te: '₹499+ ఆర్డర్లకు ఉచిత డెలివరీ',
              en: 'Free Delivery Above ₹499',
            },
            {
              icon: MessageCircle,
              te: 'సులభ UPI & WhatsApp ఆర్డర్',
              en: 'Easy UPI & WhatsApp Ordering',
            },
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="sdt-manuscript-card rounded-2xl p-4 flex flex-col items-center text-center gap-2"
              >
                <div className="w-12 h-12 rounded-full bg-[#2B1810] border-2 border-[#B8862D] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#F4D078]" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#2B1810] font-te">
                  {pick(pillar.te, pillar.en)}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
