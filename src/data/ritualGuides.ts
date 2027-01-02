/**
 * SDT Store — సనాతన దివ్య తత్త్వం (Sanatana Divya Tattvam)
 * Bilingual (Telugu + English) Ritual Guides, Pooja Vidhi & Festival Naivedyam Library
 */

export interface RitualStep {
  stepNumber: number;
  titleTe: string;
  titleEn: string;
  detailTe: string;
  detailEn: string;
}

export interface RitualGuide {
  id: string;
  slug: string;
  category: 'daily' | 'vratham' | 'festival-naivedyam' | 'homam';
  titleTe: string;
  titleEn: string;
  summaryTe: string;
  summaryEn: string;
  bestDaysTe: string;
  bestDaysEn: string;
  durationTe: string;
  durationEn: string;
  shlokaSanskrit: string;
  shlokaTe: string;
  shlokaMeaningEn: string;
  samagriTe: string[];
  samagriEn: string[];
  naivedyamTe: string;
  naivedyamEn: string;
  steps: RitualStep[];
  relatedProductSlugs: string[];
}

export const RITUAL_GUIDES: RitualGuide[] = [
  {
    id: 'rg-01',
    slug: 'nitya-deeparadhana-daily-pooja',
    category: 'daily',
    titleTe: 'నిత్య దీపారాధన & గృహ పూజా విధానం',
    titleEn: 'Nitya Deeparadhana & Daily Home Pooja Vidhi',
    summaryTe:
      'ఉదయం బ్రహ్మ ముహూర్తంలో మరియు సాయంత్రం సంధ్యా వేళలో ఇంట్లో శాస్త్రోక్తంగా దీపం వెలిగించి పూజ చేసే సరళమైన క్రమం.',
    summaryEn:
      'A serene, Shastra-aligned step-by-step routine for lighting your daily morning and evening lamp and performing home worship.',
    bestDaysTe: 'ప్రతిరోజూ (ఉదయం 5:00–7:30, సాయంత్రం 6:00–7:00)',
    bestDaysEn: 'Daily (Morning 5:00–7:30 AM & Evening 6:00–7:00 PM)',
    durationTe: '15–20 నిమిషాలు',
    durationEn: '15–20 minutes',
    shlokaSanskrit: 'शुभं करोति कल्याणमारोग्यं धनसम्पदः । शत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तु ते ॥',
    shlokaTe: 'శుభం కరోతి కళ్యాణం ఆరోగ్యం ధనసంపదః | శత్రుబుద్ధి వినాశాయ దీపజ్యోతిర్నమోస్తుతే ||',
    shlokaMeaningEn:
      'Salutations to the sacred lamp flame that brings auspiciousness, well-being, health, prosperity, and dispels negativity.',
    samagriTe: [
      'ఇత్తడి కామాక్షి లేదా కుందు దీపం',
      'శుద్ధ ఆవు నెయ్యి లేదా నువ్వుల నూనె',
      'జత చేసిన గట్టి పత్తి వత్తులు (2 వత్తులు కలిపి)',
      'పసుపు, కుంకుమ, అక్షతలు & పుష్పాలు',
      'రాగి పంచపాత్ర, ఉద్ధరణి & శుద్ధ జలం',
      'పచ్చ కర్పూరం & దశాంగం/సాంబ్రాణి ధూపం',
    ],
    samagriEn: [
      'Brass Kamakshi or traditional Kundu Deepam',
      'Pure Desi Cow Ghee or cold-pressed Sesame Oil',
      'Paired hand-rolled cotton wicks (Gatti Vattulu)',
      'Pure Pasupu, Kumkum, Akshata & fresh flowers',
      'Copper Panchapatra, Udharini & clean water',
      'Bhimseni Pachha Karpooram & Dasangam/Sambrani dhoop',
    ],
    naivedyamTe: 'బెల్లం ముక్క, పాలు, పండ్లు లేదా సున్నుండలు / లడ్డు',
    naivedyamEn: 'Jaggery, milk, seasonal fruits, or traditional Sunnundalu / Laddu',
    steps: [
      {
        stepNumber: 1,
        titleTe: 'ఆచమనం & సంకల్పం',
        titleEn: 'Achamanam & Sankalpam',
        detailTe: 'రాగి పంచపాత్రలోని శుద్ధ జలంతో మూడుసార్లు ఆచమనం చేసి, పూజా పీఠంపై గంగాజలం ప్రోక్షణ చేయండి.',
        detailEn: 'Perform three sips of Achamanam using your copper Panchapatra and sprinkle Gangajal around the altar.',
      },
      {
        stepNumber: 2,
        titleTe: 'దీపారాధన',
        titleEn: 'Lighting the Sacred Deepam',
        detailTe: 'ఇత్తడి దీపానికి పసుపు కుంకుమ బొట్లు పెట్టి, రెండు వత్తులను కలిపి ఆవు నెయ్యితో తూర్పు ముఖంగా వెలిగించండి.',
        detailEn: 'Adorn the brass lamp with turmeric and kumkum, place paired cotton wicks in pure cow ghee, and light facing East.',
      },
      {
        stepNumber: 3,
        titleTe: 'గణపతి ప్రార్థన & ఇష్టదైవ అర్చన',
        titleEn: 'Ganesha Invocation & Archana',
        detailTe: 'ముందుగా వినాయకునికి నమస్కరించి, ఆపై మీ ఇష్టదైవానికి అష్టోత్తర నామాలతో పుష్పాలు, కుంకుమ సమర్పించండి.',
        detailEn: 'Invoke Lord Ganesha first, then offer flowers, tulasi/bilva, and kumkum to your Ishta Devata with Ashtottara Namavali.',
      },
      {
        stepNumber: 4,
        titleTe: 'ధూపం, నైవేద్యం & కర్పూర హారతి',
        titleEn: 'Dhoop, Naivedyam & Karpoora Harathi',
        detailTe: 'సాంబ్రాణి లేదా దశాంగం ధూపం చూపి, నైవేద్యం సమర్పించి, గంట వాయిస్తూ పచ్చ కర్పూర హారతి ఇవ్వండి.',
        detailEn: 'Offer Dasangam/Sambrani dhoop, present Naivedyam with water circling, and offer Bhimseni camphor Harathi while ringing the bell.',
      },
    ],
    relatedProductSlugs: [
      'brass-kamakshi-deepam',
      'pure-desi-cow-ghee-pooja',
      'gatti-vattulu-handrolled-cotton-wicks',
      'bhimseni-pachha-karpooram',
    ],
  },
  {
    id: 'rg-02',
    slug: 'festival-naivedyam-prasadam-guide',
    category: 'festival-naivedyam',
    titleTe: 'పండుగ నైవేద్యాలు & సంప్రదాయ పిండివంటల విధి',
    titleEn: 'Traditional Festival Naivedyam & Prasadam Guide',
    summaryTe:
      'సంక్రాంతి, ఉగాది, వినాయక చవితి, వరలక్ష్మీ వ్రతం మరియు దీపావళి పండుగలలో దేవునికి సమర్పించే శుద్ధ సాత్విక నైవేద్యాలు & సంప్రదాయ తెలుగు పిండివంటల ప్రాముఖ్యత.',
    summaryEn:
      'Discover which traditional Telugu sweets and sattvic prasadams are offered during Sankranti, Ugadi, Varalakshmi Vratham, and Diwali—and how to present Naivedyam.',
    bestDaysTe: 'సంక్రాంతి, ఉగాది, పౌర్ణమి, శుక్రవారం & శనివారం',
    bestDaysEn: 'Sankranti, Ugadi, Purnima, Fridays & Saturdays',
    durationTe: '10–15 నిమిషాలు',
    durationEn: '10–15 minutes',
    shlokaSanskrit: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति । तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
    shlokaTe: 'పత్రం పుష్పం ఫలం తోయం యో మే భక్త్యా ప్రయచ్ఛతి | తదహం భక్త్యుపహృతమశ్నామి ప్రయతాత్మనః ||',
    shlokaMeaningEn:
      'Whoever offers Me with pure devotion a leaf, a flower, a fruit, or water—I lovingly accept that offering of a devoted heart. (Bhagavad Gita 9.26)',
    samagriTe: [
      'శుద్ధ ఆవు నెయ్యితో చేసిన బెల్లం అరిసెలు & సున్నుండలు',
      'బూందీ లడ్డు / రవ్వ లడ్డు / బొబ్బట్లు',
      'ఆత్రేయపురం పూతరేకులు & నువ్వుల లడ్డు',
      'శుభ్రమైన ఇత్తడి నైవేద్య పళ్లెం & తులసి దళాలు',
      'రాగి పంచపాత్రలో శుద్ధ జలం',
    ],
    samagriEn: [
      'Pure cow-ghee Bellam Ariselu & Minapa Sunnundalu',
      'Boondi Laddu, Rava Laddu, or traditional Bobbatlu',
      'Atreyapuram Pootharekulu & Nuvvula Laddu',
      'Dedicated Brass Naivedyam plate & fresh Tulasi leaves',
      'Pure water in Copper Panchapatra',
    ],
    naivedyamTe: 'సంక్రాంతి: బెల్లం అరిసెలు & నువ్వుల లడ్డు • ఉగాది: బొబ్బట్లు • వ్రతాలు: రవ్వ కేసరి & సున్నుండలు',
    naivedyamEn: 'Sankranti: Bellam Ariselu & Nuvvula Laddu • Ugadi: Bobbatlu • Vrathams: Rava Kesari & Sunnundalu',
    steps: [
      {
        stepNumber: 1,
        titleTe: 'సాత్విక శుద్ధత (రుచి చూడకుండా)',
        titleEn: 'Prepare / Unpack with Sattvic Purity',
        detailTe: 'నైవేద్యం కోసం ఉంచిన పిండివంటలను ముందుగా రుచి చూడకుండా శుభ్రమైన ఇత్తడి లేదా వెండి పళ్లెంలో అమర్చండి.',
        detailEn: 'Arrange fresh homemade sweets on a dedicated brass or silver plate without tasting beforehand.',
      },
      {
        stepNumber: 2,
        titleTe: 'తులసి దళం & ఆవు నెయ్యి సమర్పణ',
        titleEn: 'Place Tulasi Leaf & Drop of Pure Ghee',
        detailTe: 'విష్ణు/వేంకటేశ్వర నైవేద్యంపై ఒక తులసి దళం మరియు చిటికెడు శుద్ధ ఆవు నెయ్యి వేయడం అత్యంత శుభప్రదం.',
        detailEn: 'Place a fresh Tulasi leaf (for Vishnu/Venkateswara) and a few drops of pure cow ghee over the offering.',
      },
      {
        stepNumber: 3,
        titleTe: 'ప్రాణాహుతి & ప్రసాద స్వీకరణ',
        titleEn: 'Pranahuti Mantra & Family Prasadam',
        detailTe: 'పళ్లెం చుట్టూ జలం తిప్పి, "ఓం ప్రాణాయ స్వాహా" అంటూ ఐదు ముద్రలతో సమర్పించి, హారతి తర్వాత కుటుంబమంతా ప్రసాదంగా స్వీకరించండి.',
        detailEn: 'Circle clean water around the plate, recite the five Pranahuti mantras, offer Harathi, and share the blessed prasadam with family.',
      },
    ],
    relatedProductSlugs: [
      'pure-desi-cow-ghee-pooja',
      'brass-nakshi-pooja-thali',
      'pure-copper-panchapatra-udharini',
    ],
  },
  {
    id: 'rg-03',
    slug: 'satyanarayana-swamy-vratham-guide',
    category: 'vratham',
    titleTe: 'శ్రీ సత్యనారాయణ స్వామి వ్రత విధానం',
    titleEn: 'Sri Satyanarayana Swamy Vratham Guide',
    summaryTe:
      'గృహప్రవేశం, వివాహం, పౌర్ణమి లేదా కోరిన కోరికలు నెరవేరినప్పుడు సకుటుంబంగా ఆచరించే ఐదు అధ్యాయాల సత్యనారాయణ వ్రత క్రమం.',
    summaryEn:
      'Step-by-step family guide to performing Sri Satyanarayana Swamy Vratham on Purnima, Ekadashi, or auspicious family milestones.',
    bestDaysTe: 'పౌర్ణమి, ఏకాదశి, కార్తీక మాసం లేదా ఏదైనా శుభదినం',
    bestDaysEn: 'Purnima, Ekadashi, Karthika Masam, or any auspicious day',
    durationTe: '60–90 నిమిషాలు',
    durationEn: '60–90 minutes',
    shlokaSanskrit: 'सत्यव्रतं सत्यपरं त्रिसत्यं सत्यस्य योनिं निहितं च सत्ये ।',
    shlokaTe: 'సత్యవ్రతం సత్యపరం త్రిసత్యం సత్యస్య యోనిం నిహితం చ సత్యే |',
    shlokaMeaningEn:
      'We bow to the Supreme Lord of Truth—embodiment of eternal truth in past, present, and future.',
    samagriTe: [
      'సంపూర్ణ సత్యనారాయణ స్వామి వ్రత కిట్ (28 వస్తువులు)',
      'కలశ చెంబు, 5 మామిడి ఆకులు, కొబ్బరికాయ & కొత్త వస్త్రం',
      'సపాద భక్ష్యం (గోధుమ రవ్వ, ఆవు నెయ్యి, పాలు, పంచదార/బెల్లం ప్రసాదం)',
      'తులసి దళాలు, పుష్పాలు, తమలపాకులు & వక్కలు',
    ],
    samagriEn: [
      'Complete 28-item Satyanarayana Swamy Vratham Kit',
      'Brass/Copper Kalash, 5 mango leaves, coconut & new blouse piece',
      'Sapada Bhakshyam (wheat rava, pure cow ghee, milk & jaggery/sugar)',
      'Tulasi leaves, fresh flowers, betel leaves & areca nuts',
    ],
    naivedyamTe: 'సపాద భక్ష్యం (గోధుమ రవ్వ ప్రసాదం) & పంచామృతం',
    naivedyamEn: 'Sapada Bhakshyam (wheat rava kesari) & Panchamrutam',
    steps: [
      {
        stepNumber: 1,
        titleTe: 'మంటప అలంకరణ & కలశ స్థాపన',
        titleEn: 'Mandapam Setup & Kalasha Sthapana',
        detailTe: 'తూర్పు ముఖంగా పీఠం ఏర్పాటు చేసి, కొత్త వస్త్రంపై బియ్యం పోసి, కలశం స్థాపించి స్వామివారి చిత్రపటాన్ని అలంకరించండి.',
        detailEn: 'Prepare an East-facing altar with fresh cloth, rice bed, sacred Kalasha with mango leaves, and Lord Satyanarayana’s frame.',
      },
      {
        stepNumber: 2,
        titleTe: 'గణపతి పూజ & నవగ్రహ ఆరాధన',
        titleEn: 'Ganapathi Pooja & Navagraha Invocation',
        detailTe: 'పసుపు గణపతిని పూజించి, అష్టదిక్పాలకులు మరియు నవగ్రహాలను అక్షతలతో ఆవాహన చేయండి.',
        detailEn: 'Worship Pasupu Ganapathi first and invoke the Navagrahas with turmeric akshata and flowers.',
      },
      {
        stepNumber: 3,
        titleTe: 'సత్యనారాయణ అష్టోత్తర అర్చన & 5 అధ్యాయాల కథ',
        titleEn: 'Ashtottara Archana & 5-Chapter Vratha Katha',
        detailTe: 'తులసి దళాలతో అర్చన చేసి, కుటుంబ సభ్యులందరూ కలిసి ఐదు అధ్యాయాల సత్యనారాయణ వ్రత కథను శ్రద్ధగా వినండి.',
        detailEn: 'Perform Tulasi Archana and read/listen attentively to all five chapters of the sacred Vratha Katha together.',
      },
      {
        stepNumber: 4,
        titleTe: 'సపాద భక్ష్య నైవేద్యం & బంధుమిత్రులకు ప్రసాదం',
        titleEn: 'Sapada Bhakshyam Offering & Distribution',
        detailTe: 'గోధుమ రవ్వ ప్రసాదాన్ని నివేదించి, మంగళ హారతి తర్వాత బంధుమిత్రులకు ప్రసాదం మరియు తాంబూలం అందజేయండి.',
        detailEn: 'Offer Sapada Bhakshyam, perform Mangala Harathi, and share the blessed prasadam and Tambulam with guests.',
      },
    ],
    relatedProductSlugs: [
      'satyanarayana-swamy-vratham-complete-kit',
      'brass-ashtalakshmi-kalash-lota',
      'srinivasa-kalyanam-gold-foil-frame',
    ],
  },
  {
    id: 'rg-04',
    slug: 'varalakshmi-vratham-kalasha-guide',
    category: 'vratham',
    titleTe: 'శ్రీ వరలక్ష్మీ వ్రతం & కలశ పూజా విధానం',
    titleEn: 'Varalakshmi Vratham & Kalasha Pooja Guide',
    summaryTe:
      'శ్రావణ మాసంలో పౌర్ణమికి ముందు వచ్చే శుక్రవారం నాడు అష్టలక్ష్మీ కటాక్షం కోసం ఆచరించే మంగళప్రదమైన వరలక్ష్మీ వ్రత క్రమం.',
    summaryEn:
      'Traditional Shravana Friday worship of Goddess Varalakshmi with Kalasha Alankaram, Toram thread, and auspicious Tambulam Vayanam.',
    bestDaysTe: 'శ్రావణ మాస శుక్ల పక్ష శుక్రవారం',
    bestDaysEn: 'Friday before Shravana Purnima',
    durationTe: '60 నిమిషాలు',
    durationEn: '60 minutes',
    shlokaSanskrit: 'पद्मासने पद्मकरे सर्वलोकैकपूजिते । नारायणप्रिये देवि सुप्रीता भव सर्वदा ॥',
    shlokaTe: 'పద్మాసనే పద్మకరే సర్వలోకైకపూజితే | నారాయణప్రియే దేవి సుప్రీతా భవ సర్వదా ||',
    shlokaMeaningEn:
      'O Goddess seated on the lotus, holding lotuses, revered by all worlds and beloved of Narayana—be forever pleased with us.',
    samagriTe: [
      'ఇత్తడి అష్టలక్ష్మి కలశం & అమ్మవారి ముఖం',
      'పసుపు, కుంకుమ, 9 ముడుల తోరం దారం',
      'తామర పువ్వులు, మల్లెపూలు & మామిడి తోరణం',
      'ముత్తైదువులకు తాంబూలం & వాయనం సెట్లు',
    ],
    samagriEn: [
      'Brass Ashtalakshmi Kalash & Devi face ornament',
      'Pure Pasupu, Kumkum & 9-knot sacred Toram thread',
      'Lotus flowers, jasmine garlands & mango leaf toranam',
      'Tambulam & Vayanam return gift pouches for guests',
    ],
    naivedyamTe: 'పూర్ణం బూరెలు, బొబ్బట్లు, పులిహోర, పరమాన్నం & శనగలు',
    naivedyamEn: 'Purnam Boorelu, Bobbatlu, Pulihora, Paramannam & soaked chickpeas',
    steps: [
      {
        stepNumber: 1,
        titleTe: 'కలశ అలంకరణ & తోర పూజ',
        titleEn: 'Kalasha Alankaram & Toram Worship',
        detailTe: 'అష్టలక్ష్మి కలశంలో జలం, అక్షతలు, నాణెం వేసి అమ్మవారి రూపాన్ని అలంకరించి, 9 ముడుల పసుపు తోరాన్ని పూజించండి.',
        detailEn: 'Fill the Ashtalakshmi Kalash with water, akshata, and coin; dress with silk cloth and worship the 9-knot turmeric Toram.',
      },
      {
        stepNumber: 2,
        titleTe: 'అష్టలక్ష్మీ అష్టోత్తర & కుంకుమార్చన',
        titleEn: 'Ashtalakshmi Archana & Kumkumarchana',
        detailTe: 'లక్ష్మీ అష్టోత్తర శతనామావళి మరియు కనకధారా స్తోత్రం పఠిస్తూ కుంకుమార్చన చేయండి.',
        detailEn: 'Perform Kumkumarchana while reciting Lakshmi Ashtottaram and Sri Kanakadhara Stotram.',
      },
      {
        stepNumber: 3,
        titleTe: 'తోర బంధనం & తాంబూలం వాయనం',
        titleEn: 'Tying the Toram & Presenting Tambulam',
        detailTe: 'నైవేద్యం, హారతి అనంతరం కుడి చేతికి తోరం కట్టుకుని, ముత్తైదువులకు భక్తితో తాంబూలం వాయనం సమర్పించండి.',
        detailEn: 'After Naivedyam and Harathi, tie the sacred Toram on the right wrist and present Tambulam Vayanam to invited guests.',
      },
    ],
    relatedProductSlugs: [
      'brass-ashtalakshmi-kalash-lota',
      'varalakshmi-vratham-tambulam-gift-set',
      'sacred-saffron-kumkum-powder',
    ],
  },
];
