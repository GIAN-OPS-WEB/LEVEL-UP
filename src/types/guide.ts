export type CategoryId =
  | 'home-auto'
  | 'first-aid'
  | 'mental-health'
  | 'social'
  | 'finance'
  | 'paperwork'
  | 'cyber'
  | 'legal'
  | 'career'
  | 'travel';

export type NavTabId =
  | CategoryId
  | 'india-map'
  | 'helplines'
  | 'ice-card'
  | 'toolkit'
  | 'drills'
  | 'read-later'
  | 'goals'
  | 'recent'
  | 'bookmarks';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Article {
  id: string;
  categoryId: CategoryId;
  title: string;
  readTime: string;
  content: string;
  tags: string[];
}

export type PlaceKind = 'hospital' | 'hardware' | 'travel' | 'civic' | 'landmark';

export type ChhattisgarhDivision = 'Raipur' | 'Durg' | 'Bilaspur' | 'Bastar' | 'Surguja';

export interface IndiaPlace {
  id: string;
  name: string;
  kind: PlaceKind;
  kindLabel: string;
  city: string;
  district: string;
  state: string;
  division?: ChhattisgarhDivision;
  address: string;
  lat: number;
  lon: number;
  categoryId: CategoryId;
  articleIds: string[];
  summary: string;
  phone?: string;
  hours?: string;
  highway?: string;
  nearestLandmark?: string;
  services?: string[];
  fieldTip?: string;
  isChhattisgarh?: boolean;
  isFeatured?: boolean;
}

