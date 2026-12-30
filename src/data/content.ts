import type { CategorySlug, DeityTag, OccasionTag } from './products';

export interface CategoryInfo {
  slug: CategorySlug;
  nameTe: string;
  nameEn: string;
  subtitleTe: string;
  subtitleEn: string;
  icon: string;
  itemCount: number;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'daily-pooja',
    nameTe: 'నిత్య పూజ సామగ్రి',
    nameEn: 'Daily Pooja Samagri',
    subtitleTe: 'పసుపు, కుంకుమ, వత్తులు, ఆవు నెయ్యి',
    subtitleEn: 'Pasupu, Kumkum, Vattulu, Cow Ghee',
    icon: 'flame',
    itemCount: 8,
  },
  {
    slug: 'brass-utensils',
    nameTe: 'ఇత్తడి దీపాలు & పాత్రలు',
    nameEn: 'Brass Diyas & Copperware',
    subtitleTe: 'కామాక్షి దీపం, రాగి పంచపాత్ర, కలశం',
    subtitleEn: 'Kamakshi Deepam, Panchapatra, Kalash',
    icon: 'lamp',
    itemCount: 5,
  },
  {
    slug: 'devotional-idols',
    nameTe: 'ఆలయ దైవ విగ్రహాలు',
    nameEn: 'Temple-Grade Idols',
    subtitleTe: 'వినాయకుడు, బాలాజీ, శివ పరివార్',
    subtitleEn: 'Ganesha, Balaji, Shiva Parivar',
    icon: 'sparkles',
    itemCount: 4,
  },
  {
    slug: 'photo-frames',
    nameTe: 'దేవుని ఫోటో ఫ్రేమ్స్',
    nameEn: 'Deity Photo Frames',
    subtitleTe: 'శ్రీనివాస కళ్యాణం, అష్టలక్ష్మి',
    subtitleEn: 'Srinivasa Kalyanam, Ashtalakshmi',
    icon: 'frame',
    itemCount: 2,
  },
  {
    slug: 'fragrances-dhoop',
    nameTe: 'ధూపం & అగరబత్తి',
    nameEn: 'Pure Dhoop & Agarbatti',
    subtitleTe: 'దశాంగం, సాంబ్రాణి కప్పులు',
    subtitleEn: 'Dasangam, Charcoal-Free Sambrani',
    icon: 'wind',
    itemCount: 2,
  },
  {
    slug: 'vratham-kits',
    nameTe: 'వ్రత కిట్లు & తాంబూలం',
    nameEn: 'Vratham Kits & Return Gifts',
    subtitleTe: 'సత్యనారాయణ వ్రతం, గృహప్రవేశం',
    subtitleEn: 'Satyanarayana Vratham, Tambulam',
    icon: 'gift',
    itemCount: 3,
  },
];

export interface DeityInfo {
  tag: DeityTag;
  nameTe: string;
  nameEn: string;
  mantra: string;
  accent: string;
}

export const DEITIES: DeityInfo[] = [
  { tag: 'shiva', nameTe: 'పరమశివుడు', nameEn: 'Lord Shiva', mantra: 'ॐ नमः शिवाय', accent: '#4A5568' },
  { tag: 'venkateswara', nameTe: 'వేంకటేశ్వరుడు', nameEn: 'Sri Venkateswara', mantra: 'ॐ नमो वेङ्कटेशाय', accent: '#B8862D' },
  { tag: 'lakshmi', nameTe: 'లక్ష్మీదేవి', nameEn: 'Goddess Lakshmi', mantra: 'ॐ श्रीं महालक्ष्म्यै', accent: '#9B2226' },
  { tag: 'ganesha', nameTe: 'మహాగణపతి', nameEn: 'Lord Ganesha', mantra: 'ॐ गं गणपतये', accent: '#D4911E' },
  { tag: 'hanuman', nameTe: 'ఆంజనేయుడు', nameEn: 'Sri Hanuman', mantra: 'ॐ हनुमते नमः', accent: '#B45309' },
  { tag: 'durga', nameTe: 'దుర్గామాత', nameEn: 'Devi Durga', mantra: 'ॐ दुं दुर्गायै', accent: '#6E1818' },
];

