import { useCallback, useEffect, useState } from 'react';

const READ_LATER_STORAGE_KEY = 'levelup-read-later';

function readStoredQueue(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(READ_LATER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export function useReadLater() {
  const [readLaterIds, setReadLaterIds] = useState<string[]>(readStoredQueue);

  useEffect(() => {
    try {
      window.localStorage.setItem(READ_LATER_STORAGE_KEY, JSON.stringify(readLaterIds));
    } catch {
      // Ignore storage write errors
    }
  }, [readLaterIds]);

  const isInReadLater = useCallback(
    (articleId: string) => readLaterIds.includes(articleId),
    [readLaterIds]
  );

  const toggleReadLater = useCallback((articleId: string) => {
    setReadLaterIds((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [articleId, ...prev]
    );
  }, []);

  const removeFromReadLater = useCallback((articleId: string) => {
    setReadLaterIds((prev) => prev.filter((id) => id !== articleId));
  }, []);

  const clearReadLater = useCallback(() => {
    setReadLaterIds([]);
  }, []);

  return {
    readLaterIds,
    isInReadLater,
    toggleReadLater,
    removeFromReadLater,
    clearReadLater,
  };
}
