export type ChhattisgarhDivision = 'Raipur' | 'Durg' | 'Bilaspur' | 'Bastar' | 'Surguja';

export interface ChhattisgarhHighway {
  id: string;
  code: string;
  name: string;
  nameHi: string;
  corridor: string;
  corridorHi: string;
  coordinates: [number, number][]; // [lon, lat]
  labelCoord: [number, number];
}

export interface ChhattisgarhRiver {
  id: string;
  name: string;
  nameHi: string;
  coordinates: [number, number][]; // [lon, lat]
  labelCoord: [number, number];
}

export interface ChhattisgarhDivisionMeta {
  id: ChhattisgarhDivision;
  name: string;
  nameHi: string;
  hq: string;
  districtCount: number;
  lon: number;
  lat: number;
  zoom: number;
}

export interface NeighborStateLabel {
  id: string;
  name: string;
  nameHi: string;
  lon: number;
  lat: number;
}

export interface TopoDistrictMeta {
  topoName: string;
  displayName: string;
  nameHi: string;
  division: ChhattisgarhDivision;
  hq: string;
  note: string;
  noteHi: string;
}

export const CG_DIVISIONS: ChhattisgarhDivisionMeta[] = [
  {
    id: 'Raipur',
    name: 'Raipur Division',
    nameHi: 'रायपुर संभाग',
    hq: 'Raipur',
    districtCount: 5,
    lon: 81.95,
    lat: 21.05,
    zoom: 6.2,
  },
  {
    id: 'Durg',
    name: 'Durg Division',
    nameHi: 'दुर्ग संभाग',
    hq: 'Durg',
    districtCount: 7,
    lon: 81.18,
    lat: 21.35,
    zoom: 6.0,
  },
  {
    id: 'Bilaspur',
    name: 'Bilaspur Division',
    nameHi: 'बिलासपुर संभाग',
    hq: 'Bilaspur',
    districtCount: 8,
    lon: 82.45,
    lat: 22.12,
    zoom: 5.8,
  },
  {
    id: 'Bastar',
    name: 'Bastar Division',
    nameHi: 'बस्तर संभाग',
    hq: 'Jagdalpur',
    districtCount: 7,
    lon: 81.45,
    lat: 19.25,
    zoom: 5.6,
  },
  {
    id: 'Surguja',
    name: 'Surguja Division',
    nameHi: 'सरगुजा संभाग',
    hq: 'Ambikapur',
    districtCount: 6,
    lon: 83.1,
    lat: 23.15,
    zoom: 5.8,
  },
];

export const CG_ALL_33_DISTRICTS: {
  name: string;
  division: ChhattisgarhDivision;
}[] = [
  // Raipur Division (5)
  { name: 'Raipur', division: 'Raipur' },
  { name: 'Baloda Bazar-Bhatapara', division: 'Raipur' },
  { name: 'Dhamtari', division: 'Raipur' },
  { name: 'Gariaband', division: 'Raipur' },
  { name: 'Mahasamund', division: 'Raipur' },
  // Durg Division (7)
  { name: 'Durg', division: 'Durg' },
  { name: 'Balod', division: 'Durg' },
  { name: 'Bemetara', division: 'Durg' },
  { name: 'Kabirdham', division: 'Durg' },
  { name: 'Rajnandgaon', division: 'Durg' },
  { name: 'Khairagarh-Chhuikhadan-Gandai', division: 'Durg' },
  { name: 'Mohla-Manpur-Ambagarh Chowki', division: 'Durg' },
  // Bilaspur Division (8)
  { name: 'Bilaspur', division: 'Bilaspur' },
  { name: 'Gaurela-Pendra-Marwahi', division: 'Bilaspur' },
  { name: 'Janjgir-Champa', division: 'Bilaspur' },
  { name: 'Korba', division: 'Bilaspur' },
  { name: 'Mungeli', division: 'Bilaspur' },
  { name: 'Raigarh', division: 'Bilaspur' },
  { name: 'Sakti', division: 'Bilaspur' },
  { name: 'Sarangarh-Bilaigarh', division: 'Bilaspur' },
  // Bastar Division (7)
  { name: 'Bastar', division: 'Bastar' },
  { name: 'Bijapur', division: 'Bastar' },
  { name: 'Dakshin Bastar Dantewada', division: 'Bastar' },
  { name: 'Kanker', division: 'Bastar' },
  { name: 'Kondagaon', division: 'Bastar' },
  { name: 'Narayanpur', division: 'Bastar' },
  { name: 'Sukma', division: 'Bastar' },
  // Surguja Division (6)
  { name: 'Surguja', division: 'Surguja' },
  { name: 'Balrampur-Ramanujganj', division: 'Surguja' },
  { name: 'Jashpur', division: 'Surguja' },
  { name: 'Koriya', division: 'Surguja' },
  { name: 'Manendragarh-Chirmiri-Bharatpur', division: 'Surguja' },
  { name: 'Surajpur', division: 'Surguja' },
];