export interface PoojaBundle {
  id: string;
  occasion: OccasionTag;
  titleTe: string;
  titleEn: string;
  subtitleTe: string;
  subtitleEn: string;
  itemCount: number;
  checklistTe: string[];
  checklistEn: string[];
  productIds: string[];
}

export const POOJA_BUNDLES: PoojaBundle[] = [
  {
    id: 'bundle-gruhapravesham',
    occasion: 'gruhapravesham',
    titleTe: 'గృహప్రవేశం & వాస్తు పూజ',
    titleEn: 'Gruhapravesham & Vastu Pooja',
    subtitleTe: 'కొత్త ఇంటి శాంతి & శుభారంభ కిట్',
    subtitleEn: 'Auspicious New Home Sanctification Kit',
    itemCount: 36,
    checklistTe: [
      'గృహప్రవేశం & గణపతి హోమ సంపూర్ణ కిట్ (36 వస్తువులు)',
      'శుద్ధ దేశీ ఆవు నెయ్యి (దీపారాధన & హోమం)',
      'పురాతన ఇత్తడి అష్టలక్ష్మి కలశం (చెంబు)',
      'పవిత్ర గంగాజలం (హరిద్వార్)',
    ],
    checklistEn: [
      'Complete Gruhapravesham & Ganapathi Homam Kit (36 Items)',
      'Pure Desi Cow Ghee for Deepam & Homam',
      'Antique Brass Ashtalakshmi Kalash (Lota)',
      'Pure Sacred Gangajal (Haridwar Sourced)',
    ],
    productIds: ['sdt-023', 'sdt-005', 'sdt-011', 'sdt-008'],
  },
  {
    id: 'bundle-ganapathi-homam',
    occasion: 'ganapathi-homam',
    titleTe: 'గణపతి హోమం',
    titleEn: 'Ganapathi Homam',
    subtitleTe: 'విఘ్న నివారణ & శుభకార్య హోమ సామగ్రి',
    subtitleEn: 'Obstacle-Removal Vedic Homam Essentials',
    itemCount: 24,
    checklistTe: [
      'పురాతన ఇత్తడి సిద్ధి వినాయక విగ్రహం',
      'శుద్ధ దేశీ ఆవు నెయ్యి (దీపారాధన & హోమం)',
      'శుద్ధ పూజా పసుపు & శుద్ధ కుంకుమ',
      'శుద్ధ భీమ్సేని పచ్చ కర్పూరం',
    ],
    checklistEn: [
      'Antique Brass Siddhi Vinayaka Idol',
      'Pure Desi Cow Ghee for Deepam & Homam',
      'Pure Pooja Pasupu & Sacred Kumkum',
      'Pure Bhimseni Pachha Karpooram',
    ],
    productIds: ['sdt-014', 'sdt-005', 'sdt-001', 'sdt-002', 'sdt-004'],
  },
  {
    id: 'bundle-satyanarayana',
    occasion: 'satyanarayana-vratham',
    titleTe: 'శ్రీ సత్యనారాయణ వ్రతం',
    titleEn: 'Satyanarayana Swamy Vratham',
    subtitleTe: 'పౌర్ణమి & శుభదిన వ్రత సంపూర్ణ పెట్టె',
    subtitleEn: 'Purnima & Auspicious Family Vratham Box',
    itemCount: 28,
    checklistTe: [
      'సంపూర్ణ సత్యనారాయణ స్వామి వ్రత కిట్ (28 వస్తువులు)',
      'శుద్ధ రాగి పంచపాత్ర & ఉద్ధరణి సెట్టు',
      'చేతితో చేసిన గట్టి పత్తి వత్తులు',
      'సంప్రదాయ దశాంగం ధూపం పొడి & కోన్లు',
    ],
    checklistEn: [
      'Complete Satyanarayana Swamy Vratham Kit (28 Items)',
      'Pure Copper Panchapatra & Udharini Set',
      'Hand-Rolled Gatti Vattulu (Cotton Wicks)',
      'Traditional Dasangam Dhoop Powder & Cones',
    ],
    productIds: ['sdt-022', 'sdt-010', 'sdt-003', 'sdt-020'],
  },
  {
    id: 'bundle-varalakshmi',
    occasion: 'varalakshmi-vratham',
    titleTe: 'వరలక్ష్మీ వ్రతం',
    titleEn: 'Varalakshmi Vratham',
    subtitleTe: 'అమ్మవారి కలశం, దీపం & వాయనం సెట్లు',
    subtitleEn: 'Devi Kalash, Kamakshi Deepam & Vayanam',
    itemCount: 18,
    checklistTe: [
      'పురాతన ఇత్తడి అష్టలక్ష్మి కలశం (చెంబు)',
      'సంప్రదాయ ఇత్తడి కామాక్షి దీపం',
      'వరలక్ష్మీ వ్రతం & తాంబూలం గిఫ్ట్ సెట్టు',
      'శుద్ధ పూజా పసుపు & శుద్ధ కుంకుమ',
    ],
    checklistEn: [
      'Antique Brass Ashtalakshmi Kalash (Lota)',
      'Traditional Brass Kamakshi Amman Deepam',
      'Varalakshmi Vratham & Tambulam Return Gift Set',
      'Pure Pooja Pasupu & Sacred Kumkum',
    ],
    productIds: ['sdt-011', 'sdt-009', 'sdt-024', 'sdt-001', 'sdt-002'],
  },
];

