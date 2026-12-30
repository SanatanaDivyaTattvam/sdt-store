'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, CreditCard, MapPin, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/data/products';

export default function CheckoutPage() {
  const { pick } = useLanguage();
  const { cart, getCartItemDetails, subtotal, discountAmount, shippingFee, total, clearCart } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: 'Telangana',
    pincode: '',
    deliveryMode: 'standard' as 'standard' | 'express',
    paymentMethod: 'upi' as 'upi' | 'razorpay' | 'cod',
  });

  if (orderPlacedId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="sdt-talapatra-card rounded-3xl p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#2D5A36] text-[#FCF8F0] flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-[#F4D078]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('శుభం! మీ ఆర్డర్ నమోదు చేయబడింది', 'Shubham! Your Sacred Order is Confirmed')}
          </h1>
          <p className="text-sm text-[#2B1810] font-te">
            {pick('ఆర్డర్ సంఖ్య:', 'Order ID:')} <strong className="text-[#6E1818]">{orderPlacedId}</strong>
          </p>
          <p className="text-sm text-[#6E4A2E] font-te">
            {pick(
              'మీ పూజా సామగ్రిని 100% శుద్ధతతో ప్యాక్ చేసి త్వరలో పంపిస్తాము.',
              'Your pooja essentials are being packed with temple-grade care and will be dispatched shortly.'
            )}
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Link
              href="/track-order"
              className="px-6 py-3 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm"
            >
              {pick('ఆర్డర్ ట్రాక్ చేయండి', 'Track Order')}
            </Link>
            <Link
              href="/"
              className="px-6 py-3 rounded-xl border border-[#B8862D] text-[#2B1810] font-bold text-sm"
            >
              {pick('హోమ్‌కు వెళ్లండి', 'Return Home')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const expressFee = form.deliveryMode === 'express' ? 79 : 0;
  const finalTotal = total + expressFee;

  const handleConfirmOrder = () => {
    const newId = `SDT-2026-${Math.floor(100 + Math.random() * 900)}`;
    clearCart();
    setOrderPlacedId(newId);
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="border-b border-[#DCC8A8] pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
          {pick('సురక్షిత చెకౌట్', 'Sacred Checkout')}
        </h1>
        {/* 3-Step Indicator */}
        <div className="flex items-center gap-2 sm:gap-4 mt-3 text-xs sm:text-sm font-semibold">
          {[
            { num: 1, te: '1. చిరునామా', en: '1. Address' },
            { num: 2, te: '2. డెలివరీ', en: '2. Delivery' },
            { num: 3, te: '3. చెల్లింపు (UPI / Razorpay)', en: '3. Payment (UPI / Razorpay)' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num as 1 | 2 | 3)}
              className={`px-3 py-1.5 rounded-full border cursor-pointer ${
                step === s.num
                  ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]'
                  : 'bg-[#FCF8F0] text-[#6E4A2E] border-[#DCC8A8]'
              }`}
            >
              {pick(s.te, s.en)}
            </button>
          ))}
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="sdt-manuscript-card rounded-2xl p-8 text-center space-y-4">
          <p className="text-base font-semibold text-[#2B1810] font-te">
            {pick('చెకౌట్ చేయడానికి ముందు పూజా బ్యాగ్‌లో వస్తువులు వేయండి.', 'Add items to your Pooja Bag before checking out.')}
          </p>
          <Link href="/collections" className="inline-flex px-6 py-3 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm">
            {pick('పూజా సామగ్రి చూడండి', 'Browse Catalog')}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 3-Step Form */}
          <div className="lg:col-span-7 sdt-manuscript-card rounded-2xl p-5 sm:p-6 space-y-5">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#B8862D]" />
                  {pick('డెలివరీ చిరునామా', 'Devotee Delivery Address')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder={pick('పూర్తి పేరు *', 'Full Name *')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={pick('మొబైల్ నంబర్ *', 'Mobile Number *')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder={pick('ఇంటి నంబర్, వీధి, కాలనీ *', 'House No., Street, Landmark *')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder={pick('నగరం / గ్రామం', 'City / Town')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder={pick('రాష్ట్రం', 'State')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                  <input
                    type="text"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    placeholder={pick('పిన్‌కోడ్', 'Pincode')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm cursor-pointer"
                >
                  {pick('తదుపరి: డెలివరీ ఎంచుకోండి →', 'Continue to Delivery →')}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#B8862D]" />
                  {pick('డెలివరీ విధానం', 'Choose Delivery Speed')}
                </h2>

                <label className="flex items-center justify-between p-4 rounded-xl border border-[#C8A972] bg-[#F6EDE0] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={form.deliveryMode === 'standard'}
                      onChange={() => setForm({ ...form, deliveryMode: 'standard' })}
                    />
                    <div>
                      <p className="text-sm font-bold text-[#2B1810] font-te">
                        {pick('సాధారణ ఆలయ-భద్ర డెలివరీ (3–5 రోజులు)', 'Standard Temple-Safe Delivery (3–5 days)')}
                      </p>
                      <p className="text-xs text-[#6E4A2E]">
                        {shippingFee === 0 ? pick('₹499+ ఆర్డర్లకు ఉచితం', 'FREE on orders ₹499+') : '₹49'}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-[#2D5A36] text-sm">
                    {shippingFee === 0 ? pick('ఉచితం', 'FREE') : '₹49'}
                  </span>
                </label>

                <label className="flex items-center justify-between p-4 rounded-xl border border-[#C8A972] bg-[#F6EDE0] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={form.deliveryMode === 'express'}
                      onChange={() => setForm({ ...form, deliveryMode: 'express' })}
                    />
                    <div>
                      <p className="text-sm font-bold text-[#2B1810] font-te">
                        {pick('త్వరిత వ్రత ఎక్స్‌ప్రెస్ (1–2 రోజులు)', 'Priority Vratham Express (1–2 days)')}
                      </p>
                      <p className="text-xs text-[#6E4A2E]">
                        {pick('శుభ ముహూర్త ఆర్డర్లకు ప్రాధాన్యత', 'Priority dispatch for upcoming poojas')}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-[#6E1818] text-sm">+₹79</span>
                </label>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 rounded-xl border border-[#C8A972] text-sm font-semibold cursor-pointer"
                  >
                    {pick('← వెనుకకు', '← Back')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm cursor-pointer"
                  >
                    {pick('తదుపరి: చెల్లింపు →', 'Continue to Payment →')}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#B8862D]" />
                  {pick('చెల్లింపు విధానం (Razorpay / UPI)', 'Payment Method (Razorpay / UPI Ready)')}
                </h2>

                <div className="space-y-2.5">
                  {[
                    {
                      id: 'upi',
                      icon: Smartphone,
                      te: 'UPI (GPay, PhonePe, Paytm, BHIM)',
                      en: 'Instant UPI (GPay, PhonePe, Paytm, BHIM)',
                    },
                    {
                      id: 'razorpay',
                      icon: CreditCard,
                      te: 'Razorpay (కార్డులు / నెట్ బ్యాంకింగ్)',
                      en: 'Razorpay Secure (Cards / NetBanking)',
                    },
                    {
                      id: 'cod',
                      icon: ShieldCheck,
                      te: 'క్యాష్ ఆన్ డెలివరీ (COD)',
                      en: 'Cash on Delivery (Pay at Doorstep)',
                    },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    return (
                      <label
                        key={pm.id}
                        className="flex items-center gap-3 p-4 rounded-xl border border-[#C8A972] bg-[#F6EDE0] cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="payment"
                          checked={form.paymentMethod === pm.id}
                          onChange={() =>
                            setForm({ ...form, paymentMethod: pm.id as 'upi' | 'razorpay' | 'cod' })
                          }
                        />
                        <Icon className="w-5 h-5 text-[#6E1818]" />
                        <span className="text-sm font-bold text-[#2B1810] font-te">{pick(pm.te, pm.en)}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-xl border border-[#C8A972] text-sm font-semibold cursor-pointer"
                  >
                    {pick('← వెనుకకు', '← Back')}
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#571212] text-[#FCF8F0] font-bold text-sm sm:text-base shadow-lg cursor-pointer"
                  >
                    {pick(`ఆర్డర్ నిర్ధారించండి • ${formatINR(finalTotal)}`, `Place Sacred Order • ${formatINR(finalTotal)}`)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 sdt-talapatra-card rounded-2xl p-5 space-y-4">
            <h2 className="text-lg font-bold text-[#6E1818] border-b border-[#C8A972] pb-2 font-display-te">
              {pick('ఆర్డర్ సారాంశం', 'Order Summary')}
            </h2>
            <div className="space-y-2.5 max-h-64 overflow-y-auto">
              {cart.map((item) => {
                const details = getCartItemDetails(item);
                if (!details) return null;
                return (
                  <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm gap-2">
                    <span className="text-[#2B1810] font-te">
                      {pick(details.product.nameTe, details.product.nameEn)} × {item.quantity}
                    </span>
                    <span className="font-bold text-[#6E1818] shrink-0">
                      {formatINR(details.unitPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-[#C8A972] pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span>{pick('ఉప మొత్తం', 'Subtotal')}</span>
                <span className="font-semibold">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#2D5A36] font-semibold">
                  <span>{pick('తగ్గింపు', 'Promo Discount')}</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{pick('డెలివరీ', 'Delivery')}</span>
                <span className="font-semibold">
                  {shippingFee + expressFee === 0 ? pick('ఉచితం', 'FREE') : formatINR(shippingFee + expressFee)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#6E1818] pt-2 border-t border-[#C8A972]">
                <span>{pick('మొత్తం', 'Total')}</span>
                <span>{formatINR(finalTotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
