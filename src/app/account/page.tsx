'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Download, LogOut, MapPin, Package, RefreshCw, ShieldCheck, Trash2, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ToastProvider';
import { SmartAddressForm } from '@/components/SmartAddressForm';
import { formatINR } from '@/data/products';
import { downloadGstInvoicePdf } from '@/lib/gstInvoice';
import { ADMIN_EMAIL } from '@/components/AdminGuard';

export default function AccountPage() {
  const { pick } = useLanguage();
  const { orders, addToCart, cancelOrder, signOutUser } = useStore();
  const {
    user: authUser,
    loading,
    saveAddress,
    deleteAddress,
    setDefaultAddress,
    exportUserDataJson,
    deleteAccount,
    signOut,
  } = useAuth();
  const { showToast } = useToast();
  const [showSmartAddr, setShowSmartAddr] = useState(false);

  const handleFullSignOut = async () => {
    await signOut();
    signOutUser();
    showToast(pick('విజయవంతంగా సైన్ అవుట్ అయ్యారు.', 'Signed out successfully.'), 'info');
  };

  const handleReorder = (orderId: string) => {
    const ord = orders.find((o) => o.id === orderId);
    if (!ord) return;
    ord.items.forEach((item) => addToCart(item.productId, item.variantId, item.quantity, false));
    showToast(pick('వస్తువులు బ్యాగ్‌లో చేర్చబడ్డాయి.', 'Items added back to your Pooja Bag.'), 'success');
  };

  const handleDownloadMyData = () => {
    const json = exportUserDataJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sdt-my-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(pick('మీ డేటా JSON డౌన్‌లోడ్ అయింది.', 'Your data export JSON has been downloaded.'), 'success');
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      pick(
        'మీ ఖాతా మరియు లోకల్ ప్రొఫైల్ డేటాను శాశ్వతంగా తొలగించాలా?',
        'Permanently delete your account and local profile data?'
      )
    );
    if (!confirmed) return;
    await deleteAccount();
    signOutUser();
    showToast(pick('ఖాతా తొలగించబడింది.', 'Account data deleted.'), 'info');
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm font-semibold text-[#6E4A2E]">
        {pick('మీ ఖాతా లోడ్ అవుతోంది...', 'Loading your account...')}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="border-b border-[#DCC8A8] pb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            {pick('నా ఖాతా', 'My SDT Account')}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('ప్రొఫైల్, చిరునామాలు & ఆర్డర్లు', 'Profile, Addresses & Order History')}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {authUser?.email?.toLowerCase() === ADMIN_EMAIL && (
            <Link
              href="/admin"
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#6E1818] text-[#F4D078] text-xs font-bold inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{pick('అడ్మిన్ డ్యాష్‌బోర్డ్', 'Admin Dashboard')}</span>
            </Link>
          )}
          {authUser && (
            <button
              type="button"
              onClick={handleFullSignOut}
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#2B1810] text-[#FCF8F0] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{pick('సైన్ అవుట్', 'Sign Out')}</span>
            </button>
          )}
        </div>
      </div>

      {!authUser ? (
        <div className="sdt-talapatra-card rounded-3xl p-8 text-center space-y-4 border-2 border-[#B8862D]">
          <div className="w-14 h-14 rounded-full bg-[#6E1818] border-2 border-[#F7C948] flex items-center justify-center mx-auto">
            <User className="w-7 h-7 text-[#F7C948]" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('మీ ఖాతాలో సైన్ ఇన్ చేయండి', 'Sign in to Your Account')}
          </h2>
          <p className="text-sm text-[#6E4A2E] max-w-md mx-auto">
            {pick(
              'మీ స్వంత ఆర్డర్లు, సేవ్ చేసిన చిరునామాలు మరియు కోరికల జాబితా చూడటానికి Google లేదా ఇమెయిల్‌తో సైన్ ఇన్ చేయండి.',
              'Sign in with Google or Email to securely access only your own orders, saved addresses, and wishlist.'
            )}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <Link
              href="/login"
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm inline-flex items-center"
            >
              {pick('సైన్ ఇన్ చేయండి', 'Sign In')}
            </Link>
            <Link
              href="/signup"
              className="min-h-[46px] px-6 py-2.5 rounded-xl border-2 border-[#B8862D] bg-[#FCF8F0] text-[#6E1818] font-bold text-sm inline-flex items-center"
            >
              {pick('కొత్త ఖాతా సృష్టించండి', 'Create Account')}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Profile Summary */}
          <section className="sdt-manuscript-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {authUser.avatarUrl ? (
                <img
                  src={authUser.avatarUrl}
                  alt={authUser.fullName}
                  className="w-12 h-12 rounded-full border-2 border-[#B8862D] object-cover"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#6E1818] text-[#F7C948] font-bold flex items-center justify-center text-lg">
                  {authUser.fullName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-lg font-bold text-[#6E1818]">{authUser.fullName}</p>
                <p className="text-xs text-[#6E4A2E]">
                  {authUser.email}
                  {authUser.mobile ? ` • ${authUser.mobile}` : ''}
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#F0FAF2] border border-[#2D5A36]/40 text-xs font-bold text-[#1D4025]">
              {authUser.provider === 'google' ? 'Google Verified Account' : 'Email Account'}
            </span>
          </section>

          {/* Saved Addresses */}
          <section className="sdt-manuscript-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2 font-display-te">
                <MapPin className="w-5 h-5 text-[#B8862D]" />
                <span>{pick('సేవ్ చేసిన చిరునామాలు', 'Saved Addresses')}</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowSmartAddr((v) => !v)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2D5A36] text-[#FCF8F0] text-xs font-bold cursor-pointer"
              >
                {showSmartAddr ? pick('మూసివేయి', 'Hide Form') : pick('+ కొత్త చిరునామా', '+ Add Smart Address')}
              </button>
            </div>

            {showSmartAddr && (
              <div className="border-t border-[#DCC8A8] pt-4">
                <SmartAddressForm
                  initial={{ fullName: authUser.fullName, mobile: authUser.mobile }}
                  onSubmit={async (addr) => {
                    const res = await saveAddress(addr);
                    if (!res.ok) {
                      showToast(pick(res.messageTe || '', res.messageEn || 'Could not save address.'), 'error');
                      return;
                    }
                    showToast(pick(res.messageTe || '', res.messageEn || 'Address saved!'), 'success');
                    setShowSmartAddr(false);
                  }}
                  onCancel={() => setShowSmartAddr(false)}
                />
              </div>
            )}

            {authUser.addresses.length === 0 ? (
              <p className="text-sm text-[#6E4A2E]">
                {pick(
                  'మీరు ఇంకా చిరునామాలను సేవ్ చేయలేదు.',
                  "You haven't saved any shipping addresses yet."
                )}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {authUser.addresses.map((a) => (
                  <div key={a.id} className="rounded-xl bg-[#FCF8F0] border border-[#C8A972] p-4 space-y-1.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#6E1818]">
                        {a.label} {a.isDefault && '• Default'}
                      </span>
                      <div className="flex items-center gap-2 text-xs">
                        {!a.isDefault && (
                          <button
                            type="button"
                            onClick={() => setDefaultAddress(a.id)}
                            className="text-[#2D5A36] font-semibold underline cursor-pointer"
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteAddress(a.id)}
                          className="text-[#9E0000] font-semibold underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <p className="font-semibold text-[#2B1810]">{a.fullName} • {a.mobile}</p>
                    <p className="text-xs text-[#6E4A2E]">
                      {a.street}
                      {a.locality ? `, ${a.locality}` : ''}, {a.city}, {a.state} - {a.pincode}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Strict Per-Account Order History */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#6E1818] inline-flex items-center gap-2 font-display-te">
              <Package className="w-5 h-5 text-[#B8862D]" />
              <span>{pick('నా ఆర్డర్ల చరిత్ర', 'My Order History')}</span>
            </h2>

            {orders.length === 0 ? (
              <div className="sdt-manuscript-card rounded-2xl p-8 text-center space-y-3">
                <p className="text-base font-bold text-[#2B1810] font-te">
                  {pick(
                    'మీరు ఇంకా ఆర్డర్లు చేయలేదు',
                    "You haven't placed any orders yet"
                  )}
                </p>
                <Link
                  href="/collections"
                  className="inline-flex min-h-[44px] items-center px-6 py-2.5 rounded-xl bg-[#6E1818] text-[#FCF8F0] text-sm font-bold"
                >
                  {pick('ఇప్పుడు కొనండి →', 'Shop Now →')}
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((ord) => (
                  <div key={ord.id} className="sdt-manuscript-card rounded-2xl p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCC8A8] pb-2">
                      <div>
                        <p className="text-sm font-bold text-[#6E1818]">{ord.id}</p>
                        <p className="text-xs text-[#6E4A2E]">
                          {new Date(ord.createdAt).toLocaleDateString('en-IN')} • {ord.paymentMethod.toUpperCase()} ({ord.paymentStatus})
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#F6EDE0] border border-[#B8862D] text-xs font-bold text-[#6E1818]">
                          {ord.orderStatus}
                        </span>
                        <span className="text-base font-extrabold text-[#2B1810]">{formatINR(ord.totalPayable)}</span>
                      </div>
                    </div>

                    <div className="text-xs text-[#2B1810] space-y-1">
                      {ord.items.map((item, idx) => (
                        <p key={idx}>
                          • {pick(item.nameTe, item.nameEn)} ({item.variantLabel}) × {item.quantity}
                        </p>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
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
                      {(ord.orderStatus === 'PLACED' || ord.orderStatus === 'CONFIRMED' || ord.orderStatus === 'PACKED') && (
                        <button
                          type="button"
                          onClick={() => cancelOrder(ord.id)}
                          className="px-3 py-1.5 rounded-lg border border-[#6E1818] text-[#6E1818] text-xs font-semibold cursor-pointer"
                        >
                          {pick('రద్దు చేయండి', 'Cancel Order')}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* DPDP Act Privacy & Data Controls */}
          <section className="sdt-manuscript-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#6E1818]">
                {pick('డేటా గోప్యత & ఖాతా నియంత్రణ (DPDP Act)', 'Data Privacy & Account Controls (DPDP Act)')}
              </h3>
              <p className="text-xs text-[#6E4A2E]">
                {pick('మీ డేటాను JSON గా డౌన్‌లోడ్ చేసుకోండి లేదా ఖాతాను తొలగించండి.', 'Export your profile/bag as JSON or delete your account.')}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadMyData}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#B8862D] bg-[#FCF8F0] text-xs font-bold text-[#2B1810] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{pick('నా డేటా డౌన్‌లోడ్', 'Download My Data')}</span>
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#9E0000] bg-[#FFF1F2] text-xs font-bold text-[#9E0000] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{pick('ఖాతా తొలగించు', 'Delete My Account')}</span>
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
