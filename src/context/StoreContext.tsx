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
import { getSupabaseClient } from '@/lib/supabase';

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type OrderStatus =
  | 'PLACED'
  | 'CONFIRMED'
  | 'PACKED'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURN_REQUESTED';

export type PaymentStatus = 'PENDING_UPI_VERIFICATION' | 'PAID' | 'COD_PENDING' | 'REFUNDED';

export interface OrderItemSnapshot {
  productId: string;
  variantId: string;
  nameTe: string;
  nameEn: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  hsnCode?: string;
  gstRate?: number;
}

export interface StoreOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  giftNote?: string;
  gstin?: string;
  paymentMethod: 'upi' | 'cod';
  paymentStatus: PaymentStatus;
  upiUtr?: string;
  upiScreenshotName?: string;
  orderStatus: OrderStatus;
  courierName?: string;
  trackingId?: string;
  trackingUrl?: string;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalPayable: number;
  promoCode?: string;
  items: OrderItemSnapshot[];
  returnReason?: string;
}

export interface SavedAddress {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  city: string;
  rating: number;
  comment: string;
  createdAt: string;
  approved: boolean;
}

export interface BulkInquiry {
  id: string;
  name: string;
  phone: string;
  occasion: string;
  quantity: number;
  eventDate: string;
  notes: string;
  status: 'NEW' | 'CONTACTED' | 'QUOTED' | 'CLOSED';
  createdAt: string;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
}