export interface DevotionalReel {
  id: string;
  titleTe: string;
  titleEn: string;
  duration: string;
  views: string;
  captionTe: string;
  captionEn: string;
  productId: string;
}

export const DEVOTIONAL_REELS: DevotionalReel[] = [
  {
    id: 'reel-1',
    titleTe: 'కామాక్షి దీపారాధన విశిష్టత',
    titleEn: 'Lighting the Kamakshi Deepam',
    duration: '0:48',
    views: '42.8K',
    captionTe: 'ఇంటి ఇంట ఐశ్వర్యాన్నిచ్చే కామాక్షి దీపం పూజా విధానం',
    captionEn: 'Traditional Agama steps to prepare & light your brass Kamakshi Deepam',
    productId: 'sdt-009',
  },
  {
    id: 'reel-2',
    titleTe: 'పచ్చ కర్పూరం vs సాధారణ కర్పూరం',
    titleEn: 'Pure Bhimseni vs Synthetic Camphor',
    duration: '0:55',
    views: '68.1K',
    captionTe: 'మసి లేని స్వచ్ఛమైన భీమ్సేని కర్పూరాన్ని ఎలా గుర్తించాలి?',
    captionEn: 'How to test 100% pine-derived Bhimseni Pachha Karpooram at home',
    productId: 'sdt-004',
  },
  {
    id: 'reel-3',
    titleTe: 'కలశ స్థాపన శాస్త్రీయ విధానం',
    titleEn: 'Ashtalakshmi Kalasha Sthapana',
    duration: '1:12',
    views: '31.4K',
    captionTe: 'మామిడి ఆకులు, కొబ్బరికాయతో కలశం అమర్చే సరైన పద్ధతి',
    captionEn: 'Step-by-step Kalasha arrangement with mango leaves & turmeric coconut',
    productId: 'sdt-011',
  },
  {
    id: 'reel-4',
    titleTe: 'సత్యనారాయణ వ్రత కిట్ అన్‌బాక్సింగ్',
    titleEn: 'Inside the 28-Item Vratham Box',
    duration: '1:05',
    views: '27.9K',
    captionTe: 'పురోహితులు సూచించిన 28 శుద్ధ పూజా ద్రవ్యాల ప్యాకింగ్',
    captionEn: 'Vedic scholar-curated 28-item Satyanarayana Vratham box walkthrough',
    productId: 'sdt-022',
  },
];

