'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { KeyRound, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { validateEmail } from '@/lib/validators';

export default function ForgotPasswordPage() {
  const { pick } = useLanguage();
  const { sendPasswordReset } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSentMessage(null);
    const err = validateEmail(email);
    if (err) {
      setError(pick(err.te, err.en));
      return;
    }
    setSubmitting(true);
    const res = await sendPasswordReset(email);
    setSubmitting(false);
    if (!res.ok) {
      setError(pick(res.messageTe || '', res.messageEn || 'Could not send reset link.'));
      return;
    }
    setSentMessage(pick(res.messageTe || '', res.messageEn || 'Password reset link sent.'));
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-8 border-2 border-[#B8862D] space-y-5">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 rounded-full bg-[#6E1818] border-2 border-[#F7C948] flex items-center justify-center mx-auto">
            <KeyRound className="w-6 h-6 text-[#F7C948]" />
          </div>
          <h1 className="text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('పాస్‌వర్డ్ రీసెట్', 'Reset Password')}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E4A2E]">
            {pick(
              'మీ రిజిస్టర్డ్ ఇమెయిల్ నమోదు చేయండి. మేము రీసెట్ లింక్ పంపుతాము.',
              'Enter your registered email address and we will send a reset link.'
            )}
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-xl bg-[#FFF1F2] border border-[#9E0000]/40 px-3.5 py-2.5 text-xs font-semibold text-[#9E0000]">
            {error}
          </div>
        )}

        {sentMessage && (
          <div role="status" className="rounded-xl bg-[#F0FAF2] border border-[#2D5A36]/40 px-3.5 py-2.5 text-xs font-semibold text-[#1D4025] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{sentMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
              {pick('ఇమెయిల్ చిరునామా *', 'Email Address *')}
            </label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm cursor-pointer disabled:opacity-60"
          >
            {submitting ? pick('పంపుతోంది...', 'Sending...') : pick('రీసెట్ లింక్ పంపండి', 'Send Reset Link')}
          </button>
        </form>

        <p className="text-center text-xs text-[#6E4A2E]">
          <Link href="/login" className="font-bold text-[#6E1818] underline">
            {pick('← సైన్ ఇన్ పేజీకి తిరిగి వెళ్ళండి', '← Back to Sign In')}
          </Link>
        </p>
      </div>
    </div>
  );
}
