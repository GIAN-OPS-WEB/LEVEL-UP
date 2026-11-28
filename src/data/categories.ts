import { Category } from '../types/guide';

export const CATEGORIES: Category[] = [
  {
    id: 'home-auto',
    name: 'Home & Auto',
    description: 'Utility shutoffs, roadside self-reliance, and preventive home maintenance.',
    image: '/src/assets/images/ref_home_auto_1794647134774.jpg',
    imageAlt: 'Residential copper plumbing with brass shutoff ball valve, adjustable wrench, and flashlight mounted neatly on a utility wall',
  },
  {
    id: 'first-aid',
    name: 'First-Aid',
    description: 'Immediate stabilization for trauma, burns, allergic reactions, and cardiac events.',
    image: '/src/assets/images/ref_first_aid_1794647135536.jpg',
    imageAlt: 'Open emergency first-aid kit on a wooden table displaying sterile rolled gauze, trauma shears, bandages, and sealed dressings',
  },
  {
    id: 'mental-health',
    name: 'Mental Health',
    description: 'Evidence-based nervous system regulation, sleep repair, and burnout recovery.',
    image: '/src/assets/images/ref_mental_health_1794647135582.jpg',
    imageAlt: 'Quiet sunlit wooden desk beside an open window overlooking green foliage, with a ceramic cup of tea and a linen notebook',
  },
  {
    id: 'social',
    name: 'Social',
    description: 'High-stakes communication, boundary setting, conflict repair, and social fluency.',
    image: '/src/assets/images/ref_social_1794647135730.jpg',
    imageAlt: 'Two adults having an attentive conversation across a sunlit wooden cafe table over coffee',
  },
  {
    id: 'finance',
    name: 'Finance',
    description: 'Cash buffers, debt elimination, credit defense, taxes, and long-term stability.',
    image: '/src/assets/images/ref_finance_1794647136419.jpg',
    imageAlt: 'Light oak desk with an open paper ledger book, brass pen, calculator, and bundled account envelopes in morning light',
  },
  {
    id: 'paperwork',
    name: 'Paperwork',
    description: 'Vital records organization, insurance claims, and administrative disputes.',
    image: '/src/assets/images/ref_paperwork_1794647136426.jpg',
    imageAlt: 'Fireproof vital records pouch and labeled archival folders containing birth and personal documents on an alabaster table',
  },
  {
    id: 'cyber',
    name: 'Cyber',
    description: 'Account hardening, hardware authentication, privacy hygiene, and breach containment.',
    image: '/src/assets/images/ref_cyber_1794647136812.jpg',
    imageAlt: 'Modern laptop on a wooden desk with a USB hardware security key connected and a paper security checklist beside it',
  },
  {
    id: 'legal',
    name: 'Legal',
    description: 'Civil rights during encounters, contracts, deposits, and consumer protections.',
    image: '/src/assets/images/ref_legal_1794647137012.jpg',
    imageAlt: 'Printed residential lease agreement pages beside brass apartment keys and a fountain pen on an oak table',
  },
  {
    id: 'career',
    name: 'Career',
    description: 'Offer negotiation, interviewing mechanics, feedback, and professional leverage.',
    image: '/src/assets/images/ref_career_1794647137850.jpg',
    imageAlt: 'Printed single-page resume, leather notebook, and pen arranged on a bright birch conference table near a window',
  },
  {
    id: 'travel',
    name: 'Travel',
    description: 'Document recovery, rebooking tactics, health abroad, and offline navigation.',
    image: '/src/assets/images/ref_travel_1794647137571.jpg',
    imageAlt: 'Open paper city map, passport, universal travel power adapter, and canvas travel pouch on a sunlit linen table',
  },
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
);
