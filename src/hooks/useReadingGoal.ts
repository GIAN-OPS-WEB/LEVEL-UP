import { useCallback, useEffect, useMemo, useState } from 'react';

export type GoalPeriod = 'daily' | 'weekly';

export interface ArticleCompletionRecord {
  articleId: string;
  completedAt: number;
}

interface StoredReadingGoalState {
  period: GoalPeriod;
  target: number;
  completions: ArticleCompletionRecord[];
}

const READING_GOAL_STORAGE_KEY = 'levelup-reading-goal';
const DEFAULT_DAILY_TARGET = 3;
const DEFAULT_WEEKLY_TARGET = 7;

export function getStartOfLocalDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function getStartOfLocalWeek(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  // Monday as start of week (0 = Sun -> 6, 1 = Mon -> 0, ...)
  const day = d.getDay();
  const diffToMonday = day === 0 ? 6 : day - 1;
  d.setDate(d.getDate() - diffToMonday);
  return d.getTime();
}

function readStoredGoal(): StoredReadingGoalState {
  if (typeof window === 'undefined') {
    return { period: 'daily', target: DEFAULT_DAILY_TARGET, completions: [] };
  }
  try {
    const raw = window.localStorage.getItem(READING_GOAL_STORAGE_KEY);
    if (!raw) {
      return { period: 'daily', target: DEFAULT_DAILY_TARGET, completions: [] };
    }
    const parsed = JSON.parse(raw);
    const period: GoalPeriod = parsed?.period === 'weekly' ? 'weekly' : 'daily';
    const rawTarget = Number(parsed?.target);
    const target = Number.isFinite(rawTarget)
      ? Math.min(Math.max(Math.round(rawTarget), 1), 20)
      : period === 'daily'
        ? DEFAULT_DAILY_TARGET
        : DEFAULT_WEEKLY_TARGET;
    const completions: ArticleCompletionRecord[] = Array.isArray(parsed?.completions)
      ? parsed.completions.filter(
          (c: unknown): c is ArticleCompletionRecord =>
            Boolean(c) &&
            typeof (c as ArticleCompletionRecord).articleId === 'string' &&
            typeof (c as ArticleCompletionRecord).completedAt === 'number'
        )
      : [];

    return { period, target, completions };
  } catch {
    return { period: 'daily', target: DEFAULT_DAILY_TARGET, completions: [] };
  }
}

export function useReadingGoal() {
  const [state, setState] = useState<StoredReadingGoalState>(readStoredGoal);
  const [justHitGoal, setJustHitGoal] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(READING_GOAL_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage write errors
    }
  }, [state]);

  const periodStartMs = useMemo(() => {
    const now = Date.now();
    return state.period === 'daily' ? getStartOfLocalDay(now) : getStartOfLocalWeek(now);
  }, [state.period]);

  const periodCompletions = useMemo(() => {
    const seen = new Set<string>();
    const list: ArticleCompletionRecord[] = [];
    // Newest first
    const sorted = [...state.completions].sort((a, b) => b.completedAt - a.completedAt);
    for (const item of sorted) {
      if (item.completedAt >= periodStartMs && !seen.has(item.articleId)) {
        seen.add(item.articleId);
        list.push(item);
      }
    }
    return list;
  }, [periodStartMs, state.completions]);

  const completedInPeriodIds = useMemo(
    () => periodCompletions.map((item) => item.articleId),
    [periodCompletions]
  );

  const completedCount = completedInPeriodIds.length;
  const targetCount = state.target;
  const progressRatio = Math.min(completedCount / Math.max(1, targetCount), 1);
  const goalReached = completedCount >= targetCount;

  const isCompletedInPeriod = useCallback(
    (articleId: string) => completedInPeriodIds.includes(articleId),
    [completedInPeriodIds]
  );

  const markArticleCompleted = useCallback((articleId: string) => {
    const now = Date.now();
    setState((prev) => {
      const startMs =
        prev.period === 'daily' ? getStartOfLocalDay(now) : getStartOfLocalWeek(now);
      const alreadyInPeriod = new Set(
        prev.completions
          .filter((c) => c.completedAt >= startMs)
          .map((c) => c.articleId)
      );
      if (alreadyInPeriod.has(articleId)) {
        return prev;
      }

      const prevCount = alreadyInPeriod.size;
      const nextCount = prevCount + 1;
      if (prevCount < prev.target && nextCount >= prev.target) {
        setJustHitGoal(true);
      }

      return {
        ...prev,
        completions: [{ articleId, completedAt: now }, ...prev.completions].slice(0, 300),
      };
    });
  }, []);

  const unmarkArticleCompleted = useCallback((articleId: string) => {
    const now = Date.now();
    setState((prev) => {
      const startMs =
        prev.period === 'daily' ? getStartOfLocalDay(now) : getStartOfLocalWeek(now);
      return {
        ...prev,
        completions: prev.completions.filter(
          (c) => !(c.articleId === articleId && c.completedAt >= startMs)
        ),
      };
    });
  }, []);

  const toggleArticleCompleted = useCallback(
    (articleId: string) => {
      if (completedInPeriodIds.includes(articleId)) {
        unmarkArticleCompleted(articleId);
      } else {
        markArticleCompleted(articleId);
      }
    },
    [completedInPeriodIds, markArticleCompleted, unmarkArticleCompleted]
  );

  const setGoalPeriod = useCallback((period: GoalPeriod) => {
    setState((prev) => {
      if (prev.period === period) return prev;
      const suggestedTarget =
        period === 'daily'
          ? prev.target > 5
            ? DEFAULT_DAILY_TARGET
            : prev.target
          : prev.target < 4
            ? DEFAULT_WEEKLY_TARGET
            : prev.target;
      return {
        ...prev,
        period,
        target: suggestedTarget,
      };
    });
    setJustHitGoal(false);
  }, []);

  const setGoalTarget = useCallback((nextTarget: number) => {
    const clamped = Math.min(Math.max(Math.round(nextTarget), 1), 20);
    setState((prev) => ({
      ...prev,
      target: clamped,
    }));
    setJustHitGoal(false);
  }, []);

  const resetPeriodProgress = useCallback(() => {
    const now = Date.now();
    setState((prev) => {
      const startMs =
        prev.period === 'daily' ? getStartOfLocalDay(now) : getStartOfLocalWeek(now);
      return {
        ...prev,
        completions: prev.completions.filter((c) => c.completedAt < startMs),
      };
    });
    setJustHitGoal(false);
  }, []);

  const dismissGoalCelebration = useCallback(() => {
    setJustHitGoal(false);
  }, []);

  return {
    period: state.period,
    targetCount,
    completedCount,
    progressRatio,
    goalReached,
    periodCompletions,
    completedInPeriodIds,
    allCompletions: state.completions,
    justHitGoal,
    isCompletedInPeriod,
    markArticleCompleted,
    unmarkArticleCompleted,
    toggleArticleCompleted,
    setGoalPeriod,
    setGoalTarget,
    resetPeriodProgress,
    dismissGoalCelebration,
  };
}
