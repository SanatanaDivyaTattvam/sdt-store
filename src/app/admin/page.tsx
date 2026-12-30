'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  IndianRupee,
  Package,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore, type OrderStatus } from '@/context/StoreContext';
import { formatINR, PRODUCTS } from '@/data/products';
import { downloadGstInvoicePdf } from '@/lib/gstInvoice';

export default function AdminDashboardPage() {
  const { pick } = useLanguage();
  const {
    isAdmin,
    toggleDemoAdmin,
    orders,
    verifyOrderUtr,
    updateOrderFulfillment,
    coupons,
    addCoupon,
    deleteCoupon,
    reviews,
    toggleReviewApproval,
    bulkInquiries,
    updateInquiryStatus,
    isProductInStock,
    toggleProductStock,
    replaceProductImage,
  } = useStore();

  const [tab, setTab] = useState<'orders' | 'products' | 'coupons' | 'reviews' | 'inquiries'>('orders');
  const [onlyPlaceholderImgs, setOnlyPlaceholderImgs] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newPct, setNewPct] = useState(15);
  const [newMin, setNewMin] = useState(499);
  const [fulfillDraft, setFulfillDraft] = useState<
    Record<string, { courierName: string; trackingId: string; trackingUrl: string; orderStatus: OrderStatus }>
  >({});

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="sdt-talapatra-card rounded-3xl p-8 space-y-4">
          <ShieldCheck className="w-12 h-12 text-[#6E1818] mx-auto" />
          <h1 className="text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('అడ్మిన్ డ్యాష్‌బోర్డ్ (సంరక్షిత ప్రాంతం)', 'SDT Admin Sanctum (Role Protected)')}
          </h1>
          <p className="text-sm text-[#6E4A2E]">
            {pick(
              'Supabase admin role లేదా ఆఫ్‌లైన్ డెమో అడ్మిన్ మోడ్‌తో ప్రవేశించండి.',
              'Requires Supabase admin role (`role = admin`), or enable Local Demo Admin Mode for GitHub Pages preview.'
            )}
          </p>
          <button
            type="button"
            onClick={toggleDemoAdmin}
            className="min-h-[46px] px-6 py-3 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm cursor-pointer"
          >
            {pick('డెమో అడ్మిన్ మోడ్ ఆన్ చేయండి', 'Enable Local Demo Admin Mode')}
          </button>
        </div>
      </div>
    );
  }

  const totalRevenue = orders
    .filter((o) => o.orderStatus !== 'CANCELLED')
    .reduce((sum, o) => sum + o.totalPayable, 0);
  const pendingUpiCount = orders.filter((o) => o.paymentStatus === 'PENDING_UPI_VERIFICATION').length;
  const activeOrdersCount = orders.filter((o) => !['DELIVERED', 'CANCELLED'].includes(o.orderStatus)).length;
  const outOfStockCount = PRODUCTS.filter((p) => !isProductInStock(p)).length;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCC8A8] pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">SDT Store Operations</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('అడ్మిన్ నిర్వహణ కేంద్రం', 'Sanctum Admin Dashboard')}
          </h1>
        </div>
        <button
          type="button"
          onClick={toggleDemoAdmin}
          className="px-4 py-2 rounded-xl border border-[#B8862D] bg-[#FCF8F0] text-xs font-bold text-[#6E1818] cursor-pointer"
        >
          Exit Admin View
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="sdt-manuscript-card rounded-2xl p-4">
          <p className="text-xs text-[#6E4A2E] font-semibold">Total Revenue</p>
          <p className="text-2xl font-extrabold text-[#6E1818] mt-1 inline-flex items-center gap-1">
            <IndianRupee className="w-5 h-5" />
            {totalRevenue.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="sdt-manuscript-card rounded-2xl p-4">
          <p className="text-xs text-[#6E4A2E] font-semibold">Pending UPI Verifications</p>
          <p className="text-2xl font-extrabold text-[#D4911E] mt-1">{pendingUpiCount}</p>
        </div>
        <div className="sdt-manuscript-card rounded-2xl p-4">
          <p className="text-xs text-[#6E4A2E] font-semibold">Active Orders</p>
          <p className="text-2xl font-extrabold text-[#2D5A36] mt-1">{activeOrdersCount}</p>
        </div>
        <div className="sdt-manuscript-card rounded-2xl p-4">
          <p className="text-xs text-[#6E4A2E] font-semibold">Out-of-Stock Alerts</p>
          <p className="text-2xl font-extrabold text-[#2B1810] mt-1 inline-flex items-center gap-1.5">
            <AlertTriangle className="w-5 h-5 text-[#D4911E]" />
            {outOfStockCount}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'orders', label: `Orders & UPI (${orders.length})` },
            { id: 'products', label: `Products (${PRODUCTS.length})` },
            { id: 'coupons', label: `Coupons (${coupons.length})` },
            { id: 'reviews', label: `Reviews (${reviews.length})` },
            { id: 'inquiries', label: `Bulk Inquiries (${bulkInquiries.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer ${
              tab === t.id
                ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]'
                : 'bg-[#FCF8F0] text-[#2B1810] border-[#C8A972]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Orders & 1-Click UPI UTR Verification */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map((ord) => {
            const draft = fulfillDraft[ord.id] || {
              courierName: ord.courierName || 'DTDC',
              trackingId: ord.trackingId || '',
              trackingUrl: ord.trackingUrl || 'https://www.dtdc.in/tracking.asp',
              orderStatus: ord.orderStatus,
            };
            return (
              <div key={ord.id} className="sdt-manuscript-card rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCC8A8] pb-2">
                  <div>
                    <span className="font-extrabold text-[#6E1818]">{ord.id}</span>
                    <span className="text-xs text-[#6E4A2E] ml-2">
                      {ord.customerName} ({ord.phone}) • {ord.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F6EDE0] border border-[#C8A972]">
                      {ord.paymentMethod.toUpperCase()}: {ord.paymentStatus}
                    </span>
                    <span className="font-extrabold text-[#6E1818]">{formatINR(ord.totalPayable)}</span>
                  </div>
                </div>

                {ord.upiUtr && (
                  <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#F6EDE0] border border-[#B8862D] text-xs">
                    <span>
                      <strong>UPI UTR:</strong> {ord.upiUtr}{' '}
                      {ord.upiScreenshotName ? `• Proof: ${ord.upiScreenshotName}` : ''}
                    </span>
                    {ord.paymentStatus === 'PENDING_UPI_VERIFICATION' && (
                      <button
                        type="button"
                        onClick={() => verifyOrderUtr(ord.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#2D5A36] text-[#FCF8F0] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        1-Click Verify &amp; Mark Paid
                      </button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1">
                  <select
                    value={draft.orderStatus}
                    onChange={(e) =>
                      setFulfillDraft({
                        ...fulfillDraft,
                        [ord.id]: { ...draft, orderStatus: e.target.value as OrderStatus },
                      })
                    }
                    className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-xs font-semibold"
                  >
                    {['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={draft.courierName}
                    onChange={(e) =>
                      setFulfillDraft({
                        ...fulfillDraft,
                        [ord.id]: { ...draft, courierName: e.target.value },
                      })
                    }
                    placeholder="Courier (DTDC / India Post)"
                    className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-xs"
                  />
                  <input
                    type="text"
                    value={draft.trackingId}
                    onChange={(e) =>
                      setFulfillDraft({
                        ...fulfillDraft,
                        [ord.id]: { ...draft, trackingId: e.target.value },
                      })
                    }
                    placeholder="Tracking ID"
                    className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-xs"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateOrderFulfillment(ord.id, draft)}
                      className="flex-1 px-3 py-2 rounded-lg bg-[#6E1818] text-[#FCF8F0] text-xs font-bold cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadGstInvoicePdf(ord)}
                      title="Download GST Invoice"
                      className="px-3 py-2 rounded-lg bg-[#2B1810] text-[#F4D078] text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Products Stock & Placeholder-Image Swapper */}
      {tab === 'products' && (
        <div className="space-y-4">
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#6E1818] cursor-pointer">
            <input
              type="checkbox"
              checked={onlyPlaceholderImgs}
              onChange={(e) => setOnlyPlaceholderImgs(e.target.checked)}
              className="accent-[#6E1818]"
            />
            <span>Show only products tagged `isPlaceholderImage: true`</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PRODUCTS.filter((p) => (onlyPlaceholderImgs ? p.isPlaceholderImage : true)).map((p) => {
              const inStock = isProductInStock(p);
              return (
                <div key={p.id} className="sdt-manuscript-card rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#2B1810] truncate font-te">{p.nameEn}</p>
                    <p className="text-xs text-[#6E4A2E]">
                      {p.sku} • {formatINR(p.salePrice ?? p.price)}
                      {p.isPlaceholderImage ? ' • Placeholder Img' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="px-2.5 py-1.5 rounded-lg border border-[#B8862D] bg-[#F6EDE0] text-[11px] font-bold text-[#6E1818] cursor-pointer">
                      Replace Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              replaceProductImage(p.id, reader.result);
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => toggleProductStock(p.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                        inStock ? 'bg-[#2D5A36] text-[#FCF8F0]' : 'bg-[#6E1818] text-[#FCF8F0]'
                      }`}
                    >
                      {inStock ? 'In Stock' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Coupons Manager */}
      {tab === 'coupons' && (
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCode.trim()) return;
              addCoupon({
                code: newCode.trim().toUpperCase(),
                discountPercent: newPct,
                minOrderINR: newMin,
                labelTe: `${newPct}% తగ్గింపు`,
                labelEn: `${newPct}% OFF`,
              });
              setNewCode('');
            }}
            className="sdt-manuscript-card rounded-2xl p-4 flex flex-wrap gap-3 items-center"
          >
            <Tag className="w-4 h-4 text-[#B8862D]" />
            <input
              type="text"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="New Code (e.g. UTSAV15)"
              className="px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <input
              type="number"
              value={newPct}
              onChange={(e) => setNewPct(Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <input
              type="number"
              value={newMin}
              onChange={(e) => setNewMin(Number(e.target.value))}
              className="w-28 px-3 py-2 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-sm font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Coupon
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {coupons.map((c) => (
              <div key={c.code} className="sdt-manuscript-card rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-[#6E1818]">{c.code}</p>
                  <p className="text-xs text-[#6E4A2E]">{c.discountPercent}% OFF • Min ₹{c.minOrderINR}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteCoupon(c.code)}
                  className="p-1.5 text-[#6E1818] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review Moderation */}
      {tab === 'reviews' && (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className="sdt-manuscript-card rounded-xl p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#2B1810]">{r.authorName} ({r.rating}★)</p>
                <p className="text-xs text-[#6E4A2E]">{r.comment}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleReviewApproval(r.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  r.approved ? 'bg-[#2D5A36] text-[#FCF8F0]' : 'bg-[#DCC8A8] text-[#2B1810]'
                }`}
              >
                {r.approved ? 'Approved' : 'Hidden'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Bulk Tambulam Inquiries */}
      {tab === 'inquiries' && (
        <div className="space-y-3">
          {bulkInquiries.length === 0 ? (
            <div className="sdt-manuscript-card rounded-xl p-6 text-center text-sm text-[#6E4A2E]">
              <Package className="w-8 h-8 text-[#B8862D] mx-auto mb-2" />
              No bulk Tambulam inquiries yet.
            </div>
          ) : (
            bulkInquiries.map((inq) => (
              <div key={inq.id} className="sdt-manuscript-card rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-[#6E1818] text-sm">{inq.name} ({inq.phone})</p>
                  <p className="text-xs text-[#6E4A2E]">{inq.occasion} • {inq.quantity} sets</p>
                </div>
                <select
                  value={inq.status}
                  onChange={(e) => updateInquiryStatus(inq.id, e.target.value as typeof inq.status)}
                  className="px-3 py-1.5 rounded-lg bg-[#F6EDE0] border border-[#C8A972] text-xs font-bold"
                >
                  {['NEW', 'CONTACTED', 'QUOTED', 'CLOSED'].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
