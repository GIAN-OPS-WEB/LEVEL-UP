import { Article } from '../types/guide';
import { HOME_AUTO_ARTICLES } from './articles/homeAuto';
import { FIRST_AID_ARTICLES } from './articles/firstAid';
import { MENTAL_HEALTH_ARTICLES } from './articles/mentalHealth';
import { SOCIAL_ARTICLES } from './articles/social';
import { FINANCE_ARTICLES } from './articles/finance';
import { PAPERWORK_ARTICLES } from './articles/paperwork';
import { CYBER_ARTICLES } from './articles/cyber';
import { LEGAL_ARTICLES } from './articles/legal';
import { CAREER_ARTICLES } from './articles/career';
import { TRAVEL_ARTICLES } from './articles/travel';

export const ARTICLES: Article[] = [
  ...HOME_AUTO_ARTICLES,
  ...FIRST_AID_ARTICLES,
  ...MENTAL_HEALTH_ARTICLES,
  ...SOCIAL_ARTICLES,
  ...FINANCE_ARTICLES,
  ...PAPERWORK_ARTICLES,
  ...CYBER_ARTICLES,
  ...LEGAL_ARTICLES,
  ...CAREER_ARTICLES,
  ...TRAVEL_ARTICLES,
];
