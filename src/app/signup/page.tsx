'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/components/ToastProvider';
import {
  getEmailTypoSuggestion,
  getPasswordStrength,
  normalizeIndianMobile,
  validateEmail,
  validateFullName,
  validateIndianMobile,
  validateStrongPassword,
} from '@/lib/validators';

export default function SignupPage() {
  const router = useRouter();
  const { pick } = useLanguage();
  const { signUpWithEmail, signInWithGoogle } = useAuth();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formBanner, setFormBanner] = useState<string | null>(null);

  const strength = getPasswordStrength(password);
  const typoHint = getEmailTypoSuggestion(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormBanner(null);
    const nextErr: Record<string, string> = {};

    const nameErr = validateFullName(fullName);
    if (nameErr) nextErr.fullName = pick(nameErr.te, nameErr.en);
    const emailErr = validateEmail(email);
    if (emailErr) nextErr.email = pick(emailErr.te, emailErr.en);
    const mobErr = validateIndianMobile(mobile);
    if (mobErr) nextErr.mobile = pick(mobErr.te, mobErr.en);
    const pwErr = validateStrongPassword(password);
    if (pwErr) nextErr.password = pick(pwErr.te, pwErr.en);
    if (password !== confirmPassword) {
      nextErr.confirmPassword = pick('పాస్‌వర్డ్‌లు సరిపోలడం లేదు.', 'Passwords do not match.');
    }

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    const res = await signUpWithEmail({ fullName, email, mobile, password });
    setSubmitting(false);
    if (!res.ok) {
      setFormBanner(pick(res.messageTe || '', res.messageEn || 'Sign-up failed.'));
      return;
    }
    showToast(pick(res.messageTe || '', res.messageEn || 'Account created!'), 'success');
    if (res.needsVerification) {
      setFormBanner(pick(res.messageTe || '', res.messageEn || 'Please verify your email.'));
    } else {
      router.push('/account');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10 sm:py-14">
      <div className="sdt-talapatra-card rounded-3xl p-6 sm:p-8 border-2 border-[#B8862D] space-y-5">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 rounded-full bg-[#6E1818] border-2 border-[#F7C948] flex items-center justify-center mx-auto">
            <UserPlus className="w-6 h-6 text-[#F7C948]" />
          </div>
          <h1 className="text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('కొత్త ఖాతా సృష్టించండి', 'Create SDT Account')}
          </h1>
          <p className="text-xs sm:text-sm text-[#6E4A2E]">
            {pick('సులభమైన ఆర్డర్ ట్రాకింగ్ & త్వరిత చెకౌట్ కోసం', 'For easy order tracking & faster checkout')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => signInWithGoogle('/account')}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FCF8F0] hover:bg-[#F6EDE0] border-2 border-[#B8862D] text-[#2B1810] font-bold text-sm cursor-pointer"
        >
          {pick('Google తో సైన్ అప్', 'Sign up with Google')}
        </button>

        {formBanner && (
          <div role="status" aria-live="polite" className="rounded-xl bg-[#F0FAF2] border border-[#2D5A36]/40 px-3.5 py-2.5 text-xs font-semibold text-[#1D4025] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{formBanner}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">{pick('పూర్తి పేరు *', 'Full Name *')}</label>
            <input
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={pick('ఉదా: సీతా లక్ష్మి', 'e.g. Seetha Lakshmi')}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
            />
            {errors.fullName && <p className="mt-1 text-xs font-semibold text-[#9E0000]">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">{pick('ఇమెయిల్ *', 'Email Address *')}</label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
            />
            {typoHint && (
              <button type="button" onClick={() => setEmail(typoHint)} className="mt-1 text-xs text-[#2D5A36] underline font-semibold cursor-pointer">
                {pick(`మీరు "${typoHint}" అని రాయాలనుకున్నారా?`, `Did you mean "${typoHint}"?`)}
              </button>
            )}
            {errors.email && <p className="mt-1 text-xs font-semibold text-[#9E0000]">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">{pick('10-అంకెల మొబైల్ *', '10-Digit Mobile *')}</label>
            <input
              type="tel"
              autoComplete="tel"
              value={mobile}
              onChange={(e) => setMobile(normalizeIndianMobile(e.target.value))}
              placeholder="9876543210"
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
            />
            {errors.mobile && <p className="mt-1 text-xs font-semibold text-[#9E0000]">{errors.mobile}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">{pick('పాస్‌వర్డ్ *', 'Password *')}</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 chars, A-z, 0-9, !@#"
                className="w-full min-h-[46px] pl-3.5 pr-11 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password"
                className="absolute right-3 top-3 text-[#6E4A2E] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {password && (
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full rounded-full bg-[#E5D4B3] overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      strength.level === 'strong'
                        ? 'bg-[#2D5A36] w-full'
                        : strength.level === 'fair'
                          ? 'bg-[#D4911E] w-2/3'
                          : 'bg-[#9E0000] w-1/3'
                    }`}
                  />
                </div>
                <p className="text-[11px] font-semibold text-[#6E4A2E]">{pick(strength.labelTe, strength.labelEn)}</p>
              </div>
            )}
            {errors.password && <p className="mt-1 text-xs font-semibold text-[#9E0000]">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
              {pick('పాస్‌వర్డ్ నిర్ధారించండి *', 'Confirm Password *')}
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810]"
            />
            {errors.confirmPassword && <p className="mt-1 text-xs font-semibold text-[#9E0000]">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm cursor-pointer disabled:opacity-60"
          >
            {submitting ? pick('సృష్టిస్తోంది...', 'Creating Account...') : pick('ఖాతా సృష్టించండి', 'Create Account')}
          </button>
        </form>

        <p className="text-center text-xs text-[#6E4A2E]">
          {pick('ఇప్పటికే ఖాతా ఉందా?', 'Already have an account?')}{' '}
          <Link href="/login" className="font-bold text-[#6E1818] underline">
            {pick('సైన్ ఇన్ చేయండి', 'Sign In')}
          </Link>
        </p>
      </div>
    </div>
  );
}
