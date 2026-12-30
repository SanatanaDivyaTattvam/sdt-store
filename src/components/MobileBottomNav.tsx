'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Grid2X2, Home, Search, ShoppingBag, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { mode, pick } = useLanguage();
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();

  const renderLabel = (te: string, en: string) => {
    if (mode === 'te') {
      return <span className="block w-full truncate text-center text-[11px] leading-tight font-te">{te}</span>;
    }
    if (mode === 'en') {
      return <span className="block w-full truncate text-center text-[11px] leading-tight">{en}</span>;
    }
    return (
      <>
        {/* Folded into 2 rows only on small mobile devices (< 640px) */}
        <span className="flex sm:hidden flex-col items-center w-full leading-none">
          <span className="w-full truncate text-center text-[10px] font-bold font-te">{te}</span>
          <span className="w-full truncate text-center text-[9px] opacity-85">{en}</span>
        </span>
        {/* Normal single-row label on larger devices (>= 640px) */}
        <span className="hidden sm:block w-full truncate text-center text-xs font-medium font-te">
          {pick(te, en)}
        </span>
      </>
    );
  };

  return (
    <nav
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#9E0000] border-t-2 border-[#F7B733] text-[#FFFFFF] px-1 py-1.5 shadow-[0_-4px_20px_rgba(61,20,9,0.3)]"
    >
      <div className="grid grid-cols-5 items-center gap-0.5">
        <Link
          href="/"
          className={`min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-lg ${
            pathname === '/' ? 'text-[#F7B733]' : 'text-[#FFFDF8]/90'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5 shrink-0" />
          {renderLabel('హోమ్', 'Home')}
        </Link>

        <Link
          href="/collections"
          className={`min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-lg ${
            pathname.startsWith('/collections') ? 'text-[#F7B733]' : 'text-[#FFFDF8]/90'
          }`}
        >
          <Grid2X2 className="w-5 h-5 mb-0.5 shrink-0" />
          {renderLabel('వర్గాలు', 'Shop')}
        </Link>

        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className="min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-lg text-[#FFFDF8]/90 cursor-pointer"
        >
          <Search className="w-5 h-5 mb-0.5 shrink-0" />
          {renderLabel('వెతకండి', 'Search')}
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-lg text-[#F7B733] cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-0.5 shrink-0" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F7B733] text-[#3D1409] text-[10px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          {renderLabel('బ్యాగ్', 'Bag')}
        </button>

        <Link
          href="/account"
          className={`min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-lg ${
            pathname.startsWith('/account') ? 'text-[#F7B733]' : 'text-[#FFFDF8]/90'
          }`}
        >
          <User className="w-5 h-5 mb-0.5 shrink-0" />
          {renderLabel('ఖాతా', 'Account')}
        </Link>
      </div>
    </nav>
  );
}