export const CG_TOPO_DISTRICT_META: Record<string, TopoDistrictMeta> = {
  Raipur: {
    topoName: 'Raipur',
    displayName: 'Raipur',
    nameHi: 'रायपुर',
    division: 'Raipur',
    hq: 'Raipur / Nava Raipur',
    note: 'State capital & Nava Raipur administrative core; junction of NH-53, NH-30, and NH-130.',
    noteHi: 'राज्य की राजधानी व नवा रायपुर प्रशासनिक केंद्र; NH-53, NH-30 और NH-130 का संगम।',
  },
  'Baloda Bazar': {
    topoName: 'Baloda Bazar',
    displayName: 'Baloda Bazar-Bhatapara',
    nameHi: 'बलौदा बाज़ार-भाटापारा',
    division: 'Raipur',
    hq: 'Baloda Bazar',
    note: 'Major cement-belt corridor & Barnawapara Wildlife Sanctuary region.',
    noteHi: 'प्रमुख सीमेंट औद्योगिक क्षेत्र व बारनवापारा अभयारण्य।',
  },
  Dhamtari: {
    topoName: 'Dhamtari',
    displayName: 'Dhamtari',
    nameHi: 'धमतरी',
    division: 'Raipur',
    hq: 'Dhamtari',
    note: 'Mahanadi headwaters, Gangrel Dam (Ravishankar Sagar), and NH-30 gateway to Bastar.',
    noteHi: 'महानदी उद्गम क्षेत्र, गंगरेल बाँध व बस्तर का प्रवेश द्वार।',
  },
  Gariaband: {
    topoName: 'Gariaband',
    displayName: 'Gariaband',
    nameHi: 'गरियाबंद',
    division: 'Raipur',
    hq: 'Gariaband',
    note: 'Home to Rajim Triveni Sangam and Udanti-Sitanadi Tiger Reserve.',
    noteHi: 'राजिम त्रिवेणी संगम व उदंती-सीतानदी टाइगर रिज़र्व।',
  },
  Mahasamund: {
    topoName: 'Mahasamund',
    displayName: 'Mahasamund',
    nameHi: 'महासमुंद',
    division: 'Raipur',
    hq: 'Mahasamund',
    note: 'Eastern NH-53 corridor toward Odisha and historic Sirpur along the Mahanadi.',
    noteHi: 'ओडिशा सीमा पर NH-53 मार्ग व महानदी तट पर ऐतिहासिक सिरपुर।',
  },
  Durg: {
    topoName: 'Durg',
    displayName: 'Durg (incl. Bhilai)',
    nameHi: 'दुर्ग (भिलाई सहित)',
    division: 'Durg',
    hq: 'Durg',
    note: 'Twin-city industrial & education hub (Bhilai Steel Plant, IIT Bhilai, Sector-9 Hospital).',
    noteHi: 'भिलाई इस्पात संयंत्र, IIT भिलाई व सेक्टर-9 अस्पताल वाला प्रमुख औद्योगिक संभाग।',
  },
  Balod: {
    topoName: 'Balod',
    displayName: 'Balod',
    nameHi: 'बालोद',
    division: 'Durg',
    hq: 'Balod',
    note: 'Iron-ore corridor (Dalli-Rajhara) and Tandula Reservoir.',
    noteHi: 'दल्ली-राजहरा लौह अयस्क बेल्ट व तांदुला जलाशय।',
  },
  Bametara: {
    topoName: 'Bametara',
    displayName: 'Bemetara',
    nameHi: 'बेमेतरा',
    division: 'Durg',
    hq: 'Bemetara',
    note: 'Shivnath basin agricultural plain linking Raipur–Kawardha NH-30.',
    noteHi: 'शिवनाथ बेसिन का कृषि क्षेत्र व रायपुर–कवर्धा NH-30 मार्ग।',
  },
  Kabeerdham: {
    topoName: 'Kabeerdham',
    displayName: 'Kabirdham (Kawardha)',
    nameHi: 'कबीरधाम (कवर्धा)',
    division: 'Durg',
    hq: 'Kawardha',
    note: 'Maikal hills, Bhoramdeo Temple, and Chilpi Ghat border toward Kanha (MP).',
    noteHi: 'मैकल पर्वत श्रेणी, भोरमदेव मंदिर व चिल्पी घाटी सीमा।',
  },
  Rajnandgaon: {
    topoName: 'Rajnandgaon',
    displayName: 'Rajnandgaon (incl. KCG & MMAC)',
    nameHi: 'राजनांदगांव',
    division: 'Durg',
    hq: 'Rajnandgaon',
    note: 'Western NH-53 & rail gateway toward Nagpur; Dongargarh Bamleshwari hills.',
    noteHi: 'नागपुर मार्ग पर पश्चिमी NH-53 व रेल प्रवेश द्वार; डोंगरगढ़ बम्लेश्वरी पहाड़ी।',
  },
  Bilaspur: {
    topoName: 'Bilaspur',
    displayName: 'Bilaspur (incl. GPM)',
    nameHi: 'बिलासपुर (GPM सहित)',
    division: 'Bilaspur',
    hq: 'Bilaspur',
    note: 'Judicial capital (CG High Court), SECR Railway HQ, and Gaurela-Pendra-Marwahi hills.',
    noteHi: 'छत्तीसगढ़ उच्च न्यायालय, SECR रेलवे मुख्यालय व गौरेला-पेंड्रा-मरवाही क्षेत्र।',
  },
  Mungeli: {
    topoName: 'Mungeli',
    displayName: 'Mungeli',
    nameHi: 'मुंगेली',
    division: 'Bilaspur',
    hq: 'Mungeli',
    note: 'Gateway to Achanakmar Tiger Reserve and Amarkantak plateau approaches.',
    noteHi: 'अचानकमार टाइगर रिज़र्व व अमरकंटक मार्ग का प्रमुख ज़िला।',
  },
  'Janjgir Champa': {
    topoName: 'Janjgir Champa',
    displayName: 'Janjgir-Champa (incl. Sakti)',
    nameHi: 'जांजगीर-चांपा (सक्ति सहित)',
    division: 'Bilaspur',
    hq: 'Janjgir',
    note: 'Hasdeo-Mahanadi irrigated plains, Champa rail junction, and Sakti corridor.',
    noteHi: 'हसदेव-महानदी सिंचित मैदान, चांपा रेल जंक्शन व सक्ति मार्ग।',
  },
  Korba: {
    topoName: 'Korba',
    displayName: 'Korba',
    nameHi: 'कोरबा',
    division: 'Bilaspur',
    hq: 'Korba',
    note: 'Power & coal capital of Chhattisgarh; Hasdeo Bango (Minimata) Dam.',
    noteHi: 'छत्तीसगढ़ की ऊर्जा राजधानी; हसदेव बांगो (मिनीमाता) बाँध।',
  },
  Raigarh: {
    topoName: 'Raigarh',
    displayName: 'Raigarh (incl. Sarangarh-Bilaigarh)',
    nameHi: 'रायगढ़ (सारंगढ़ सहित)',
    division: 'Bilaspur',
    hq: 'Raigarh',
    note: 'Eastern steel/power corridor on Howrah–Mumbai trunk line & Kelo River.',
    noteHi: 'हावड़ा–मुंबई रेल लाइन पर पूर्वी औद्योगिक नगर व केलो नदी।',
  },
  'Uttar Bastar Kanker': {
    topoName: 'Uttar Bastar Kanker',
    displayName: 'Uttar Bastar Kanker',
    nameHi: 'उत्तर बस्तर कांकेर',
    division: 'Bastar',
    hq: 'Kanker',
    note: 'NH-30 gateway to Bastar division with Medical College & Dudhawa Reservoir.',
    noteHi: 'NH-30 पर बस्तर संभाग का प्रवेश द्वार, मेडिकल कॉलेज व दुधावा जलाशय।',
  },
  Kondagaon: {
    topoName: 'Kondagaon',
    displayName: 'Kondagaon',
    nameHi: 'कोंडागांव',
    division: 'Bastar',
    hq: 'Kondagaon',
    note: 'Famous Keshkal Ghat (12 hairpin bends) dividing Mahanadi & Godavari basins.',
    noteHi: 'प्रसिद्ध केशकाल घाट (12 मोड़) — महानदी व गोदावरी बेसिन का विभाजक।',
  },
  Narayanpur: {
    topoName: 'Narayanpur',
    displayName: 'Narayanpur',
    nameHi: 'नारायणपुर',
    division: 'Bastar',
    hq: 'Narayanpur',
    note: 'Forest highlands and Abujhmad plateau gateway.',
    noteHi: 'सघन वनांचल व अबूझमाड़ पठार क्षेत्र।',
  },
  Bastar: {
    topoName: 'Bastar',
    displayName: 'Bastar (Jagdalpur)',
    nameHi: 'बस्तर (जगदलपुर)',
    division: 'Bastar',
    hq: 'Jagdalpur',
    note: 'Southern divisional HQ on Indravati River; Chitrakote Falls & Kanger Valley NP.',
    noteHi: 'इंद्रावती नदी तट पर संभागीय मुख्यालय; चित्रकोट जलप्रपात व कांगेर घाटी।',
  },
  'Dakshin Bastar Dantewada': {
    topoName: 'Dakshin Bastar Dantewada',
    displayName: 'Dakshin Bastar Dantewada',
    nameHi: 'दक्षिण बस्तर दंतेवाड़ा',
    division: 'Bastar',
    hq: 'Dantewada',
    note: 'Maa Danteshwari Shaktipeeth, Bailadila iron-ore hills, and Kirandul railhead.',
    noteHi: 'माँ दंतेश्वरी शक्तिपीठ, बैलाडीला पहाड़ियाँ व किरंदुल रेल टर्मिनल।',
  },
  Bijapur: {
    topoName: 'Bijapur',
    displayName: 'Bijapur',
    nameHi: 'बीजापुर',
    division: 'Bastar',
    hq: 'Bijapur',
    note: 'Indravati Tiger Reserve & NH-163 corridor bordering Telangana and Maharashtra.',
    noteHi: 'इंद्रावती टाइगर रिज़र्व व तेलंगाना-महाराष्ट्र सीमा पर NH-163 मार्ग।',
  },
  Sukma: {
    topoName: 'Sukma',
    displayName: 'Sukma',
    nameHi: 'सुकमा',
    division: 'Bastar',
    hq: 'Sukma',
    note: 'Southernmost district along Sabari River bordering Odisha, Telangana & Andhra Pradesh.',
    noteHi: 'शबरी नदी तट पर राज्य का सबसे दक्षिणी ज़िला (ओडिशा-तेलंगाना-आंध्र सीमा)।',
  },
  Koriya: {
    topoName: 'Koriya',
    displayName: 'Koriya (incl. MCB)',
    nameHi: 'कोरिया (MCB सहित)',
    division: 'Surguja',
    hq: 'Baikunthpur',
    note: 'Coalfield belt (Manendragarh, Chirmiri), Guru Ghasidas NP & Amritdhara Falls.',
    noteHi: 'कोयला क्षेत्र (चिरमिरी, मनेंद्रगढ़), गुरु घासीदास राष्ट्रीय उद्यान व अमृतधारा।',
  },
  Surajpur: {
    topoName: 'Surajpur',
    displayName: 'Surajpur',
    nameHi: 'सूरजपुर',
    division: 'Surguja',
    hq: 'Surajpur',
    note: 'NH-43 & Bishrampur coal/rail corridor in central Surguja basin.',
    noteHi: 'NH-43 व विश्रामपुर रेल मार्ग वाला केंद्रीय सरगुजा क्षेत्र।',
  },
  Surguja: {
    topoName: 'Surguja',
    displayName: 'Surguja (Ambikapur)',
    nameHi: 'सरगुजा (अंबिकापुर)',
    division: 'Surguja',
    hq: 'Ambikapur',
    note: 'Northern divisional HQ, Ambikapur Medical College, Darima Airport & Mainpat plateau.',
    noteHi: 'उत्तरी संभागीय मुख्यालय, मेडिकल कॉलेज, दरिमा एयरपोर्ट व मैनपाट पठार।',
  },
  Balrampur: {
    topoName: 'Balrampur',
    displayName: 'Balrampur-Ramanujganj',
    nameHi: 'बलरामपुर-रामानुजगंज',
    division: 'Surguja',
    hq: 'Balrampur',
    note: 'Northernmost frontier bordering UP & Jharkhand; Tatapani hot springs.',
    noteHi: 'उत्तर प्रदेश व झारखंड सीमा पर उत्तरी ज़िला; तातापानी गर्म जलस्रोत।',
  },
  Jashpur: {
    topoName: 'Jashpur',
    displayName: 'Jashpur',
    nameHi: 'जशपुर',
    division: 'Surguja',
    hq: 'Jashpur Nagar',
    note: 'Northeastern plateau & pat region bordering Jharkhand and Odisha along NH-43.',
    noteHi: 'झारखंड व ओडिशा सीमा पर NH-43 व जशपुर पठारी क्षेत्र।',
  },
};

