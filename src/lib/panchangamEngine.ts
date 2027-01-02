/**
 * SDT Store — సనాతన దివ్య తత్త్వం (Sanatana Divya Tattvam)
 * 100% Free, Zero-API Client-Side Telugu Vedic Panchangam Engine
 */

export interface BilingualLabel {
  te: string;
  en: string;
}

export interface PanchangamDay {
  dateISO: string;
  varam: BilingualLabel;
  paksha: BilingualLabel;
  tithi: BilingualLabel;
  tithiNumber: number; // 1..30
  nakshatram: BilingualLabel;
  yogam: BilingualLabel;
  karanam: BilingualLabel;
  sunrise: string;
  sunset: string;
  brahmaMuhurtham: string;
  abhijitMuhurtham: string;
  rahuKalam: string;
  yamagandam: string;
  gulikaKalam: string;
  specialObservance?: BilingualLabel;
  auspiciousTip: BilingualLabel;
}

export interface FestivalDate {
  dateISO: string;
  nameTe: string;
  nameEn: string;
  highlightTe: string;
  highlightEn: string;
  relatedGuideSlug: string;
}

const VARAMS: BilingualLabel[] = [
  { te: 'ఆదివారం (భానువాసరము)', en: 'Sunday (Bhanuvasara)' },
  { te: 'సోమవారం (ఇందువాసరము)', en: 'Monday (Induvasara)' },
  { te: 'మంగళవారం (భౌమవాసరము)', en: 'Tuesday (Bhaumavasara)' },
  { te: 'బుధవారం (సౌమ్యవాసరము)', en: 'Wednesday (Saumyavasara)' },
  { te: 'గురువారం (బృహస్పతివాసరము)', en: 'Thursday (Guruvasara)' },
  { te: 'శుక్రవారం (భృగువాసరము)', en: 'Friday (Shukravasara)' },
  { te: 'శనివారం (స్థిరవాసరము)', en: 'Saturday (Shanivasara)' },
];

const TITHIS_15: BilingualLabel[] = [
  { te: 'పాడ్యమి', en: 'Padyami (Pratipada)' },
  { te: 'విదియ', en: 'Vidiya (Dwitiya)' },
  { te: 'తదియ', en: 'Tadiya (Tritiya)' },
  { te: 'చవితి', en: 'Chavithi (Chaturthi)' },
  { te: 'పంచమి', en: 'Panchami' },
  { te: 'షష్ఠి', en: 'Shashti' },
  { te: 'సప్తమి', en: 'Saptami' },
  { te: 'అష్టమి', en: 'Ashtami' },
  { te: 'నవమి', en: 'Navami' },
  { te: 'దశమి', en: 'Dashami' },
  { te: 'ఏకాదశి', en: 'Ekadashi' },
  { te: 'ద్వాదశి', en: 'Dwadashi' },
  { te: 'త్రయోదశి', en: 'Trayodashi' },
  { te: 'చతుర్దశి', en: 'Chaturdashi' },
];

