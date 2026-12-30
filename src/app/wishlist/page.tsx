'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export default function WishlistPage() {
  const { pick } = useLanguage();
  const { wishlist } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="border-b border-[#DCC8A8] pb-4">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
          {pick('మీరు ఇష్టపడినవి', 'Saved Sacred Items')}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
          {pick('కోరికల జాబితా', 'My Pooja Wishlist')}
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="sdt-manuscript-card rounded-2xl p-10 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F6EDE0] border border-[#B8862D] flex items-center justify-center">
            <Heart className="w-7 h-7 text-[#6E1818]" />
          </div>
          <p className="text-base font-semibold text-[#2B1810] font-te">
            {pick('మీ కోరికల జాబితాలో ఇంకా ఏ వస్తువులు లేవు.', 'Your wishlist is currently empty.')}
          </p>
          <Link
            href="/collections"
            className="inline-flex px-6 py-3 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm"
          >
            {pick('పూజా సామగ్రి చూడండి', 'Browse Sacred Catalog')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