export const CG_HIGHWAYS: ChhattisgarhHighway[] = [
  {
    id: 'nh-30',
    code: 'NH-30',
    name: 'NH-30 (North–South Bastar Lifeline)',
    nameHi: 'NH-30 (उत्तर–दक्षिण बस्तर जीवनरेखा)',
    corridor: 'Chilpi – Kawardha – Bemetara – Raipur – Dhamtari – Kanker – Keshkal – Kondagaon – Jagdalpur – Sukma – Konta',
    corridorHi: 'चिल्पी – कवर्धा – बेमेतरा – रायपुर – धमतरी – कांकेर – केशकाल – कोंडागांव – जगदलपुर – सुकमा – कोंटा',
    coordinates: [
      [81.03, 22.17],
      [81.23, 22.01],
      [81.53, 21.71],
      [81.63, 21.25],
      [81.55, 20.71],
      [81.49, 20.27],
      [81.59, 20.09],
      [81.66, 19.59],
      [82.02, 19.07],
      [81.66, 18.39],
      [81.38, 17.81],
    ],
    labelCoord: [81.52, 20.47],
  },
  {
    id: 'nh-53',
    code: 'NH-53',
    name: 'NH-53 (East–West Mumbai–Kolkata Trunk)',
    nameHi: 'NH-53 (पूर्व–पश्चिम मुंबई–कोलकाता महामार्ग)',
    corridor: 'Deori Border – Rajnandgaon – Durg – Bhilai – Raipur – Arang – Mahasamund – Pithora – Saraipali',
    corridorHi: 'देवरी सीमा – राजनांदगांव – दुर्ग – भिलाई – रायपुर – आरंग – महासमुंद – पिथौरा – सरायपाली',
    coordinates: [
      [80.58, 21.08],
      [81.03, 21.1],
      [81.28, 21.19],
      [81.37, 21.21],
      [81.63, 21.25],
      [81.97, 21.2],
      [82.1, 21.11],
      [82.52, 21.26],
      [83.0, 21.32],
      [83.14, 21.33],
    ],
    labelCoord: [82.32, 21.18],
  },
  {
    id: 'nh-130',
    code: 'NH-130',
    name: 'NH-130 (Raipur – Bilaspur – Ambikapur Expressway Corridor)',
    nameHi: 'NH-130 (रायपुर – बिलासपुर – अंबिकापुर मार्ग)',
    corridor: 'Raipur – Simga – Bilaspur – Ratanpur – Pali – Katghora – Ambikapur',
    corridorHi: 'रायपुर – सिमगा – बिलासpur – रतनपुर – पाली – कटघोरा – अंबिकापुर',
    coordinates: [
      [81.63, 21.25],
      [81.7, 21.63],
      [82.14, 22.08],
      [82.17, 22.29],
      [82.33, 22.38],
      [82.55, 22.5],
      [82.92, 22.84],
      [83.19, 23.12],
    ],
    labelCoord: [81.97, 21.85],
  },
  {
    id: 'nh-49',
    code: 'NH-49',
    name: 'NH-49 (Bilaspur – Raigarh Industrial Corridor)',
    nameHi: 'NH-49 (बिलासपुर – रायगढ़ औद्योगिक मार्ग)',
    corridor: 'Bilaspur – Akaltara – Janjgir – Champa – Sakti – Kharsia – Raigarh',
    corridorHi: 'बिलासपुर – अकलतरा – जांजगीर – चांपा – सक्ति – खरसिया – रायगढ़',
    coordinates: [
      [82.14, 22.08],
      [82.42, 22.02],
      [82.57, 22.01],
      [82.65, 22.03],
      [82.96, 22.02],
      [83.1, 21.99],
      [83.4, 21.9],
    ],
    labelCoord: [82.8, 22.02],
  },
  {
    id: 'nh-43',
    code: 'NH-43',
    name: 'NH-43 (Northern Surguja–Jashpur Highway)',
    nameHi: 'NH-43 (उत्तरी सरगुजा–जशपुर राजमार्ग)',
    corridor: 'Manendragarh – Baikunthpur – Surajpur – Ambikapur – Sitapur – Pathalgaon – Jashpur',
    corridorHi: 'मनेंद्रगढ़ – बैकुंठपुर – सूरजपुर – अंबिकापुर – सीतापुर – पत्थलगांव – जशपुर',
    coordinates: [
      [82.19, 23.21],
      [82.55, 23.25],
      [82.85, 23.22],
      [83.19, 23.12],
      [83.47, 22.78],
      [83.47, 22.56],
      [83.86, 22.74],
      [84.14, 22.89],
    ],
    labelCoord: [82.7, 23.24],
  },
  {
    id: 'nh-163',
    code: 'NH-163 / NH-63',
    name: 'NH-163 / NH-63 (Bastar East–West Corridor)',
    nameHi: 'NH-163 / NH-63 (बस्तर पूर्व–पश्चिम मार्ग)',
    corridor: 'Jagdalpur – Geedam – Dantewada Branch – Bijapur – Bhopalpatnam (Telangana Border)',
    corridorHi: 'जगदलपुर – गीदम – दंतेवाड़ा शाखा – बीजापुर – भोपालपट्टनम',
    coordinates: [
      [82.02, 19.07],
      [81.41, 18.98],
      [81.35, 18.9],
      [81.14, 18.88],
      [80.81, 18.79],
      [80.38, 18.86],
    ],
    labelCoord: [81.15, 18.88],
  },
];

