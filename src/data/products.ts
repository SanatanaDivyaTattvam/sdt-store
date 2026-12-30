/**
 * SDT Store — సనాతన దివ్య తత్త్వం (Sanatana Divya Tattvam)
 * Complete Bilingual (Telugu + English) Devotional Product Catalog
 *
 * Supports 3 language modes:
 * - 'mixed' (Default): Telugu primary + English companion label
 * - 'te'    (Dedicated Telugu)
 * - 'en'    (Dedicated English)
 */

export type LanguageMode = 'mixed' | 'te' | 'en';

export type CategorySlug =
  | 'daily-pooja'
  | 'brass-utensils'
  | 'devotional-idols'
  | 'photo-frames'
  | 'fragrances-dhoop'
  | 'vratham-kits';

export type DeityTag =
  | 'all'
  | 'shiva'
  | 'venkateswara'
  | 'lakshmi'
  | 'ganesha'
  | 'hanuman'
  | 'durga';

export type OccasionTag =
  | 'nitya-pooja'
  | 'gruhapravesham'
  | 'ganapathi-homam'
  | 'satyanarayana-vratham'
  | 'varalakshmi-vratham'
  | 'ekadashi'
  | 'return-gifts';

export interface ProductVariant {
  id: string;
  labelTe: string;
  labelEn: string;
  price: number;
  salePrice?: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  nameTe: string;
  nameEn: string;
  descTe: string;
  descEn: string;
  poojaVidhiTe: string;
  poojaVidhiEn: string;
  category: CategorySlug;
  deities: DeityTag[];
  occasions: OccasionTag[];
  price: number;
  salePrice?: number;
  inStock: boolean;
  isBestseller?: boolean;
  isShuddhaCertified: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  variants: ProductVariant[];
  searchKeywords: string[];
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  minOrderINR: number;
  labelTe: string;
  labelEn: string;
}

export const FREE_SHIPPING_THRESHOLD_INR = 499;
export const FREE_SACRED_COIN_THRESHOLD_INR = 1000;

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'SDT10',
    discountPercent: 10,
    minOrderINR: 499,
    labelTe: '10% తగ్గింపు (₹499+ ఆర్డర్లకు)',
    labelEn: '10% OFF on orders ₹499+',
  },
  {
    code: 'SHUBH5',
    discountPercent: 5,
    minOrderINR: 199,
    labelTe: '5% శుభ స్వాగత తగ్గింపు',
    labelEn: '5% OFF Welcome Blessing',
  },
  {
    code: 'WELCOME5',
    discountPercent: 5,
    minOrderINR: 199,
    labelTe: '5% స్వాగత తగ్గింపు',
    labelEn: '5% OFF Welcome Offer',
  },
];

