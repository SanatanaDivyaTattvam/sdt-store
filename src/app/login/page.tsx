'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/components/ToastProvider';
import { getEmailTypoSuggestion, validateEmail } from '@/lib/validators';

export default function LoginPage() {
  const router = useRouter();
  const { pick } = useLanguage();
  const { signInWithGoogle, signInWithEmail, sendMagicLink } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const typoHint = getEmailTypoSuggestion(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(pick(emailErr.te, emailErr.en));
      return;
    }
    if (!password) {
      setError(pick('పాస్‌వర్డ్ నమోదు చేయండి.', 'Please enter your password.'));
      return;
    }
    setSubmitting(true);
    const res = await signInWithEmail(email, password, rememberMe);
    setSubmitting(false);
    if (!res.ok) {
      setError(pick(res.messageTe || '', res.messageEn || 'Sign in failed.'));
      return;
    }
    showToast(pick(res.messageTe || '', res.messageEn || 'Signed in!'), 'success');
    router.push('/account');
  };

  const handleGoogle = async () => {
    setError(null);
    const res = await signInWithGoogle('/account');
    if (!res.ok) {
      setError(pick(res.messageTe || '', res.messageEn || 'Google sign-in unavailable.'));
    }
  };

  const handleMagic = async () => {
    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(pick(emailErr.te, emailErr.en));
      return;
    }
    setSubmitting(true);
    const res = await sendMagicLink(email);
    setSubmitting(false);
    if (!res.ok) {
      setError(pick(res.messageTe || '', res.messageEn || 'Magic link unavailable.'));
      return;
    }
    showToast(pick(res.messageTe || '', res.messageEn || 'Magic link sent!'), 'success');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10 sm:py-16">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-8 border-2 border-[#B8862D] space-y-5">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 rounded-full bg-[#6E1818] border-2 border-[#F7C948] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6 text-[#F7C948]" />
          </div>
          <h1 className="text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('సైన్ ఇన్ చేయండి', 'Sign In to SDT')}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E4A2E]">
            {pick('మీ ఆర్డర్లు, చిరునామాలు & కోరికల జాబితా చూడండి', 'Access your orders, saved addresses & wishlist')}
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FCF8F0] hover:bg-[#F6EDE0] border-2 border-[#B8862D] text-[#2B1810] font-bold text-sm cursor-pointer transition-colors"
        >
          {pick('Google తో 1-ట్యాప్ సైన్ ఇన్', 'Continue with Google')}
        </button>

        <div className="flex items-center gap-3 text-xs text-[#6E4A2E]">
          <span className="flex-1 h-px bg-[#DCC8A8]" />
          <span>{pick('లేదా ఇమెయిల్ ద్వారా', 'or with email')}</span>
          <span className="flex-1 h-px bg-[#DCC8A8]" />
        </div>

        {error && (
          <div role="alert" aria-live="polite" className="rounded-xl bg-[#FFF1F2] border border-[#9E0000]/40 px-3.5 py-2.5 text-xs font-semibold text-[#9E0000]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
              {pick('ఇమెయిల్ *', 'Email Address *')}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#B8862D] absolute left-3 top-3.5" />
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                className="w-full min-h-[46px] pl-10 pr-3 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
              />
            </div>
            {typoHint && (
              <button
                type="button"
                onClick={() => setEmail(typoHint)}
                className="mt-1 text-xs text-[#2D5A36] font-semibold underline cursor-pointer"
              >
                {pick(`మీరు "${typoHint}" అని రాయాలనుకున్నారా?`, `Did you mean "${typoHint}"?`)}
              </button>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#6E4A2E]">{pick('పాస్‌వర్డ్ *', 'Password *')}</label>
              <Link href="/forgot-password" className="text-xs font-semibold text-[#6E1818] hover:underline">
                {pick('పాస్‌వర్డ్ మర్చిపోయారా?', 'Forgot password?')}
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[46px] pl-3.5 pr-11 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-3 text-[#6E4A2E] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-[#3D1409] cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="accent-[#6E1818]"
            />
            <span>{pick('నన్ను గుర్తుంచుకోండి', 'Remember me on this device')}</span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm cursor-pointer disabled:opacity-60"
          >
            {submitting ? pick('సైన్ ఇన్ అవుతోంది...', 'Signing in...') : pick('సైన్ ఇన్', 'Sign In')}
          </button>

          <button
            type="button"
            onClick={handleMagic}
            disabled={submitting}
            className="w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#B8862D] bg-[#F6EDE0] text-[#6E1818] font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{pick('పాస్‌వర్డ్ లేకుండా మ్యాజిక్ లింక్ పంపండి', 'Send Passwordless Magic Link')}</span>
          </button>
        </form>

        <p className="text-center text-xs text-[#6E4A2E]">
          {pick('కొత్త వినియోగదారులా?', 'New to SDT?')}{' '}
          <Link href="/signup" className="font-bold text-[#6E1818] underline">
            {pick('ఖాతా సృష్టించండి', 'Create Account')}
          </Link>
        </p>
      </div>
    </div>
  );
}