interface StoreContextValue {
  cart: CartItem[];
  savedForLater: CartItem[];
  giftNote: string;
  setGiftNote: (note: string) => void;
  wishlist: string[];
  orders: StoreOrder[];
  addresses: SavedAddress[];
  reviews: ProductReview[];
  bulkInquiries: BulkInquiry[];
  coupons: PromoCode[];
  stockOverrides: Record<string, boolean>;
  imageOverrides: Record<string, string>;
  user: DemoUser | null;
  isAdmin: boolean;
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
  saveForLater: (productId: string, variantId: string) => void;
  moveToCartFromSaved: (productId: string, variantId: string) => void;
  removeSavedItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  showToast: (msg: string) => void;
  placeOrder: (payload: Omit<StoreOrder, 'id' | 'createdAt' | 'orderStatus'>) => StoreOrder;
  verifyOrderUtr: (orderId: string) => void;
  updateOrderFulfillment: (
    orderId: string,
    updates: { orderStatus: OrderStatus; courierName?: string; trackingId?: string; trackingUrl?: string }
  ) => void;
  cancelOrder: (orderId: string) => void;
  requestOrderReturn: (orderId: string, reason: string) => void;
  saveAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  addReview: (review: Omit<ProductReview, 'id' | 'createdAt' | 'approved'>) => void;
  toggleReviewApproval: (reviewId: string) => void;
  submitBulkInquiry: (inq: Omit<BulkInquiry, 'id' | 'status' | 'createdAt'>) => void;
  updateInquiryStatus: (id: string, status: BulkInquiry['status']) => void;
  toggleProductStock: (productId: string) => void;
  isProductInStock: (product: Product) => boolean;
  replaceProductImage: (productId: string, dataUrl: string) => void;
  addCoupon: (coupon: PromoCode) => void;
  deleteCoupon: (code: string) => void;
  signInDemo: (name: string, email: string, phone: string, asAdmin?: boolean) => void;
  signOutUser: () => void;
  toggleDemoAdmin: () => void;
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
  buildWhatsAppOrderUrl: (customText?: string) => string;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = 'sdt_cart_v1';
const SAVED_KEY = 'sdt_saved_later_v1';
const GIFT_KEY = 'sdt_gift_note_v1';
const WISHLIST_KEY = 'sdt_wishlist_v1';
const PROMO_KEY = 'sdt_promo_v1';
const ORDERS_KEY = 'sdt_orders_v1';
const ADDRESSES_KEY = 'sdt_addresses_v1';
const REVIEWS_KEY = 'sdt_reviews_v1';
const INQUIRIES_KEY = 'sdt_bulk_inquiries_v1';
const COUPONS_KEY = 'sdt_coupons_v1';
const STOCK_KEY = 'sdt_stock_overrides_v1';
const IMG_KEY = 'sdt_image_overrides_v1';
const USER_KEY = 'sdt_user_v1';

const SEED_ORDER: StoreOrder = {
  id: 'SDT-2026-108',
  createdAt: '2026-12-28T09:30:00.000Z',
  customerName: 'Sri Rama Rao',
  phone: '9876543210',
  email: 'devotee@sanatanadivyatattvam.in',
  address: '14-2-108 Temple Street, Jubilee Hills',
  city: 'Hyderabad',
  state: 'Telangana',
  pincode: '500033',
  paymentMethod: 'upi',
  paymentStatus: 'PAID',
  upiUtr: '436198274512',
  orderStatus: 'SHIPPED',
  courierName: 'DTDC',
  trackingId: 'DTDC908172635',
  trackingUrl: 'https://www.dtdc.in/tracking.asp',
  subtotal: 828,
  discountAmount: 83,
  shippingFee: 0,
  totalPayable: 745,
  promoCode: 'SDT10',
  items: [
    {
      productId: 'sdt-009',
      variantId: 'v1',
      nameTe: 'సంప్రదాయ ఇత్తడి కామాక్షి దీపం',
      nameEn: 'Traditional Brass Kamakshi Amman Deepam',
      variantLabel: '4.5 Inch (280g)',
      unitPrice: 599,
      quantity: 1,
    },
    {
      productId: 'sdt-004',
      variantId: 'v1',
      nameTe: 'శుద్ధ భీమ్సేని పచ్చ కర్పూరం',
      nameEn: 'Pure Bhimseni Pachha Karpooram (Camphor)',
      variantLabel: '50g Jar',
      unitPrice: 229,
      quantity: 1,
    },
  ],
};

const SEED_REVIEWS: ProductReview[] = [
  {
    id: 'rev-seed-1',
    productId: 'sdt-009',
    authorName: 'Smt. Lakshmi Narasamma',
    city: 'Vijayawada',
    rating: 5,
    comment: 'Heavy solid brass with authentic temple-grade finish. Lights steadily with cow ghee.',
    createdAt: '2026-12-20T10:00:00.000Z',
    approved: true,
  },
  {
    id: 'rev-seed-2',
    productId: 'sdt-004',
    authorName: 'Sri Subrahmanya Sastry',
    city: 'Tirupati',
    rating: 5,
    comment: '100% pure pine camphor—burns cleanly with zero black soot and divine fragrance.',
    createdAt: '2026-12-22T14:30:00.000Z',
    approved: true,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedForLater, setSavedForLater] = useState<CartItem[]>([]);
  const [giftNote, setGiftNote] = useState('');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([SEED_ORDER]);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>(SEED_REVIEWS);
  const [bulkInquiries, setBulkInquiries] = useState<BulkInquiry[]>([]);
  const [coupons, setCoupons] = useState<PromoCode[]>(PROMO_CODES);
  const [stockOverrides, setStockOverrides] = useState<Record<string, boolean>>({});
  const [imageOverrides, setImageOverrides] = useState<Record<string, string>>({});
  const [user, setUser] = useState<DemoUser | null>(null);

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
      const sCart = window.localStorage.getItem(CART_KEY);
      if (sCart) setCart(JSON.parse(sCart));
      const sSaved = window.localStorage.getItem(SAVED_KEY);
      if (sSaved) setSavedForLater(JSON.parse(sSaved));
      const sGift = window.localStorage.getItem(GIFT_KEY);
      if (sGift) setGiftNote(sGift);
      const sWish = window.localStorage.getItem(WISHLIST_KEY);
      if (sWish) setWishlist(JSON.parse(sWish));
      const sPromo = window.localStorage.getItem(PROMO_KEY);
      if (sPromo) setAppliedPromoCode(sPromo);
      const sOrders = window.localStorage.getItem(ORDERS_KEY);
      if (sOrders) setOrders(JSON.parse(sOrders));
      const sAddrs = window.localStorage.getItem(ADDRESSES_KEY);
      if (sAddrs) setAddresses(JSON.parse(sAddrs));
      const sRevs = window.localStorage.getItem(REVIEWS_KEY);
      if (sRevs) setReviews(JSON.parse(sRevs));
      const sInq = window.localStorage.getItem(INQUIRIES_KEY);
      if (sInq) setBulkInquiries(JSON.parse(sInq));
      const sCoup = window.localStorage.getItem(COUPONS_KEY);
      if (sCoup) setCoupons(JSON.parse(sCoup));
      const sStock = window.localStorage.getItem(STOCK_KEY);
      if (sStock) setStockOverrides(JSON.parse(sStock));
      const sImg = window.localStorage.getItem(IMG_KEY);
      if (sImg) setImageOverrides(JSON.parse(sImg));
      const sUser = window.localStorage.getItem(USER_KEY);
      if (sUser) setUser(JSON.parse(sUser));
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);

