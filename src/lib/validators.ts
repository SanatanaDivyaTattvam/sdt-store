import { z } from 'zod';
import { findStateByName } from '@/data/indiaLocations';

export interface BilingualMessage {
  te: string;
  en: string;
}

export function sanitizeText(input: string): string {
  return input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/javascript:/gi, '')
    .trim();
}

export function normalizeIndianMobile(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits.slice(0, 10);
}

export const NAME_REGEX = /^[\p{L}\u0C00-\u0C7F\s.]{2,60}$/u;
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const PINCODE_REGEX = /^[1-9][0-9]{5}$/;
export const UPI_UTR_REGEX = /^\d{12}$/;
export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
export const ORDER_ID_REGEX = /^SDT-\d{8}-[A-Z0-9]{4}$/i;
export const HSN_REGEX = /^\d{4,8}$/;

const EMAIL_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.co': 'yahoo.com',
  'hotmal.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
};

export function getEmailTypoSuggestion(email: string): string | null {
  const parts = email.trim().toLowerCase().split('@');
  if (parts.length !== 2) return null;
  const fixed = EMAIL_TYPOS[parts[1]];
  return fixed ? `${parts[0]}@${fixed}` : null;
}

export function validateFullName(name: string): BilingualMessage | null {
  const cleaned = name.trim();
  if (!cleaned) return { te: 'పూర్తి పేరు నమోదు చేయండి.', en: 'Please enter your full name.' };
  if (cleaned.length < 2) return { te: 'పేరు కనీసం 2 అక్షరాలు ఉండాలి.', en: 'Name must be at least 2 characters.' };
  if (cleaned.length > 60) return { te: 'పేరు 60 అక్షరాలకు మించకూడదు.', en: 'Name must not exceed 60 characters.' };
  if (!NAME_REGEX.test(cleaned)) {
    return {
      te: 'పేరులో అక్షరాలు (తెలుగు/English) మాత్రమే ఉండాలి.',
      en: 'Name can contain only English/Telugu letters, spaces, and dots.',
    };
  }
  return null;
}

export function validateEmail(email: string): BilingualMessage | null {
  const cleaned = email.trim();
  if (!cleaned) return { te: 'ఇమెయిల్ చిరునామా నమోదు చేయండి.', en: 'Please enter your email address.' };
  const parsed = z.string().email().safeParse(cleaned);
  if (!parsed.success) {
    return { te: 'సరైన ఇమెయిల్ చిరునామా నమోదు చేయండి.', en: 'Please enter a valid email address.' };
  }
  return null;
}

export function validateIndianMobile(raw: string): BilingualMessage | null {
  const mobile = normalizeIndianMobile(raw);
  if (!mobile) return { te: 'మొబైల్ నంబర్ నమోదు చేయండి.', en: 'Please enter your mobile number.' };
  if (!INDIAN_MOBILE_REGEX.test(mobile)) {
    return {
      te: 'సరైన 10-అంకెల భారతీయ మొబైల్ నంబర్ (6-9తో మొదలయ్యే) నమోదు చేయండి.',
      en: 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
    };
  }
  return null;
}

export interface PasswordStrength {
  score: number; // 0-4
  level: 'weak' | 'fair' | 'strong';
  labelTe: string;
  labelEn: string;
  checks: {
    length: boolean;
    upper: boolean;
    lower: boolean;
    number: boolean;
    special: boolean;
  };
}

export function getPasswordStrength(password: string): PasswordStrength {
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
  const passed = Object.values(checks).filter(Boolean).length;
  if (passed >= 5) {
    return { score: 4, level: 'strong', labelTe: 'బలమైనది (Strong)', labelEn: 'Strong', checks };
  }
  if (passed >= 3) {
    return { score: 2, level: 'fair', labelTe: 'మధ్యస్థం (Fair)', labelEn: 'Fair', checks };
  }
  return { score: 1, level: 'weak', labelTe: 'బలహీనం (Weak)', labelEn: 'Weak', checks };
}

export function validateStrongPassword(password: string): BilingualMessage | null {
  if (!password) return { te: 'పాస్‌వర్డ్ నమోదు చేయండి.', en: 'Please enter a password.' };
  const s = getPasswordStrength(password);
  if (!s.checks.length) return { te: 'పాస్‌వర్డ్ కనీసం 8 అక్షరాలు ఉండాలి.', en: 'Password must be at least 8 characters.' };
  if (!s.checks.upper) return { te: 'కనీసం ఒక పెద్ద అక్షరం (A-Z) అవసరం.', en: 'Include at least 1 uppercase letter (A-Z).' };
  if (!s.checks.lower) return { te: 'కనీసం ఒక చిన్న అక్షరం (a-z) అవసరం.', en: 'Include at least 1 lowercase letter (a-z).' };
  if (!s.checks.number) return { te: 'కనీసం ఒక సంఖ్య (0-9) అవసరం.', en: 'Include at least 1 number (0-9).' };
  if (!s.checks.special) {
    return { te: 'కనీసం ఒక ప్రత్యేక గుర్తు (!@#$...) అవసరం.', en: 'Include at least 1 special character (!@#$...).' };
  }
  return null;
}

export function validatePincode(raw: string): BilingualMessage | null {
  const pin = raw.replace(/\D/g, '');
  if (!pin) return { te: '6-అంకెల పిన్‌కోడ్ నమోదు చేయండి.', en: 'Please enter a 6-digit pincode.' };
  if (!PINCODE_REGEX.test(pin)) {
    return { te: 'సరైన 6-అంకెల భారతీయ పిన్‌కోడ్ నమోదు చేయండి.', en: 'Enter a valid 6-digit Indian pincode.' };
  }
  return null;
}

