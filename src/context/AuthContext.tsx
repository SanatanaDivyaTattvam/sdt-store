'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { normalizeIndianMobile, sanitizeText } from '@/lib/validators';

export type AddressLabel = 'Home' | 'Office' | 'Temple' | 'Other';

export interface SavedAddress {
  id: string;
  label: AddressLabel;
  fullName: string;
  mobile: string;
  pincode: string;
  street: string;
  locality: string;
  landmark?: string;
  city: string;
  state: string;
  stateCode: string;
  isDefault?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  mobile: string;
  avatarUrl?: string;
  provider: 'google' | 'email';
  createdAt: string;
  addresses: SavedAddress[];
}

interface AuthResult {
  ok: boolean;
  messageTe?: string;
  messageEn?: string;
  needsVerification?: boolean;
}

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  signInWithGoogle: (redirectPath?: string) => Promise<AuthResult>;
  signInWithEmail: (email: string, password: string, rememberMe?: boolean) => Promise<AuthResult>;
  signUpWithEmail: (input: {
    fullName: string;
    email: string;
    mobile: string;
    password: string;
  }) => Promise<AuthResult>;
  sendMagicLink: (email: string) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  changePassword: (newPassword: string) => Promise<AuthResult>;
  updateProfile: (patch: { fullName: string; mobile: string }) => Promise<AuthResult>;
  saveAddress: (addr: Omit<SavedAddress, 'id'> & { id?: string }) => Promise<AuthResult>;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  exportUserDataJson: () => string;
  deleteAccount: () => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const LOCAL_USERS_KEY = 'sdt_local_users_v1';
const LOCAL_SESSION_KEY = 'sdt_local_session_v1';
const RETURN_TO_KEY = 'sdt_auth_return_to_v1';

interface LocalUserRecord extends UserProfile {
  passwordHash: string;
}

function simpleHash(input: string): string {
  // Lightweight demo hash strictly for offline LocalStorage fallback (not cryptographic)
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `demo_${(h >>> 0).toString(16)}`;
}