const NAKSHATRAS: BilingualLabel[] = [
  { te: 'అశ్విని', en: 'Ashwini' },
  { te: 'భరణి', en: 'Bharani' },
  { te: 'కృత్తిక', en: 'Krittika' },
  { te: 'రోహిణి', en: 'Rohini' },
  { te: 'మృగశిర', en: 'Mrigashira' },
  { te: 'ఆర్ద్ర', en: 'Ardra' },
  { te: 'పునర్వసు', en: 'Punarvasu' },
  { te: 'పుష్యమి', en: 'Pushyami' },
  { te: 'ఆశ్లేష', en: 'Ashlesha' },
  { te: 'మఖ', en: 'Magha' },
  { te: 'పుబ్బ', en: 'Pubba (Purva Phalguni)' },
  { te: 'ఉత్తర', en: 'Uttara (Uttara Phalguni)' },
  { te: 'హస్త', en: 'Hasta' },
  { te: 'చిత్త', en: 'Chitta' },
  { te: 'స్వాతి', en: 'Swati' },
  { te: 'విశాఖ', en: 'Vishakha' },
  { te: 'అనూరాధ', en: 'Anuradha' },
  { te: 'జ్యేష్ఠ', en: 'Jyeshtha' },
  { te: 'మూల', en: 'Moola' },
  { te: 'పూర్వాషాఢ', en: 'Purvashadha' },
  { te: 'ఉత్తరాషాఢ', en: 'Uttarashadha' },
  { te: 'శ్రవణం', en: 'Shravanam' },
  { te: 'ధనిష్ఠ', en: 'Dhanishtha' },
  { te: 'శతభిషం', en: 'Shatabhisha' },
  { te: 'పూర్వాభాద్ర', en: 'Purvabhadra' },
  { te: 'ఉత్తరాభాద్ర', en: 'Uttarabhadra' },
  { te: 'రేవతి', en: 'Revati' },
];

const YOGAMS: BilingualLabel[] = [
  { te: 'విష్కంభ', en: 'Vishkambha' },
  { te: 'ప్రీతి', en: 'Priti' },
  { te: 'ఆయుష్మాన్', en: 'Ayushman' },
  { te: 'సౌభాగ్య', en: 'Saubhagya' },
  { te: 'శోభన', en: 'Shobhana' },
  { te: 'అతిగండ', en: 'Atiganda' },
  { te: 'సుకర్మ', en: 'Sukarma' },
  { te: 'ధృతి', en: 'Dhriti' },
  { te: 'శూల', en: 'Shula' },
  { te: 'గండ', en: 'Ganda' },
  { te: 'వృద్ధి', en: 'Vriddhi' },
  { te: 'ధ్రువ', en: 'Dhruva' },
  { te: 'వ్యాఘాత', en: 'Vyaghata' },
  { te: 'హర్షణ', en: 'Harshana' },
  { te: 'వజ్ర', en: 'Vajra' },
  { te: 'సిద్ధి', en: 'Siddhi' },
  { te: 'వ్యతీపాత', en: 'Vyatipata' },
  { te: 'వరీయాన్', en: 'Variyan' },
  { te: 'పరిఘ', en: 'Parigha' },
  { te: 'శివ', en: 'Shiva' },
  { te: 'సిద్ధ', en: 'Siddha' },
  { te: 'సాధ్య', en: 'Sadhya' },
  { te: 'శుభ', en: 'Shubha' },
  { te: 'శుక్ల', en: 'Shukla' },
  { te: 'బ్రహ్మ', en: 'Brahma' },
  { te: 'ఇంద్ర', en: 'Indra' },
  { te: 'వైధృతి', en: 'Vaidhriti' },
];

const KARANAMS_MOVING: BilingualLabel[] = [
  { te: 'బవ', en: 'Bava' },
  { te: 'బాలవ', en: 'Balava' },
  { te: 'కౌలవ', en: 'Kaulava' },
  { te: 'తైతుల', en: 'Taitula' },
  { te: 'గరజి', en: 'Garaji' },
  { te: 'వణిజ', en: 'Vanija' },
  { te: 'విష్టి (భద్ర)', en: 'Vishti (Bhadra)' },
];

const RAHU_KALAM = [
  '4:30 PM – 6:00 PM',
  '7:30 AM – 9:00 AM',
  '3:00 PM – 4:30 PM',
  '12:00 PM – 1:30 PM',
  '1:30 PM – 3:00 PM',
  '10:30 AM – 12:00 PM',
  '9:00 AM – 10:30 AM',
];

const YAMAGANDAM = [
  '12:00 PM – 1:30 PM',
  '10:30 AM – 12:00 PM',
  '9:00 AM – 10:30 AM',
  '7:30 AM – 9:00 AM',
  '6:00 AM – 7:30 AM',
  '3:00 PM – 4:30 PM',
  '1:30 PM – 3:00 PM',
];

