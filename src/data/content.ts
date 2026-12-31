import type { CategorySlug, DeityTag, FoodSubcategorySlug, HubSlug, OccasionTag } from './products';

export interface HubInfo {
  slug: HubSlug;
  nameTe: string;
  nameEn: string;
  subtitleTe: string;
  subtitleEn: string;
  categories: CategorySlug[];
}

export const HUBS: HubInfo[] = [
  {
    slug: 'pooja-idols',
    nameTe: 'పూజ & విగ్రహాలు',
    nameEn: 'Pooja & Idols',
    subtitleTe: 'సామగ్రి, ఇత్తడి దీపాలు, విగ్రహాలు, వ్రత కిట్లు',
    subtitleEn: 'Samagri, Brassware, Idols, Frames & Kits',
    categories: ['daily-pooja', 'brass-utensils', 'devotional-idols', 'photo-frames', 'fragrances-dhoop', 'vratham-kits'],
  },
  {
    slug: 'traditional-foods',
    nameTe: 'సంప్రదాయ ఆహారాలు',
    nameEn: 'Traditional Foods',
    subtitleTe: 'సున్నుండలు, పూతరేకులు, ఆవకాయ, గానుగ నూనె',
    subtitleEn: 'Telugu Sweets, Snacks, Pickles & A2 Ghee',
    categories: ['traditional-foods'],
  },
  {
    slug: 'heritage-attire',
    nameTe: 'సంప్రదాయ వస్త్రాలు',
    nameEn: 'Heritage Attire',
    subtitleTe: 'కంచి పట్టు చీరలు, పంచెలు, పిల్లల పట్టు దుస్తులు',
    subtitleEn: 'Handloom Sarees, Pancha Sets & Kids Ethnic',
    categories: ['womens-attire', 'mens-attire', 'kids-attire'],
  },
  {
    slug: 'toys-kids-books',
    nameTe: 'బొమ్మలు & పిల్లల పుస్తకాలు',
    nameEn: 'Toys & Kids Books',
    subtitleTe: 'కొండపల్లి బొమ్మలు, అష్టాచెమ్మా, రామాయణ కథలు',
    subtitleEn: 'Kondapalli/Etikoppaka Toys & Mythology Books',
    categories: ['kids-toys', 'kids-books'],
  },
  {
    slug: 'spiritual-books',
    nameTe: 'పెద్దల భక్తి గ్రంథాలు',
    nameEn: 'Spiritual Books',
    subtitleTe: 'పెద్ద అక్షరాల భగవద్గీత, సహస్రనామాలు',
    subtitleEn: 'Elder Large-Print Scriptures & Stotras',
    categories: ['elders-books'],
  },
];

