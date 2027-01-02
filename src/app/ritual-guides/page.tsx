'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShoppingBag,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStoreConfig } from '@/context/StoreConfigContext';
import { calculatePanchangam, UPCOMING_FESTIVALS } from '@/lib/panchangamEngine';
import { RITUAL_GUIDES, type RitualGuide } from '@/data/ritualGuides';
import { formatINR, PRODUCTS } from '@/data/products';
import { TholuBommalataBanner } from '@/components/TholuBommalataBanner';

function safeParseDate(iso?: string): Date {
  if (!iso) return new Date();
  const parsed = new Date(`${iso}T06:00:00`);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default function RitualGuidesPage() {
  const { mode, pick } = useLanguage();
  const { isFoodsOnly, isProductVisible } = useStoreConfig();

  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedGuide, setSelectedGuide] = useState<RitualGuide>(RITUAL_GUIDES[0]);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const panchangam = useMemo(() => calculatePanchangam(selectedDate), [selectedDate]);

  const shiftDate = (days: number) => {
    const next = new Date(selectedDate);
    if (Number.isNaN(next.getTime())) {
      setSelectedDate(new Date());
      return;
    }
    next.setDate(next.getDate() + days);
    setSelectedDate(next);
  };

  const filteredGuides = useMemo(() => {
    if (activeCategory === 'all') return RITUAL_GUIDES;
    return RITUAL_GUIDES.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  // Store-mode-aware related products: in SDT Foods Only mode show matching Naivedyam/Sweets/Ghee
  const relatedProducts = useMemo(() => {
    const all = PRODUCTS ?? [];
    if (isFoodsOnly) {
      return all
        .filter(
          (p) =>
            p.category === 'traditional-foods' &&
            isProductVisible(p) &&
            (p.foodSubcategory === 'foods-sweets' || p.foodSubcategory === 'foods-organic')
        )
        .slice(0, 4);
    }
    const matched = all.filter(
      (p) => isProductVisible(p) && selectedGuide.relatedProductSlugs.includes(p.slug)
    );
    return matched.length > 0 ? matched : all.filter(isProductVisible).slice(0, 4);
  }, [isFoodsOnly, isProductVisible, selectedGuide]);

  const toggleChecklist = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="min-h-screen pb-24 pt-4 px-3 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* 1. Animated Tholu Bommalata Hero Banner */}
      <TholuBommalataBanner
        scene="elder-books"
        compact
        badgeTe="నిత్య పంచాంగం & శాస్త్రోక్త పూజా విధానం"
        badgeEn="Daily Telugu Panchangam & Shastra Guides"
        titleTe="పూజా విధానం & దిన పంచాంగం"
        titleEn="Ritual Guides & Daily Telugu Panchangam"
        descTe="ప్రతిరోజూ తిథి, నక్షత్రం, రాహుకాలం, శుభ ముహూర్తాలు మరియు గృహ పూజలు, వ్రతాలు, పండుగ నైవేద్యాల పూర్తి మార్గదర్శిని."
        descEn="Check daily Tithi, Nakshatram, Rahu Kalam, Abhijit Muhurtham, and step-by-step South Indian Pooja Vidhi & Festival Naivedyam guides."
      />

      {/* 2. Interactive Daily Telugu Panchangam Card */}
      <section className="sdt-manuscript-card rounded-3xl p-5 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCC8A8] pb-4 mb-5">
          <div>
            <h2 className="font-display-te text-xl md:text-2xl font-bold text-[#6E1818] flex items-center gap-2">
              <Sun className="w-6 h-6 text-[#D4911E]" />
              {pick('నేటి తెలుగు పంచాంగం', "Today's Telugu Panchangam")}
            </h2>
            <p className="text-sm opacity-80 mt-0.5 text-[#3D1409]">
              {pick(panchangam.varam.te, panchangam.varam.en)} • {panchangam.dateISO}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => shiftDate(-1)}
              className="min-h-[44px] px-3 rounded-lg border border-[#B8862D] bg-[#F6EDE0] hover:bg-[#EDE0CB] cursor-pointer"
              aria-label="Previous Day"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <input
              type="date"
              value={panchangam.dateISO}
              onChange={(e) => {
                if (e.target.value) setSelectedDate(safeParseDate(e.target.value));
              }}
              className="min-h-[44px] px-3 rounded-lg border border-[#B8862D] bg-[#FCF8F0] text-sm font-semibold text-[#2B1810]"
              aria-label="Select Panchangam Date"
            />
            <button
              type="button"
              onClick={() => shiftDate(1)}
              className="min-h-[44px] px-3 rounded-lg border border-[#B8862D] bg-[#F6EDE0] hover:bg-[#EDE0CB] cursor-pointer"
              aria-label="Next Day"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(new Date())}
              className="min-h-[44px] px-3.5 rounded-lg bg-[#6E1818] text-[#FCF8F0] text-xs font-semibold cursor-pointer"
            >
              {pick('నేడు', 'Today')}
            </button>
          </div>
        </div>

        {panchangam.specialObservance && (
          <div className="mb-5 p-3.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] border border-[#F5C542] flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#F5C542] shrink-0" />
            <p className="font-semibold text-sm md:text-base font-te">
              {pick(panchangam.specialObservance.te, panchangam.specialObservance.en)}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-[#F6EDE0] border border-[#DCC8A8]">
            <div className="text-xs uppercase tracking-wide text-[#6E1818] font-bold mb-1">
              {pick('తిథి & పక్షం', 'Tithi & Paksha')}
            </div>
            <div className="font-bold text-base font-te">{pick(panchangam.tithi.te, panchangam.tithi.en)}</div>
            <div className="text-xs opacity-80 mt-1">{pick(panchangam.paksha.te, panchangam.paksha.en)}</div>
          </div>

          <div className="p-4 rounded-xl bg-[#F6EDE0] border border-[#DCC8A8]">
            <div className="text-xs uppercase tracking-wide text-[#6E1818] font-bold mb-1">
              {pick('నక్షత్రం', 'Nakshatram')}
            </div>
            <div className="font-bold text-base font-te">
              {pick(panchangam.nakshatram.te, panchangam.nakshatram.en)}
            </div>
            <div className="text-xs opacity-80 mt-1">
              {pick('సూర్యోదయం', 'Sunrise')}: {panchangam.sunrise}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F6EDE0] border border-[#DCC8A8]">
            <div className="text-xs uppercase tracking-wide text-[#6E1818] font-bold mb-1">
              {pick('యోగం & కరణం', 'Yogam & Karanam')}
            </div>
            <div className="font-bold text-base font-te">{pick(panchangam.yogam.te, panchangam.yogam.en)}</div>
            <div className="text-xs opacity-80 mt-1">{pick(panchangam.karanam.te, panchangam.karanam.en)}</div>
          </div>

          <div className="p-4 rounded-xl bg-[#EEF5EF] border border-[#2D5A36]/40">
            <div className="text-xs uppercase tracking-wide text-[#2D5A36] font-bold mb-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {pick('శుభ ముహూర్తాలు', 'Auspicious Timings')}
            </div>
            <div className="text-xs font-semibold">
              {pick('బ్రహ్మ ముహూర్తం', 'Brahma')}: {panchangam.brahmaMuhurtham}
            </div>
            <div className="text-xs font-semibold mt-1">
              {pick('అభిజిత్', 'Abhijit')}: {panchangam.abhijitMuhurtham}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#FDF1F1] border border-[#6E1818]/25">
            <div className="text-xs font-bold text-[#6E1818] uppercase flex items-center gap-1.5 mb-2">
              <AlertTriangle className="w-4 h-4" />
              {pick('వర్జ్యం / అశుభ కాలాలు', 'Inauspicious Timings')}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <span>
                <strong>{pick('రాహుకాలం', 'Rahu Kalam')}:</strong> {panchangam.rahuKalam}
              </span>
              <span>
                <strong>{pick('యమగండం', 'Yamagandam')}:</strong> {panchangam.yamagandam}
              </span>
              <span>
                <strong>{pick('గుళిక కాలం', 'Gulika')}:</strong> {panchangam.gulikaKalam}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F8EED9] border border-[#B8862D]/50">
            <div className="text-xs font-bold text-[#6E1818] uppercase mb-1.5">
              {pick('నేటి ఆధ్యాత్మిక సూచన', "Today's Devotional Tip")}
            </div>
            <p className="text-sm font-medium font-te">
              {pick(panchangam.auspiciousTip.te, panchangam.auspiciousTip.en)}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#DCC8A8]">
          <h3 className="text-sm font-bold text-[#6E1818] uppercase mb-3 flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {pick('రాబోయే ముఖ్య పండుగలు', 'Upcoming Major Telugu Festivals')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {UPCOMING_FESTIVALS.map((fest) => (
              <button
                key={fest.dateISO}
                type="button"
                onClick={() => {
                  setSelectedDate(safeParseDate(fest.dateISO));
                  const match = RITUAL_GUIDES.find((g) => g.slug === fest.relatedGuideSlug);
                  if (match) setSelectedGuide(match);
                }}
                className="text-left p-3 rounded-lg bg-[#FCF8F0] border border-[#DCC8A8] hover:border-[#B8862D] transition cursor-pointer"
              >
                <div className="text-xs font-bold text-[#B8862D]">{fest.dateISO}</div>
                <div className="font-bold text-sm text-[#2B1810] font-te">
                  {pick(fest.nameTe, fest.nameEn)}
                </div>
                <div className="text-xs opacity-75 mt-0.5 font-te">
                  {pick(fest.highlightTe, fest.highlightEn)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Ritual Guides & Pooja Vidhi Library */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="font-display-te text-xl md:text-2xl font-bold text-[#6E1818] flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#6E1818]" />
            {pick('పూజా విధానాలు & నైవేద్య మార్గదర్శిని', 'Step-by-Step Ritual & Naivedyam Guides')}
          </h2>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', te: 'అన్నీ', en: 'All' },
              { id: 'daily', te: 'నిత్య పూజ', en: 'Daily Pooja' },
              { id: 'festival-naivedyam', te: 'పండుగ నైవేద్యాలు', en: 'Festival Naivedyam' },
              { id: 'vratham', te: 'వ్రతాలు', en: 'Vrathams' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[40px] px-4 rounded-full text-sm font-semibold border transition cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#6E1818] text-[#FCF8F0] border-[#B8862D]'
                    : 'bg-[#FCF8F0] text-[#2B1810] border-[#DCC8A8]'
                }`}
              >
                {pick(tab.te, tab.en)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-3">
            {filteredGuides.map((guide) => {
              const isSelected = selectedGuide.id === guide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setSelectedGuide(guide)}
                  className={`w-full text-left p-4 rounded-xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#6E1818] text-[#FCF8F0] border-[#B8862D] shadow-md'
                      : 'bg-[#FCF8F0] text-[#2B1810] border-[#DCC8A8] hover:border-[#B8862D]'
                  }`}
                >
                  <div className="font-bold text-base font-te">{pick(guide.titleTe, guide.titleEn)}</div>
                  <p className={`text-xs mt-1 ${isSelected ? 'opacity-90' : 'opacity-75'}`}>
                    {pick(guide.bestDaysTe, guide.bestDaysEn)}
                  </p>
                </button>
              );
            })}
          </div>

          <article className="lg:col-span-8 sdt-manuscript-card rounded-3xl p-5 md:p-7">
            <h3 className="font-display-te text-xl md:text-2xl font-bold text-[#6E1818] mb-2">
              {pick(selectedGuide.titleTe, selectedGuide.titleEn)}
            </h3>
            <p className="text-sm md:text-base opacity-85 mb-4 font-te">
              {pick(selectedGuide.summaryTe, selectedGuide.summaryEn)}
            </p>

            <div className="sdt-talapatra-card rounded-2xl p-4 mb-6 text-center">
              <div className="text-base md:text-lg font-bold text-[#6E1818] font-te">
                {mode === 'en' ? selectedGuide.shlokaSanskrit : selectedGuide.shlokaTe}
              </div>
              <p className="text-xs md:text-sm opacity-85 mt-1.5 italic">
                {selectedGuide.shlokaMeaningEn}
              </p>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-[#6E1818] mb-2.5">
                {pick('అవసరమైన పూజా సామగ్రి (టిక్ చేయండి)', 'Required Samagri Checklist (Tap to Check)')}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedGuide.samagriTe.map((itemTe, idx) => {
                  const key = `${selectedGuide.id}-${idx}`;
                  const checked = !!checkedItems[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleChecklist(key)}
                      className={`flex items-start gap-2 text-left p-2.5 rounded-lg border text-sm transition cursor-pointer ${
                        checked
                          ? 'bg-[#EEF5EF] border-[#2D5A36] line-through opacity-75'
                          : 'bg-[#F6EDE0] border-[#DCC8A8]'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          checked ? 'text-[#2D5A36]' : 'text-[#B8862D]'
                        }`}
                      />
                      <span className="font-te">{pick(itemTe, selectedGuide.samagriEn[idx] || itemTe)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-bold text-[#6E1818] mb-3">
                {pick('పూజా క్రమం (దశలవారీగా)', 'Step-by-Step Vidhi')}
              </h4>
              <ol className="space-y-3">
                {selectedGuide.steps.map((step) => (
                  <li key={step.stepNumber} className="p-3.5 rounded-xl bg-[#F6EDE0] border border-[#DCC8A8]">
                    <div className="font-bold text-sm md:text-base text-[#6E1818] font-te">
                      {step.stepNumber}. {pick(step.titleTe, step.titleEn)}
                    </div>
                    <p className="text-sm mt-1 opacity-90 font-te">{pick(step.detailTe, step.detailEn)}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-xl bg-[#F8EED9] border border-[#B8862D] mb-6">
              <div className="text-xs font-bold uppercase text-[#6E1818] mb-1">
                {pick('సూచించిన నైవేద్యం', 'Recommended Naivedyam')}
              </div>
              <p className="text-sm font-semibold font-te">
                {pick(selectedGuide.naivedyamTe, selectedGuide.naivedyamEn)}
              </p>
            </div>

            {relatedProducts.length > 0 && (
              <div>
                <h4 className="font-bold text-[#6E1818] mb-3 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4" />
                  {isFoodsOnly
                    ? pick('నైవేద్యానికి తగిన SDT ఫుడ్స్ రుచులు', 'Shop Naivedyam & Traditional Foods')
                    : pick('ఈ పూజకు అవసరమైన SDT వస్తువులు', 'Shop Items for This Ritual')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FCF8F0] border border-[#DCC8A8] hover:border-[#B8862D]"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm truncate font-te">
                          {pick(product.nameTe, product.nameEn)}
                        </div>
                        <div className="text-sm font-extrabold text-[#6E1818]">
                          {formatINR(product.salePrice ?? product.price)}
                        </div>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1.5 rounded-lg bg-[#6E1818] text-[#FCF8F0] shrink-0">
                        {pick('చూడండి', 'View')}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>
    </main>
  );
}