export const TRENDING_SEARCHES = [
  { query: 'Kamakshi Deepam', te: 'కామాక్షి దీపం', en: 'Kamakshi Deepam' },
  { query: 'Pachha Karpooram', te: 'పచ్చ కర్పూరం', en: 'Pure Camphor' },
  { query: 'Panchapatra', te: 'రాగి పంచపాత్ర', en: 'Copper Panchapatra' },
  { query: 'Satyanarayana', te: 'సత్యనారాయణ వ్రతం', en: 'Vratham Kit' },
  { query: 'Pasupu', te: 'శుద్ధ పసుపు', en: 'Pure Pasupu' },
  { query: 'Ashtalakshmi', te: 'అష్టలక్ష్మి కలశం', en: 'Ashtalakshmi Kalash' },
];

export const DEVOTEE_REVIEWS = [
  {
    id: 'rev-1',
    nameTe: 'శ్రీమతి లక్ష్మీ నరసమ్మ',
    nameEn: 'Smt. Lakshmi Narasamma',
    cityTe: 'విజయవాడ',
    cityEn: 'Vijayawada',
    rating: 5,
    quoteTe:
      'కామాక్షి దీపం బరువు మరియు నగిషీ అచ్చం తిరుపతి ఆలయ శిల్పంలా ఉంది. ప్యాకింగ్ కూడా ఎంతో భక్తిశ్రద్ధలతో చేశారు.',
    quoteEn:
      'The weight and carving of the Brass Kamakshi Deepam feel truly temple-grade. Even the packaging arrived with utmost care and purity.',
  },
  {
    id: 'rev-2',
    nameTe: 'శ్రీ వేంకట సుబ్రహ్మణ్య శాస్త్రి',
    nameEn: 'Sri Venkata Subrahmanya Sastry',
    cityTe: 'హైదరాబాద్',
    cityEn: 'Hyderabad',
    rating: 5,
    quoteTe:
      'మా గృహప్రవేశానికి SDT సంపూర్ణ కిట్ తీసుకున్నాము. ఒక్క వస్తువు కూడా తక్కువ కాకుండా చాలా శుద్ధంగా ఉంది.',
    quoteEn:
      'Ordered the 36-item Gruhapravesham kit. Every single samagri item was neatly labeled, fresh, and 100% shuddha for our purohit.',
  },
  {
    id: 'rev-3',
    nameTe: 'శ్రీమతి పద్మావతి',
    nameEn: 'Smt. Padmavathi R.',
    cityTe: 'తిరుపతి',
    cityEn: 'Tirupati',
    rating: 5,
    quoteTe:
      'పచ్చ కర్పూరం, దశాంగం ధూపం సువాసన ఇంటిని గుడిలా మార్చేసింది. మా అమ్మానాన్నలకు తెలుగులో చదవడం చాలా సులభంగా ఉంది.',
    quoteEn:
      'The Bhimseni camphor and Dasangam fill our home with authentic temple fragrance. My parents love reading the large Telugu labels.',
  },
];