export interface CategoryInfo {
  slug: CategorySlug;
  hub: HubSlug;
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
    hub: 'pooja-idols',
    nameTe: 'నిత్య పూజ సామగ్రి',
    nameEn: 'Daily Pooja Samagri',
    subtitleTe: 'పసుపు, కుంకుమ, వత్తులు, కర్పూరం',
    subtitleEn: 'Pasupu, Kumkum, Vattulu, Camphor',
    icon: 'flame',
    itemCount: 8,
  },
  {
    slug: 'brass-utensils',
    hub: 'pooja-idols',
    nameTe: 'ఇత్తడి దీపాలు & పాత్రలు',
    nameEn: 'Brass Diyas & Copperware',
    subtitleTe: 'కామాక్షి దీపం, రాగి పంచపాత్ర, కలశం',
    subtitleEn: 'Kamakshi Deepam, Panchapatra, Kalash',
    icon: 'lamp',
    itemCount: 5,
  },
  {
    slug: 'devotional-idols',
    hub: 'pooja-idols',
    nameTe: 'ఆలయ దైవ విగ్రహాలు',
    nameEn: 'Temple-Grade Idols',
    subtitleTe: 'వినాయకుడు, బాలాజీ, శివ పరివార్',
    subtitleEn: 'Ganesha, Balaji, Shiva Parivar',
    icon: 'sparkles',
    itemCount: 4,
  },
  {
    slug: 'vratham-kits',
    hub: 'pooja-idols',
    nameTe: 'వ్రత కిట్లు & ఫ్రేమ్స్',
    nameEn: 'Vratham Kits & Frames',
    subtitleTe: 'సత్యనారాయణ వ్రతం, గృహప్రవేశం',
    subtitleEn: 'Satyanarayana Vratham, Tambulam',
    icon: 'gift',
    itemCount: 5,
  },
  {
    slug: 'traditional-foods',
    hub: 'traditional-foods',
    nameTe: 'సేంద్రియ & సంప్రదాయ ఆహారాలు',
    nameEn: 'Organic & Traditional Foods',
    subtitleTe: 'సున్నుండలు, పూతరేకులు, ఆవకాయ, తేనె',
    subtitleEn: 'Sunnundalu, Pootharekulu, Pickles, Honey',
    icon: 'utensils',
    itemCount: 9,
  },
  {
    slug: 'womens-attire',
    hub: 'heritage-attire',
    nameTe: 'పట్టు చీరలు & మహిళల వస్త్రాలు',
    nameEn: 'Sarees & Women’s Wear',
    subtitleTe: 'కంచి పట్టు, గద్వాల్ కాటన్, లంగా ఓణీ',
    subtitleEn: 'Kanchipuram, Gadwal, Pochampally, Langa Voni',
    icon: 'shirt',
    itemCount: 4,
  },
  {
    slug: 'mens-attire',
    hub: 'heritage-attire',
    nameTe: 'పురుషుల సంప్రదాయ వస్త్రాలు',
    nameEn: 'Men’s Traditional Wear',
    subtitleTe: 'కాటన్ పంచె, అంగవస్త్రం, కండువా',
    subtitleEn: 'Pancha & Angavastram, Kanduva, Kurta',
    icon: 'shirt',
    itemCount: 3,
  },
  {
    slug: 'kids-attire',
    hub: 'heritage-attire',
    nameTe: 'పిల్లల సంప్రదాయ వస్త్రాలు',
    nameEn: 'Kids Traditional Wear',
    subtitleTe: 'పట్టు పావడై, బాలుర ధోతీ కుర్తా',
    subtitleEn: 'Girls Pattu Pavadai, Boys Dhoti Kurta',
    icon: 'shirt',
    itemCount: 2,
  },
  {
    slug: 'kids-toys',
    hub: 'toys-kids-books',
    nameTe: 'సంప్రదాయ పిల్లల బొమ్మలు',
    nameEn: 'Traditional Indian Kids Toys',
    subtitleTe: 'కొండపల్లి, ఏటికొప్పాక, అష్టాచెమ్మా',
    subtitleEn: 'Kondapalli, Etikoppaka, Ashtachamma',
    icon: 'puzzle',
    itemCount: 4,
  },
  {
    slug: 'kids-books',
    hub: 'toys-kids-books',
    nameTe: 'పిల్లల పురాణ & నీతి కథలు',
    nameEn: 'Kids Mythology & Moral Books',
    subtitleTe: 'బాల రామాయణం, భాగవతం, పంచతంత్ర',
    subtitleEn: 'Ramayana, Bhagavatam, Tenali Rama',
    icon: 'book',
    itemCount: 3,
  },
  {
    slug: 'elders-books',
    hub: 'spiritual-books',
    nameTe: 'పెద్దల ఆధ్యాత్మిక గ్రంథాలు',
    nameEn: 'Elder Large-Print Scriptures',
    subtitleTe: 'పెద్ద అక్షరాల భగవద్గీత, సహస్రనామాలు',
    subtitleEn: 'Large-Print Gita, Sahasranamam, Stotras',
    icon: 'book',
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
      'శుద్ధ దేశీ ఆవు నెయ్యి',
      'పురాతన ఇత్తడి అష్టలక్ష్మి కలశం',
      'శుద్ధ కాటన్ జరీ పంచె & అంగవస్త్రం',
    ],
    checklistEn: [
      'Complete Gruhapravesham & Ganapathi Homam Kit (36 Items)',
      'Pure Desi Cow Ghee',
      'Antique Brass Ashtalakshmi Kalash',
      'Pure Cotton Pancha & Angavastram Set',
    ],
    productIds: ['sdt-023', 'sdt-005', 'sdt-011', 'sdt-038'],
  },
  {
    id: 'bundle-varalakshmi',
    occasion: 'varalakshmi-vratham',
    titleTe: 'వరలక్ష్మీ వ్రతం & పట్టు వస్త్రం',
    titleEn: 'Varalakshmi Vratham & Festive Kit',
    subtitleTe: 'అమ్మవారి కలశం, దీపం, గద్వాల్ చీర & తాంబూలం',
    subtitleEn: 'Devi Kalash, Deepam, Gadwal Saree & Tambulam',
    itemCount: 18,
    checklistTe: [
      'పురాతన ఇత్తడి అష్టలక్ష్మి కలశం',
      'సంప్రదాయ ఇత్తడి కామాక్షి దీపం',
      'వరలక్ష్మీ వ్రతం & తాంబూలం గిఫ్ట్ సెట్టు',
      'గద్వాల్ చేనేత కాటన్ ఆలయ అంచు చీర',
    ],
    checklistEn: [
      'Antique Brass Ashtalakshmi Kalash',
      'Traditional Brass Kamakshi Deepam',
      'Varalakshmi Tambulam Return Gift Set',
      'Gadwal Handloom Cotton Temple Saree',
    ],
    productIds: ['sdt-011', 'sdt-009', 'sdt-024', 'sdt-035'],
  },
  {
    id: 'bundle-naming-ceremony',
    occasion: 'naming-ceremony',
    titleTe: 'పిల్లల నామకరణం & బహుమతి కిట్',
    titleEn: 'Kids Naming Ceremony & Heritage Gift Kit',
    subtitleTe: 'కొండపల్లి బొమ్మలు, బాల రామాయణం & సున్నుండలు',
    subtitleEn: 'Kondapalli Toys, Bala Ramayana & Ghee Sunnundalu',
    itemCount: 12,
    checklistTe: [
      'కొండపల్లి కొయ్య దశావతారం బొమ్మల సెట్',
      'పిల్లల చిత్రసహిత బాల రామాయణం',
      'దేశీ ఆవు నెయ్యి మినప సున్నుండలు',
      'ఏటికొప్పాక సహజ లక్క బొమ్మలు',
    ],
    checklistEn: [
      'Kondapalli Wooden Dasavataram Set',
      'Illustrated Bala Ramayana for Kids',
      'Traditional Ghee Minapa Sunnundalu',
      'Etikoppaka Natural-Lacquer Toy Set',
    ],
    productIds: ['sdt-043', 'sdt-047', 'sdt-025', 'sdt-044'],
  },
  {
    id: 'bundle-elder-gifting',
    occasion: 'elder-gifting',
    titleTe: 'పెద్దల ఆధ్యాత్మిక & ఆరోగ్య కానుక',
    titleEn: 'Elder Spiritual & Sattvic Gifting Kit',
    subtitleTe: 'పెద్ద అక్షరాల భగవద్గీత, సహస్రనామం & రాగి మాల్ట్',
    subtitleEn: 'Large-Print Gita, Sahasranamam & Sprouted Ragi Malt',
    itemCount: 10,
    checklistTe: [
      'పెద్ద అక్షరాల శ్రీమద్భగవద్గీత',
      'పెద్ద అక్షరాల లలితా & విష్ణు సహస్రనామం',
      'మొలకెత్తిన రాగి & చిరుధాన్యాల మాల్ట్',
      'శుద్ధ నల్లమల అడవి తేనె',
    ],
    checklistEn: [
      'Large-Print Bhagavad Gita (Telugu)',
      'Big-Font Sri Lalita & Vishnu Sahasranamam',
      'Sprouted Ragi & Millet Health Malt',
      'Raw Nallamala Forest Honey',
    ],
    productIds: ['sdt-050', 'sdt-051', 'sdt-030', 'sdt-032'],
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
    titleTe: 'ఆత్రేయపురం పూతరేకుల తయారీ',
    titleEn: 'Handcrafting Atreyapuram Pootharekulu',
    duration: '0:55',
    views: '68.1K',
    captionTe: 'స్వచ్ఛమైన బెల్లం, ఆవు నెయ్యితో సంప్రదాయ పూతరేకులు',
    captionEn: 'Watch how paper-thin rice sheets & organic jaggery come together',
    productId: 'sdt-026',
  },
  {
    id: 'reel-3',
    titleTe: 'కొండపల్లి కొయ్య బొమ్మల కళ',
    titleEn: 'Kondapalli Wooden Toy Craft',
    duration: '1:12',
    views: '31.4K',
    captionTe: 'తెల్ల పొణికి కర్రతో దశావతార విగ్రహాల చెక్కడం',
    captionEn: 'Inside Andhra’s 400-year-old GI-tagged Kondapalli woodcraft',
    productId: 'sdt-043',
  },
  {
    id: 'reel-4',
    titleTe: 'పెద్దల కోసం పెద్ద అక్షరాల గీత',
    titleEn: 'Large-Print Bhagavad Gita Preview',
    duration: '1:05',
    views: '27.9K',
    captionTe: 'కళ్లద్దాలు లేకుండానే స్పష్టంగా చదవదగిన 18pt ముద్రణ',
    captionEn: 'Strain-free 18pt Telugu & Sanskrit print crafted for elders',
    productId: 'sdt-050',
  },
];