const GULIKA_KALAM = [
  '3:00 PM – 4:30 PM',
  '1:30 PM – 3:00 PM',
  '12:00 PM – 1:30 PM',
  '10:30 AM – 12:00 PM',
  '9:00 AM – 10:30 AM',
  '7:30 AM – 9:00 AM',
  '6:00 AM – 7:30 AM',
];

const WEEKDAY_TIPS: BilingualLabel[] = [
  { te: 'సూర్య భగవానునికి అర్ఘ్యం సమర్పించి ఆదిత్య హృదయం పఠించండి.', en: 'Offer Arghyam to Surya Bhagavan and recite Aditya Hridayam.' },
  { te: 'పరమశివునికి బిల్వ పత్రాలతో అర్చన మరియు పంచాక్షరీ జపం శుభప్రదం.', en: 'Offer Bilva leaves to Lord Shiva and chant Om Namah Shivaya.' },
  { te: 'శ్రీ ఆంజనేయ స్వామికి సింధూరం సమర్పించి హనుమాన్ చాలీసా పారాయణం చేయండి.', en: 'Offer sindoor to Sri Hanuman and recite Hanuman Chalisa.' },
  { te: 'శ్రీ మహాగణపతికి గరిక సమర్పించి సంకట నాశన గణేశ స్తోత్రం పఠించండి.', en: 'Offer Durva grass (Garika) to Lord Ganesha for obstacle-free progress.' },
  { te: 'దక్షిణామూర్తి లేదా గురు స్మరణ మరియు విష్ణు సహస్రనామం శ్రేష్ఠం.', en: 'Remember Guru / Dakshinamurthy and recite Vishnu Sahasranamam.' },
  { te: 'శ్రీ మహాలక్ష్మికి కుంకుమార్చన చేసి ఆవు నెయ్యి దీపం వెలిగించండి.', en: 'Perform Kumkumarchana to Goddess Lakshmi with a pure cow-ghee lamp.' },
  { te: 'శ్రీ వేంకటేశ్వర స్వామికి తులసి మాల మరియు గోవింద నామస్మరణ విశేష ఫలప్రదం.', en: 'Offer Tulasi leaves to Sri Venkateswara and chant Govinda Namalu.' },
];

function normalizeDeg(deg: number): number {
  const r = deg % 360;
  return r < 0 ? r + 360 : r;
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function getJulianDayAtSunriseIST(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const utHours = 0.5;

  let year = y;
  let month = m;
  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (year + 4716)) +
    Math.floor(30.6001 * (month + 1)) +
    d +
    utHours / 24 +
    B -
    1524.5
  );
}

