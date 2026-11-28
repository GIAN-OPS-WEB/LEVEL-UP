import { useCallback, useEffect, useState } from 'react';

const NOTES_STORAGE_KEY = 'levelup-article-notes';
const CHECKLIST_STORAGE_KEY = 'levelup-checklist-progress';

export interface ArticleFieldNote {
  text: string;
  updatedAt: number;
}

type NotesMap = Record<string, ArticleFieldNote>;
type ChecklistCheckedMap = Record<string, string[]>;

function readNotes(): NotesMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as NotesMap;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

function readChecklistProgress(): ChecklistCheckedMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as ChecklistCheckedMap;
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function useArticleNotes() {
  const [notesMap, setNotesMap] = useState<NotesMap>(readNotes);
  const [checkedMap, setCheckedMap] = useState<ChecklistCheckedMap>(readChecklistProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesMap));
    } catch {
      // Ignore storage errors
    }
  }, [notesMap]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage errors
    }
  }, [checkedMap]);

  const getNote = useCallback(
    (articleId: string): ArticleFieldNote | undefined => notesMap[articleId],
    [notesMap]
  );

  const saveNote = useCallback((articleId: string, text: string) => {
    const trimmed = text.trim();
    setNotesMap((prev) => {
      if (!trimmed) {
        if (!(articleId in prev)) return prev;
        const copy = { ...prev };
        delete copy[articleId];
        return copy;
      }
      return {
        ...prev,
        [articleId]: {
          text,
          updatedAt: Date.now(),
        },
      };
    });
  }, []);

  const clearNote = useCallback((articleId: string) => {
    setNotesMap((prev) => {
      if (!(articleId in prev)) return prev;
      const copy = { ...prev };
      delete copy[articleId];
      return copy;
    });
  }, []);

  const getCheckedSteps = useCallback(
    (articleId: string): string[] => checkedMap[articleId] ?? [],
    [checkedMap]
  );

  const toggleChecklistStep = useCallback((articleId: string, stepId: string) => {
    setCheckedMap((prev) => {
      const existing = prev[articleId] ?? [];
      const next = existing.includes(stepId)
        ? existing.filter((id) => id !== stepId)
        : [...existing, stepId];
      return {
        ...prev,
        [articleId]: next,
      };
    });
  }, []);

  const resetChecklistSteps = useCallback((articleId: string) => {
    setCheckedMap((prev) => {
      if (!(articleId in prev)) return prev;
      const copy = { ...prev };
      delete copy[articleId];
      return copy;
    });
  }, []);

  return {
    notesMap,
    getNote,
    saveNote,
    clearNote,
    getCheckedSteps,
    toggleChecklistStep,
    resetChecklistSteps,
  };
}