export const TRENDING_SEARCHES = [
  { query: 'Kamakshi Deepam', te: 'కామాక్షి దీపం', en: 'Kamakshi Deepam' },
  { query: 'Pattu Saree', te: 'పట్టు చీరలు', en: 'Pattu Sarees' },
  { query: 'Sunnundalu', te: 'సున్నుండలు', en: 'Sunnundalu' },
  { query: 'Kondapalli', te: 'కొండపల్లి బొమ్మలు', en: 'Kondapalli Toys' },
  { query: 'Bhagavad Gita', te: 'భగవద్గీత', en: 'Bhagavad Gita' },
  { query: 'Pasupu', te: 'శుద్ధ పసుపు', en: 'Pure Pasupu' },
];

export const FOOD_REVIEWS = [
  {
    id: 'frev-1',
    nameTe: 'శ్రీమతి అన్నపూర్ణ దేవి',
    nameEn: 'Smt. Annapurna Devi',
    cityTe: 'గుంటూరు',
    cityEn: 'Guntur',
    rating: 5,
    quoteTe: 'ఆవకాయ, గోంగూర పచ్చడి మరియు కంది పొడి అచ్చం మా అమ్మగారు పెట్టినట్లే ఉన్నాయి. గానుగ నువ్వుల నూనె వాసన అద్భుతం!',
    quoteEn: 'The Avakaya, Guntur Gongura pickle, and Kandi Podi taste just like homemade! Pure wood-pressed sesame oil aroma.',
  },
  {
    id: 'frev-2',
    nameTe: 'శ్రీ రామకృష్ణ శర్మ',
    nameEn: 'Sri Ramakrishna Sharma',
    cityTe: 'హైదరాబాద్',
    cityEn: 'Hyderabad',
    rating: 5,
    quoteTe: 'మినుప సున్నుండలు, బెల్లం అరిసెలు మరియు చెక్కలు ఎంతో తాజాగా వచ్చాయి. ప్రిజర్వేటివ్స్ లేకపోవడం మా కుటుంబానికి చాలా నచ్చింది.',
    quoteEn: 'Minapa Sunnundalu, Bellam Ariselu, and crispy Chekkalu arrived super fresh. Zero preservatives—perfect for our elders and kids.',
  },
  {
    id: 'frev-3',
    nameTe: 'శ్రీమతి భవాని ప్రసాద్',
    nameEn: 'Smt. Bhavani Prasad',
    cityTe: 'రాజమండ్రి',
    cityEn: 'Rajahmundry',
    rating: 5,
    quoteTe: 'ఆత్రేయపురం పూతరేకులు మరియు తెలంగాణ సకినాలు పండుగకు ఆర్డర్ చేశాము. ప్యాకింగ్ కూడా ఒక్క ముక్క విరగకుండా చాలా భద్రంగా ఉంది.',
    quoteEn: 'Ordered Atreyapuram Pootharekulu and Telangana Sakinalu for the festival—crush-proof packaging and authentic traditional taste.',
  },
];