export const MEGA_MENU_GROUPS = [
  {
    id: 'daily-pooja',
    labelTe: 'నిత్య పూజ',
    labelEn: 'Daily Pooja',
    href: '/collections?category=daily-pooja',
    links: [
      { labelTe: 'గట్టి పత్తి వత్తులు', labelEn: 'Gatti Vattulu (Wicks)', href: '/products/gatti-vattulu-handrolled-cotton-wicks' },
      { labelTe: 'శుద్ధ దేశీ ఆవు నెయ్యి', labelEn: 'Pure Cow Ghee & Oils', href: '/products/pure-desi-cow-ghee-pooja' },
      { labelTe: 'పసుపు & కుంకుమ', labelEn: 'Pasupu & Kumkum', href: '/products/pure-pasupu-turmeric-powder' },
      { labelTe: 'పంచగవ్య దీపాలు', labelEn: 'Panchagavya Deepam', href: '/products/panchagavya-eco-deepam-pack' },
      { labelTe: 'భీమ్సేని పచ్చ కర్పూరం', labelEn: 'Pachha Karpooram', href: '/products/bhimseni-pachha-karpooram' },
    ],
  },
  {
    id: 'occasions',
    labelTe: 'శుభకార్యాలు',
    labelEn: 'Occasions',
    href: '/collections?category=vratham-kits',
    links: [
      { labelTe: 'నిత్య పూజ సామగ్రి', labelEn: 'Nitya Pooja', href: '/collections?occasion=nitya-pooja' },
      { labelTe: 'గృహప్రవేశం', labelEn: 'Gruhapravesham', href: '/collections?occasion=gruhapravesham' },
      { labelTe: 'గణపతి హోమం', labelEn: 'Ganapathi Homam', href: '/collections?occasion=ganapathi-homam' },
      { labelTe: 'సత్యనారాయణ వ్రతం', labelEn: 'Satyanarayana Vratham', href: '/collections?occasion=satyanarayana-vratham' },
      { labelTe: 'వరలక్ష్మీ వ్రతం', labelEn: 'Varalakshmi Vratham', href: '/collections?occasion=varalakshmi-vratham' },
    ],
  },
  {
    id: 'brass',
    labelTe: 'ఇత్తడి & రాగి',
    labelEn: 'Brass & Copper',
    href: '/collections?category=brass-utensils',
    links: [
      { labelTe: 'కామాక్షి దీపం', labelEn: 'Brass Kamakshi Deepam', href: '/products/brass-kamakshi-deepam' },
      { labelTe: 'రాగి పంచపాత్ర సెట్టు', labelEn: 'Copper Panchapatra', href: '/products/pure-copper-panchapatra-udharini' },
      { labelTe: 'అష్టలక్ష్మి కలశం', labelEn: 'Ashtalakshmi Kalash', href: '/products/brass-ashtalakshmi-kalash-lota' },
      { labelTe: 'నక్షి పూజా పళ్లెం', labelEn: 'Nakshi Pooja Thali', href: '/products/brass-nakshi-pooja-thali' },
      { labelTe: 'గరుడ ఆలయ గంట', labelEn: 'Garuda Temple Bell', href: '/products/brass-garuda-temple-bell' },
    ],
  },
  {
    id: 'idols',
    labelTe: 'విగ్రహాలు & ఫ్రేమ్స్',
    labelEn: 'Idols & Frames',
    href: '/collections?category=devotional-idols',
    links: [
      { labelTe: 'సిద్ధి వినాయక విగ్రహం', labelEn: 'Siddhi Vinayaka Idol', href: '/products/antique-brass-siddhi-vinayaka-idol' },
      { labelTe: 'శ్రీ వేంకటేశ్వర విగ్రహం', labelEn: 'Tirupati Balaji Idol', href: '/products/brass-sri-venkateswara-swamy-idol' },
      { labelTe: 'శివ పరివార్ విగ్రహం', labelEn: 'Shiva Parivar Idol', href: '/products/antique-brass-shiva-parivar-idol' },
      { labelTe: 'శ్రీనివాస కళ్యాణం ఫ్రేమ్', labelEn: 'Srinivasa Kalyanam Frame', href: '/products/srinivasa-kalyanam-gold-foil-frame' },
      { labelTe: 'తాంబూలం గిఫ్ట్ సెట్లు', labelEn: 'Return Gifts & Tambulam', href: '/collections?occasion=return-gifts' },
    ],
  },
];
