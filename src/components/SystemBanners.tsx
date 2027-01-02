'use client';

import React, { useEffect, useState } from 'react';
import { WifiOff, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const NOTICE_KEY = 'sdt_storage_notice_dismissed_v1';

export function SystemBanners() {
  const { pick } = useLanguage();
  const [offline, setOffline] = useState(false);
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);
    const goOnline = () => setOffline(false);
    const goOffline = () => setOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    try {
      if (!localStorage.getItem(NOTICE_KEY)) {
        setShowNotice(true);
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const dismissNotice = () => {
    setShowNotice(false);
    try {
      localStorage.setItem(NOTICE_KEY, '1');
    } catch {
      // ignore
    }
  };

  return (
    <>
      {offline && (
        <div
          role="alert"
          className="fixed top-0 inset-x-0 z-[110] bg-[#9E0000] text-[#FFFDF8] px-4 py-2 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md"
        >
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>
            {pick(
              'ఇంటర్నెట్ కనెక్షన్ లేదు — కొన్ని సేవలు ఆఫ్‌లైన్‌లో ఉన్నాయి.',
              'You are offline — browsing cached catalog. Reconnect to sync updates.'
            )}
          </span>
        </div>
      )}

      {showNotice && (
        <div
          role="region"
          aria-label="Storage notice"
          className="fixed bottom-16 lg:bottom-4 left-1/2 -translate-x-1/2 z-[45] max-w-[92vw] sm:max-w-lg rounded-2xl bg-[#2B1810]/95 text-[#FCF8F0] border border-[#B8862D] px-4 py-2.5 shadow-xl flex items-center gap-3 text-xs"
        >
          <span className="flex-1 leading-snug">
            {pick(
              'మీ బ్యాగ్ మరియు భాష ఎంపికను సేవ్ చేయడానికి మేము లోకల్ స్టోరేజ్‌ని ఉపయోగిస్తాము.',
              'We use local storage to save your Pooja Bag & language preference.'
            )}
          </span>
          <button
            type="button"
            onClick={dismissNotice}
            className="px-3 py-1 rounded-lg bg-[#D4911E] text-[#2B1810] font-bold shrink-0 cursor-pointer hover:bg-[#F7C948]"
          >
            {pick('సరే', 'OK')}
          </button>
          <button
            type="button"
            onClick={dismissNotice}
            aria-label="Close storage notice"
            className="p-0.5 text-[#F6EDE0]/80 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