export const DEVOTEE_REVIEWS = [
  {
    id: 'rev-1',
    nameTe: 'శ్రీమతి లక్ష్మీ నరసమ్మ',
    nameEn: 'Smt. Lakshmi Narasamma',
    cityTe: 'విజయవాడ',
    cityEn: 'Vijayawada',
    rating: 5,
    quoteTe: 'కామాక్షి దీపం, గద్వాల్ చీర మరియు పెద్ద అక్షరాల సహస్రనామ పుస్తకం అన్నీ ఒకే చోట ఎంతో శుద్ధంగా లభించాయి.',
    quoteEn: 'Found our brass Kamakshi deepam, Gadwal cotton saree, and large-print Sahasranamam in one trusted store.',
  },
  {
    id: 'rev-2',
    nameTe: 'శ్రీ వేంకట సుబ్రహ్మణ్య శాస్త్రి',
    nameEn: 'Sri Venkata Subrahmanya Sastry',
    cityTe: 'హైదరాబాద్',
    cityEn: 'Hyderabad',
    rating: 5,
    quoteTe: 'మా గృహప్రవేశానికి SDT సంపూర్ణ కిట్, పంచె సెట్ మరియు ఆత్రేయపురం పూతరేకులు తీసుకున్నాము. అద్భుత నాణ్యత.',
    quoteEn: 'Ordered the Gruhapravesham kit, cotton pancha set, and Pootharekulu—every item was authentic and pure.',
  },
  {
    id: 'rev-3',
    nameTe: 'శ్రీమతి పద్మావతి',
    nameEn: 'Smt. Padmavathi R.',
    cityTe: 'తిరుపతి',
    cityEn: 'Tirupati',
    rating: 5,
    quoteTe: 'మా మనవరాళ్ళకు కొండపల్లి దశావతారం బొమ్మలు, బాల రామాయణం చాలా నచ్చాయి. ప్లాస్టిక్ లేని మంచి బహుమతి.',
    quoteEn: 'Our grandchildren loved the Kondapalli Dasavataram toys and Bala Ramayana book—zero plastic, pure heritage.',
  },
];

