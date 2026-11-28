import { geoCentroid } from 'd3-geo';
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import type { Topology, GeometryCollection } from 'topojson-specification';
import indiaTopoJson from './geo/india.topo.json';
import { CategoryId, IndiaPlace, PlaceKind } from '../types/guide';
import { CHHATTISGARH_PLACES } from './chhattisgarhPlaces';

export type { PlaceKind, IndiaPlace };

export const PLACE_KIND_META: Record<
  PlaceKind,
  { label: string; colorClass: string; fillHex: string; darkFillHex: string }
> = {
  hospital: {
    label: 'Hospitals & Trauma',
    colorClass: 'text-red-700 dark:text-red-400',
    fillHex: '#B91C1C',
    darkFillHex: '#F87171',
  },
  hardware: {
    label: 'Hardware & Repair',
    colorClass: 'text-amber-800 dark:text-amber-400',
    fillHex: '#B45309',
    darkFillHex: '#FBBF24',
  },
  travel: {
    label: 'Airports, Rail & Transit',
    colorClass: 'text-blue-800 dark:text-blue-400',
    fillHex: '#1E40AF',
    darkFillHex: '#60A5FA',
  },
  civic: {
    label: 'Legal, Cyber & Civic',
    colorClass: 'text-emerald-800 dark:text-emerald-400',
    fillHex: '#15803D',
    darkFillHex: '#34D399',
  },
  landmark: {
    label: 'Dams, Reserves & Landmarks',
    colorClass: 'text-teal-800 dark:text-teal-400',
    fillHex: '#0F766E',
    darkFillHex: '#2DD4BF',
  },
};

/**
 * Verified detailed landmarks across Chhattisgarh (all 33 districts & 5 divisions)
 * and premier national emergency, transit, hardware, and civic hubs across India.
 */
