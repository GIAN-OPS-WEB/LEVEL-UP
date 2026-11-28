import { useCallback, useEffect, useState } from 'react';

const QUIZ_STATS_STORAGE_KEY = 'levelup-quiz-stats';

interface QuizStatsState {
  completedQuizIds: string[];
  correctQuizIds: string[];
}

function readStoredStats(): QuizStatsState {
  if (typeof window === 'undefined') {
    return { completedQuizIds: [], correctQuizIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(QUIZ_STATS_STORAGE_KEY);
    if (!raw) return { completedQuizIds: [], correctQuizIds: [] };
    const parsed = JSON.parse(raw);
    return {
      completedQuizIds: Array.isArray(parsed?.completedQuizIds)
        ? parsed.completedQuizIds.filter((s: unknown): s is string => typeof s === 'string')
        : [],
      correctQuizIds: Array.isArray(parsed?.correctQuizIds)
        ? parsed.correctQuizIds.filter((s: unknown): s is string => typeof s === 'string')
        : [],
    };
  } catch {
    return { completedQuizIds: [], correctQuizIds: [] };
  }
}

export function useQuizStats() {
  const [stats, setStats] = useState<QuizStatsState>(readStoredStats);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage write errors
    }
  }, [stats]);

  const recordQuizAttempt = useCallback((quizId: string, isCorrect: boolean) => {
    setStats((prev) => {
      const completed = prev.completedQuizIds.includes(quizId)
        ? prev.completedQuizIds
        : [...prev.completedQuizIds, quizId];
      const correct = isCorrect
        ? prev.correctQuizIds.includes(quizId)
          ? prev.correctQuizIds
          : [...prev.correctQuizIds, quizId]
        : prev.correctQuizIds.filter((id) => id !== quizId);
      return { completedQuizIds: completed, correctQuizIds: correct };
    });
  }, []);

  const resetQuizStats = useCallback(() => {
    setStats({ completedQuizIds: [], correctQuizIds: [] });
  }, []);

  return {
    completedCount: stats.completedQuizIds.length,
    correctCount: stats.correctQuizIds.length,
    completedQuizIds: stats.completedQuizIds,
    correctQuizIds: stats.correctQuizIds,
    recordQuizAttempt,
    resetQuizStats,
  };
}