export const CG_RIVERS: ChhattisgarhRiver[] = [
  {
    id: 'river-mahanadi',
    name: 'Mahanadi River',
    nameHi: 'महानदी',
    coordinates: [
      [81.88, 20.32],
      [81.65, 20.68],
      [81.88, 20.96],
      [82.17, 21.34],
      [82.58, 21.72],
      [83.05, 21.7],
      [83.52, 21.68],
    ],
    labelCoord: [82.38, 21.54],
  },
  {
    id: 'river-shivnath',
    name: 'Shivnath River',
    nameHi: 'शिवनाथ नदी',
    coordinates: [
      [80.72, 20.68],
      [81.03, 21.09],
      [81.25, 21.2],
      [81.54, 21.48],
      [81.79, 21.66],
      [82.34, 21.72],
      [82.58, 21.72],
    ],
    labelCoord: [81.42, 21.37],
  },
  {
    id: 'river-hasdeo',
    name: 'Hasdeo River',
    nameHi: 'हसदेव नदी',
    coordinates: [
      [82.38, 23.42],
      [82.56, 22.95],
      [82.61, 22.61],
      [82.69, 22.35],
      [82.65, 22.03],
      [82.62, 21.74],
    ],
    labelCoord: [82.67, 22.46],
  },
  {
    id: 'river-indravati',
    name: 'Indravati River',
    nameHi: 'इंद्रावती नदी',
    coordinates: [
      [82.22, 19.04],
      [82.01, 19.09],
      [81.7, 19.2],
      [81.39, 19.16],
      [80.98, 19.12],
      [80.52, 18.92],
      [80.29, 18.78],
    ],
    labelCoord: [81.46, 19.17],
  },
];

export const CG_NEIGHBOR_STATES: NeighborStateLabel[] = [
  { id: 'mp', name: 'Madhya Pradesh', nameHi: 'मध्य प्रदेश', lon: 80.2, lat: 22.8 },
  { id: 'up', name: 'Uttar Pradesh', nameHi: 'उत्तर प्रदेश', lon: 83.0, lat: 24.4 },
  { id: 'jh', name: 'Jharkhand', nameHi: 'झारखंड', lon: 84.5, lat: 23.3 },
  { id: 'od', name: 'Odisha', nameHi: 'ओडिशा', lon: 84.2, lat: 20.6 },
  { id: 'ap', name: 'Andhra Pradesh', nameHi: 'आंध्र प्रदेश', lon: 81.6, lat: 17.5 },
  { id: 'ts', name: 'Telangana', nameHi: 'तेलंगाना', lon: 80.0, lat: 18.2 },
  { id: 'mh', name: 'Maharashtra', nameHi: 'महाराष्ट्र', lon: 79.8, lat: 20.4 },
];