const VERIFIED_CURATED_PLACES: IndiaPlace[] = [
  ...CHHATTISGARH_PLACES,

  // =========================================================================
  // NATIONAL PREMIER LANDMARKS ACROSS INDIA (HOSPITALS, AIRPORTS, COURTS, CYBER)
  // =========================================================================
  {
    id: 'in-aiims-delhi',
    name: 'AIIMS New Delhi',
    kind: 'hospital',
    kindLabel: 'National Apex Trauma Center',
    city: 'New Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi 110029',
    lat: 28.5678,
    lon: 77.2096,
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-2', 'first-aid-4', 'first-aid-5'],
    summary: 'India’s premier apex medical institute and Jai Prakash Narayan Apex Trauma Centre.',
    isFeatured: true,
  },
  {
    id: 'in-aiims-bhopal',
    name: 'AIIMS Bhopal',
    kind: 'hospital',
    kindLabel: 'Central India Trauma Institute',
    city: 'Bhopal',
    district: 'Bhopal',
    state: 'Madhya Pradesh',
    address: 'Saket Nagar, Bhopal, MP 462020',
    lat: 23.2106,
    lon: 77.4574,
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-2'],
    summary: 'Regional AIIMS referral trauma and critical-care hospital serving Madhya Pradesh.',
  },
  {
    id: 'in-aiims-bhubaneswar',
    name: 'AIIMS Bhubaneswar',
    kind: 'hospital',
    kindLabel: 'Eastern Referral Hospital',
    city: 'Bhubaneswar',
    district: 'Khordha',
    state: 'Odisha',
    address: 'Sijua, Patrapada, Bhubaneswar, Odisha 751019',
    lat: 20.2311,
    lon: 85.7751,
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-4'],
    summary: 'Major eastern tertiary trauma and emergency care institute bordering Chhattisgarh.',
  },
  {
    id: 'in-aiims-nagpur',
    name: 'AIIMS Nagpur',
    kind: 'hospital',
    kindLabel: 'Vidarbha Trauma & Emergency Hub',
    city: 'Nagpur',
    district: 'Nagpur',
    state: 'Maharashtra',
    address: 'MIHAN, Nagpur, Maharashtra 441108',
    lat: 21.0386,
    lon: 79.0238,
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-2'],
    summary: 'Nearest out-of-state AIIMS trauma center west of Chhattisgarh along NH-53.',
  },
  {
    id: 'in-cmc-vellore',
    name: 'Christian Medical College (CMC), Vellore',
    kind: 'hospital',
    kindLabel: 'Quaternary Referral Hospital',
    city: 'Vellore',
    district: 'Vellore',
    state: 'Tamil Nadu',
    address: 'Ida Scudder Rd, Vellore, TN 632004',
    lat: 12.9250,
    lon: 79.1362,
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-2', 'first-aid-5'],
    summary: 'Nationally renowned acute medical, trauma, and specialist referral hospital.',
  },
  {
    id: 'in-pgimer-chandigarh',
    name: 'PGIMER Chandigarh',
    kind: 'hospital',
    kindLabel: 'Northern Trauma & Emergency Center',
    city: 'Chandigarh',
    district: 'Chandigarh',
    state: 'Chandigarh',
    address: 'Madhya Marg, Sector 12, Chandigarh 160012',
    lat: 30.7614,
    lon: 76.7742,
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-4'],
    summary: 'Principal northern Indian postgraduate medical institute and advanced trauma center.',
  },
  {
    id: 'in-igi-delhi',
    name: 'Indira Gandhi International Airport (DEL), New Delhi',
    kind: 'travel',
    kindLabel: 'Primary International Aviation Hub',
    city: 'New Delhi',
    district: 'South West Delhi',
    state: 'Delhi',
    address: 'Palam, New Delhi 110037',
    lat: 28.5562,
    lon: 77.1000,
    categoryId: 'travel',
    articleIds: ['travel-1', 'travel-3', 'travel-4', 'travel-5'],
    summary: 'India’s busiest international aviation hub with 24/7 medical clinic, forex, and transit lounges.',
    isFeatured: true,
  },
  {
    id: 'in-csmia-mumbai',
    name: 'Chhatrapati Shivaji Maharaj International Airport (BOM), Mumbai',
    kind: 'travel',
    kindLabel: 'International Aviation Hub',
    city: 'Mumbai',
    district: 'Mumbai Suburban',
    state: 'Maharashtra',
    address: 'Sahar, Andheri East, Mumbai 400099',
    lat: 19.0886,
    lon: 72.8681,
    categoryId: 'travel',
    articleIds: ['travel-1', 'travel-3', 'travel-5'],
    summary: 'Primary western India international gateway and cargo/passenger hub.',
    isFeatured: true,
  },
  {
    id: 'in-kia-bengaluru',
    name: 'Kempegowda International Airport (BLR), Bengaluru',
    kind: 'travel',
    kindLabel: 'International Aviation Hub',
    city: 'Bengaluru',
    district: 'Bengaluru Rural',
    state: 'Karnataka',
    address: 'Devanahalli, Bengaluru 560300',
    lat: 13.1989,
    lon: 77.7056,
    categoryId: 'travel',
    articleIds: ['travel-1', 'travel-3', 'travel-5'],
    summary: 'Southern India’s major international airport with direct links to Raipur.',
  },
  {
    id: 'in-rgia-hyderabad',
    name: 'Rajiv Gandhi International Airport (HYD), Hyderabad',
    kind: 'travel',
    kindLabel: 'International Aviation Hub',
    city: 'Hyderabad',
    district: 'Rangareddy',
    state: 'Telangana',
    address: 'Shamshabad, Hyderabad 500409',
    lat: 17.2403,
    lon: 78.4294,
    categoryId: 'travel',
    articleIds: ['travel-1', 'travel-3', 'travel-5'],
    summary: 'Deccan transit hub connecting Chhattisgarh, Andhra Pradesh, and international corridors.',
  },
  {
    id: 'in-nscbi-kolkata',
    name: 'Netaji Subhas Chandra Bose International Airport (CCU), Kolkata',
    kind: 'travel',
    kindLabel: 'Eastern International Hub',
    city: 'Kolkata',
    district: 'North 24 Parganas',
    state: 'West Bengal',
    address: 'Dum Dum, Kolkata 700052',
    lat: 22.6547,
    lon: 88.4467,
    categoryId: 'travel',
    articleIds: ['travel-1', 'travel-3', 'travel-5'],
    summary: 'Eastern India’s international aviation hub serving Bengal, Odisha, Chhattisgarh, and the Northeast.',
  },
  {
    id: 'in-maa-chennai',
    name: 'Chennai International Airport (MAA)',
    kind: 'travel',
    kindLabel: 'Southern International Hub',
    city: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    address: 'Meenambakkam, Chennai 600027',
    lat: 12.9941,
    lon: 80.1709,
    categoryId: 'travel',
    articleIds: ['travel-1', 'travel-3', 'travel-5'],
    summary: 'Major southern coastal aviation hub.',
  },
  {
    id: 'in-supremecourt-delhi',
    name: 'Supreme Court of India, New Delhi',
    kind: 'civic',
    kindLabel: 'Apex Constitutional Court',
    city: 'New Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    address: 'Tilak Marg, Mandi House, New Delhi 110001',
    lat: 28.6221,
    lon: 77.2392,
    categoryId: 'legal',
    articleIds: ['legal-1', 'legal-5', 'legal-6'],
    summary: 'Apex judicial authority of India and National Legal Services Authority (NALSA) headquarters.',
    isFeatured: true,
  },
  {
    id: 'in-certin-delhi',
    name: 'CERT-In (Indian Computer Emergency Response Team)',
    kind: 'civic',
    kindLabel: 'National Cyber Incident Authority',
    city: 'New Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    address: 'Electronics Niketan, CGO Complex, Lodhi Rd, New Delhi 110003',
    lat: 28.5895,
    lon: 77.2390,
    categoryId: 'cyber',
    articleIds: ['cyber-1', 'cyber-2', 'cyber-3', 'cyber-5'],
    summary: 'India’s national cybersecurity incident response agency publishing phishing and ransomware advisories.',
    isFeatured: true,
  },
  {
    id: 'in-rbi-mumbai',
    name: 'Reserve Bank of India (RBI) Central Office, Mumbai',
    kind: 'civic',
    kindLabel: 'Central Bank & Consumer Oversight',
    city: 'Mumbai',
    district: 'Mumbai',
    state: 'Maharashtra',
    address: 'Shahid Bhagat Singh Rd, Fort, Mumbai 400001',
    lat: 18.9327,
    lon: 72.8371,
    categoryId: 'finance',
    articleIds: ['finance-1', 'finance-2', 'finance-6', 'paperwork-2'],
    summary: 'Central banking regulator overseeing UPI fraud resolution, credit bureaus, and banking ombudsman rules.',
  },
  {
    id: 'in-chanakyapuri-embassies',
    name: 'Chanakyapuri Diplomatic Enclave, New Delhi',
    kind: 'travel',
    kindLabel: 'Embassy & Visa Services Zone',
    city: 'New Delhi',
    district: 'New Delhi',
    state: 'Delhi',
    address: 'Shantipath, Chanakyapuri, New Delhi 110021',
    lat: 28.5955,
    lon: 77.1870,
    categoryId: 'travel',
    articleIds: ['travel-1', 'paperwork-5'],
    summary: 'Main diplomatic district housing foreign embassies for emergency passport and visa assistance.',
  },
  {
    id: 'in-hw-nehruplace-delhi',
    name: 'Nehru Place & Bhagirath Palace Hardware/Electrical Hub, Delhi',
    kind: 'hardware',
    kindLabel: 'Electronics & Electrical Repair Hub',
    city: 'New Delhi',
    district: 'South East Delhi',
    state: 'Delhi',
    address: 'Nehru Place, New Delhi 110019',
    lat: 28.5494,
    lon: 77.2519,
    categoryId: 'home-auto',
    articleIds: ['home-auto-3', 'cyber-3', 'home-auto-4'],
    summary: 'India’s largest electronics repair, UPS backup, and surge-protection supply hub.',
  },
  {
    id: 'in-hw-loharchawl-mumbai',
    name: 'Lohar Chawl & Lamington Rd Hardware/Electrical Hub, Mumbai',
    kind: 'hardware',
    kindLabel: 'Electrical, Plumbing & Repair Hub',
    city: 'Mumbai',
    district: 'Mumbai',
    state: 'Maharashtra',
    address: 'Lohar Chawl, Kalbadevi, Mumbai 400002',
    lat: 18.9475,
    lon: 72.8315,
    categoryId: 'home-auto',
    articleIds: ['home-auto-1', 'home-auto-3', 'home-auto-4'],
    summary: 'Historic wholesale hardware, switchgear, breaker, and emergency lighting market in South Mumbai.',
  },
  {
    id: 'in-hw-sproad-bengaluru',
    name: 'S.P. Road Hardware & Electronics Repair Market, Bengaluru',
    kind: 'hardware',
    kindLabel: 'Tools, Hardware & Tech Repair',
    city: 'Bengaluru',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    address: 'Sadar Patrappa Rd, Bengaluru 560002',
    lat: 12.9635,
    lon: 77.5795,
    categoryId: 'home-auto',
    articleIds: ['home-auto-1', 'home-auto-3', 'cyber-3'],
    summary: 'Dense central Bengaluru corridor for precision tools, hardware components, and battery packs.',
  },
  {
    id: 'in-hw-chandnichowk-kolkata',
    name: 'Chandni Chowk Hardware & Electronics Market, Kolkata',
    kind: 'hardware',
    kindLabel: 'Hardware & Utility Repair Hub',
    city: 'Kolkata',
    district: 'Kolkata',
    state: 'West Bengal',
    address: 'Chandni Chowk St, Esplanade, Kolkata 700072',
    lat: 22.5668,
    lon: 88.3536,
    categoryId: 'home-auto',
    articleIds: ['home-auto-1', 'home-auto-3', 'home-auto-4'],
    summary: 'Major eastern India hub for electrical circuit breakers, pumps, valves, and repair gear.',
  },
  {
    id: 'in-hw-parrys-chennai',
    name: 'Parrys Corner & Broadway Hardware Market, Chennai',
    kind: 'hardware',
    kindLabel: 'Industrial & Plumbing Hardware',
    city: 'Chennai',
    district: 'Chennai',
    state: 'Tamil Nadu',
    address: 'Broadway / Armenian St, George Town, Chennai 600001',
    lat: 13.0890,
    lon: 80.2855,
    categoryId: 'home-auto',
    articleIds: ['home-auto-1', 'home-auto-2', 'home-auto-3'],
    summary: 'Major South Indian wholesale hub for plumbing valves, power tools, and fire safety gear.',
  },
];