    // Sync Supabase session if configured
    const sb = getSupabaseClient();
    if (sb) {
      sb.auth.getUser().then(({ data }) => {
        if (data?.user) {
          setUser({
            id: data.user.id,
            name: data.user.user_metadata?.full_name || data.user.email || 'Devotee',
            email: data.user.email || '',
            phone: data.user.phone || '',
            role: 'customer',
          });
        }
      });
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(savedForLater));
      window.localStorage.setItem(GIFT_KEY, giftNote);
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      window.localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
      window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
      window.localStorage.setItem(INQUIRIES_KEY, JSON.stringify(bulkInquiries));
      window.localStorage.setItem(COUPONS_KEY, JSON.stringify(coupons));
      window.localStorage.setItem(STOCK_KEY, JSON.stringify(stockOverrides));
      window.localStorage.setItem(IMG_KEY, JSON.stringify(imageOverrides));
      if (user) {
        window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(USER_KEY);
      }
      if (appliedPromoCode) {
        window.localStorage.setItem(PROMO_KEY, appliedPromoCode);
      } else {
        window.localStorage.removeItem(PROMO_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [
    cart,
    savedForLater,
    giftNote,
    wishlist,
    orders,
    addresses,
    reviews,
    bulkInquiries,
    coupons,
    stockOverrides,
    imageOverrides,
    user,
    appliedPromoCode,
    hydrated,
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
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
    if (openDrawer) setIsCartOpen(true);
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

  const saveForLater = (productId: string, variantId: string) => {
    const target = cart.find((i) => i.productId === productId && i.variantId === variantId);
    if (!target) return;
    removeFromCart(productId, variantId);
    setSavedForLater((prev) => {
      if (prev.some((i) => i.productId === productId && i.variantId === variantId)) return prev;
      return [...prev, target];
    });
    showToast('తర్వాత కోసం సేవ్ చేయబడింది • Saved for later');
  };

  const moveToCartFromSaved = (productId: string, variantId: string) => {
    const target = savedForLater.find((i) => i.productId === productId && i.variantId === variantId);
    if (!target) return;
    setSavedForLater((prev) => prev.filter((i) => !(i.productId === productId && i.variantId === variantId)));
    addToCart(productId, variantId, target.quantity, true);
  };

  const removeSavedItem = (productId: string, variantId: string) => {
    setSavedForLater((prev) => prev.filter((i) => !(i.productId === productId && i.variantId === variantId)));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromoCode(null);
    setGiftNote('');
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
    const found = coupons.find((p) => p.code === appliedPromoCode);
    if (!found) return null;
    if (subtotal < found.minOrderINR) return null;
    return found;
  }, [appliedPromoCode, subtotal, coupons]);

  const applyPromoCode = (rawCode: string): boolean => {
    const code = rawCode.trim().toUpperCase();
    setPromoError(null);
    const found = coupons.find((p) => p.code === code);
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

  const placeOrder = (payload: Omit<StoreOrder, 'id' | 'createdAt' | 'orderStatus'>): StoreOrder => {
    const newOrder: StoreOrder = {
      ...payload,
      id: `SDT-2026-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      orderStatus: 'PLACED',
    };
    setOrders((prev) => [newOrder, ...prev]);

    // Persist to Supabase if configured
    const sb = getSupabaseClient();
    if (sb) {
      sb.from('orders')
        .insert({
          id: newOrder.id,
          user_id: user?.id || null,
          customer_name: newOrder.customerName,
          phone: newOrder.phone,
          email: newOrder.email || null,
          shipping_address: {
            address: newOrder.address,
            city: newOrder.city,
            state: newOrder.state,
            pincode: newOrder.pincode,
          },
          gift_note: newOrder.giftNote || null,
          gstin: newOrder.gstin || null,
          payment_method: newOrder.paymentMethod,
          payment_status: newOrder.paymentStatus,
          upi_utr: newOrder.upiUtr || null,
          upi_screenshot_name: newOrder.upiScreenshotName || null,
          order_status: newOrder.orderStatus,
          subtotal: newOrder.subtotal,
          discount_amount: newOrder.discountAmount,
          shipping_fee: newOrder.shippingFee,
          total_payable: newOrder.totalPayable,
          promo_code: newOrder.promoCode || null,
        })
        .then(() => {});
    }
    return newOrder;
  };

  const verifyOrderUtr = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              paymentStatus: 'PAID',
              orderStatus: o.orderStatus === 'PLACED' ? 'CONFIRMED' : o.orderStatus,
            }
          : o
      )
    );
    showToast(`UPI UTR Verified for ${orderId}`);
  };

  const updateOrderFulfillment = (
    orderId: string,
    updates: { orderStatus: OrderStatus; courierName?: string; trackingId?: string; trackingUrl?: string }
  ) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...updates } : o))
    );
    showToast(`Order ${orderId} updated to ${updates.orderStatus}`);
  };

  const cancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: 'CANCELLED' } : o))
    );
    showToast(`Order ${orderId} cancelled`);
  };

  const requestOrderReturn = (orderId: string, reason: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, orderStatus: 'RETURN_REQUESTED', returnReason: reason } : o
      )
    );
    showToast(`Return requested for ${orderId}`);
  };

  const saveAddress = (addr: Omit<SavedAddress, 'id'>) => {
    const newAddr: SavedAddress = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) => [newAddr, ...prev]);
    showToast('చిరునామా సేవ్ చేయబడింది • Address saved');
  };

  const addReview = (rev: Omit<ProductReview, 'id' | 'createdAt' | 'approved'>) => {
    const newRev: ProductReview = {
      ...rev,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
      approved: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast('మీ సమీక్షకు ధన్యవాదాలు! • Thank you for your review!');
  };

  const toggleReviewApproval = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, approved: !r.approved } : r))
    );
  };

  const submitBulkInquiry = (inq: Omit<BulkInquiry, 'id' | 'status' | 'createdAt'>) => {
    const newInq: BulkInquiry = {
      ...inq,
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'NEW',
      createdAt: new Date().toISOString(),
    };
    setBulkInquiries((prev) => [newInq, ...prev]);
    showToast('తాంబూలం బల్క్ విచారణ నమోదైంది • Bulk inquiry submitted!');
  };

  const updateInquiryStatus = (id: string, status: BulkInquiry['status']) => {
    setBulkInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  };

  const toggleProductStock = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    const current = stockOverrides[productId] ?? prod?.inStock ?? true;
    setStockOverrides((prev) => ({ ...prev, [productId]: !current }));
  };

  const isProductInStock = (product: Product) => {
    return stockOverrides[product.id] ?? product.inStock;
  };

  const replaceProductImage = (productId: string, dataUrl: string) => {
    setImageOverrides((prev) => ({ ...prev, [productId]: dataUrl }));
    showToast('Product image updated!');
  };

  const addCoupon = (coupon: PromoCode) => {
    setCoupons((prev) => [
      ...prev.filter((c) => c.code !== coupon.code.toUpperCase()),
      { ...coupon, code: coupon.code.toUpperCase() },
    ]);
    showToast(`Coupon ${coupon.code.toUpperCase()} added`);
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const signInDemo = (name: string, email: string, phone: string, asAdmin = false) => {
    setUser({
      id: `local-${Date.now()}`,
      name,
      email,
      phone,
      role: asAdmin ? 'admin' : 'customer',
    });
    showToast(`నమస్కారం ${name}! • Welcome ${name}!`);
  };

  const signOutUser = () => {
    const sb = getSupabaseClient();
    if (sb) sb.auth.signOut().catch(() => {});
    setUser(null);
    showToast('లాగ్ అవుట్ అయింది • Signed out');
  };

  const toggleDemoAdmin = () => {
    if (!user) {
      signInDemo('SDT Sanctum Admin', 'admin@sanatanadivyatattvam.in', '9000010808', true);
      return;
    }
    setUser({ ...user, role: user.role === 'admin' ? 'customer' : 'admin' });
  };

  const buildWhatsAppOrderUrl = (customText?: string) => {
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919505317049';
    if (customText) {
      return `https://wa.me/${waNumber}?text=${encodeURIComponent(customText)}`;
    }
    const lines = cart
      .map((item, idx) => {
        const details = getCartItemDetails(item);
        if (!details) return '';
        return `${idx + 1}. ${details.product.nameEn} (${details.variant.labelEn}) × ${item.quantity} = ₹${details.unitPrice * item.quantity}`;
      })
      .filter(Boolean);

    const text = [
      '🙏 *Namaskaram SDT Store (Sanatana Divya Tattvam)*',
      'I would like to place a Pooja Order:',
      '',
      ...lines,
      '',
      giftNote ? `🎁 Gift Note: ${giftNote}` : null,
      `Subtotal: ₹${subtotal}`,
      appliedPromo ? `Promo (${appliedPromo.code}): -₹${discountAmount}` : null,
      `Shipping: ${shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}`,
      `*Total Payable: ₹${total}*`,
      hasFreeSacredCoin ? '✨ Includes Free Sacred Brass Coin (₹1,000+)' : null,
    ]
      .filter((l) => l !== null)
      .join('\n');

    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        savedForLater,
        giftNote,
        setGiftNote,
        wishlist,
        orders,
        addresses,
        reviews,
        bulkInquiries,
        coupons,
        stockOverrides,
        imageOverrides,
        user,
        isAdmin: user?.role === 'admin',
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
        saveForLater,
        moveToCartFromSaved,
        removeSavedItem,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromoCode,
        removePromoCode,
        showToast,
        placeOrder,
        verifyOrderUtr,
        updateOrderFulfillment,
        cancelOrder,
        requestOrderReturn,
        saveAddress,
        addReview,
        toggleReviewApproval,
        submitBulkInquiry,
        updateInquiryStatus,
        toggleProductStock,
        isProductInStock,
        replaceProductImage,
        addCoupon,
        deleteCoupon,
        signInDemo,
        signOutUser,
        toggleDemoAdmin,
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
