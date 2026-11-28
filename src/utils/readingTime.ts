import { Language } from '../hooks/useLanguage';

export const WORDS_PER_MINUTE = 160;

export interface ReadingTimeResult {
  minutes: number;
  wordCount: number;
  label: string;
}

/**
 * Counts words in article markdown/text cleanly across Latin and Devanagari scripts.
 */
export function countArticleWords(content: string, title = ''): number {
  const combined = `${title} ${content}`;
  const cleaned = combined
    .replace(/[#*_`>~-]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();

  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Dynamically calculates estimated reading time in minutes from word count.
 */
export function calculateReadingTime(
  content: string,
  language: Language = 'en',
  title = ''
): ReadingTimeResult {
  const wordCount = countArticleWords(content, title);
  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  const label = language === 'hi' ? `${minutes} मिनट पठन` : `${minutes} min read`;

  return {
    minutes,
    wordCount,
    label,
  };
}