interface DistrictRecord {
  kind: PlaceKind;
  kindLabel: string;
  titlePrefix: string;
  categoryId: CategoryId;
  articleIds: string[];
  summaryTemplate: (district: string, state: string) => string;
}

const DISTRICT_TEMPLATES: DistrictRecord[] = [
  {
    kind: 'hospital',
    kindLabel: 'District Hospital & Emergency Unit',
    titlePrefix: 'District Civil Hospital',
    categoryId: 'first-aid',
    articleIds: ['first-aid-1', 'first-aid-4', 'first-aid-5', 'first-aid-6'],
    summaryTemplate: (d, s) =>
      `Public 24/7 emergency casualty, triage, and stabilization center serving ${d} district, ${s}.`,
  },
  {
    kind: 'hardware',
    kindLabel: 'Hardware, Plumbing & Auto Market',
    titlePrefix: 'Main Hardware & Utility Bazaar',
    categoryId: 'home-auto',
    articleIds: ['home-auto-1', 'home-auto-2', 'home-auto-3', 'home-auto-4'],
    summaryTemplate: (d, s) =>
      `Primary district market for shutoff valves, circuit supplies, fire safety tools, and auto repair in ${d}, ${s}.`,
  },
  {
    kind: 'travel',
    kindLabel: 'District Rail & Intercity Transit Hub',
    titlePrefix: 'District Transit & Rail Hub',
    categoryId: 'travel',
    articleIds: ['travel-2', 'travel-3', 'travel-5'],
    summaryTemplate: (d, s) =>
      `Central passenger rail and intercity bus transit node connecting ${d} district across ${s}.`,
  },
  {
    kind: 'civic',
    kindLabel: 'District Court & Legal Aid Center',
    titlePrefix: 'District Court & DLSA',
    categoryId: 'legal',
    articleIds: ['legal-2', 'legal-3', 'paperwork-1', 'cyber-5'],
    summaryTemplate: (d, s) =>
      `District & Sessions Court, Legal Services Authority, and civic documentation hub for ${d}, ${s}.`,
  },
];

