'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { type LanguageMode, getLocalizedText } from '@/data/products';
import { UI_DICTIONARY, type TranslationKey } from '@/data/translations';

const STORAGE_KEY = 'sdt_store_language_mode';

interface LanguageContextValue {
  mode: LanguageMode;
  setMode: (mode: LanguageMode) => void;
  t: (key: TranslationKey, separator?: string) => string;
  pick: (te: string, en: string, separator?: string) => string;
  split: (te: string, en: string) => { primary: string; secondary?: string };
  isTeluguActive: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({
  children,
  defaultMode = 'mixed',
}: {
  children: React.ReactNode;
  defaultMode?: LanguageMode;
}) {
  const [mode, setModeState] = useState<LanguageMode>(defaultMode);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageMode | null;
      if (saved === 'mixed' || saved === 'te' || saved === 'en') {
        setModeState(saved);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-lang', mode);
    root.setAttribute('lang', mode === 'en' ? 'en-IN' : 'te-IN');
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, [mode]);

  const value = useMemo<LanguageContextValue>(() => {
    const setMode = (next: LanguageMode) => setModeState(next);

    const pick = (te: string, en: string, separator = ' • ') =>
      getLocalizedText(te, en, mode, separator);

    const t = (key: TranslationKey, separator = ' • ') => {
      const entry = UI_DICTIONARY[key];
      return getLocalizedText(entry.te, entry.en, mode, separator);
    };

    const split = (te: string, en: string) => {
      if (mode === 'te') return { primary: te };
      if (mode === 'en') return { primary: en };
      return { primary: te, secondary: en };
    };

    return {
      mode,
      setMode,
      t,
      pick,
      split,
      isTeluguActive: mode === 'te' || mode === 'mixed',
    };
  }, [mode]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a <LanguageProvider>');
  }
  return ctx;
}

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { mode, setMode } = useLanguage();

  const options: { id: LanguageMode; label: string; ariaLabel: string }[] = [
    { id: 'mixed', label: 'తెలుగు + EN', ariaLabel: 'Mixed Telugu and English' },
    { id: 'te', label: 'తెలుగు', ariaLabel: 'Dedicated Telugu' },
    { id: 'en', label: 'EN', ariaLabel: 'Dedicated English' },
  ];

  return (
    <div
      role="group"
      aria-label="Language Switcher"
      className={`sdt-lang-switcher ${className}`.trim()}
    >
      {options.map((opt) => {
        const isActive = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setMode(opt.id)}
            aria-pressed={isActive}
            aria-label={opt.ariaLabel}
            className={`sdt-lang-pill ${isActive ? 'sdt-lang-pill--active' : ''}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
