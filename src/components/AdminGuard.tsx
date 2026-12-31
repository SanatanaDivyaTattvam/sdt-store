'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, Lock, LogOut, ShieldCheck } from 'lucide-react';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { useLanguage } from '@/context/LanguageContext';

export const ADMIN_EMAIL = 'sanatanadivyatattvam@gmail.com';

interface AdminGuardProps {
  children: (ctx: { adminEmail: string; signOut: () => Promise<void> }) => React.ReactNode;
}

export function AdminGuard({ children }: AdminGuardProps) {
  const { pick } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [devLocalBypass, setDevLocalBypass] = useState(false);

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError(error.message);
      setSignedInEmail(data.session?.user?.email?.toLowerCase() ?? null);
      setLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedInEmail(session?.user?.email?.toLowerCase() ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthError(
        'Supabase Google OAuth is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
      );
      return;
    }
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) setAuthError(error.message);
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSignedInEmail(null);
    setDevLocalBypass(false);
  };

  if (loading) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="sdt-talapatra-card rounded-3xl p-8 space-y-3">
          <ShieldCheck className="w-10 h-10 text-[#B8862D] mx-auto animate-pulse" />
          <p className="text-sm font-semibold text-[#6E4A2E]">
            {pick('అడ్మిన్ ధృవీకరణ జరుగుతోంది...', 'Verifying Google SSO session...')}
          </p>
        </div>
      </div>
    );
  }

  // Authorized via Google SSO allowlist (or localhost-only preview when Supabase env is unset)
  if (signedInEmail === ADMIN_EMAIL || (devLocalBypass && isLocalhost && !isSupabaseConfigured)) {
    return (
      <>
        {children({
          adminEmail: signedInEmail || `${ADMIN_EMAIL} (localhost preview)`,
          signOut: handleSignOut,
        })}
      </>
    );
  }

  // Signed in with an unauthorized Google account
  if (signedInEmail && signedInEmail !== ADMIN_EMAIL) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="sdt-talapatra-card rounded-3xl p-8 space-y-4 border-2 border-[#9E0000]">
          <AlertTriangle className="w-12 h-12 text-[#9E0000] mx-auto" />
          <h1 className="text-2xl font-bold text-[#9E0000] font-display-te">
            {pick('అనధికార ఖాతా (Unauthorized Account)', 'Unauthorized Account')}
          </h1>
          <p className="text-sm text-[#2B1810]">
            {pick(
              `మీరు "${signedInEmail}" ఖాతాతో సైన్ ఇన్ అయ్యారు. ఈ అడ్మిన్ పోర్టల్ కేవలం "${ADMIN_EMAIL}" Google ఖాతాకు మాత్రమే అనుమతించబడుతుంది.`,
              `Signed in as "${signedInEmail}". Access to SDT Admin Portal is strictly restricted to "${ADMIN_EMAIL}".`
            )}
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="min-h-[46px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{pick('సైన్ అవుట్ చేయండి', 'Sign Out')}</span>
          </button>
        </div>
      </div>
    );
  }

  // Not signed in -> Temple-styled Google SSO login card
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <div className="sdt-talapatra-card rounded-3xl p-8 space-y-5 border-2 border-[#B8862D]">
        <div className="w-14 h-14 rounded-full bg-[#6E1818] border-2 border-[#F7C948] flex items-center justify-center mx-auto shadow-md">
          <Lock className="w-7 h-7 text-[#F7C948]" />
        </div>
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#B8862D]">
            SDT Store • Sanctum Admin
          </p>
          <h1 className="text-2xl font-bold text-[#6E1818] font-display-te">
            {pick('SDT అడ్మిన్ పోర్టల్ — Google సైన్ ఇన్', 'SDT Admin Portal — Sign in with Google')}
          </h1>
        </div>
        <p className="text-sm text-[#6E4A2E]">
          {pick(
            `కేవలం అధీకృత నిర్వాహక ఖాతా (${ADMIN_EMAIL}) ద్వారా మాత్రమే ప్రవేశించండి.`,
            `Strictly locked to Google SSO for ${ADMIN_EMAIL}.`
          )}
        </p>

        {authError && (
          <div className="rounded-xl bg-[#FFF1F2] border border-[#9E0000]/40 px-4 py-2.5 text-xs text-[#9E0000] font-medium">
            {authError}
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] border border-[#F7C948] font-bold text-sm inline-flex items-center justify-center gap-2.5 shadow-lg cursor-pointer transition-colors"
        >
          <ShieldCheck className="w-5 h-5 text-[#F7C948]" />
          <span>{pick('Google తో సైన్ ఇన్ చేయండి', 'Sign in with Google')}</span>
        </button>

        {isLocalhost && !isSupabaseConfigured && (
          <div className="pt-2 border-t border-[#DCC8A8] space-y-2">
            <p className="text-[11px] text-[#6E4A2E]">
              Local dev detected without Supabase env vars. Production builds require Google SSO.
            </p>
            <button
              type="button"
              onClick={() => setDevLocalBypass(true)}
              className="px-4 py-2 rounded-lg border border-[#B8862D] bg-[#FCF8F0] text-xs font-semibold text-[#6E1818] cursor-pointer"
            >
              Localhost Dev Preview ({ADMIN_EMAIL})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
