import { ARTICLES_HI_HOME_FIRST, TranslatedArticleContent } from './articlesHiHomeFirst';
import { ARTICLES_HI_MENTAL_SOCIAL } from './articlesHiMentalSocial';
import { ARTICLES_HI_FINANCE_PAPER } from './articlesHiFinancePaper';
import { ARTICLES_HI_CYBER_LEGAL } from './articlesHiCyberLegal';
import { ARTICLES_HI_CAREER_TRAVEL } from './articlesHiCareerTravel';

export type { TranslatedArticleContent };

export const ARTICLES_HI_MAP: Record<string, TranslatedArticleContent> = {
  ...ARTICLES_HI_HOME_FIRST,
  ...ARTICLES_HI_MENTAL_SOCIAL,
  ...ARTICLES_HI_FINANCE_PAPER,
  ...ARTICLES_HI_CYBER_LEGAL,
  ...ARTICLES_HI_CAREER_TRAVEL,
};