export const MEGA_MENU_GROUPS = [
  {
    id: 'pooja-idols',
    labelTe: 'పూజ & విగ్రహాలు',
    labelEn: 'Pooja & Idols',
    href: '/collections?hub=pooja-idols',
    links: [
      { labelTe: 'నిత్య పూజ సామగ్రి', labelEn: 'Daily Pooja Samagri', href: '/collections?category=daily-pooja' },
      { labelTe: 'ఇత్తడి దీపాలు & రాగి పాత్రలు', labelEn: 'Brass & Copperware', href: '/collections?category=brass-utensils' },
      { labelTe: 'ఆలయ దైవ విగ్రహాలు', labelEn: 'Temple-Grade Idols', href: '/collections?category=devotional-idols' },
      { labelTe: 'సంపూర్ణ వ్రత & హోమ కిట్లు', labelEn: 'Vratham & Homam Kits', href: '/collections?category=vratham-kits' },
      { labelTe: 'దేవుని ఫోటో ఫ్రేమ్స్', labelEn: 'Deity Photo Frames', href: '/collections?category=photo-frames' },
    ],
  },
  {
    id: 'traditional-foods',
    labelTe: 'సంప్రదాయ ఆహారాలు',
    labelEn: 'Traditional Foods',
    href: '/collections?hub=traditional-foods',
    links: [
      { labelTe: 'సున్నుండలు & అరిసెలు', labelEn: 'Sunnundalu & Ariselu', href: '/products/traditional-minapa-sunnundalu-ghee' },
      { labelTe: 'ఆత్రేయపురం పూతరేకులు', labelEn: 'Atreyapuram Pootharekulu', href: '/products/atreyapuram-bellam-pootharekulu' },
      { labelTe: 'సాత్విక ఆవకాయ & గోంగూర', labelEn: 'No-Garlic Andhra Pickles', href: '/products/andhra-avakaya-gongura-pickle-combo' },
      { labelTe: 'రాగి మాల్ట్ & అడవి తేనె', labelEn: 'Ragi Malt & Forest Honey', href: '/products/sprouted-ragi-millet-health-malt' },
      { labelTe: 'కట్టె గానుగ నువ్వుల నూనె', labelEn: 'Wood-Pressed Sesame Oil', href: '/products/wood-pressed-sesame-oil-ganuga' },
    ],
  },
  {
    id: 'heritage-attire',
    labelTe: 'సంప్రదాయ వస్త్రాలు',
    labelEn: 'Heritage Attire',
    href: '/collections?hub=heritage-attire',
    links: [
      { labelTe: 'పట్టు చీరలు & లంగా ఓణీ', labelEn: 'Sarees & Langa Voni', href: '/collections?category=womens-attire' },
      { labelTe: 'పురుషుల పంచె & కుర్తా', labelEn: 'Men’s Pancha & Kurta', href: '/collections?category=mens-attire' },
      { labelTe: 'పిల్లల పట్టు పావడై & ధోతీ', labelEn: 'Kids Traditional Wear', href: '/collections?category=kids-attire' },
    ],
  },
  {
    id: 'toys-kids-books',
    labelTe: 'బొమ్మలు & పిల్లల పుస్తకాలు',
    labelEn: 'Toys & Kids Books',
    href: '/collections?hub=toys-kids-books',
    links: [
      { labelTe: 'కొండపల్లి & ఏటికొప్పాక బొమ్మలు', labelEn: 'Kondapalli & Etikoppaka Toys', href: '/collections?category=kids-toys' },
      { labelTe: 'అష్టాచెమ్మా & వైకుంఠపాళి', labelEn: 'Heritage Board Games', href: '/products/ashtachamma-vaikunthapali-wooden-board' },
      { labelTe: 'పిల్లల రామాయణం & భాగవతం', labelEn: 'Kids Mythology Story Books', href: '/collections?category=kids-books' },
    ],
  },
  {
    id: 'spiritual-books',
    labelTe: 'పెద్దల భక్తి గ్రంథాలు',
    labelEn: 'Spiritual Books',
    href: '/collections?hub=spiritual-books',
    links: [
      { labelTe: 'పెద్ద అక్షరాల భగవద్గీత', labelEn: 'Large-Print Bhagavad Gita', href: '/products/large-print-bhagavad-gita-telugu' },
      { labelTe: 'లలితా & విష్ణు సహస్రనామం', labelEn: 'Big-Font Sahasranamam', href: '/products/large-print-lalita-vishnu-sahasranamam' },
      { labelTe: 'నిత్య పారాయణ స్తోత్ర నిధి', labelEn: 'Nitya Parayana Stotra Nidhi', href: '/products/nitya-parayana-stotra-nidhi-elders' },
    ],
  },
];

