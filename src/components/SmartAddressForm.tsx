'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, LocateFixed, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { INDIA_STATES, findStateByName, getGstTaxMode } from '@/data/indiaLocations';
import { lookupIndianPincode, reverseGeocodeCurrentLocation } from '@/lib/locationService';
import {
  normalizeIndianMobile,
  validateFullName,
  validateIndianMobile,
  validatePincode,
  validateStreetAddress,
} from '@/lib/validators';
import type { AddressLabel, SavedAddress } from '@/context/AuthContext';

interface SmartAddressFormProps {
  initial?: Partial<SavedAddress>;
  submitLabelTe?: string;
  submitLabelEn?: string;
  onSubmit: (addr: Omit<SavedAddress, 'id'> & { id?: string }) => Promise<void> | void;
  onCancel?: () => void;
}

export function SmartAddressForm({
  initial,
  submitLabelTe = 'చిరునామా సేవ్ చేయండి',
  submitLabelEn = 'Save Address',
  onSubmit,
  onCancel,
}: SmartAddressFormProps) {
  const { pick } = useLanguage();

  const [label, setLabel] = useState<AddressLabel>(initial?.label || 'Home');
  const [fullName, setFullName] = useState(initial?.fullName || '');
  const [mobile, setMobile] = useState(initial?.mobile || '');
  const [pincode, setPincode] = useState(initial?.pincode || '');
  const [street, setStreet] = useState(initial?.street || '');
  const [locality, setLocality] = useState(initial?.locality || '');
  const [landmark, setLandmark] = useState(initial?.landmark || '');
  const [stateName, setStateName] = useState(initial?.state || 'Telangana');
  const [city, setCity] = useState(initial?.city || 'Hyderabad');
  const [localities, setLocalities] = useState<string[]>([]);
  const [deliveryHint, setDeliveryHint] = useState<string | null>(null);
  const [pinLoading, setPinLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const selectedState = findStateByName(stateName) || INDIA_STATES[0];
  const gstMode = getGstTaxMode(selectedState.name);

  useEffect(() => {
    const cleanPin = pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setDeliveryHint(null);
      return;
    }
    let active = true;
    setPinLoading(true);
    lookupIndianPincode(cleanPin).then((res) => {
      if (!active) return;
      setPinLoading(false);
      if (res) {
        setStateName(res.state);
        setCity(res.city);
        setLocalities(res.localities);
        if (!locality && res.localities[0]) setLocality(res.localities[0]);
        setDeliveryHint(`${res.estimatedDays} • ${res.gstMode} • COD Eligible`);
      } else {
        setDeliveryHint(null);
      }
    });
    return () => {
      active = false;
    };
  }, [pincode]);

  const handleUseLocation = async () => {
    setGeoLoading(true);
    setErrors((prev) => ({ ...prev, geo: '' }));
    const res = await reverseGeocodeCurrentLocation();
    setGeoLoading(false);
    if (res.data) {
      if (res.data.pincode) setPincode(res.data.pincode);
      if (res.data.state) setStateName(res.data.state);
      if (res.data.city) setCity(res.data.city);
      if (res.data.locality) setLocality(res.data.locality);
      if (res.data.street && !street) setStreet(res.data.street);
    } else {
      setErrors((prev) => ({
        ...prev,
        geo: pick(res.errorTe || '', res.errorEn || 'Could not detect location.'),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: Record<string, string> = {};
    const nameErr = validateFullName(fullName);
    if (nameErr) nextErr.fullName = pick(nameErr.te, nameErr.en);
    const mobErr = validateIndianMobile(mobile);
    if (mobErr) nextErr.mobile = pick(mobErr.te, mobErr.en);
    const pinErr = validatePincode(pincode);
    if (pinErr) nextErr.pincode = pick(pinErr.te, pinErr.en);
    const strErr = validateStreetAddress(street);
    if (strErr) nextErr.street = pick(strErr.te, strErr.en);
    if (!city.trim()) nextErr.city = pick('నగరం ఎంచుకోండి.', 'Please select or enter city.');
    if (!stateName.trim()) nextErr.state = pick('రాష్ట్రం ఎంచుకోండి.', 'Please select state.');

    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        id: initial?.id,
        label,
        fullName: fullName.trim(),
        mobile: normalizeIndianMobile(mobile),
        pincode: pincode.replace(/\D/g, ''),
        street: street.trim(),
        locality: locality.trim(),
        landmark: landmark.trim(),
        city: city.trim(),
        state: selectedState.name,
        stateCode: selectedState.code,
        isDefault: initial?.isDefault,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C8A972] text-base text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#B8862D]';

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(['Home', 'Office', 'Temple', 'Other'] as AddressLabel[]).map((lbl) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setLabel(lbl)}
              className={`min-h-[40px] px-3.5 rounded-full text-xs font-bold border cursor-pointer ${
                label === lbl ? 'bg-[#6E1818] text-[#FCF8F0] border-[#6E1818]' : 'bg-[#F6EDE0] border-[#C8A972] text-[#3D1409]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleUseLocation}
          disabled={geoLoading}
          className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#2D5A36] bg-[#F0FAF2] text-[#2D5A36] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
        >
          {geoLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LocateFixed className="w-3.5 h-3.5" />}
          <span>{pick('నా ప్రస్తుత లొకేషన్', 'Use My Current Location')}</span>
        </button>
      </div>

      {errors.geo && <p className="text-xs font-semibold text-[#9E0000]">{errors.geo}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('పూర్తి పేరు *', 'Full Name *')}
          </label>
          <input
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={pick('ఉదా: రామకృష్ణ శర్మ', 'e.g. Ramakrishna Sharma')}
            className={inputClass}
          />
          {errors.fullName && <p className="mt-1 text-xs text-[#9E0000] font-semibold">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('10-అంకెల మొబైల్ నంబర్ *', '10-Digit Mobile Number *')}
          </label>
          <input
            type="tel"
            autoComplete="tel"
            value={mobile}
            onChange={(e) => setMobile(normalizeIndianMobile(e.target.value))}
            placeholder="9876543210"
            className={inputClass}
          />
          {errors.mobile && <p className="mt-1 text-xs text-[#9E0000] font-semibold">{errors.mobile}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('6-అంకెల పిన్‌కోడ్ *', '6-Digit Pincode *')}
          </label>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="500001"
              className={inputClass}
            />
            {pinLoading && <Loader2 className="w-4 h-4 animate-spin text-[#B8862D] absolute right-3 top-3.5" />}
          </div>
          {errors.pincode && <p className="mt-1 text-xs text-[#9E0000] font-semibold">{errors.pincode}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('రాష్ట్రం *', 'State *')}
          </label>
          <select
            autoComplete="address-level1"
            value={selectedState.name}
            onChange={(e) => {
              const nextState = e.target.value;
              setStateName(nextState);
              const found = findStateByName(nextState);
              if (found?.cities[0]) setCity(found.cities[0]);
            }}
            className={inputClass}
          >
            {INDIA_STATES.map((s) => (
              <option key={s.code} value={s.name}>
                {s.name} ({s.code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('నగరం / జిల్లా *', 'City / District *')}
          </label>
          <input
            type="text"
            autoComplete="address-level2"
            list="sdt-city-suggestions"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputClass}
          />
          <datalist id="sdt-city-suggestions">
            {selectedState.cities.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {errors.city && <p className="mt-1 text-xs text-[#9E0000] font-semibold">{errors.city}</p>}
        </div>
      </div>

      {deliveryHint && (
        <div className="rounded-xl bg-[#F0FAF2] border border-[#2D5A36]/40 px-3.5 py-2 text-xs font-semibold text-[#1D4025] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#2D5A36]" />
          <span>{deliveryHint}</span>
        </div>
      )}

      {!deliveryHint && (
        <p className="text-[11px] text-[#6E4A2E] flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-[#B8862D]" />
          <span>
            {pick(
              `పన్ను విధానం: ${gstMode} (${selectedState.name} - కోడ్ ${selectedState.code})`,
              `GST Mode: ${gstMode} (${selectedState.name} - Code ${selectedState.code})`
            )}
          </span>
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('ఇంటి నంబర్ / వీధి *', 'House / Flat & Street *')}
          </label>
          <input
            type="text"
            autoComplete="street-address"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder={pick('ఉదా: ఫ్లాట్ 302, శ్రీ సాయి అపార్ట్‌మెంట్', 'e.g. Flat 302, Sri Sai Enclave')}
            className={inputClass}
          />
          {errors.street && <p className="mt-1 text-xs text-[#9E0000] font-semibold">{errors.street}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
            {pick('ప్రాంతం / పోస్ట్ ఆఫీస్', 'Locality / Post Office')}
          </label>
          {localities.length > 0 ? (
            <select value={locality} onChange={(e) => setLocality(e.target.value)} className={inputClass}>
              {localities.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              placeholder={pick('ఉదా: కూకట్‌పల్లి', 'e.g. Kukatpally')}
              className={inputClass}
            />
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#6E4A2E] mb-1">
          {pick('గుర్తు / ల్యాండ్‌మార్క్ (ఐచ్ఛికం)', 'Landmark (Optional)')}
        </label>
        <input
          type="text"
          maxLength={80}
          value={landmark}
          onChange={(e) => setLandmark(e.target.value)}
          placeholder={pick('ఉదా: రామాలయం దగ్గర', 'e.g. Near Sri Rama Temple')}
          className={inputClass}
        />
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#6E1818] hover:bg-[#9E0000] text-[#FCF8F0] font-bold text-sm cursor-pointer disabled:opacity-60"
        >
          {submitting ? pick('సేవ్ అవుతోంది...', 'Saving...') : pick(submitLabelTe, submitLabelEn)}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[46px] px-5 py-2.5 rounded-xl border border-[#C8A972] bg-[#FCF8F0] text-[#3D1409] font-bold text-sm cursor-pointer"
          >
            {pick('రద్దు చేయి', 'Cancel')}
          </button>
        )}
      </div>
    </form>
  );
}
