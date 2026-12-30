'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Smartphone,
  Truck,
  Upload,
} from 'lucide-react';
import QRCode from 'qrcode';
import { useLanguage } from '@/context/LanguageContext';
import { useStore, type StoreOrder } from '@/context/StoreContext';
import { formatINR, getProductGstRate } from '@/data/products';
import { downloadGstInvoicePdf } from '@/lib/gstInvoice';

export default function CheckoutPage() {
  const { pick } = useLanguage();
  const {
    cart,
    giftNote,
    addresses,
    saveAddress,
    getCartItemDetails,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    appliedPromo,
    placeOrder,
    clearCart,
    buildWhatsAppOrderUrl,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [placedOrder, setPlacedOrder] = useState<StoreOrder | null>(null);
  const [upiQrDataUrl, setUpiQrDataUrl] = useState<string>('');
  const [pinLoading, setPinLoading] = useState(false);
  const [pinHint, setPinHint] = useState('');
  const [utrError, setUtrError] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Telangana',
    pincode: '',
    saveThisAddress: true,
    deliveryMode: 'standard' as 'standard' | 'express',
    localGiftNote: giftNote,
    gstin: '',
    paymentMethod: 'upi' as 'upi' | 'cod',
    upiUtr: '',
    upiScreenshotName: '',
  });

  const expressFee = form.deliveryMode === 'express' ? 79 : 0;
  const finalTotal = total + expressFee;
  const codEligible = finalTotal >= 200 && finalTotal <= 5000;
  const upiId = process.env.NEXT_PUBLIC_STORE_UPI_ID || 'sdtstore@upi';
  const upiIntentUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    'SDT Store'
  )}&am=${finalTotal}&cu=INR&tn=${encodeURIComponent('SDT Pooja Order')}`;

  useEffect(() => {
    if (step !== 3 || form.paymentMethod !== 'upi' || finalTotal <= 0) return;
    QRCode.toDataURL(upiIntentUrl, { width: 220, margin: 1, color: { dark: '#2B1810', light: '#FCF8F0' } })
      .then((url) => setUpiQrDataUrl(url))
      .catch(() => {});
  }, [step, form.paymentMethod, finalTotal, upiIntentUrl]);

  const handlePincodeChange = async (pin: string) => {
    setForm((prev) => ({ ...prev, pincode: pin }));
    setPinHint('');
    if (!/^\d{6}$/.test(pin)) return;
    setPinLoading(true);
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const json = await res.json();
      const po = json?.[0]?.PostOffice?.[0];
      if (po) {
        setForm((prev) => ({ ...prev, city: po.District || prev.city, state: po.State || prev.state }));
        setPinHint(`${po.District}, ${po.State} ✓`);
      }
    } catch {
      // Ignore network errors
    } finally {
      setPinLoading(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#2D5A36] text-[#FCF8F0] flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-[#F4D078]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('శుభం! మీ ఆర్డర్ నమోదు చేయబడింది', 'Shubham! Your Sacred Order is Confirmed')}
          </h1>
          <p className="text-sm text-[#2B1810] font-te">
            {pick('ఆర్డర్ సంఖ్య:', 'Order ID:')} <strong className="text-[#6E1818]">{placedOrder.id}</strong>
          </p>
          <p className="text-xs font-semibold px-3 py-1 inline-block rounded-full bg-[#FCF8F0] border border-[#C8A972] text-[#2B1810]">
            {placedOrder.paymentStatus === 'PENDING_UPI_VERIFICATION'
              ? pick('UPI UTR పరిశీలనలో ఉంది • Pending Verification', 'Pending UPI Verification')
              : pick('COD నిర్ధారించబడింది', 'COD Order Confirmed')}
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => downloadGstInvoicePdf(placedOrder)}
              className="px-5 py-3 rounded-xl bg-[#2B1810] text-[#F4D078] font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{pick('GST ఇన్‌వాయిస్ PDF డౌన్‌లోడ్', 'Download GST Invoice PDF')}</span>
            </button>
            <Link
              href={`/track-order?id=${placedOrder.id}`}
              className="px-5 py-3 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm"
            >
              {pick('ఆర్డర్ ట్రాక్ చేయండి', 'Track Order')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleConfirmOrder = () => {
    setUtrError('');
    if (form.paymentMethod === 'upi' && !/^\d{12}$/.test(form.upiUtr.trim())) {
      setUtrError(pick('దయచేసి సరైన 12 అంకెల UPI UTR సంఖ్యను నమోదు చేయండి', 'Please enter a valid 12-digit UPI UTR number'));
      return;
    }

    if (form.saveThisAddress && form.fullName && form.address) {
      saveAddress({
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        city: form.city || 'Hyderabad',
        state: form.state || 'Telangana',
        pincode: form.pincode || '500001',
      });
    }

    const items = cart
      .map((item) => {
        const d = getCartItemDetails(item);
        if (!d) return null;
        return {
          productId: d.product.id,
          variantId: d.variant.id,
          nameTe: d.product.nameTe,
          nameEn: d.product.nameEn,
          variantLabel: d.variant.labelEn,
          unitPrice: d.unitPrice,
          quantity: item.quantity,
          hsnCode: d.product.hsnCode,
          gstRate: getProductGstRate(d.product),
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const order = placeOrder({
      customerName: form.fullName || 'Devotee Guest',
      phone: form.phone || '9000010808',
      email: form.email || undefined,
      address: form.address || 'Temple Street',
      city: form.city || 'Hyderabad',
      state: form.state || 'Telangana',
      pincode: form.pincode || '500001',
      giftNote: form.localGiftNote || undefined,
      gstin: form.gstin || undefined,
      paymentMethod: form.paymentMethod,
      paymentStatus: form.paymentMethod === 'upi' ? 'PENDING_UPI_VERIFICATION' : 'COD_PENDING',
      upiUtr: form.paymentMethod === 'upi' ? form.upiUtr.trim() : undefined,
      upiScreenshotName: form.upiScreenshotName || undefined,
      subtotal,
      discountAmount,
      shippingFee: shippingFee + expressFee,
      totalPayable: finalTotal,
      promoCode: appliedPromo?.code,
      items,
    });

    clearCart();
    setPlacedOrder(order);
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-6">
      <div className="border-b border-[#DCC8A8] pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
          {pick('సురక్షిత చెకౌట్ (₹0 ఫీజు)', 'Zero-Fee Sacred Checkout')}
        </h1>
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 text-xs sm:text-sm font-semibold">
          {[
            { num: 1, te: '1. చిరునామా', en: '1. Address' },
            { num: 2, te: '2. డెలివరీ & GST', en: '2. Delivery & GST' },
            { num: 3, te: '3. UPI QR / COD చెల్లింపు', en: '3. Direct UPI QR / COD' },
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
          <div className="lg:col-span-7 sdt-manuscript-card rounded-2xl p-5 sm:p-6 space-y-5">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#B8862D]" />
                  {pick('డెలివరీ చిరునామా', 'Devotee Shipping Address')}
                </h2>

                {addresses.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-[#6E4A2E]">{pick('సేవ్ చేసిన చిరునామాలు:', 'Saved Addresses:')}</p>
                    <div className="flex flex-wrap gap-2">
                      {addresses.slice(0, 3).map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              fullName: a.fullName,
                              phone: a.phone,
                              address: a.address,
                              city: a.city,
                              state: a.state,
                              pincode: a.pincode,
                            }))
                          }
                          className="text-xs px-3 py-1.5 rounded-lg bg-[#F6EDE0] border border-[#C8A972] hover:border-[#6E1818] cursor-pointer"
                        >
                          {a.fullName} — {a.pincode}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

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
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={pick('ఈమెయిల్ (ఐచ్ఛికం)', 'Email for Invoice (Optional)')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <input
                      type="text"
                      maxLength={6}
                      value={form.pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      placeholder={pick('పిన్‌కోడ్ (ఆటో-ఫిల్)', '6-digit Pincode *')}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                    />
                    {pinLoading && <span className="text-[11px] text-[#6E4A2E]">Looking up India Post...</span>}
                    {pinHint && <span className="text-[11px] text-[#2D5A36] font-semibold">{pinHint}</span>}
                  </div>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder={pick('నగరం / జిల్లా', 'City / District')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    placeholder={pick('రాష్ట్రం', 'State')}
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
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] font-bold text-sm cursor-pointer"
                >
                  {pick('తదుపరి: డెలివరీ & GST →', 'Continue to Delivery & GST →')}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#B8862D]" />
                  {pick('డెలివరీ, గిఫ్ట్ నోట్ & GSTIN', 'Delivery Speed, Gift Note & GSTIN')}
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
                    </div>
                  </div>
                  <span className="font-bold text-[#6E1818] text-sm">+₹79</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={form.localGiftNote}
                    onChange={(e) => setForm({ ...form, localGiftNote: e.target.value })}
                    placeholder={pick('గిఫ్ట్ నోట్ (ఐచ్ఛికం)', 'Gift Note / Blessing (Optional)')}
                    className="px-3.5 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                  />
                  <div className="relative">
                    <FileText className="w-4 h-4 text-[#B8862D] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={form.gstin}
                      onChange={(e) => setForm({ ...form, gstin: e.target.value.toUpperCase() })}
                      placeholder={pick('వ్యాపార GSTIN (ఐచ్ఛికం)', 'Business GSTIN (Optional)')}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F6EDE0] border border-[#C8A972] text-sm"
                    />
                  </div>
                </div>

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
                    {pick('తదుపరి: UPI QR / COD →', 'Continue to Payment →')}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-[#B8862D]" />
                  {pick('జీరో-ఫీజు చెల్లింపు (Direct UPI / COD)', 'Zero-Fee Payment (Direct UPI QR / COD)')}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 p-3.5 rounded-xl border border-[#C8A972] bg-[#F6EDE0] cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={form.paymentMethod === 'upi'}
                      onChange={() => setForm({ ...form, paymentMethod: 'upi' })}
                    />
                    <Smartphone className="w-5 h-5 text-[#6E1818]" />
                    <span className="text-sm font-bold text-[#2B1810]">
                      {pick('డైరెక్ట్ UPI QR & యాప్', 'Direct UPI QR & Intent')}
                    </span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-xl border border-[#C8A972] bg-[#F6EDE0] ${
                      codEligible ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      disabled={!codEligible}
                      checked={form.paymentMethod === 'cod'}
                      onChange={() => setForm({ ...form, paymentMethod: 'cod' })}
                    />
                    <ShieldCheck className="w-5 h-5 text-[#2D5A36]" />
                    <div>
                      <span className="text-sm font-bold text-[#2B1810] block">
                        {pick('క్యాష్ ఆన్ డెలివరీ (COD)', 'Cash on Delivery (COD)')}
                      </span>
                      <span className="text-[11px] text-[#6E4A2E]">₹200 – ₹5,000</span>
                    </div>
                  </label>
                </div>

                {form.paymentMethod === 'upi' ? (
                  <div className="p-4 rounded-2xl bg-[#F6EDE0] border-2 border-[#B8862D] space-y-4">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {upiQrDataUrl && (
                        <img
                          src={upiQrDataUrl}
                          alt="SDT Store UPI QR Code"
                          className="w-40 h-40 rounded-xl border-2 border-[#B8862D] bg-[#FCF8F0] p-1.5"
                        />
                      )}
                      <div className="space-y-2 text-sm">
                        <p className="font-bold text-[#6E1818]">
                          {pick(`UPI ID: ${upiId}`, `Pay to UPI ID: ${upiId}`)}
                        </p>
                        <p className="text-xs text-[#6E4A2E]">
                          {pick(
                            'GPay, PhonePe, Paytm లేదా BHIM తో QR స్కాన్ చేసి 12 అంకెల UTR నంబర్ నమోదు చేయండి.',
                            'Scan QR with GPay / PhonePe / Paytm / BHIM and enter your 12-digit UTR below.'
                          )}
                        </p>
                        <a
                          href={upiIntentUrl}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2B1810] text-[#F4D078] text-xs font-bold"
                        >
                          <Smartphone className="w-4 h-4" />
                          <span>{pick(`UPI యాప్‌లో చెల్లించండి (${formatINR(finalTotal)})`, `Pay ${formatINR(finalTotal)} via UPI App`)}</span>
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        maxLength={12}
                        value={form.upiUtr}
                        onChange={(e) => setForm({ ...form, upiUtr: e.target.value.replace(/\D/g, '') })}
                        placeholder={pick('12 అంకెల UPI UTR నంబర్ *', '12-digit UPI UTR Number *')}
                        className="px-3.5 py-2.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-sm font-semibold"
                      />
                      <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FCF8F0] border border-[#C8A972] text-xs text-[#6E4A2E] cursor-pointer truncate">
                        <Upload className="w-4 h-4 text-[#B8862D] shrink-0" />
                        <span className="truncate">
                          {form.upiScreenshotName || pick('స్క్రీన్‌షాట్ (ఐచ్ఛికం)', 'Payment Screenshot (Optional)')}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            setForm({ ...form, upiScreenshotName: e.target.files?.[0]?.name || '' })
                          }
                        />
                      </label>
                    </div>
                    {utrError && <p className="text-xs font-bold text-[#6E1818]">{utrError}</p>}
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-[#F6EDE0] border border-[#2D5A36] space-y-3">
                    <p className="text-sm text-[#2B1810] font-te">
                      {pick(
                        'డెలివరీ సమయంలో నగదు లేదా UPI ద్వారా చెల్లించవచ్చు.',
                        'Pay via Cash or UPI at your doorstep upon delivery.'
                      )}
                    </p>
                    <a
                      href={buildWhatsAppOrderUrl(
                        `🙏 Namaskaram SDT Store! Please confirm my COD Order of ${formatINR(finalTotal)} for ${form.fullName || 'Devotee'} (${form.pincode || ''}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2D5A36] text-[#FCF8F0] text-xs font-bold"
                    >
                      <MessageCircle className="w-4 h-4 text-[#F4D078]" />
                      <span>{pick('WhatsApp లో COD నిర్ధారించండి', '1-Tap WhatsApp COD Confirmation')}</span>
                    </a>
                  </div>
                )}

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
                    {pick(`ఆర్డర్ నిర్ధారించండి • ${formatINR(finalTotal)}`, `Confirm Sacred Order • ${formatINR(finalTotal)}`)}
                  </button>
                </div>
              </div>
            )}
          </div>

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