export interface FoodSubcategoryInfo {
  slug: FoodSubcategorySlug;
  nameTe: string;
  nameEn: string;
  subtitleTe: string;
  subtitleEn: string;
  emoji: string;
}

export const FOOD_SUBCATEGORIES: FoodSubcategoryInfo[] = [
  {
    slug: 'foods-savouries',
    nameTe: 'కారం తినుబండారాలు',
    nameEn: 'Traditional Savouries',
    subtitleTe: 'చెక్కలు, చక్రాలు, సకినాలు, కారపూస, మిక్స్చర్',
    subtitleEn: 'Chekkalu, Chakralu, Sakinalu, Karapoosa & Mixture',
    emoji: '🥨',
  },
  {
    slug: 'foods-sweets',
    nameTe: 'తీపి వంటకాలు',
    nameEn: 'Traditional Sweets',
    subtitleTe: 'బెల్లం అరిసెలు, సున్నుండలు, పూతరేకులు, లడ్డు',
    subtitleEn: 'Bellam Ariselu, Sunnundalu, Pootharekulu & Laddu',
    emoji: '🍯',
  },
  {
    slug: 'foods-pickles',
    nameTe: 'ఆవకాయ & పచ్చళ్లు',
    nameEn: 'Authentic Pickles',
    subtitleTe: 'ఆవకాయ, మాగాయ, గోంగూర, అల్లం & నిమ్మకాయ',
    subtitleEn: 'Avakaya, Magaya, Guntur Gongura, Allam & Lemon',
    emoji: '🥭',
  },
  {
    slug: 'foods-podis',
    nameTe: 'కారం పొడులు',
    nameEn: 'Traditional Podis',
    subtitleTe: 'కంది పొడి, కరివేపాకు, నల్ల కారం & నువ్వుల పొడి',
    subtitleEn: 'Kandi Podi, Karivepaku, Idli Karam & Nuvvula Podi',
    emoji: '🌶️',
  },
  {
    slug: 'foods-organic',
    nameTe: 'సేంద్రియ ఆహారాలు & నెయ్యి',
    nameEn: 'Organic Oils, Ghee & Millets',
    subtitleTe: 'A2 ఆవు నెయ్యి, గానుగ నూనెలు, అడవి తేనె & రాగి జావ',
    subtitleEn: 'A2 Bilona Ghee, Wood-Pressed Oils, Honey & Millets',
    emoji: '🧈',
  },
];

export const FOOD_TRENDING_SEARCHES = [
  { te: 'చెక్కలు', en: 'Chekkalu', query: 'Chekkalu' },
  { te: 'సున్నుండలు', en: 'Sunnundalu', query: 'Sunnundalu' },
  { te: 'ఆవకాయ', en: 'Avakaya', query: 'Avakaya' },
  { te: 'పూతరేకులు', en: 'Pootharekulu', query: 'Pootharekulu' },
  { te: 'బెల్లం అరిసెలు', en: 'Bellam Ariselu', query: 'Ariselu' },
  { te: 'సకినాలు', en: 'Sakinalu', query: 'Sakinalu' },
  { te: 'కంది పొడి', en: 'Kandi Podi', query: 'Kandi Podi' },
  { te: 'A2 ఆవు నెయ్యి', en: 'A2 Cow Ghee', query: 'Ghee' },
];