export function getLocalizedText(
  te: string,
  en: string,
  mode: LanguageMode = 'mixed',
  separator = ' • '
): string {
  if (mode === 'te') return te;
  if (mode === 'en') return en;
  return `${te}${separator}${en}`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'sdt-001',
    slug: 'pure-pasupu-turmeric-powder',
    sku: 'SDT-DP-001',
    nameTe: 'శుద్ధ పూజా పసుపు',
    nameEn: 'Pure Pooja Pasupu (Turmeric Powder)',
    descTe:
      'రసాయనాలు లేని 100% సహజమైన, సువాసనభరితమైన పూజా పసుపు. నిత్య అర్చన, గౌరీ పూజ మరియు శుభకార్యాలకు శ్రేష్ఠమైనది.',
    descEn:
      '100% natural, chemical-free aromatic turmeric powder crafted strictly for daily archana, Gowri pooja, and auspicious rituals.',
    poojaVidhiTe:
      'ప్రతి పూజ ప్రారంభంలో కొద్దిగా పసుపుతో గణపతిని చేసి, దానిపై కుంకుమ బొట్టు పెట్టి "శుక్లాంబరధరం విష్ణుం" పఠిస్తూ ఆరాధించండి.',
    poojaVidhiEn:
      'At the start of any pooja, shape a small Pasupu Ganapathi with damp turmeric, apply kumkum, and offer prayers before invoking other deities.',
    category: 'daily-pooja',
    deities: ['all', 'ganesha', 'lakshmi', 'durga'],
    occasions: ['nitya-pooja', 'varalakshmi-vratham', 'satyanarayana-vratham', 'gruhapravesham'],
    price: 90,
    salePrice: 65,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 214,
    image: '/images/products/pure-pasupu.jpg',
    variants: [
      { id: 'v1', labelTe: '100 గ్రా.', labelEn: '100g', price: 90, salePrice: 65, inStock: true },
      { id: 'v2', labelTe: '250 గ్రా.', labelEn: '250g', price: 195, salePrice: 149, inStock: true },
      { id: 'v3', labelTe: '500 గ్రా.', labelEn: '500g', price: 360, salePrice: 279, inStock: true },
    ],
    searchKeywords: ['pasupu', 'turmeric', 'haldi', 'పసుపు', 'daily pooja', 'nitya pooja'],
  },
  {
    id: 'sdt-002',
    slug: 'sacred-saffron-kumkum-powder',
    sku: 'SDT-DP-002',
    nameTe: 'శుద్ధ కుంకుమ (పసుపు ఆధారిత)',
    nameEn: 'Pure Turmeric-Based Sacred Kumkum',
    descTe:
      'సహజ పసుపు మరియు నిమ్మరసంతో సంప్రదాయ పద్ధతిలో తయారు చేసిన చర్మ-స్నేహపూర్వక ఎర్రని కుంకుమ. దేవీ అర్చనకు, తిలక ధారణకు శ్రేష్ఠం.',
    descEn:
      'Traditionally prepared skin-safe crimson kumkum made from pure turmeric and lime juice. Ideal for Devi archana and daily tilak.',
    poojaVidhiTe:
      'లలితా సహస్రనామ పారాయణం చేస్తూ ఉంగరపు వేలితో అమ్మవారి పాదాల వద్ద కుంకుమార్చన చేసి, ఆ ప్రసాదాన్ని భ్రూమధ్యంలో ధరించండి.',
    poojaVidhiEn:
      'Offer kumkum at the feet of the Goddess using the ring finger while chanting Lalita Sahasranamam, then apply the consecrated kumkum between the eyebrows.',
    category: 'daily-pooja',
    deities: ['all', 'lakshmi', 'durga', 'ganesha'],
    occasions: ['nitya-pooja', 'varalakshmi-vratham', 'satyanarayana-vratham', 'return-gifts'],
    price: 95,
    salePrice: 70,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 198,
    image: '/images/products/sacred-kumkum.jpg',
    variants: [
      { id: 'v1', labelTe: '100 గ్రా.', labelEn: '100g', price: 95, salePrice: 70, inStock: true },
      { id: 'v2', labelTe: '250 గ్రా.', labelEn: '250g', price: 210, salePrice: 159, inStock: true },
    ],
    searchKeywords: ['kumkum', 'sindoor', 'tilak', 'కుంకుమ', 'archana'],
  },
  {
    id: 'sdt-003',
    slug: 'gatti-vattulu-handrolled-cotton-wicks',
    sku: 'SDT-DP-003',
    nameTe: 'చేతితో చేసిన గట్టి పత్తి వత్తులు',
    nameEn: 'Hand-Rolled Gatti Vattulu (Cotton Wicks)',
    descTe:
      'స్వచ్ఛమైన పత్తితో చేతితో చుట్టిన గట్టి వత్తులు. నూనె లేదా నెయ్యిలో ఎక్కువ సేపు స్థిరంగా, పొగ లేకుండా వెలుగుతాయి.',
    descEn:
      'Hand-rolled pure unbleached cotton wicks designed to hold oil or ghee steadily for a bright, long-lasting, low-smoke flame.',
    poojaVidhiTe:
      'శాస్త్ర ప్రకారం దీపారాధనలో ఎల్లప్పుడూ రెండు వత్తులను కలిపి ఒకటిగా వేసి వెలిగించడం శుభప్రదం. ఒంటి వత్తిని పూజలో వాడరాదు.',
    poojaVidhiEn:
      'Per traditional Agama practice, twist two cotton wicks together as a single paired wick for daily deeparadhana rather than lighting a single solitary wick.',
    category: 'daily-pooja',
    deities: ['all', 'shiva', 'venkateswara', 'lakshmi'],
    occasions: ['nitya-pooja', 'ekadashi', 'varalakshmi-vratham'],
    price: 75,
    salePrice: 55,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 162,
    image: '/images/products/gatti-vattulu.jpg',
    variants: [
      { id: 'v1', labelTe: '100 వత్తులు', labelEn: 'Pack of 100', price: 75, salePrice: 55, inStock: true },
      { id: 'v2', labelTe: '365 వత్తులు', labelEn: 'Pack of 365', price: 220, salePrice: 169, inStock: true },
    ],
    searchKeywords: ['vattulu', 'gatti vattulu', 'cotton wicks', 'diya wick', 'వత్తులు'],
  },
  {
    id: 'sdt-004',
    slug: 'bhimseni-pachha-karpooram',
    sku: 'SDT-DP-004',
    nameTe: 'శుద్ధ భీమ్సేని పచ్చ కర్పూరం',
    nameEn: 'Pure Bhimseni Pachha Karpooram (Camphor)',
    descTe:
      '100% సహజ పైన్ వృక్ష సారంతో కూడిన పచ్చ కర్పూరం. మసి లేకుండా పూర్తిగా కరిగిపోయి, పూజ గదిలో పవిత్ర ఆలయ సువాసనను వ్యాపింపజేస్తుంది.',
    descEn:
      '100% natural pine-derived Bhimseni camphor crystals that burn cleanly without black soot, filling your home mandir with authentic temple aroma.',
    poojaVidhiTe:
      'హారతి ఇచ్చేటప్పుడు గంట వాయిస్తూ పచ్చ కర్పూరం వెలిగించి, తీర్థ జలంలో చిటికెడు కలిపితే దైవ సాన్నిధ్యం కలుగుతుంది.',
    poojaVidhiEn:
      'Burn Bhimseni camphor during Mangala Harathi while ringing the temple bell; a tiny pinch may also be added to sacred abhishekam water.',
    category: 'daily-pooja',
    deities: ['all', 'shiva', 'venkateswara', 'hanuman'],
    occasions: ['nitya-pooja', 'ekadashi', 'satyanarayana-vratham', 'gruhapravesham'],
    price: 299,
    salePrice: 229,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 287,
    image: '/images/products/pachha-karpooram.jpg',
    variants: [
      { id: 'v1', labelTe: '50 గ్రా. జార్', labelEn: '50g Jar', price: 299, salePrice: 229, inStock: true },
      { id: 'v2', labelTe: '100 గ్రా. జార్', labelEn: '100g Jar', price: 549, salePrice: 419, inStock: true },
    ],
    searchKeywords: ['karpooram', 'pachha karpooram', 'bhimseni', 'camphor', 'కర్పూరం'],
  },
  {
    id: 'sdt-005',
    slug: 'pure-desi-cow-ghee-pooja',
    sku: 'SDT-DP-005',
    nameTe: 'శుద్ధ దేశీ ఆవు నెయ్యి (దీపారాధన & హోమం)',
    nameEn: 'Pure Desi Cow Ghee for Deepam & Homam',
    descTe:
      'దీపారాధన మరియు యజ్ఞ హోమాల కోసం ప్రత్యేకంగా సిద్ధం చేసిన స్వచ్ఛమైన ఆవు నెయ్యి. సాత్విక శక్తిని, ప్రశాంతమైన జ్యోతిని ఇస్తుంది.',
    descEn:
      'Pure cow ghee dedicated to daily deeparadhana and homam ahutis, producing a serene golden flame and sattvic ambience.',
    poojaVidhiTe:
      'బ్రహ్మ ముహూర్తంలో మరియు సాయంత్రం సంధ్యా సమయంలో ఆవు నెయ్యితో దీపం వెలిగిస్తే గృహంలో లక్ష్మీ కటాక్షం సిద్ధిస్తుంది.',
    poojaVidhiEn:
      'Light an evening or Brahma Muhurta lamp with pure cow ghee facing East or North to invite peace and auspiciousness into the home.',
    category: 'daily-pooja',
    deities: ['all', 'lakshmi', 'venkateswara', 'shiva'],
    occasions: ['nitya-pooja', 'ganapathi-homam', 'gruhapravesham', 'ekadashi'],
    price: 380,
    salePrice: 319,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 143,
    image: '/images/products/pure-cow-ghee.jpg',
    variants: [
      { id: 'v1', labelTe: '200 మి.లీ.', labelEn: '200 ml', price: 380, salePrice: 319, inStock: true },
      { id: 'v2', labelTe: '500 మి.లీ.', labelEn: '500 ml', price: 890, salePrice: 749, inStock: true },
    ],
    searchKeywords: ['cow ghee', 'avu neyyi', 'pooja ghee', 'homam ghee', 'ఆవు నెయ్యి'],
  },
  {
    id: 'sdt-006',
    slug: 'panchagavya-eco-deepam-pack',
    sku: 'SDT-DP-006',
    nameTe: 'పంచగవ్య దీపాలు (ఆవు పేడ దీపాలు)',
    nameEn: 'Panchagavya Deepam (Natural Cow-Dung Diyas)',
    descTe:
      'దేశీ గోవు పంచగవ్యాలతో చేసిన పర్యావరణ హిత దీపాలు. వెలిగిన తర్వాత సహజ ధూపంగా మారి ఇంట్లోని వాతావరణాన్ని శుద్ధి చేస్తాయి.',
    descEn:
      'Eco-friendly diyas handcrafted from sacred Desi cow Panchagavya. After the ghee burns, the diya gently smolders like natural purifying dhoop.',
    poojaVidhiTe:
      'పంచగవ్య దీపాన్ని ఒక ఇత్తడి లేదా మట్టి ప్రమిదపై ఉంచి, అందులో ఆవు నెయ్యి మరియు పత్తి వత్తి వేసి వెలిగించండి.',
    poojaVidhiEn:
      'Place the Panchagavya diya on a brass plate or clay holder, fill with cow ghee and a cotton wick, and light during evening Sandhya prayers.',
    category: 'daily-pooja',
    deities: ['all', 'shiva', 'lakshmi', 'ganesha'],
    occasions: ['nitya-pooja', 'ekadashi', 'gruhapravesham'],
    price: 160,
    salePrice: 125,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 112,
    image: '/images/products/panchagavya-deepam.jpg',
    variants: [
      { id: 'v1', labelTe: '12 దీపాలు', labelEn: 'Pack of 12', price: 160, salePrice: 125, inStock: true },
      { id: 'v2', labelTe: '24 దీపాలు', labelEn: 'Pack of 24', price: 299, salePrice: 229, inStock: true },
    ],
    searchKeywords: ['panchagavya', 'avupeda deepam', 'cow dung diya', 'పంచగవ్య దీపాలు'],
  },
  {
    id: 'sdt-007',
    slug: 'pure-astagandham-tilak-powder',
    sku: 'SDT-DP-007',
    nameTe: 'శుద్ధ అష్టగంధం పొడి (తిలకం & అర్చన)',
    nameEn: 'Pure Astagandham Powder for Tilak & Archana',
    descTe:
      'చందనం, కస్తూరి, కుంకుమపువ్వు, పచ్చ కర్పూరం తదితర 8 సుగంధ ద్రవ్యాల సంప్రదాయ మిశ్రమం. విగ్రహ అలంకారానికి, నుదుటి తిలకానికి శ్రేష్ఠం.',
    descEn:
      'Traditional blend of 8 sacred aromatics including sandalwood, saffron, and camphor. Used for deity alankaram, yantra writing, and daily tilak.',
    poojaVidhiTe:
      'కొద్దిగా అష్టగంధాన్ని పన్నీరు లేదా గంగాజలంతో కలిపి, అభిషేకం అనంతరం స్వామివారికి తిలకం పెట్టి భక్తులు ధరించండి.',
    poojaVidhiEn:
      'Mix a pinch of Astagandham with rose water or Gangajal into a smooth paste; apply to deity idols after abhishekam and wear as tilak.',
    category: 'daily-pooja',
    deities: ['all', 'venkateswara', 'shiva', 'hanuman'],
    occasions: ['nitya-pooja', 'ekadashi', 'satyanarayana-vratham'],
    price: 120,
    salePrice: 89,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.7,
    reviewCount: 94,
    image: '/images/products/astagandham.jpg',
    variants: [
      { id: 'v1', labelTe: '50 గ్రా.', labelEn: '50g Box', price: 120, salePrice: 89, inStock: true },
      { id: 'v2', labelTe: '100 గ్రా.', labelEn: '100g Box', price: 215, salePrice: 165, inStock: true },
    ],
    searchKeywords: ['astagandham', 'chandan', 'tilak', 'అష్టగంధం', 'gandham'],
  },
  {
    id: 'sdt-008',
    slug: 'sacred-gangajal-haridwar',
    sku: 'SDT-DP-008',
    nameTe: 'పవిత్ర గంగాజలం (హరిద్వార్)',
    nameEn: 'Pure Sacred Gangajal (Haridwar Sourced)',
    descTe:
      'హరిద్వార్ బ్రహ్మకుండ్ నుండి భక్తిశ్రద్ధలతో సేకరించి, శుభ్రంగా సీల్ చేసిన పవిత్ర గంగాజలం. కలశ స్థాపనకు, సంప్రోక్షణకు అత్యంత పవిత్రం.',
    descEn:
      'Hygienically sealed sacred Ganga water sourced from Haridwar. Essential for Kalasha Sthapana, abhishekam, and home purification (Samprokshana).',
    poojaVidhiTe:
      'పూజా జలంలో కొన్ని చుక్కల గంగాజలాన్ని కలిపి "గంగే చ యమునే చైవ" మంత్రం పఠిస్తూ పూజా ద్రవ్యాలపై ప్రోక్షణ చేయండి.',
    poojaVidhiEn:
      'Add a few drops of Gangajal to your copper panchapatra water and sprinkle gently over pooja items while chanting the Sapta Nadi invocation.',
    category: 'daily-pooja',
    deities: ['all', 'shiva', 'venkateswara'],
    occasions: ['nitya-pooja', 'gruhapravesham', 'satyanarayana-vratham', 'ekadashi'],
    price: 85,
    salePrice: 60,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 176,
    image: '/images/products/gangajal.jpg',
    variants: [
      { id: 'v1', labelTe: '200 మి.లీ.', labelEn: '200 ml', price: 85, salePrice: 60, inStock: true },
      { id: 'v2', labelTe: '500 మి.లీ.', labelEn: '500 ml', price: 165, salePrice: 129, inStock: true },
    ],
    searchKeywords: ['gangajal', 'ganga water', 'theertham', 'గంగాజలం'],
  },
  {
    id: 'sdt-009',
    slug: 'brass-kamakshi-deepam',
    sku: 'SDT-BU-009',
    nameTe: 'సంప్రదాయ ఇత్తడి కామాక్షి దీపం',
    nameEn: 'Traditional Brass Kamakshi Amman Deepam',
    descTe:
      'మందపాటి స్వచ్ఛమైన ఇత్తడితో గజలక్ష్మీ / కామాక్షి అమ్మవారి రూపంతో చెక్కిన సంప్రదాయ దీపం. ప్రతి తెలుగు ఇంట ఉండవలసిన మంగళ దీపం.',
    descEn:
      'Heavy-gauge solid brass Kamakshi Amman deepam with intricate Gajalakshmi carving—an auspicious centerpiece for every South Indian home mandir.',
    poojaVidhiTe:
      'దీపాన్ని శుభ్రం చేసి, పసుపు కుంకుమ బొట్లు పెట్టి, పుష్పాలతో అలంకరించి, తూర్పు ముఖంగా ఉంచి ఆవు నెయ్యి లేదా నువ్వుల నూనెతో వెలిగించండి.',
    poojaVidhiEn:
      'Apply turmeric and kumkum dots on the lamp, place fresh flowers at the base, and light with sesame oil or cow ghee facing East.',
    category: 'brass-utensils',
    deities: ['lakshmi', 'durga', 'all'],
    occasions: ['nitya-pooja', 'varalakshmi-vratham', 'gruhapravesham', 'return-gifts'],
    price: 799,
    salePrice: 599,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 245,
    image: '/images/products/brass-kamakshi-deepam.jpg',
    variants: [
      { id: 'v1', labelTe: '4.5 అంగుళాలు', labelEn: '4.5 Inch (280g)', price: 799, salePrice: 599, inStock: true },
      { id: 'v2', labelTe: '6 అంగుళాలు', labelEn: '6 Inch (520g)', price: 1299, salePrice: 999, inStock: true },
    ],
    searchKeywords: ['kamakshi deepam', 'brass diya', 'vilakku', 'దీపం', 'కామాక్షి దీపం'],
  },
  {
    id: 'sdt-010',
    slug: 'pure-copper-panchapatra-udharini',
    sku: 'SDT-BU-010',
    nameTe: 'శుద్ధ రాగి పంచపాత్ర & ఉద్ధరణి సెట్టు',
    nameEn: 'Pure Copper Panchapatra & Udharini Set',
    descTe:
      'ఆచమనం మరియు తీర్థ స్వీకరణ కోసం 100% స్వచ్ఛమైన రాగితో తయారు చేసిన పంచపాత్ర, ఉద్ధరణి మరియు చిన్న పళ్లెం సెట్టు.',
    descEn:
      '100% pure heavy copper Panchapatra tumbler, Udharini spoon, and base plate crafted for daily Achamanam and sacred Theertham offering.',
    poojaVidhiTe:
      'పూజకు ముందు శుద్ధ జలాన్ని రాగి పంచపాత్రలో పోసి, ఉద్ధరణితో మూడుసార్లు ఆచమనం ("ఓం కేశవాయ స్వాహా...") చేసి పూజ ప్రారంభించండి.',
    poojaVidhiEn:
      'Fill the copper vessel with clean water and perform Achamanam using the Udharini spoon before beginning daily Sandhyavandanam or Pooja.',
    category: 'brass-utensils',
    deities: ['all', 'venkateswara', 'shiva'],
    occasions: ['nitya-pooja', 'satyanarayana-vratham', 'gruhapravesham'],
    price: 549,
    salePrice: 429,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 184,
    image: '/images/products/copper-panchapatra.jpg',
    variants: [
      { id: 'v1', labelTe: 'మధ్యస్థం (180 మి.లీ.)', labelEn: 'Medium (180ml)', price: 549, salePrice: 429, inStock: true },
      { id: 'v2', labelTe: 'పెద్దది (300 మి.లీ.)', labelEn: 'Large (300ml)', price: 749, salePrice: 599, inStock: true },
    ],
    searchKeywords: ['panchapatra', 'udharini', 'copper', 'achamanam', 'రాగి పంచపాత్ర'],
  },
  {
    id: 'sdt-011',
    slug: 'brass-ashtalakshmi-kalash-lota',
    sku: 'SDT-BU-011',
    nameTe: 'పురాతన ఇత్తడి అష్టలక్ష్మి కలశం (చెంబు)',
    nameEn: 'Antique Brass Ashtalakshmi Kalash (Lota)',
    descTe:
      'అష్టలక్ష్మి స్వరూపాలతో నగిషీ చెక్కిన అద్భుతమైన యాంటిక్ ఇత్తడి కలశం. వరలక్ష్మీ వ్రతం, గృహప్రవేశం మరియు కలశ స్థాపనకు అత్యంత శ్రేష్ఠం.',
    descEn:
      'Exquisitely embossed antique-finish solid brass Kalash featuring the Eight Forms of Goddess Lakshmi. Ideal for Varalakshmi Vratham and Gruhapravesham.',
    poojaVidhiTe:
      'కలశంలో శుద్ధ జలం, పసుపు, కుంకుమ, అక్షతలు, నాణెం వేసి, ఐదు మామిడి ఆకులు మరియు కొబ్బరికాయ ఉంచి లక్ష్మీ ఆవాహన చేయండి.',
    poojaVidhiEn:
      'Fill with pure water, turmeric, akshata, and a coin; crown with five mango leaves and a turmeric-smeared coconut for Kalasha Pooja.',
    category: 'brass-utensils',
    deities: ['lakshmi', 'durga', 'all'],
    occasions: ['varalakshmi-vratham', 'gruhapravesham', 'satyanarayana-vratham'],
    price: 1899,
    salePrice: 1499,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 132,
    image: '/images/products/brass-ashtalakshmi-kalash.jpg',
    variants: [
      { id: 'v1', labelTe: '5 అంగుళాలు', labelEn: '5 Inch (480g)', price: 1899, salePrice: 1499, inStock: true },
      { id: 'v2', labelTe: '6.5 అంగుళాలు', labelEn: '6.5 Inch (780g)', price: 2799, salePrice: 2299, inStock: true },
    ],
    searchKeywords: ['kalash', 'ashtalakshmi', 'lota', 'brass kalash', 'కలశం', 'అష్టలక్ష్మి'],
  },
  {
    id: 'sdt-012',
    slug: 'brass-nakshi-pooja-thali',
    sku: 'SDT-BU-012',
    nameTe: 'ఇత్తడి నక్షి పూజా పళ్లెం (థాలీ)',
    nameEn: 'Traditional Brass Nakshi Pooja Thali Plate',
    descTe:
      'ఆలయ శైలి నగిషీ చెక్కడంతో కూడిన మందపాటి ఇత్తడి పూజా పళ్లెం. హారతి, నైవేద్యం మరియు అర్చన సామగ్రిని అమర్చుకోవడానికి అనుకూలం.',
    descEn:
      'Temple-engraved heavy brass Nakshi Pooja Thali with raised rim, perfectly sized for arranging deepam, kumkum bowls, flowers, and naivedyam.',
    poojaVidhiTe:
      'పూజా పళ్లెంలో ముందుగా అక్షతలు చల్లి, ఆపై దీపం, కర్పూర హారతి, పసుపు-కుంకుమ గిన్నెలను క్రమపద్ధతిలో అమర్చండి.',
    poojaVidhiEn:
      'Sprinkle a few grains of turmeric akshata on the thali before placing your harathi lamp, kumkum katoris, and floral offerings.',
    category: 'brass-utensils',
    deities: ['all', 'lakshmi', 'ganesha'],
    occasions: ['nitya-pooja', 'varalakshmi-vratham', 'gruhapravesham', 'return-gifts'],
    price: 949,
    salePrice: 749,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 109,
    image: '/images/products/brass-nakshi-thali.jpg',
    variants: [
      { id: 'v1', labelTe: '9 అంగుళాలు', labelEn: '9 Inch', price: 949, salePrice: 749, inStock: true },
      { id: 'v2', labelTe: '11 అంగుళాలు', labelEn: '11 Inch', price: 1399, salePrice: 1099, inStock: true },
    ],
    searchKeywords: ['pooja thali', 'nakshi plate', 'brass plate', 'పూజా పళ్లెం'],
  },
  {
    id: 'sdt-013',
    slug: 'brass-garuda-temple-bell',
    sku: 'SDT-BU-013',
    nameTe: 'ఇత్తడి గరుడ ఆలయ గంట',
    nameEn: 'Brass Garuda Temple Hand Bell (Ghanta)',
    descTe:
      'ఓంకార నాదాన్ని పోలిన మధురమైన, దీర్ఘమైన ధ్వనిని ఇచ్చే స్వచ్ఛమైన కంచు-ఇత్తడి గరుడ గంట. పూజా గదిలో ప్రతికూల శక్తిని తొలగిస్తుంది.',
    descEn:
      'Resonant bell-metal and brass hand bell crowned with Lord Garuda, crafted to emit a clear, lingering temple chime during harathi and naivedyam.',
    poojaVidhiTe:
      '"ఆగమార్థం తు దేవానాం గమనార్థం తు రక్షసాం" మంత్రాన్ని స్మరిస్తూ ఎడమ చేతితో గంటను మోగిస్తూ కుడి చేతితో హారతి ఇవ్వండి.',
    poojaVidhiEn:
      'Ring the bell gently with your left hand while offering Dhoop, Deepam, or Harathi with your right hand to invoke divine presence.',
    category: 'brass-utensils',
    deities: ['all', 'venkateswara', 'shiva'],
    occasions: ['nitya-pooja', 'ekadashi', 'satyanarayana-vratham'],
    price: 599,
    salePrice: 449,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 151,
    image: '/images/products/brass-garuda-bell.jpg',
    variants: [
      { id: 'v1', labelTe: '5.5 అంగుళాలు', labelEn: '5.5 Inch', price: 599, salePrice: 449, inStock: true },
      { id: 'v2', labelTe: '7 అంగుళాలు', labelEn: '7 Inch', price: 899, salePrice: 699, inStock: true },
    ],
    searchKeywords: ['temple bell', 'garuda ghanta', 'pooja bell', 'గంట', 'గరుడ గంట'],
  },
  {
    id: 'sdt-014',
    slug: 'antique-brass-siddhi-vinayaka-idol',
    sku: 'SDT-ID-014',
    nameTe: 'పురాతన ఇత్తడి సిద్ధి వినాయక విగ్రహం',
    nameEn: 'Antique Brass Siddhi Vinayaka Idol (Home Mandir)',
    descTe:
      'దక్షిణ భారత శిల్పకళా శైలిలో చేతితో పోత పోసిన ఎడమ తొండం (వామావర్త) సిద్ధి వినాయక విగ్రహం. గృహ పూజకు అత్యంత శుభప్రదం.',
    descEn:
      'Hand-cast South Indian temple-style antique brass Ganesha with a left-curving trunk (Vamavarta), considered highly auspicious for home worship.',
    poojaVidhiTe:
      'ప్రతి బుధవారం మరియు సంకష్టహర చతుర్థి రోజున వినాయకునికి గరిక (దూర్వ) మరియు బెల్లం నైవేద్యం సమర్పించి అర్చించండి.',
    poojaVidhiEn:
      'Offer fresh Durva grass (Garika) and jaggery or modak every Wednesday and on Sankashti Chaturthi for obstacle-free beginnings.',
    category: 'devotional-idols',
    deities: ['ganesha'],
    occasions: ['nitya-pooja', 'gruhapravesham', 'ganapathi-homam'],
    price: 2899,
    salePrice: 2299,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 5.0,
    reviewCount: 164,
    image: '/images/products/brass-ganesha-idol.jpg',
    variants: [
      { id: 'v1', labelTe: '5 అంగుళాలు', labelEn: '5 Inch', price: 2899, salePrice: 2299, inStock: true },
      { id: 'v2', labelTe: '8 అంగుళాలు', labelEn: '8 Inch', price: 5499, salePrice: 4499, inStock: true },
    ],
    searchKeywords: ['ganesha idol', 'vinayaka murti', 'brass ganapathi', 'వినాయక విగ్రహం'],
  },
  {
    id: 'sdt-015',
    slug: 'brass-sri-venkateswara-swamy-idol',
    sku: 'SDT-ID-015',
    nameTe: 'ఇత్తడి శ్రీ వేంకటేశ్వర స్వామి (బాలాజీ) విగ్రహం',
    nameEn: 'Brass Sri Venkateswara Swamy (Tirupati Balaji) Idol',
    descTe:
      'శంఖు, చక్ర, అభయ, కటిహస్త ముద్రలతో ప్రభావళి సహితంగా రూపొందించిన దివ్య శ్రీ వేంకటేశ్వర స్వామి ఇత్తడి విగ్రహం.',
    descEn:
      'Intricately crafted solid brass Lord Venkateswara standing within an ornate Prabhavali arch, featuring Shankha, Chakra, and Abhaya Mudra.',
    poojaVidhiTe:
      'ప్రతి శనివారం మరియు ఏకాదశి నాడు స్వామివారికి తులసి దళాలతో అర్చన చేసి, "ఓం నమో వేంకటేశాయ" నామస్మరణ చేయండి.',
    poojaVidhiEn:
      'Adorn with fresh Tulasi leaves on Saturdays and Ekadashi while chanting "Om Namo Venkatesaya" and offering pure cow-ghee deepam.',
    category: 'devotional-idols',
    deities: ['venkateswara'],
    occasions: ['nitya-pooja', 'ekadashi', 'gruhapravesham'],
    price: 3599,
    salePrice: 2899,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 141,
    image: '/images/products/brass-balaji-idol.jpg',
    variants: [
      { id: 'v1', labelTe: '6 అంగుళాలు', labelEn: '6 Inch', price: 3599, salePrice: 2899, inStock: true },
      { id: 'v2', labelTe: '9 అంగుళాలు', labelEn: '9 Inch', price: 6299, salePrice: 5199, inStock: true },
    ],
    searchKeywords: ['balaji idol', 'venkateswara swamy', 'tirupati', 'వేంకటేశ్వర విగ్రహం'],
  },
  {
    id: 'sdt-016',
    slug: 'antique-brass-shiva-parivar-idol',
    sku: 'SDT-ID-016',
    nameTe: 'పురాతన ఇత్తడి శివ పార్వతి (శివ పరివార్) విగ్రహం',
    nameEn: 'Antique Brass Shiva Parivar Sculpted Idol',
    descTe:
      'కైలాస నాథుడైన పరమశివుడు, పార్వతీ దేవి, వినాయకుడు మరియు కుమారస్వామి సమేతంగా ఉన్న సంపూర్ణ శివ పరివార్ విగ్రహం.',
    descEn:
      'Handcrafted temple-bronze finish idol depicting Lord Shiva, Goddess Parvati, Ganesha, and Kartikeya together—symbolizing family harmony.',
    poojaVidhiTe:
      'ప్రతి సోమవారం మరియు ప్రదోష వేళల్లో బిల్వ పత్రాలతో అర్చించి, "ఓం నమః శివాయ" పంచాక్షరీ జపం చేయడం అత్యంత ఫలప్రదం.',
    poojaVidhiEn:
      'Offer Bilva leaves and white flowers on Mondays and Pradosham evenings while chanting the Panchakshari mantra "Om Namah Shivaya".',
    category: 'devotional-idols',
    deities: ['shiva'],
    occasions: ['nitya-pooja', 'gruhapravesham'],
    price: 4299,
    salePrice: 3499,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 88,
    image: '/images/products/brass-shiva-parivar.jpg',
    variants: [
      { id: 'v1', labelTe: '6 అంగుళాలు', labelEn: '6 Inch', price: 4299, salePrice: 3499, inStock: true },
      { id: 'v2', labelTe: '8.5 అంగుళాలు', labelEn: '8.5 Inch', price: 6999, salePrice: 5799, inStock: true },
    ],
    searchKeywords: ['shiva idol', 'shiva parivar', 'parvati', 'శివ విగ్రహం'],
  },
  {
    id: 'sdt-017',
    slug: 'brass-panchamukha-hanuman-idol',
    sku: 'SDT-ID-017',
    nameTe: 'ఇత్తడి పంచముఖ ఆంజనేయ స్వామి విగ్రహం',
    nameEn: 'Brass Panchamukha Hanuman Idol',
    descTe:
      'హనుమాన్, నరసింహ, గరుడ, వరాహ, హయగ్రీవ పంచముఖ రూపాలతో కూడిన శక్తివంతమైన ఇత్తడి విగ్రహం. భయ నివారణకు, గృహ రక్షణకు శ్రేష్ఠం.',
    descEn:
      'Detailed solid brass Panchamukha Anjaneya featuring the five sacred faces (Hanuman, Narasimha, Garuda, Varaha, Hayagriva) for protection and courage.',
    poojaVidhiTe:
      'ప్రతి మంగళవారం మరియు శనివారం సింధూరం, తమలపాకుల మాలతో పూజించి హనుమాన్ చాలీసా పారాయణం చేయండి.',
    poojaVidhiEn:
      'Apply orange sindoor, offer betel leaves on Tuesdays and Saturdays, and recite Hanuman Chalisa facing the idol.',
    category: 'devotional-idols',
    deities: ['hanuman'],
    occasions: ['nitya-pooja', 'gruhapravesham'],
    price: 2999,
    salePrice: 2449,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 103,
    image: '/images/products/brass-panchamukha-hanuman.jpg',
    variants: [
      { id: 'v1', labelTe: '5.5 అంగుళాలు', labelEn: '5.5 Inch', price: 2999, salePrice: 2449, inStock: true },
      { id: 'v2', labelTe: '8 అంగుళాలు', labelEn: '8 Inch', price: 4899, salePrice: 3999, inStock: true },
    ],
    searchKeywords: ['hanuman idol', 'panchamukha anjaneya', 'ఆంజనేయ విగ్రహం', 'హనుమాన్'],
  },
  {
    id: 'sdt-018',
    slug: 'srinivasa-kalyanam-gold-foil-frame',
    sku: 'SDT-PF-018',
    nameTe: 'శ్రీనివాస కళ్యాణం బంగారు పూత ఫోటో ఫ్రేమ్',
    nameEn: 'Srinivasa Kalyanam Gold-Foil Carved Frame',
    descTe:
      'శ్రీదేవి భూదేవి సమేత శ్రీనివాస కళ్యాణ ఘట్టాన్ని టేకు రంగు నగిషీ ఫ్రేమ్ మరియు బంగారు ఎంబోసింగ్‌తో రూపొందించిన దివ్య చిత్రపటం.',
    descEn:
      'Sacred Srinivasa Kalyanam artwork finished in luminous gold-foil embossing inside a carved antique-teak border frame with protective glass.',
    poojaVidhiTe:
      'గృహ పూజా మందిరంలో తూర్పు లేదా ఉత్తర గోడపై అమర్చి, ప్రతిరోజూ పుష్పమాలతో అలంకరించడం వల్ల దాంపత్య సౌఖ్యం కలుగుతుంది.',
    poojaVidhiEn:
      'Mount on the East or North wall of your pooja room and adorn with jasmine or tulasi garlands for harmony and prosperity.',
    category: 'photo-frames',
    deities: ['venkateswara', 'lakshmi'],
    occasions: ['nitya-pooja', 'gruhapravesham', 'return-gifts'],
    price: 749,
    salePrice: 549,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 127,
    image: '/images/products/srinivasa-kalyanam-frame.jpg',
    variants: [
      { id: 'v1', labelTe: '10 × 14 అంగుళాలు', labelEn: '10 × 14 Inch', price: 749, salePrice: 549, inStock: true },
      { id: 'v2', labelTe: '12 × 18 అంగుళాలు', labelEn: '12 × 18 Inch', price: 1199, salePrice: 899, inStock: true },
    ],
    searchKeywords: ['srinivasa kalyanam', 'photo frame', 'balaji frame', 'ఫోటో ఫ్రేమ్'],
  },
  {
    id: 'sdt-019',
    slug: 'ashtalakshmi-ganesha-temple-frame',
    sku: 'SDT-PF-019',
    nameTe: 'అష్టలక్ష్మి & సిద్ధి వినాయక పూజా ఫ్రేమ్',
    nameEn: 'Ashtalakshmi & Ganesha Home Mandir Frame',
    descTe:
      'అష్టలక్ష్మీ స్వరూపాలు మరియు విఘ్నేశ్వరునితో కూడిన మ్యాట్-ఫినిష్ ఆలయ చిత్రపటం. కొత్త ఇల్లు మరియు వ్యాపార సంస్థలకు శుభప్రదం.',
    descEn:
      'Rich matte-finish devotional frame depicting the Eight Forms of Lakshmi with Lord Ganesha—perfect for home mandirs and business sanctuaries.',
    poojaVidhiTe:
      'ప్రతి శుక్రవారం చిత్రపటానికి గంధం, కుంకుమ బొట్లు పెట్టి, కమల పుష్పం లేదా మల్లెపూలతో అర్చించండి.',
    poojaVidhiEn:
      'Apply chandan and kumkum dots on the frame corners every Friday and offer lotus or jasmine flowers during evening prayers.',
    category: 'photo-frames',
    deities: ['lakshmi', 'ganesha'],
    occasions: ['nitya-pooja', 'varalakshmi-vratham', 'gruhapravesham'],
    price: 599,
    salePrice: 449,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 96,
    image: '/images/products/ashtalakshmi-frame.jpg',
    variants: [
      { id: 'v1', labelTe: '8 × 12 అంగుళాలు', labelEn: '8 × 12 Inch', price: 599, salePrice: 449, inStock: true },
      { id: 'v2', labelTe: '10 × 14 అంగుళాలు', labelEn: '10 × 14 Inch', price: 849, salePrice: 649, inStock: true },
    ],
    searchKeywords: ['ashtalakshmi frame', 'lakshmi photo', 'ganesha frame', 'అష్టలక్ష్మి ఫ్రేమ్'],
  },
  {
    id: 'sdt-020',
    slug: 'traditional-dasangam-dhoop-powder',
    sku: 'SDT-FD-020',
    nameTe: 'సంప్రదాయ దశాంగం ధూపం పొడి & కోన్లు',
    nameEn: 'Traditional Dasangam Dhoop Powder & Cones',
    descTe:
      'గుగ్గులు, సాంబ్రాణి, జటామాంసి, చందనం, తేనె తదితర 10 పవిత్ర వనమూలికలతో తయారు చేసిన ఆలయ స్థాయి దశాంగం ధూపం.',
    descEn:
      'Authentic 10-herb temple Dasangam blend crafted with Guggal, Sambrani, Jatamansi, Sandalwood, and natural resins for deep meditative fragrance.',
    poojaVidhiTe:
      'నిప్పులపై లేదా ధూప పాత్రలో ఒక చెంచా దశాంగం పొడి వేసి, ఆ పవిత్ర ధూపాన్ని స్వామివారికి మరియు ఇల్లంతా చూపించండి.',
    poojaVidhiEn:
      'Sprinkle one spoon of Dasangam onto glowing charcoal or light a cone during evening Sandhya and gently waft the smoke across your home.',
    category: 'fragrances-dhoop',
    deities: ['all', 'shiva', 'venkateswara', 'durga'],
    occasions: ['nitya-pooja', 'ekadashi', 'gruhapravesham'],
    price: 199,
    salePrice: 149,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 204,
    image: '/images/products/dasangam-dhoop.jpg',
    variants: [
      { id: 'v1', labelTe: '100 గ్రా. పొడి', labelEn: '100g Powder', price: 199, salePrice: 149, inStock: true },
      { id: 'v2', labelTe: '24 కోన్లు + స్టాండ్', labelEn: '24 Cones + Stand', price: 249, salePrice: 189, inStock: true },
    ],
    searchKeywords: ['dasangam', 'dhoop', 'incense', 'దశాంగం', 'ధూపం'],
  },
  {
    id: 'sdt-021',
    slug: 'pure-sambrani-loban-dhoop-cups',
    sku: 'SDT-FD-021',
    nameTe: 'శుద్ధ సాంబ్రాణి ధూప కప్పులు',
    nameEn: 'Pure Sambrani Loban Dhoop Cups (Charcoal-Free)',
    descTe:
      'బొగ్గు లేని పంచగవ్య కప్పులలో స్వచ్ఛమైన కంప్యూటర్ సాంబ్రాణి మరియు గుగ్గులు నింపిన ధూప కప్పులు. క్షణాల్లో ఆలయ వాతావరణాన్ని సృష్టిస్తాయి.',
    descEn:
      'Charcoal-free herbal cups filled with pure Loban (Sambrani) and Guggal resin—easy to light and ideal for daily purification.',
    poojaVidhiTe:
      'కప్పు అంచును వెలిగించి, మంట ఆరిన తర్వాత ఇత్తడి హోల్డర్‌లో ఉంచి పూజ గది మరియు గృహ ద్వారం వద్ద ధూపం చూపండి.',
    poojaVidhiEn:
      'Light the rim of the cup, blow out the flame after 15 seconds, place on the included holder, and offer dhoop to the deities.',
    category: 'fragrances-dhoop',
    deities: ['all', 'durga', 'shiva', 'hanuman'],
    occasions: ['nitya-pooja', 'gruhapravesham', 'varalakshmi-vratham'],
    price: 220,
    salePrice: 175,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.8,
    reviewCount: 179,
    image: '/images/products/sambrani-cups.jpg',
    variants: [
      { id: 'v1', labelTe: '12 కప్పులు', labelEn: 'Pack of 12 Cups', price: 220, salePrice: 175, inStock: true },
      { id: 'v2', labelTe: '24 కప్పులు', labelEn: 'Pack of 24 Cups', price: 399, salePrice: 319, inStock: true },
    ],
    searchKeywords: ['sambrani', 'loban', 'dhoop cups', 'సాంబ్రాణి'],
  },
  {
    id: 'sdt-022',
    slug: 'satyanarayana-swamy-vratham-complete-kit',
    sku: 'SDT-VK-022',
    nameTe: 'సంపూర్ణ సత్యనారాయణ స్వామి వ్రత కిట్ (28 వస్తువులు)',
    nameEn: 'Complete Satyanarayana Swamy Vratham Kit (28 Items)',
    descTe:
      'శ్రీ సత్యనారాయణ స్వామి వ్రతానికి అవసరమైన పసుపు, కుంకుమ, అక్షతలు, కలశ వస్త్రం, జంధ్యం, కంకణాలు, పంచామృత సామగ్రి, కర్పూరం, అగరబత్తి, వ్రత కథా పుస్తకంతో కూడిన సంపూర్ణ పెట్టె.',
    descEn:
      'All-in-one 28-item ritual box curated by Vedic pandits for Sri Satyanarayana Swamy Vratham—includes pure samagri, kalasha vastram, sacred threads, and Telugu/English Vratha Katha booklet.',
    poojaVidhiTe:
      'పౌర్ణమి, ఏకాదశి లేదా శుభదినాల్లో సాయంత్రం ప్రదోష వేళ సకుటుంబంగా కలశ స్థాపన చేసి ఐదు అధ్యాయాల కథను భక్తితో పఠించండి.',
    poojaVidhiEn:
      'Perform on Purnima, Ekadashi, or auspicious days with family; establish the Kalasha, read all five chapters of the Vratha Katha, and distribute Sapada Bhakshya prasadam.',
    category: 'vratham-kits',
    deities: ['venkateswara', 'lakshmi', 'ganesha'],
    occasions: ['satyanarayana-vratham', 'gruhapravesham', 'ekadashi'],
    price: 1299,
    salePrice: 999,
    inStock: true,
    isBestseller: true,
    isShuddhaCertified: true,
    rating: 5.0,
    reviewCount: 158,
    image: '/images/products/satyanarayana-kit.jpg',
    variants: [
      { id: 'v1', labelTe: 'స్టాండర్డ్ కిట్ (28 వస్తువులు)', labelEn: 'Standard Kit (28 Items)', price: 1299, salePrice: 999, inStock: true },
      { id: 'v2', labelTe: 'ప్రీమియం + రాగి కలశం', labelEn: 'Premium + Copper Kalash', price: 1899, salePrice: 1499, inStock: true },
    ],
    searchKeywords: ['satyanarayana vratham', 'pooja kit', 'vratham box', 'సత్యనారాయణ వ్రతం'],
  },
  {
    id: 'sdt-023',
    slug: 'gruhapravesham-ganapathi-homam-kit',
    sku: 'SDT-VK-023',
    nameTe: 'గృహప్రవేశం & గణపతి హోమ సంపూర్ణ కిట్ (36 వస్తువులు)',
    nameEn: 'Complete Gruhapravesham & Ganapathi Homam Kit (36 Items)',
    descTe:
      'కొత్త గృహప్రవేశం, వాస్తు పూజ మరియు గణపతి హోమానికి అవసరమైన హవన సామగ్రి, నవధాన్యాలు, ఆవు నెయ్యి, సమిధలు, పూర్ణాహుతి వస్త్రం, గుమ్మం తోరణంతో కూడిన సంపూర్ణ కిట్.',
    descEn:
      'Comprehensive 36-item Vedic kit for Housewarming (Gruhapravesham), Vastu Pooja, and Ganapathi Homam—complete with Navadhanyam, Samidha sticks, Poornahuti silk cloth, and pure cow ghee.',
    poojaVidhiTe:
      'పురోహితుల మార్గదర్శనంలో గృహ ప్రవేశ వేళ గణపతి పూజ, పుణ్యాహవాచనం మరియు నవగ్రహ శాంతి హోమంలో ఈ శుద్ధ సామగ్రిని వినియోగించండి.',
    poojaVidhiEn:
      'Hand this pre-sorted, labeled kit directly to your purohit for seamless Ganapathi Pooja, Punyahavachanam, Vastu Shanti, and Poornahuti.',
    category: 'vratham-kits',
    deities: ['ganesha', 'lakshmi', 'all'],
    occasions: ['gruhapravesham', 'ganapathi-homam'],
    price: 1999,
    salePrice: 1599,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 119,
    image: '/images/products/gruhapravesham-kit.jpg',
    variants: [
      { id: 'v1', labelTe: 'సంపూర్ణ కిట్ (36 వస్తువులు)', labelEn: 'Complete Kit (36 Items)', price: 1999, salePrice: 1599, inStock: true },
    ],
    searchKeywords: ['gruhapravesham', 'ganapathi homam', 'housewarming kit', 'గృహప్రవేశం', 'గణపతి హోమం'],
  },
  {
    id: 'sdt-024',
    slug: 'varalakshmi-vratham-tambulam-gift-set',
    sku: 'SDT-VK-024',
    nameTe: 'వరలక్ష్మీ వ్రతం & తాంబూలం గిఫ్ట్ సెట్టు',
    nameEn: 'Varalakshmi Vratham & Tambulam Return Gift Set',
    descTe:
      'ముత్తైదువులకు వాయనం ఇవ్వడానికి అందమైన పసుపు-కుంకుమ బరణి, గాజులు, తోరం దారాలు, అద్దం, దువ్వెన మరియు తాంబూలం సంచితో కూడిన శుభ గిఫ్ట్ సెట్టు.',
    descEn:
      'Graceful traditional Vayanam / Tambulam return gift pouch featuring brass-finish haldi-kumkum holder, sacred toram threads, mini mirror, and festive silk-blend potli.',
    poojaVidhiTe:
      'వరలక్ష్మీ వ్రతం, గౌరీ పూజ లేదా శుభకార్యాలలో ముత్తైదువులకు పండ్లు, తమలపాకులు, వక్కలతో కలిపి భక్తితో తాంబూలం సమర్పించండి.',
    poojaVidhiEn:
      'Pair with fresh betel leaves, areca nut, and seasonal fruit to present an auspicious Vayanam / Tambulam blessing to guests.',
    category: 'vratham-kits',
    deities: ['lakshmi', 'durga'],
    occasions: ['varalakshmi-vratham', 'return-gifts', 'gruhapravesham'],
    price: 599,
    salePrice: 449,
    inStock: true,
    isShuddhaCertified: true,
    rating: 4.9,
    reviewCount: 138,
    image: '/images/products/tambulam-gift-set.jpg',
    variants: [
      { id: 'v1', labelTe: '5 సెట్లు ప్యాక్', labelEn: 'Pack of 5 Sets', price: 599, salePrice: 449, inStock: true },
      { id: 'v2', labelTe: '10 సెట్లు ప్యాక్', labelEn: 'Pack of 10 Sets', price: 1099, salePrice: 849, inStock: true },
    ],
    searchKeywords: ['tambulam', 'vayanam', 'return gifts', 'varalakshmi', 'తాంబూలం', 'వరలక్ష్మీ'],
  },
];
