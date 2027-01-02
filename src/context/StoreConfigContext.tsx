'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CategorySlug, Product } from '@/data/products';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { ADMIN_EMAIL } from '@/components/AdminGuard';

export type StoreMode = 'foods_only' | 'full_store';

export type FoodSubcategorySlug =
  | 'foods-savouries'
  | 'foods-sweets'
  | 'foods-pickles'
  | 'foods-podis'
  | 'foods-organic';

export interface StoreConfig {
  storeMode: StoreMode;
  enabledCategories: Record<CategorySlug, boolean>;
  enabledFoodSubcategories: Record<FoodSubcategorySlug, boolean>;
  fssaiLicense?: string;
  updatedAt?: string;
}

export const DEFAULT_ENABLED_CATEGORIES: Record<CategorySlug, boolean> = {
  'daily-pooja': true,
  'brass-utensils': true,
  'devotional-idols': true,
  'photo-frames': true,
  'fragrances-dhoop': true,
  'vratham-kits': true,
  'traditional-foods': true,
  'womens-attire': true,
  'mens-attire': true,
  'kids-attire': true,
  'kids-toys': true,
  'kids-books': true,
  'elders-books': true,
};

export const DEFAULT_ENABLED_FOOD_SUBCATEGORIES: Record<FoodSubcategorySlug, boolean> = {
  'foods-savouries': true,
  'foods-sweets': true,
  'foods-pickles': true,
  'foods-podis': true,
  'foods-organic': true,
};

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  storeMode: 'foods_only', // DEFAULT ON
  enabledCategories: { ...DEFAULT_ENABLED_CATEGORIES },
  enabledFoodSubcategories: { ...DEFAULT_ENABLED_FOOD_SUBCATEGORIES },
  fssaiLicense: 'Pending Registration (Update in /admin)',
};

const STORAGE_KEY = 'sdt_store_config_v1';

interface StoreConfigContextValue {
  config: StoreConfig;
  isFoodsOnly: boolean;
  saving: boolean;
  saveMessage: string | null;
  setStoreMode: (mode: StoreMode) => void;
  toggleCategory: (slug: CategorySlug) => void;
  toggleFoodSubcategory: (slug: FoodSubcategorySlug) => void;
  saveAndPublishConfig: (override?: StoreConfig) => Promise<void>;
  isCategoryVisible: (slug: CategorySlug) => boolean;
  isFoodSubcategoryVisible: (slug: FoodSubcategorySlug) => boolean;
  isProductVisible: (product: Product) => boolean;
}

const StoreConfigContext = createContext<StoreConfigContextValue | null>(null);

function normalizeConfig(raw: Partial<StoreConfig> | null | undefined): StoreConfig {
  return {
    storeMode: raw?.storeMode === 'full_store' ? 'full_store' : 'foods_only',
    enabledCategories: {
      ...DEFAULT_ENABLED_CATEGORIES,
      ...(raw?.enabledCategories || {}),
    },
    enabledFoodSubcategories: {
      ...DEFAULT_ENABLED_FOOD_SUBCATEGORIES,
      ...(raw?.enabledFoodSubcategories || {}),
    },
    fssaiLicense: raw?.fssaiLicense || 'Pending Registration (Update in /admin)',
    updatedAt: raw?.updatedAt,
  };
}

export function StoreConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<StoreConfig>(DEFAULT_STORE_CONFIG);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Load from localStorage first, then sync from Supabase store_settings (id = 1)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setConfig(normalizeConfig(JSON.parse(saved)));
      }
    } catch {
      // ignore storage errors
    }

    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase
      .from('store_settings')
      .select('store_mode, enabled_categories, enabled_food_subcategories, updated_at')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error || !data) return;
        const next = normalizeConfig({
          storeMode: data.store_mode as StoreMode,
          enabledCategories: data.enabled_categories as Record<CategorySlug, boolean>,
          enabledFoodSubcategories: data.enabled_food_subcategories as Record<FoodSubcategorySlug, boolean>,
          updatedAt: data.updated_at,
        });
        setConfig(next);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
      });
  }, []);

  const persistLocal = (next: StoreConfig) => {
    setConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const setStoreMode = (storeMode: StoreMode) => {
    persistLocal({ ...config, storeMode });
  };

  const toggleCategory = (slug: CategorySlug) => {
    persistLocal({
      ...config,
      enabledCategories: {
        ...config.enabledCategories,
        [slug]: !config.enabledCategories[slug],
      },
    });
  };

  const toggleFoodSubcategory = (slug: FoodSubcategorySlug) => {
    persistLocal({
      ...config,
      enabledFoodSubcategories: {
        ...config.enabledFoodSubcategories,
        [slug]: !config.enabledFoodSubcategories[slug],
      },
    });
  };

  const saveAndPublishConfig = async (override?: StoreConfig) => {
    const target = normalizeConfig({ ...(override || config), updatedAt: new Date().toISOString() });
    setSaving(true);
    setSaveMessage(null);
    persistLocal(target);

    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.from('store_settings').upsert({
        id: 1,
        store_mode: target.storeMode,
        enabled_categories: target.enabledCategories,
        enabled_food_subcategories: target.enabledFoodSubcategories,
        updated_by: ADMIN_EMAIL,
        updated_at: target.updatedAt,
      });
      if (error) {
        setSaveMessage(`Saved locally (Supabase sync warning: ${error.message})`);
        setSaving(false);
        return;
      }
      setSaveMessage('Published live to Supabase & Storefront!');
    } else {
      setSaveMessage('Published live to Storefront (Local Demo Storage)!');
    }
    setSaving(false);
  };

  const isFoodsOnly = config.storeMode === 'foods_only';

  const isCategoryVisible = (slug: CategorySlug): boolean => {
    if (isFoodsOnly) {
      return slug === 'traditional-foods' && config.enabledCategories['traditional-foods'] !== false;
    }
    return config.enabledCategories[slug] !== false;
  };

  const isFoodSubcategoryVisible = (slug: FoodSubcategorySlug): boolean => {
    if (!isCategoryVisible('traditional-foods')) return false;
    return config.enabledFoodSubcategories[slug] !== false;
  };

  const isProductVisible = (product: Product): boolean => {
    if (!isCategoryVisible(product.category)) return false;
    if (product.category === 'traditional-foods' && product.foodSubcategory) {
      return isFoodSubcategoryVisible(product.foodSubcategory);
    }
    return true;
  };

  return (
    <StoreConfigContext.Provider
      value={{
        config,
        isFoodsOnly,
        saving,
        saveMessage,
        setStoreMode,
        toggleCategory,
        toggleFoodSubcategory,
        saveAndPublishConfig,
        isCategoryVisible,
        isFoodSubcategoryVisible,
        isProductVisible,
      }}
    >
      {children}
    </StoreConfigContext.Provider>
  );
}

export function useStoreConfig() {
  const ctx = useContext(StoreConfigContext);
  if (!ctx) {
    throw new Error('useStoreConfig must be used inside StoreConfigProvider');
  }
  return ctx;
}