function readLocalUsers(): LocalUserRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? (JSON.parse(raw) as LocalUserRecord[]) : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users: LocalUserRecord[]) {
  try {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const persistSessionProfile = useCallback((profile: UserProfile | null) => {
    setUser(profile);
    try {
      if (profile) {
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(profile));
      } else {
        localStorage.removeItem(LOCAL_SESSION_KEY);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase || !isSupabaseConfigured) {
      try {
        const saved = localStorage.getItem(LOCAL_SESSION_KEY);
        if (saved) setUser(JSON.parse(saved) as UserProfile);
      } catch {
        // ignore
      }
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const su = data.session?.user;
      if (su) {
        let localAddrs: SavedAddress[] = [];
        try {
          const cached = localStorage.getItem(LOCAL_SESSION_KEY);
          if (cached) {
            const parsed = JSON.parse(cached) as UserProfile;
            if (parsed.id === su.id) localAddrs = parsed.addresses || [];
          }
        } catch {
          // ignore
        }
        persistSessionProfile({
          id: su.id,
          email: su.email || '',
          fullName: (su.user_metadata?.full_name as string) || (su.user_metadata?.name as string) || su.email?.split('@')[0] || 'Devotee',
          mobile: (su.user_metadata?.mobile as string) || '',
          avatarUrl: (su.user_metadata?.avatar_url as string) || undefined,
          provider: su.app_metadata?.provider === 'google' ? 'google' : 'email',
          createdAt: su.created_at || new Date().toISOString(),
          addresses: localAddrs,
        });
      }
      setLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const su = session?.user;
      if (!su) {
        persistSessionProfile(null);
        return;
      }
      persistSessionProfile({
        id: su.id,
        email: su.email || '',
        fullName: (su.user_metadata?.full_name as string) || (su.user_metadata?.name as string) || su.email?.split('@')[0] || 'Devotee',
        mobile: (su.user_metadata?.mobile as string) || '',
        avatarUrl: (su.user_metadata?.avatar_url as string) || undefined,
        provider: su.app_metadata?.provider === 'google' ? 'google' : 'email',
        createdAt: su.created_at || new Date().toISOString(),
        addresses: [],
      });
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [persistSessionProfile]);

  const signInWithGoogle = async (redirectPath = '/account'): Promise<AuthResult> => {
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      try {
        localStorage.setItem(RETURN_TO_KEY, redirectPath);
      } catch {
        // ignore
      }
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}${redirectPath}`,
          queryParams: { prompt: 'select_account' },
        },
      });
      if (error) {
        return { ok: false, messageTe: error.message, messageEn: error.message };
      }
      return { ok: true };
    }

    // Offline Demo Fallback
    return {
      ok: false,
      messageTe: 'Google సైన్ ఇన్ కోసం Supabase API కీలు సెట్ చేయలేదు. దయచేసి ఇమెయిల్ & పాస్‌వర్డ్ ఉపయోగించండి.',
      messageEn: 'Google SSO requires Supabase env keys. Please use Email & Password sign-in in Demo Mode.',
    };
  };

  const signInWithEmail = async (email: string, password: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase();
    const supabase = getSupabaseClient();

    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
      if (error) {
        const msg = error.message.toLowerCase();
        if (msg.includes('invalid login')) {
          return {
            ok: false,
            messageTe: 'ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది.',
            messageEn: 'Invalid email or password.',
          };
        }
        if (msg.includes('email not confirmed')) {
          return {
            ok: false,
            messageTe: 'దయచేసి ముందుగా మీ ఇమెయిల్‌ను ధృవీకరించండి.',
            messageEn: 'Please verify your email address before signing in.',
          };
        }
        if (msg.includes('rate limit')) {
          return {
            ok: false,
            messageTe: 'ఎక్కువ సార్లు ప్రయత్నించారు. కాసేపు ఆగి మళ్లీ ప్రయత్నించండి.',
            messageEn: 'Too many attempts. Please wait a moment and try again.',
          };
        }
        return { ok: false, messageTe: error.message, messageEn: error.message };
      }
      return { ok: true, messageTe: 'స్వాగతం! విజయవంతంగా సైన్ ఇన్ అయ్యారు.', messageEn: 'Welcome back! Signed in successfully.' };
    }

    // Local demo fallback
    const users = readLocalUsers();
    const found = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found || found.passwordHash !== simpleHash(password)) {
      return {
        ok: false,
        messageTe: 'ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది (Demo Mode).',
        messageEn: 'Invalid email or password (Local Demo Mode).',
      };
    }
    const { passwordHash: _omit, ...profile } = found;
    void _omit;
    persistSessionProfile(profile);
    return { ok: true, messageTe: 'స్వాగతం! సైన్ ఇన్ అయ్యారు.', messageEn: 'Welcome back! Signed in.' };
  };

  const signUpWithEmail = async (input: {
    fullName: string;
    email: string;
    mobile: string;
    password: string;
  }): Promise<AuthResult> => {
    const cleanEmail = input.email.trim().toLowerCase();
    const cleanName = sanitizeText(input.fullName);
    const cleanMobile = normalizeIndianMobile(input.mobile);
    const supabase = getSupabaseClient();

    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: input.password,
        options: {
          data: { full_name: cleanName, mobile: cleanMobile },
        },
      });
      if (error) {
        return { ok: false, messageTe: error.message, messageEn: error.message };
      }
      return {
        ok: true,
        needsVerification: true,
        messageTe: 'ఖాతా సృష్టించబడింది! దయచేసి మీ ఇమెయిల్‌లోని ధృవీకరణ లింక్‌పై క్లిక్ చేయండి.',
        messageEn: 'Account created! Please check your email for the verification link.',
      };
    }

    // Local demo fallback
    const users = readLocalUsers();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return {
        ok: false,
        messageTe: 'ఈ ఇమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది.',
        messageEn: 'An account with this email already exists.',
      };
    }
    const record: LocalUserRecord = {
      id: `local-${Date.now()}`,
      email: cleanEmail,
      fullName: cleanName,
      mobile: cleanMobile,
      provider: 'email',
      createdAt: new Date().toISOString(),
      addresses: [],
      passwordHash: simpleHash(input.password),
    };
    writeLocalUsers([...users, record]);
    const { passwordHash: _omit, ...profile } = record;
    void _omit;
    persistSessionProfile(profile);
    return {
      ok: true,
      messageTe: 'ఖాతా విజయవంతంగా సృష్టించబడింది!',
      messageEn: 'Account created successfully (Local Demo Mode)!',
    };
  };

  const sendMagicLink = async (email: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase();
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.auth.signInWithOtp({
        email: cleanEmail,
        options: { emailRedirectTo: `${window.location.origin}/account` },
      });
      if (error) return { ok: false, messageTe: error.message, messageEn: error.message };
      return {
        ok: true,
        messageTe: 'మ్యాజిక్ లింక్ మీ ఇమెయిల్‌కు పంపబడింది!',
        messageEn: 'Magic sign-in link sent to your email!',
      };
    }
    return {
      ok: false,
      messageTe: 'మ్యాజిక్ లింక్ కోసం Supabase కనెక్ట్ కావాలి.',
      messageEn: 'Magic link requires live Supabase configuration.',
    };
  };

  const sendPasswordReset = async (email: string): Promise<AuthResult> => {
    const cleanEmail = email.trim().toLowerCase();
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/account`,
      });
      if (error) return { ok: false, messageTe: error.message, messageEn: error.message };
      return {
        ok: true,
        messageTe: 'పాస్‌వర్డ్ రీసెట్ లింక్ మీ ఇమెయిల్‌కు పంపబడింది.',
        messageEn: 'Password reset link has been sent to your email.',
      };
    }
    return {
      ok: true,
      messageTe: 'డెమో మోడ్: పాస్‌వర్డ్ రీసెట్ లింక్ పంపినట్లు నమోదు చేయబడింది.',
      messageEn: 'Demo Mode: Password reset request recorded (connect Supabase to send emails).',
    };
  };

  const changePassword = async (newPassword: string): Promise<AuthResult> => {
    if (!user) return { ok: false, messageTe: 'ముందుగా సైన్ ఇన్ చేయండి.', messageEn: 'Please sign in first.' };
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) return { ok: false, messageTe: error.message, messageEn: error.message };
      return { ok: true, messageTe: 'పాస్‌వర్డ్ అప్‌డేట్ అయింది.', messageEn: 'Password updated successfully.' };
    }
    const users = readLocalUsers();
    const next = users.map((u) => (u.id === user.id ? { ...u, passwordHash: simpleHash(newPassword) } : u));
    writeLocalUsers(next);
    return { ok: true, messageTe: 'పాస్‌వర్డ్ అప్‌డేట్ అయింది.', messageEn: 'Password updated successfully.' };
  };

  const updateProfile = async (patch: { fullName: string; mobile: string }): Promise<AuthResult> => {
    if (!user) return { ok: false, messageTe: 'సైన్ ఇన్ చేయండి.', messageEn: 'Please sign in.' };
    const updated: UserProfile = {
      ...user,
      fullName: sanitizeText(patch.fullName),
      mobile: normalizeIndianMobile(patch.mobile),
    };
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      await supabase.auth.updateUser({ data: { full_name: updated.fullName, mobile: updated.mobile } });
    } else {
      const users = readLocalUsers();
      writeLocalUsers(users.map((u) => (u.id === user.id ? { ...u, fullName: updated.fullName, mobile: updated.mobile } : u)));
    }
    persistSessionProfile(updated);
    return { ok: true, messageTe: 'ప్రొఫైల్ సేవ్ చేయబడింది!', messageEn: 'Profile saved successfully!' };
  };

  const syncAddresses = (nextAddresses: SavedAddress[]) => {
    if (!user) return;
    const updated = { ...user, addresses: nextAddresses };
    persistSessionProfile(updated);
    const users = readLocalUsers();
    writeLocalUsers(users.map((u) => (u.id === user.id ? { ...u, addresses: nextAddresses } : u)));
  };

  const saveAddress = async (addr: Omit<SavedAddress, 'id'> & { id?: string }): Promise<AuthResult> => {
    if (!user) return { ok: false, messageTe: 'సైన్ ఇన్ చేయండి.', messageEn: 'Please sign in.' };
    const normalizedStreet = sanitizeText(addr.street).toLowerCase();
    const duplicate = user.addresses.find(
      (a) =>
        a.id !== addr.id &&
        a.pincode === addr.pincode &&
        a.street.trim().toLowerCase() === normalizedStreet
    );
    if (duplicate) {
      return {
        ok: false,
        messageTe: 'ఇదే చిరునామా ఇప్పటికే సేవ్ చేయబడింది.',
        messageEn: 'This exact address is already saved in your Address Book.',
      };
    }

    const entry: SavedAddress = {
      ...addr,
      id: addr.id || `addr-${Date.now()}`,
      fullName: sanitizeText(addr.fullName),
      mobile: normalizeIndianMobile(addr.mobile),
      street: sanitizeText(addr.street),
      locality: sanitizeText(addr.locality),
      landmark: addr.landmark ? sanitizeText(addr.landmark) : '',
      isDefault: addr.isDefault || user.addresses.length === 0,
    };

    const existing = user.addresses.some((a) => a.id === entry.id);
    let next = existing
      ? user.addresses.map((a) => (a.id === entry.id ? entry : a))
      : [...user.addresses, entry];
    if (entry.isDefault) {
      next = next.map((a) => ({ ...a, isDefault: a.id === entry.id }));
    }
    syncAddresses(next);
    return { ok: true, messageTe: 'చిరునామా సేవ్ చేయబడింది!', messageEn: 'Address saved!' };
  };

  const deleteAddress = (id: string) => {
    if (!user) return;
    const next = user.addresses.filter((a) => a.id !== id);
    if (next.length > 0 && !next.some((a) => a.isDefault)) {
      next[0] = { ...next[0], isDefault: true };
    }
    syncAddresses(next);
  };

  const setDefaultAddress = (id: string) => {
    if (!user) return;
    syncAddresses(user.addresses.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const exportUserDataJson = (): string => {
    const cart = (() => {
      try {
        return JSON.parse(localStorage.getItem('sdt_cart_v1') || '[]');
      } catch {
        return [];
      }
    })();
    const wishlist = (() => {
      try {
        return JSON.parse(localStorage.getItem('sdt_wishlist_v1') || '[]');
      } catch {
        return [];
      }
    })();
    return JSON.stringify(
      { exportedAt: new Date().toISOString(), profile: user, cart, wishlist },
      null,
      2
    );
  };

  const deleteAccount = async (): Promise<AuthResult> => {
    if (!user) return { ok: false, messageTe: 'సైన్ ఇన్ చేయండి.', messageEn: 'Please sign in.' };
    const users = readLocalUsers();
    writeLocalUsers(users.filter((u) => u.id !== user.id));
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    persistSessionProfile(null);
    return {
      ok: true,
      messageTe: 'మీ ఖాతా డేటా తొలగించబడింది.',
      messageEn: 'Your account & local profile data have been removed.',
    };
  };

  const signOut = async () => {
    const supabase = getSupabaseClient();
    if (supabase && isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    persistSessionProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        sendMagicLink,
        sendPasswordReset,
        changePassword,
        updateProfile,
        saveAddress,
        deleteAddress,
        setDefaultAddress,
        exportUserDataJson,
        deleteAccount,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