function getSunMoonSiderealLongitudes(jd: number): { sun: number; moon: number } {
  const T = (jd - 2451545.0) / 36525.0;

  const L0 = normalizeDeg(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = normalizeDeg(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const C =
    (1.914602 - 0.004817 * T) * Math.sin(toRad(M)) +
    0.019993 * Math.sin(toRad(2 * M)) +
    0.000289 * Math.sin(toRad(3 * M));
  const sunTropical = normalizeDeg(L0 + C);

  const Lp = normalizeDeg(218.3164477 + 481267.88123421 * T);
  const D = normalizeDeg(297.8501921 + 445267.1114034 * T);
  const Ms = normalizeDeg(357.5291092 + 35999.0502909 * T);
  const Mm = normalizeDeg(134.9633964 + 477198.8675055 * T);
  const F = normalizeDeg(93.272095 + 483202.0175233 * T);

  const moonCorr =
    6.288774 * Math.sin(toRad(Mm)) +
    1.274027 * Math.sin(toRad(2 * D - Mm)) +
    0.658314 * Math.sin(toRad(2 * D)) +
    0.213618 * Math.sin(toRad(2 * Mm)) -
    0.185116 * Math.sin(toRad(Ms)) -
    0.114332 * Math.sin(toRad(2 * F)) +
    0.058793 * Math.sin(toRad(2 * D - 2 * Mm)) +
    0.057066 * Math.sin(toRad(2 * D - Ms - Mm)) +
    0.053322 * Math.sin(toRad(2 * D + Mm));

  const moonTropical = normalizeDeg(Lp + moonCorr);
  const ayanamsa = 23.853055 + 1.396971 * T;

  return {
    sun: normalizeDeg(sunTropical - ayanamsa),
    moon: normalizeDeg(moonTropical - ayanamsa),
  };
}

export function calculatePanchangam(dateInput: Date = new Date()): PanchangamDay {
  const safe = Number.isNaN(dateInput?.getTime()) ? new Date() : dateInput;
  const date = new Date(safe.getFullYear(), safe.getMonth(), safe.getDate());
  const dayOfWeek = date.getDay();
  const jd = getJulianDayAtSunriseIST(date);
  const { sun, moon } = getSunMoonSiderealLongitudes(jd);

  const elongation = normalizeDeg(moon - sun);
  const tithiIndex = Math.floor(elongation / 12);
  const tithiNumber = tithiIndex + 1;
  const isShukla = tithiNumber <= 15;

  const paksha: BilingualLabel = isShukla
    ? { te: 'శుక్ల పక్షం', en: 'Shukla Paksha' }
    : { te: 'కృష్ణ పక్షం', en: 'Krishna Paksha' };

  let tithi: BilingualLabel;
  if (tithiNumber === 15) {
    tithi = { te: 'పౌర్ణమి', en: 'Purnima (Full Moon)' };
  } else if (tithiNumber === 30) {
    tithi = { te: 'అమావాస్య', en: 'Amavasya (New Moon)' };
  } else {
    const pos = isShukla ? tithiNumber - 1 : tithiNumber - 16;
    tithi = TITHIS_15[Math.max(0, Math.min(13, pos))];
  }

  const nakIndex = Math.floor(moon / (360 / 27)) % 27;
  const nakshatram = NAKSHATRAS[nakIndex];

  const yogaIndex = Math.floor(normalizeDeg(sun + moon) / (360 / 27)) % 27;
  const yogam = YOGAMS[yogaIndex];

  const karanaHalf = Math.floor(elongation / 6);
  let karanam: BilingualLabel;
  if (karanaHalf === 0) karanam = { te: 'కింస్తుఘ్న', en: 'Kimstughna' };
  else if (karanaHalf === 57) karanam = { te: 'శకుని', en: 'Shakuni' };
  else if (karanaHalf === 58) karanam = { te: 'చతుష్పాద', en: 'Chatushpada' };
  else if (karanaHalf === 59) karanam = { te: 'నాగవ', en: 'Nagava' };
  else karanam = KARANAMS_MOVING[(karanaHalf - 1) % 7];

  let specialObservance: BilingualLabel | undefined;
  if (tithiNumber === 11 || tithiNumber === 26) {
    specialObservance = {
      te: 'పవిత్ర ఏకాదశి వ్రతం • ఉపవాసం & విష్ణు ఆరాధన',
      en: 'Sacred Ekadashi Vratam • Fasting & Vishnu Archana',
    };
  } else if (tithiNumber === 13 || tithiNumber === 28) {
    specialObservance = {
      te: 'ప్రదోష వ్రతం • సాయంత్రం శివ అభిషేకం',
      en: 'Pradosham • Evening Shiva Abhishekam',
    };
  } else if (tithiNumber === 15) {
    specialObservance = {
      te: 'పౌర్ణమి • శ్రీ సత్యనారాయణ స్వామి వ్రతం శుభదినం',
      en: 'Purnima • Auspicious for Satyanarayana Swamy Vratham',
    };
  } else if (tithiNumber === 30) {
    specialObservance = {
      te: 'అమావాస్య • పితృ తర్పణం & దీపదానం',
      en: 'Amavasya • Pitru Tarpanam & Deepa Danam',
    };
  } else if (tithiNumber === 19) {
    specialObservance = {
      te: 'సంకష్టహర చతుర్థి • వినాయక ఆరాధన',
      en: 'Sankashti Chaturthi • Lord Ganesha Worship',
    };
  }

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');

  return {
    dateISO: `${yyyy}-${mm}-${dd}`,
    varam: VARAMS[dayOfWeek],
    paksha,
    tithi,
    tithiNumber,
    nakshatram,
    yogam,
    karanam,
    sunrise: '6:18 AM',
    sunset: '6:08 PM',
    brahmaMuhurtham: '4:42 AM – 5:30 AM',
    abhijitMuhurtham: '11:48 AM – 12:36 PM',
    rahuKalam: RAHU_KALAM[dayOfWeek],
    yamagandam: YAMAGANDAM[dayOfWeek],
    gulikaKalam: GULIKA_KALAM[dayOfWeek],
    specialObservance,
    auspiciousTip: WEEKDAY_TIPS[dayOfWeek],
  };
}

export const UPCOMING_FESTIVALS: FestivalDate[] = [
  {
    dateISO: '2027-01-14',
    nameTe: 'భోగి పండుగ',
    nameEn: 'Bhogi Festival',
    highlightTe: 'భోగి మంటలు & నువ్వుల నైవేద్యం',
    highlightEn: 'Bhogi bonfire & traditional sesame sweets',
    relatedGuideSlug: 'festival-naivedyam-prasadam-guide',
  },
  {
    dateISO: '2027-01-15',
    nameTe: 'మకర సంక్రాంతి',
    nameEn: 'Makara Sankranti',
    highlightTe: 'బెల్లం అరిసెలు, సకినాలు, పొంగలి నైవేద్యం',
    highlightEn: 'Bellam Ariselu, Sakinalu & Pongali offering',
    relatedGuideSlug: 'festival-naivedyam-prasadam-guide',
  },
  {
    dateISO: '2027-02-11',
    nameTe: 'వసంత పంచమి (శ్రీ పంచమి)',
    nameEn: 'Vasant Panchami',
    highlightTe: 'సరస్వతీ దేవి అర్చన & అక్షరాభ్యాసం',
    highlightEn: 'Goddess Saraswati Pooja & Aksharabhyasam',
    relatedGuideSlug: 'nitya-deeparadhana-daily-pooja',
  },
  {
    dateISO: '2027-03-06',
    nameTe: 'మహా శివరాత్రి',
    nameEn: 'Maha Shivaratri',
    highlightTe: 'జాగరణ, లింగోద్భవ అభిషేకం & బిల్వ అర్చన',
    highlightEn: 'Night vigil, Lingodbhava Abhishekam & Bilva offering',
    relatedGuideSlug: 'nitya-deeparadhana-daily-pooja',
  },
  {
    dateISO: '2027-04-07',
    nameTe: 'ఉగాది (తెలుగు నూతన సంవత్సరం)',
    nameEn: 'Ugadi (Telugu New Year)',
    highlightTe: 'ఉగాది పచ్చడి, బొబ్బట్లు & పంచాంగ శ్రవణం',
    highlightEn: 'Ugadi Pachadi, Bobbatlu & Panchanga Shravanam',
    relatedGuideSlug: 'festival-naivedyam-prasadam-guide',
  },
  {
    dateISO: '2027-04-15',
    nameTe: 'శ్రీరామ నవమి',
    nameEn: 'Sri Rama Navami',
    highlightTe: 'సీతారామ కళ్యాణం, పానకం & వడపప్పు',
    highlightEn: 'Sitarama Kalyanam, Panakam & Vadapappu',
    relatedGuideSlug: 'satyanarayana-swamy-vratham-guide',
  },
];
