import { useCallback, useEffect, useState } from 'react';

const READING_PROGRESS_STORAGE_KEY = 'levelup-reading-progress';

export interface ArticleReadingProgress {
  progress: number; // 0 to 1
  updatedAt: number;
}

type ProgressMap = Record<string, ArticleReadingProgress>;

function readStoredProgress(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(READING_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const sanitized: ProgressMap = {};
      for (const [key, val] of Object.entries(parsed)) {
        if (
          val &&
          typeof val === 'object' &&
          typeof (val as ArticleReadingProgress).progress === 'number'
        ) {
          sanitized[key] = {
            progress: Math.min(Math.max((val as ArticleReadingProgress).progress, 0), 1),
            updatedAt:
              typeof (val as ArticleReadingProgress).updatedAt === 'number'
                ? (val as ArticleReadingProgress).updatedAt
                : Date.now(),
          };
        }
      }
      return sanitized;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function useReadingProgress() {
  const [progressMap, setProgressMap] = useState<ProgressMap>(readStoredProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(READING_PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage write errors
    }
  }, [progressMap]);

  const updateArticleProgress = useCallback((articleId: string, progress: number) => {
    const clamped = Math.min(Math.max(progress, 0), 1);
    setProgressMap((prev) => {
      const existing = prev[articleId]?.progress ?? 0;
      const nextValue = Math.max(existing, clamped);
      if (Math.abs(nextValue - existing) < 0.02 && existing > 0) {
        return prev;
      }
      return {
        ...prev,
        [articleId]: {
          progress: nextValue,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const getArticleProgress = useCallback(
    (articleId: string): number => progressMap[articleId]?.progress ?? 0,
    [progressMap]
  );

  const clearArticleProgress = useCallback((articleId: string) => {
    setProgressMap((prev) => {
      if (!(articleId in prev)) return prev;
      const copy = { ...prev };
      delete copy[articleId];
      return copy;
    });
  }, []);

  return {
    progressMap,
    updateArticleProgress,
    getArticleProgress,
    clearArticleProgress,
  };
}
