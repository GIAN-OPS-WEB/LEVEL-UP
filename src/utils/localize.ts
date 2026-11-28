import { Article, Category, CategoryId } from '../types/guide';
import { Language } from '../hooks/useLanguage';
import { ARTICLES_HI_MAP } from '../data/translations/articlesHi';
import { CATEGORY_HI, PLACE_KIND_HI } from '../data/translations/uiHi';
import { PlaceKind } from '../data/indiaPlaces';
import { calculateReadingTime } from './readingTime';

export function getLocalizedCategory(category: Category, language: Language): Category {
  if (language === 'en') return category;
  const hi = CATEGORY_HI[category.id];
  if (!hi) return category;
  return {
    ...category,
    name: hi.name,
    description: hi.description,
  };
}

export function getLocalizedCategoryName(
  categoryId: CategoryId,
  fallbackEnglishName: string,
  language: Language
): string {
  if (language === 'en') return fallbackEnglishName;
  return CATEGORY_HI[categoryId]?.name ?? fallbackEnglishName;
}

export function getLocalizedArticle(article: Article, language: Language): Article {
  if (language === 'en') {
    return {
      ...article,
      readTime: calculateReadingTime(article.content, 'en', article.title).label,
    };
  }
  const hi = ARTICLES_HI_MAP[article.id];
  if (!hi) {
    return {
      ...article,
      readTime: calculateReadingTime(article.content, 'en', article.title).label,
    };
  }
  return {
    ...article,
    title: hi.title,
    readTime: calculateReadingTime(hi.content, 'hi', hi.title).label,
    tags: hi.tags,
    content: hi.content,
  };
}

export function getLocalizedPlaceKindLabel(
  kind: PlaceKind,
  englishKindLabel: string,
  language: Language
): string {
  if (language === 'en') return englishKindLabel;
  return PLACE_KIND_HI[kind] ?? englishKindLabel;
}
