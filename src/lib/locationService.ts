import { findStateByName, getGstTaxMode } from '@/data/indiaLocations';

export interface PincodeLookupResult {
  pincode: string;
  state: string;
  stateCode: string;
  district: string;
  city: string;
  localities: string[];
  estimatedDays: string;
  gstMode: 'CGST+SGST' | 'IGST';
  codEligible: boolean;
  source: 'api' | 'cache' | 'fallback';
}

const CACHE_KEY = 'sdt_pincode_cache_v1';

function readCache(): Record<string, PincodeLookupResult> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, PincodeLookupResult>) : {};
  } catch {
    return {};
  }
}

function writeCache(pincode: string, result: PincodeLookupResult) {
  if (typeof window === 'undefined') return;
  try {
    const cache = readCache();
    cache[pincode] = result;
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // ignore quota errors
  }
}

export function estimateDeliveryDays(stateName: string, pincode: string): string {
  if (pincode.startsWith('500') || pincode.startsWith('501')) return '2–3 days (Express Hyderabad)';
  if (stateName === 'Telangana' || stateName === 'Andhra Pradesh') return '2–4 days';
  const metroPrefixes = ['560', '600', '400', '411', '110', '700'];
  if (metroPrefixes.some((m) => pincode.startsWith(m))) return '3–5 days';
  const matched = findStateByName(stateName);
  return matched?.deliveryDays ?? '5–7 days';
}

export async function lookupIndianPincode(rawPin: string): Promise<PincodeLookupResult | null> {
  const pincode = rawPin.replace(/\D/g, '').slice(0, 6);
  if (!/^[1-9][0-9]{5}$/.test(pincode)) return null;

  const cached = readCache()[pincode];
  if (cached) {
    return { ...cached, source: 'cache' };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;

    const json = (await res.json()) as Array<{
      Status: string;
      PostOffice?: Array<{
        Name: string;
        District: string;
        State: string;
        Division?: string;
      }>;
    }>;

    const first = json?.[0];
    if (first?.Status !== 'Success' || !first.PostOffice?.length) {
      return null;
    }

    const po = first.PostOffice[0];
    const matchedState = findStateByName(po.State);
    const state = matchedState?.name || po.State;
    const stateCode = matchedState?.code || (state === 'Telangana' ? '36' : '');
    const localities = Array.from(new Set(first.PostOffice.map((p) => p.Name))).slice(0, 25);

    const result: PincodeLookupResult = {
      pincode,
      state,
      stateCode,
      district: po.District,
      city: po.District,
      localities,
      estimatedDays: estimateDeliveryDays(state, pincode),
      gstMode: getGstTaxMode(state),
      codEligible: true,
      source: 'api',
    };

    writeCache(pincode, result);
    return result;
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

export interface GeoLocationResult {
  pincode: string;
  locality: string;
  city: string;
  state: string;
  street: string;
}

export async function reverseGeocodeCurrentLocation(): Promise<{
  data?: GeoLocationResult;
  errorTe?: string;
  errorEn?: string;
}> {
  if (typeof window === 'undefined' || !navigator.geolocation) {
    return {
      errorTe: 'ఈ బ్రౌజర్‌లో లొకేషన్ సపోర్ట్ లేదు.',
      errorEn: 'Geolocation is not supported in this browser.',
    };
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1`,
            { headers: { Accept: 'application/json' } }
          );
          if (!res.ok) {
            resolve({
              errorTe: 'చిరునామా పొందలేకపోయాము. దయచేసి పిన్‌కోడ్ నమోదు చేయండి.',
              errorEn: 'Could not resolve your address. Please enter your pincode manually.',
            });
            return;
          }
          const json = (await res.json()) as {
            address?: {
              postcode?: string;
              suburb?: string;
              neighbourhood?: string;
              road?: string;
              city?: string;
              town?: string;
              village?: string;
              state_district?: string;
              state?: string;
            };
          };
          const addr = json.address || {};
          const rawState = addr.state || '';
          const matched = findStateByName(rawState);
          resolve({
            data: {
              pincode: (addr.postcode || '').replace(/\D/g, '').slice(0, 6),
              locality: addr.suburb || addr.neighbourhood || addr.town || addr.village || '',
              city: addr.city || addr.town || addr.state_district || addr.village || '',
              state: matched?.name || rawState,
              street: [addr.road, addr.neighbourhood || addr.suburb].filter(Boolean).join(', '),
            },
          });
        } catch {
          resolve({
            errorTe: 'నెట్‌వర్క్ లోపం. దయచేసి పిన్‌కోడ్ నమోదు చేయండి.',
            errorEn: 'Network error while fetching location. Please enter your pincode manually.',
          });
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          resolve({
            errorTe: 'లొకేషన్ అనుమతి నిరాకరించబడింది. దయచేసి పిన్‌కోడ్ టైప్ చేయండి.',
            errorEn: 'Location permission denied. Please enter your 6-digit pincode manually.',
          });
        } else {
          resolve({
            errorTe: 'ప్రస్తుత లొకేషన్ కనుగొనలేకపోయాము.',
            errorEn: 'Unable to determine your current location.',
          });
        }
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  });
}