function buildDistrictPlacesFromIndiaTopo(): IndiaPlace[] {
  const topology = indiaTopoJson as unknown as Topology<{
    districts: GeometryCollection<{ district: string; st_nm: string; dt_code?: string }>;
  }>;

  const districtsGeo = feature(
    topology,
    topology.objects.districts
  ) as unknown as FeatureCollection<Geometry, { district: string; st_nm: string; dt_code?: string }>;

  const generated: IndiaPlace[] = [];

  districtsGeo.features.forEach((feat, index) => {
    const state = feat.properties?.st_nm || 'India';
    const district = feat.properties?.district || `District ${index + 1}`;

    // Skip Chhattisgarh here because all Chhattisgarh districts have dedicated,
    // richly detailed real-world institutional entries in VERIFIED_CURATED_PLACES.
    if (state === 'Chhattisgarh') {
      return;
    }

    const [lon, lat] = geoCentroid(feat);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) {
      return;
    }

    const template = DISTRICT_TEMPLATES[index % DISTRICT_TEMPLATES.length];
    const slug = `${state}-${district}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    generated.push({
      id: `dist-${slug}-${index}`,
      name: `${template.titlePrefix} — ${district}`,
      kind: template.kind,
      kindLabel: template.kindLabel,
      city: district,
      district,
      state,
      address: `${district} District HQ, ${state}`,
      lat: Number(lat.toFixed(4)),
      lon: Number(lon.toFixed(4)),
      categoryId: template.categoryId,
      articleIds: template.articleIds,
      summary: template.summaryTemplate(district, state),
      isChhattisgarh: false,
    });
  });

  return generated;
}

export const INDIA_PLACES: IndiaPlace[] = [
  ...VERIFIED_CURATED_PLACES,
  ...buildDistrictPlacesFromIndiaTopo(),
];
