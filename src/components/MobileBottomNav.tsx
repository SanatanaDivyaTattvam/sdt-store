'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Grid2X2, Home, PackageSearch, Search, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { pick } = useLanguage();
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#2B1810] border-t-2 border-[#B8862D] text-[#FCF8F0] px-2 py-1.5 shadow-[0_-4px_20px_rgba(43,24,16,0.3)]"
    >
      <div className="grid grid-cols-5 items-center text-[11px] font-medium">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center py-1 rounded-lg ${
            pathname === '/' ? 'text-[#F4D078]' : 'text-[#DCC8A8]'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="truncate">{pick('హోమ్', 'Home')}</span>
        </Link>

        <Link
          href="/collections"
          className={`flex flex-col items-center justify-center py-1 rounded-lg ${
            pathname.startsWith('/collections') ? 'text-[#F4D078]' : 'text-[#DCC8A8]'
          }`}
        >
          <Grid2X2 className="w-5 h-5 mb-0.5" />
          <span className="truncate">{pick('వర్గాలు', 'Categories')}</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center justify-center py-1 rounded-lg text-[#DCC8A8]"
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span className="truncate">{pick('వెతకండి', 'Search')}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 rounded-lg text-[#F4D078]"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-0.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D4911E] text-[#2B1810] text-[10px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="truncate">{pick('బ్యాగ్', 'Bag')}</span>
        </button>

        <Link
          href="/track-order"
          className={`flex flex-col items-center justify-center py-1 rounded-lg ${
            pathname.startsWith('/track-order') ? 'text-[#F4D078]' : 'text-[#DCC8A8]'
          }`}
        >
          <PackageSearch className="w-5 h-5 mb-0.5" />
          <span className="truncate">{pick('ట్రాక్', 'Orders')}</span>
        </Link>
      </div>
    </nav>
  );
}
