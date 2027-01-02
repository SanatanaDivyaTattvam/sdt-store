'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/data/products';

export default function CheckoutPage() {
  const { pick } = useLanguage();
  const { cart, subtotal, discountAmount, shippingFee, total, buildWhatsAppOrderUrl } = useStore();

  return (
    <div className="max-w-xl mx-auto px-4 py-14 sm:py-20 text-center space-y-6">
      <div className="sdt-talapatra-card rounded-3xl p-7 sm:p-10 space-y-5 border-2 border-[#B8862D]">
        <div className="w-14 h-14 rounded-full bg-[#2D5A36] border-2 border-[#F7C948] flex items-center justify-center mx-auto shadow-md">
          <MessageCircle className="w-7 h-7 text-[#F7C948]" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E1818] font-display-te">
            {pick('WhatsApp ద్వారా ఆర్డర్ చేయండి', 'Order Directly via WhatsApp')}
          </h1>
          <p className="text-sm text-[#6E4A2E] leading-relaxed font-te">
            {pick(
              'ఆన్‌లైన్ చెకౌట్ మరియు లోకల్ చెల్లింపులు ప్రస్తుతం తాత్కాలికంగా ఆపబడ్డాయి. దయచేసి మీ కార్ట్ వివరాలతో WhatsApp లో ఆర్డర్ చేయండి.',
              'Online checkout and local payment options (UPI / COD) are temporarily disabled. Please complete your order directly via WhatsApp.'
            )}
          </p>
        </div>

        {cart.length > 0 && (
          <div className="rounded-2xl bg-[#FCF8F0] border border-[#DCC8A8] p-4 text-left space-y-1.5 text-sm">
            <div className="flex justify-between text-[#6E4A2E]">
              <span>{pick(`వస్తువులు (${cart.reduce((s, i) => s + i.quantity, 0)})`, `Items (${cart.reduce((s, i) => s + i.quantity, 0)})`)}</span>
              <span className="font-semibold text-[#2B1810]">{formatINR(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#2D5A36] font-semibold">
                <span>{pick('తగ్గింపు', 'Discount')}</span>
                <span>-{formatINR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6E4A2E]">
              <span>{pick('డెలివరీ', 'Delivery')}</span>
              <span className="font-semibold text-[#2D5A36]">
                {shippingFee === 0 ? pick('ఉచితం', 'FREE') : formatINR(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#6E1818] pt-2 border-t border-[#DCC8A8]">
              <span>{pick('మొత్తం', 'Total Payable')}</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          <a
            href={buildWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] rounded-xl bg-[#2D5A36] hover:bg-[#23472A] text-[#FCF8F0] font-bold text-sm flex items-center justify-center gap-2 border-2 border-[#F4D078]/80 shadow-md"
          >
            <MessageCircle className="w-5 h-5 text-[#F4D078]" />
            <span>{pick('WhatsApp లో ఆర్డర్ చేయండి', 'Order via WhatsApp')}</span>
          </a>

          <Link
            href="/collections"
            className="w-full min-h-[44px] rounded-xl border border-[#B8862D] bg-[#FCF8F0] hover:bg-[#F6EDE0] text-[#6E1818] font-semibold text-sm flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{pick('షాపింగ్ కొనసాగించండి', 'Continue Shopping')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