export function validateStreetAddress(street: string): BilingualMessage | null {
  const s = sanitizeText(street);
  if (!s) return { te: 'ఇంటి నంబర్ / వీధి వివరాలు నమోదు చేయండి.', en: 'Please enter house/flat no. & street address.' };
  if (s.length < 5) return { te: 'చిరునామా కనీసం 5 అక్షరాలు ఉండాలి.', en: 'Street address must be at least 5 characters.' };
  if (s.length > 160) return { te: 'చిరునామా 160 అక్షరాలకు మించకూడదు.', en: 'Street address must be under 160 characters.' };
  return null;
}

export function validateUpiUtr(raw: string, existingUtrs: string[] = []): BilingualMessage | null {
  const utr = raw.replace(/\D/g, '');
  if (!utr) return { te: '12-అంకెల UPI UTR నంబర్ నమోదు చేయండి.', en: 'Please enter the 12-digit UPI UTR number.' };
  if (!UPI_UTR_REGEX.test(utr)) {
    return { te: 'UTR నంబర్ సరిగ్గా 12 అంకెలు ఉండాలి.', en: 'UTR number must be exactly 12 digits.' };
  }
  if (/^(\d)\1{11}$/.test(utr) || utr === '123456789012' || utr === '987654321098') {
    return { te: 'సరైన బ్యాంక్ UTR నంబర్ నమోదు చేయండి.', en: 'Please enter a genuine bank UTR reference number.' };
  }
  if (existingUtrs.includes(utr)) {
    return { te: 'ఈ UTR నంబర్ ఇప్పటికే ఉపయోగించబడింది.', en: 'This UTR number has already been submitted.' };
  }
  return null;
}

export function validatePaymentScreenshot(file: File): BilingualMessage | null {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.type)) {
    return { te: 'JPG, PNG లేదా WebP చిత్రాన్ని మాత్రమే అప్‌లోడ్ చేయండి.', en: 'Only JPG, PNG, or WebP images are allowed.' };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { te: 'ఫైల్ పరిమాణం 5 MB లోపు ఉండాలి.', en: 'Image size must be 5 MB or less.' };
  }
  return null;
}

export function validateGstin(raw: string, shippingState?: string): { error: BilingualMessage | null; warning: BilingualMessage | null } {
  const gstin = raw.trim().toUpperCase();
  if (!gstin) return { error: null, warning: null };
  if (!GSTIN_REGEX.test(gstin)) {
    return {
      error: { te: 'సరైన 15-అక్షరాల GSTIN నమోదు చేయండి.', en: 'Enter a valid 15-character Indian GSTIN.' },
      warning: null,
    };
  }
  if (shippingState) {
    const st = findStateByName(shippingState);
    if (st && st.code !== gstin.slice(0, 2)) {
      return {
        error: null,
        warning: {
          te: `GSTIN రాష్ట్ర కోడ్ (${gstin.slice(0, 2)}) మరియు షిప్పింగ్ రాష్ట్రం (${st.name} - ${st.code}) సరిపోలడం లేదు.`,
          en: `GSTIN state code (${gstin.slice(0, 2)}) does not match shipping state (${st.name} - ${st.code}).`,
        },
      };
    }
  }
  return { error: null, warning: null };
}

export function validateReview(rating: number, text: string): BilingualMessage | null {
  if (rating < 1 || rating > 5) {
    return { te: 'దయచేసి 1 నుండి 5 నక్షత్రాల రేటింగ్ ఇవ్వండి.', en: 'Please select a star rating between 1 and 5.' };
  }
  const clean = sanitizeText(text);
  if (clean.length < 10) return { te: 'సమీక్ష కనీసం 10 అక్షరాలు ఉండాలి.', en: 'Review must be at least 10 characters.' };
  if (clean.length > 500) return { te: 'సమీక్ష 500 అక్షరాలకు మించకూడదు.', en: 'Review must not exceed 500 characters.' };
  return null;
}

export function validateOrderId(raw: string): BilingualMessage | null {
  const id = raw.trim().toUpperCase();
  if (!id) return { te: 'ఆర్డర్ ID నమోదు చేయండి.', en: 'Please enter your Order ID.' };
  if (!ORDER_ID_REGEX.test(id)) {
    return { te: 'సరైన ఆర్డర్ ID ఫార్మాట్: SDT-YYYYMMDD-XXXX', en: 'Use valid format: SDT-YYYYMMDD-XXXX' };
  }
  return null;
}

export function validateBulkInquiry(input: {
  qty: number;
  eventDate: string;
  mobile: string;
  email: string;
  honeypot?: string;
}): BilingualMessage | null {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { te: 'స్పామ్ గుర్తించబడింది.', en: 'Spam submission rejected.' };
  }
  if (!Number.isFinite(input.qty) || input.qty < 10) {
    return { te: 'బల్క్ ఆర్డర్‌కు కనీసం 10 యూనిట్లు అవసరం.', en: 'Minimum bulk order quantity is 10 units.' };
  }
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 3);
  minDate.setHours(0, 0, 0, 0);
  const chosen = new Date(input.eventDate);
  if (!input.eventDate || Number.isNaN(chosen.getTime()) || chosen < minDate) {
    return {
      te: 'వేడుక తేదీ నేటి నుండి కనీసం 3 రోజుల తర్వాత ఉండాలి.',
      en: 'Event date must be at least 3 days from today.',
    };
  }
  const mobErr = validateIndianMobile(input.mobile);
  if (mobErr) return mobErr;
  const emailErr = validateEmail(input.email);
  if (emailErr) return emailErr;
  return null;
}

export function generateIdempotencyKey(): string {
  return `sdt-idem-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
