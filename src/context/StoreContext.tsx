'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  FREE_SACRED_COIN_THRESHOLD_INR,
  FREE_SHIPPING_THRESHOLD_INR,
  PRODUCTS,
  PROMO_CODES,
  type Product,
  type ProductVariant,
  type PromoCode,
} from '@/data/products';
import type { PoojaBundle } from '@/data/content';

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  appliedPromo: PromoCode | null;
  promoError: string | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  activeBundle: PoojaBundle | null;
  toastMessage: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setActiveBundle: (bundle: PoojaBundle | null) => void;
  addToCart: (productId: string, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  addBundleToCart: (productIds: string[]) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  showToast: (msg: string) => void;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  amountToFreeShipping: number;
  amountToSacredCoin: number;
  hasFreeShipping: boolean;
  hasFreeSacredCoin: boolean;
  getCartItemDetails: (item: CartItem) => { product: Product; variant: ProductVariant; unitPrice: number } | null;
  buildWhatsAppOrderUrl: () => string;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = 'sdt_cart_v1';
const WISHLIST_KEY = 'sdt_wishlist_v1';
const PROMO_KEY = 'sdt_promo_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeBundle, setActiveBundle] = useState<PoojaBundle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWishlist = window.localStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      const savedPromo = window.localStorage.getItem(PROMO_KEY);
      if (savedPromo) setAppliedPromoCode(savedPromo);
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
      if (appliedPromoCode) {
        window.localStorage.setItem(PROMO_KEY, appliedPromoCode);
      } else {
        window.localStorage.removeItem(PROMO_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [cart, wishlist, appliedPromoCode, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const getCartItemDetails = (item: CartItem) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return null;
    const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
    const unitPrice = variant.salePrice ?? variant.price;
    return { product, variant, unitPrice };
  };

  const addToCart = (productId: string, variantId?: string, quantity = 1, openDrawer = false) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenVariantId = variantId || product.variants[0].id;
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId && i.variantId === chosenVariantId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId && i.variantId === chosenVariantId
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { productId, variantId: chosenVariantId, quantity }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const addBundleToCart = (productIds: string[]) => {
    setCart((prev) => {
      const next = [...prev];
      for (const pid of productIds) {
        const product = PRODUCTS.find((p) => p.id === pid);
        if (!product) continue;
        const vid = product.variants[0].id;
        const idx = next.findIndex((i) => i.productId === pid && i.variantId === vid);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId: pid, variantId: vid, quantity: 1 });
        }
      }
      return next;
    });
    setActiveBundle(null);
    setIsCartOpen(true);
    showToast('సంపూర్ణ పూజా కిట్ బ్యాగ్‌లో చేర్చబడింది • Full Pooja Kit added to Bag');
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variantId === variantId ? { ...i, quantity } : i
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variantId === variantId)));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromoCode(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(
        exists
          ? 'కోరికల జాబితా నుండి తొలగించబడింది • Removed from Wishlist'
          : 'కోరికల జాబితాలో చేర్చబడింది • Saved to Wishlist'
      );
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const details = getCartItemDetails(item);
      if (!details) return sum;
      return sum + details.unitPrice * item.quantity;
    }, 0);
  }, [cart]);

  const appliedPromo = useMemo(() => {
    if (!appliedPromoCode) return null;
    const found = PROMO_CODES.find((p) => p.code === appliedPromoCode);
    if (!found) return null;
    if (subtotal < found.minOrderINR) return null;
    return found;
  }, [appliedPromoCode, subtotal]);

  const applyPromoCode = (rawCode: string): boolean => {
    const code = rawCode.trim().toUpperCase();
    setPromoError(null);
    const found = PROMO_CODES.find((p) => p.code === code);
    if (!found) {
      setPromoError('చెల్లని ప్రోమో కోడ్ • Invalid promo code (Try SDT10 or SHUBH5)');
      return false;
    }
    if (subtotal < found.minOrderINR) {
      setPromoError(`కనీస ఆర్డర్ ₹${found.minOrderINR} అవసరం • Minimum order ₹${found.minOrderINR} required`);
      return false;
    }
    setAppliedPromoCode(found.code);
    showToast(`${found.code} వర్తించబడింది! • ${found.code} applied!`);
    return true;
  };

  const removePromoCode = () => {
    setAppliedPromoCode(null);
    setPromoError(null);
  };

  const discountAmount = appliedPromo ? Math.round((subtotal * appliedPromo.discountPercent) / 100) : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_INR || subtotal === 0;
  const shippingFee = subtotal === 0 || hasFreeShipping ? 0 : 49;
  const total = afterDiscount + shippingFee;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotal);
  const amountToSacredCoin = Math.max(0, FREE_SACRED_COIN_THRESHOLD_INR - subtotal);
  const hasFreeSacredCoin = subtotal >= FREE_SACRED_COIN_THRESHOLD_INR;
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const buildWhatsAppOrderUrl = () => {
    const lines = cart.map((item, idx) => {
      const details = getCartItemDetails(item);
      if (!details) return '';
      return `${idx + 1}. ${details.product.nameEn} (${details.variant.labelEn}) × ${item.quantity} = ₹${details.unitPrice * item.quantity}`;
    }).filter(Boolean);

    const text = [
      '🙏 *Namaskaram SDT Store (Sanatana Divya Tattvam)*',
      'I would like to place a Pooja Order:',
      '',
      ...lines,
      '',
      `Subtotal: ₹${subtotal}`,
      appliedPromo ? `Promo (${appliedPromo.code}): -₹${discountAmount}` : null,
      `Shipping: ${shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}`,
      `*Total Payable: ₹${total}*`,
      hasFreeSacredCoin ? '🎁 Includes Free Sacred Brass Coin (₹1,000+)' : null,
    ]
      .filter((l) => l !== null)
      .join('\n');

    return `https://wa.me/919000010808?text=${encodeURIComponent(text)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        appliedPromo,
        promoError,
        isCartOpen,
        isSearchOpen,
        quickViewProduct,
        activeBundle,
        toastMessage,
        setIsCartOpen,
        setIsSearchOpen,
        setQuickViewProduct,
        setActiveBundle,
        addToCart,
        addBundleToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromoCode,
        removePromoCode,
        showToast,
        cartCount,
        subtotal,
        discountAmount,
        shippingFee,
        total,
        amountToFreeShipping,
        amountToSacredCoin,
        hasFreeShipping,
        hasFreeSacredCoin,
        getCartItemDetails,
        buildWhatsAppOrderUrl,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
