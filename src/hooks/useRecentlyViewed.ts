import { useCallback, useEffect, useState } from 'react';

const RECENTLY_VIEWED_STORAGE_KEY = 'levelup-recently-viewed';
const MAX_RECENT_ARTICLES = 5;

function readStoredRecent(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === 'string')
        .slice(0, MAX_RECENT_ARTICLES);
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export function useRecentlyViewed() {
  const [recentIds, setRecentIds] = useState<string[]>(readStoredRecent);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENTLY_VIEWED_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage write errors
    }
  }, [recentIds]);

  const recordViewed = useCallback((articleId: string) => {
    setRecentIds((prev) => {
      const next = [articleId, ...prev.filter((id) => id !== articleId)];
      return next.slice(0, MAX_RECENT_ARTICLES);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentIds([]);
  }, []);

  return {
    recentIds,
    recordViewed,
    clearRecentlyViewed,
  };
}
