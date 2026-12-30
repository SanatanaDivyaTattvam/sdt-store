'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Download, LogOut, MapPin, Package, RefreshCw, RotateCcw, Shield, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/data/products';
import { downloadGstInvoicePdf } from '@/lib/gstInvoice';
import { getSupabaseClient } from '@/lib/supabase';

export default function AccountPage() {
  const { pick } = useLanguage();
  const {
    user,
    orders,
    addresses,
    signInDemo,
    signOutUser,
    toggleDemoAdmin,
    addToCart,
    cancelOrder,
    requestOrderReturn,
  } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [returnOrderId, setReturnOrderId] = useState<string | null>(null);
  const [returnReason, setReturnReason] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    signInDemo(name.trim(), email.trim() || 'devotee@sdtstore.in', phone.trim() || '9000010808');
  };

  const handleGoogleOAuth = async () => {
    const sb = getSupabaseClient();
    if (sb) {
      await sb.auth.signInWithOAuth({ provider: 'google' });
    } else {
      signInDemo('Devotee (Google Demo)', 'devotee@sanatanadivyatattvam.in', '9000010808');
    }
  };

  const handleReorder = (orderId: string) => {
    const ord = orders.find((o) => o.id === orderId);
    if (!ord) return;
    ord.items.forEach((item) => addToCart(item.productId, item.variantId, item.quantity, false));
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="border-b border-[#DCC8A8] pb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            {pick('భక్తుల ఖాతా', 'Devotee Sanctum Account')}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('నా ఖాతా & ఆర్డర్లు', 'My Account & Order History')}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleDemoAdmin}
            className="px-3 py-1.5 rounded-full bg-[#F6EDE0] border border-[#B8862D] text-xs font-bold text-[#6E1818] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{user?.role === 'admin' ? 'Admin Mode: ON' : 'Demo Admin Toggle'}</span>
          </button>
          {user && (
            <button
              type="button"
              onClick={signOutUser}
              className="px-3 py-1.5 rounded-full bg-[#2B1810] text-[#FCF8F0] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{pick('లాగ్ అవుట్', 'Sign Out')}</span>
            </button>
          )}
        </div>
      </div>

      {!user ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form onSubmit={handleLogin} className="sdt-manuscript-card rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
              <User className="w-5 h-5 text-[#B8862D]" />
              {pick('సైన్ ఇన్ చేయండి', 'Sign In / Devotee Profile')}
            </h2>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={pick('మీ పేరు *', 'Full Name *')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={pick('ఈమెయిల్', 'Email')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={pick('మొబైల్ నంబర్', 'Mobile Number')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm cursor-pointer"
            >
              {pick('లాగిన్ అవ్వండి', 'Continue with Email / Phone')}
            </button>
            <button
              type="button"
              onClick={handleGoogleOAuth}
              className="w-full min-h-[44px] rounded-xl border-2 border-[#B8862D] bg-[#FCF8F0] text-[#2B1810] font-bold text-sm cursor-pointer"
            >
              {pick('Google తో కొనసాగించండి', 'Continue with Google OAuth')}
            </button>
          </form>

          <div className="sdt-talapatra-card rounded-2xl p-6 space-y-3">
            <h3 className="text-lg font-bold text-[#6E1818] font-display-te">
              {pick('గెస్ట్ చెకౌట్ & ఆర్డర్ ట్రాకింగ్', 'Guest Checkout Always Available')}
            </h3>
            <p className="text-sm text-[#2B1810] font-te">
              {pick(
                'లాగిన్ కాకుండా కూడా మీరు నేరుగా ఆర్డర్ చేయవచ్చు మరియు ట్రాక్ చేయవచ్చు.',
                'You can always shop, pay via Direct UPI QR or COD, and download GST invoices without creating an account.'
              )}
            </p>
            <Link
              href="/track-order"
              className="inline-flex px-5 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-sm font-bold"
            >
              {pick('ఆర్డర్ ట్రాక్ చేయండి →', 'Track Existing Order →')}
            </Link>
          </div>
        </div>
      ) : (
        <div className="sdt-manuscript-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold text-[#6E1818]">{user.name}</p>
            <p className="text-xs text-[#6E4A2E]">{user.email} • {user.phone}</p>
          </div>
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="px-4 py-2 rounded-xl bg-[#6E1818] text-[#F4D078] text-xs font-bold"
            >
              {pick('అడ్మిన్ డ్యాష్‌బోర్డ్ →', 'Open Admin Dashboard →')}
            </Link>
          )}
        </div>
      )}

      {/* Address Book */}
      {addresses.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#6E1818] inline-flex items-center gap-2 font-display-te">
            <MapPin className="w-5 h-5 text-[#B8862D]" />
            {pick('సేవ్ చేసిన చిరునామాలు', 'Saved Address Book')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {addresses.map((a) => (
              <div key={a.id} className="sdt-manuscript-card rounded-xl p-4 text-sm">
                <p className="font-bold text-[#2B1810]">{a.fullName} ({a.phone})</p>
                <p className="text-xs text-[#6E4A2E] mt-1">{a.address}, {a.city}, {a.state} - {a.pincode}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Order History */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#6E1818] inline-flex items-center gap-2 font-display-te">
          <Package className="w-5 h-5 text-[#B8862D]" />
          {pick('మీ ఆర్డర్లు', 'Order History')} ({orders.length})
        </h2>

        <div className="space-y-4">
          {orders.map((ord) => (
            <div key={ord.id} className="sdt-manuscript-card rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCC8A8] pb-2">
                <div>
                  <span className="font-extrabold text-[#6E1818]">{ord.id}</span>
                  <span className="text-xs text-[#6E4A2E] ml-2">
                    {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F6EDE0] border border-[#C8A972] text-xs font-bold text-[#2B1810]">
                    {ord.orderStatus}
                  </span>
                  <span className="font-extrabold text-[#6E1818]">{formatINR(ord.totalPayable)}</span>
                </div>
              </div>

              <div className="text-xs text-[#6E4A2E] space-y-1">
                {ord.items.map((it, idx) => (
                  <p key={idx}>• {pick(it.nameTe, it.nameEn)} ({it.variantLabel}) × {it.quantity}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleReorder(ord.id)}
                  className="px-3 py-1.5 rounded-lg bg-[#6E1818] text-[#FCF8F0] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {pick('మళ్లీ ఆర్డర్ చేయండి', '1-Click Reorder')}
                </button>
                <button
                  type="button"
                  onClick={() => downloadGstInvoicePdf(ord)}
                  className="px-3 py-1.5 rounded-lg bg-[#2B1810] text-[#F4D078] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {pick('GST ఇన్‌వాయిస్', 'GST Invoice')}
                </button>
                {ord.orderStatus === 'PLACED' && (
                  <button
                    type="button"
                    onClick={() => cancelOrder(ord.id)}
                    className="px-3 py-1.5 rounded-lg border border-[#6E1818] text-[#6E1818] text-xs font-semibold cursor-pointer"
                  >
                    {pick('రద్దు చేయండి', 'Cancel Order')}
                  </button>
                )}
                {ord.orderStatus !== 'CANCELLED' && ord.orderStatus !== 'RETURN_REQUESTED' && (
                  <button
                    type="button"
                    onClick={() => setReturnOrderId(ord.id)}
                    className="px-3 py-1.5 rounded-lg border border-[#C8A972] text-[#6E4A2E] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {pick('7-రోజుల రిటర్న్', '7-Day Return')}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {returnOrderId && (
        <div className="fixed inset-0 z-50 bg-[#2B1810]/70 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#FCF8F0] border-2 border-[#B8862D] rounded-2xl p-5 space-y-4">
            <h3 className="text-lg font-bold text-[#6E1818]">
              {pick(`ఆర్డర్ ${returnOrderId} రిటర్న్ అభ్యర్థన`, `Request 7-Day Return (${returnOrderId})`)}
            </h3>
            <textarea
              rows={3}
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              placeholder={pick('రిటర్న్ కారణం రాయండి...', 'Reason for return (damaged / wrong item)...')}
              className="w-full px-3 py-2 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReturnOrderId(null)}
                className="px-4 py-2 rounded-xl border border-[#C8A972] text-sm cursor-pointer"
              >
                {pick('వద్దు', 'Close')}
              </button>
              <button
                type="button"
                onClick={() => {
                  requestOrderReturn(returnOrderId, returnReason || 'Requested by devotee');
                  setReturnOrderId(null);
                  setReturnReason('');
                }}
                className="px-4 py-2 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-sm font-bold cursor-pointer"
              >
                {pick('సమర్పించు', 'Submit Return')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
