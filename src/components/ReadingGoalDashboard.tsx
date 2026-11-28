import { useMemo } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Article } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { UI_HI } from '../data/translations/uiHi';
import { Language } from '../hooks/useLanguage';
import {
  ArticleCompletionRecord,
  getStartOfLocalDay,
  GoalPeriod,
} from '../hooks/useReadingGoal';
import { getLocalizedArticle, getLocalizedCategoryName } from '../utils/localize';
import { calculateReadingTime } from '../utils/readingTime';
import { CategoryIcon } from './CategoryIcon';

interface ReadingGoalDashboardProps {
  period: GoalPeriod;
  targetCount: number;
  completedCount: number;
  progressRatio: number;
  goalReached: boolean;
  periodCompletions: ArticleCompletionRecord[];
  allCompletions: ArticleCompletionRecord[];
  articles: Article[];
  readLaterIds: string[];
  onSetPeriod: (period: GoalPeriod) => void;
  onSetTarget: (target: number) => void;
  onResetPeriodProgress: () => void;
  onSelectArticle: (article: Article) => void;
  language: Language;
}

const DAILY_PRESETS = [1, 2, 3, 5];
const WEEKLY_PRESETS = [3, 5, 7, 10];

export function ReadingGoalDashboard({
  period,
  targetCount,
  completedCount,
  progressRatio,
  goalReached,
  periodCompletions,
  allCompletions,
  articles,
  readLaterIds,
  onSetPeriod,
  onSetTarget,
  onResetPeriodProgress,
  onSelectArticle,
  language,
}: ReadingGoalDashboardProps) {
  const isHi = language === 'hi';
  const remaining = Math.max(0, targetCount - completedCount);
  const pct = Math.round(progressRatio * 100);

  // SVG Ring math
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progressRatio);

  const completedArticles = useMemo(() => {
    return periodCompletions
      .map((rec) => articles.find((a) => a.id === rec.articleId))
      .filter((a): a is Article => Boolean(a));
  }, [articles, periodCompletions]);

  const completedIdSet = useMemo(
    () => new Set(periodCompletions.map((c) => c.articleId)),
    [periodCompletions]
  );

  // Suggest Read Later items first, then remaining unread guides
  const suggestedArticles = useMemo(() => {
    const readLaterUnread = readLaterIds
      .map((id) => articles.find((a) => a.id === id))
      .filter((a): a is Article => Boolean(a))
      .filter((a) => !completedIdSet.has(a.id));

    const otherUnread = articles.filter(
      (a) => !completedIdSet.has(a.id) && !readLaterIds.includes(a.id)
    );

    return [...readLaterUnread, ...otherUnread].slice(0, 4);
  }, [articles, completedIdSet, readLaterIds]);

  // Last 7 local days activity computed from allCompletions
  const last7Days = useMemo(() => {
    const now = Date.now();
    const todayStart = getStartOfLocalDay(now);
    const dayMs = 24 * 60 * 60 * 1000;
    const days: Array<{ key: number; label: string; count: number; isToday: boolean }> = [];

    for (let i = 6; i >= 0; i--) {
      const start = todayStart - i * dayMs;
      const end = start + dayMs;
      const uniqueArticles = new Set(
        allCompletions
          .filter((c) => c.completedAt >= start && c.completedAt < end)
          .map((c) => c.articleId)
      );
      const d = new Date(start);
      const label = d.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', {
        weekday: 'short',
      });
      days.push({
        key: start,
        label,
        count: uniqueArticles.size,
        isToday: i === 0,
      });
    }

    return days;
  }, [allCompletions, isHi]);

  const maxDayCount = Math.max(targetCount, ...last7Days.map((d) => d.count), 1);
  const presets = period === 'daily' ? DAILY_PRESETS : WEEKLY_PRESETS;

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#E5DFD3] dark:border-stone-800">
        <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 inline-flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{isHi ? UI_HI.readingGoalTab : 'Reading Goal'}</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
          {isHi ? UI_HI.readingGoalTitle : 'Reading Goal Dashboard'}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400 max-w-3xl">
          {isHi
            ? UI_HI.readingGoalSubtitle
            : 'Set a daily or weekly survival-guide target. Progress updates automatically as you read through any guide or mark it complete.'}
        </p>
      </div>

      {/* Congratulatory Banner when Goal Reached */}
      {goalReached && (
        <div
          role="status"
          className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-700 dark:bg-emerald-500 text-white dark:text-stone-950 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-emerald-950 dark:text-emerald-100">
                {isHi ? UI_HI.goalCongratTitle : 'Congratulations! Reading Goal Reached'}
              </h2>
              <p className="mt-1 text-sm text-emerald-900/85 dark:text-emerald-200/90 leading-relaxed">
                {isHi
                  ? period === 'daily'
                    ? UI_HI.goalCongratBodyDaily(targetCount)
                    : UI_HI.goalCongratBodyWeekly(targetCount)
                  : period === 'daily'
                    ? `Well done — you completed your daily target of ${targetCount} survival ${targetCount === 1 ? 'guide' : 'guides'} today.`
                    : `Great consistency — you hit your weekly target of ${targetCount} survival ${targetCount === 1 ? 'guide' : 'guides'} this week.`}
              </p>
            </div>
          </div>

          {targetCount < 20 && (
            <button
              type="button"
              onClick={() => onSetTarget(targetCount + 1)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-stone-950 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer self-start sm:self-center"
            >
              {isHi ? UI_HI.goalRaiseTarget : `Raise target to ${targetCount + 1}`}
            </button>
          )}
        </div>
      )}

      {/* Main Summary & Goal Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Progress Ring Card */}
        <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-6 flex flex-col items-center text-center justify-between gap-5">
          <div className="w-full flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-stone-400">
            <span>
              {period === 'daily'
                ? isHi
                  ? UI_HI.goalCompletedToday
                  : 'Completed today'
                : isHi
                  ? UI_HI.goalCompletedThisWeek
                  : 'Completed this week'}
            </span>
            <span className="tabular-nums text-blue-800 dark:text-blue-400">{pct}%</span>
          </div>

          <div className="relative w-36 h-36 flex items-center justify-center my-1">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                strokeWidth="9"
                className="stroke-[#EFEAE0] dark:stroke-stone-800"
              />
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className={`transition-all duration-300 ease-out ${
                  goalReached
                    ? 'stroke-emerald-600 dark:stroke-emerald-400'
                    : 'stroke-blue-800 dark:stroke-blue-400'
                }`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold tracking-tight tabular-nums text-stone-950 dark:text-stone-50">
                {completedCount}
                <span className="text-lg font-medium text-stone-400 dark:text-stone-500">
                  /{targetCount}
                </span>
              </span>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400 mt-0.5">
                {period === 'daily'
                  ? isHi
                    ? UI_HI.goalDailyShort
                    : 'Daily'
                  : isHi
                    ? UI_HI.goalWeeklyShort
                    : 'Weekly'}
              </span>
            </div>
          </div>

          <div className="w-full pt-4 border-t border-[#EFEAE0] dark:border-stone-800 flex items-center justify-between gap-2 text-xs">
            <span
              className={`font-semibold inline-flex items-center gap-1.5 ${
                goalReached
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              {goalReached && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
              <span>
                {isHi
                  ? UI_HI.goalRemaining(remaining)
                  : remaining === 0
                    ? 'Target complete'
                    : `${remaining} ${remaining === 1 ? 'guide' : 'guides'} to go`}
              </span>
            </span>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetPeriodProgress}
                className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{isHi ? UI_HI.goalResetProgress : 'Reset'}</span>
              </button>
            )}
          </div>
        </section>

        {/* Goal Settings & 7-Day Activity */}
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
                  {isHi ? UI_HI.goalTargetLabel : 'Reading Target'}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  {isHi
                    ? 'अपनी सुविधा के अनुसार दैनिक या साप्ताहिक लक्ष्य चुनें।'
                    : 'Choose whether to track articles per day or per week.'}
                </p>
              </div>

              <div
                role="group"
                aria-label={isHi ? 'लक्ष्य अवधि' : 'Goal cadence'}
                className="inline-flex items-center p-1 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => onSetPeriod('daily')}
                  aria-pressed={period === 'daily'}
                  className={`min-h-[36px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    period === 'daily'
                      ? 'bg-white dark:bg-[#1C1917] text-blue-800 dark:text-blue-400 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                  }`}
                >
                  {isHi ? UI_HI.goalDaily : 'Daily Goal'}
                </button>
                <button
                  type="button"
                  onClick={() => onSetPeriod('weekly')}
                  aria-pressed={period === 'weekly'}
                  className={`min-h-[36px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    period === 'weekly'
                      ? 'bg-white dark:bg-[#1C1917] text-blue-800 dark:text-blue-400 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
                  }`}
                >
                  {isHi ? UI_HI.goalWeekly : 'Weekly Goal'}
                </button>
              </div>
            </div>

            {/* Stepper + Quick Presets */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSetTarget(targetCount - 1)}
                  disabled={targetCount <= 1}
                  aria-label={isHi ? 'लक्ष्य घटाएँ' : 'Decrease target'}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-stone-700 dark:text-stone-200 hover:border-stone-400 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <span className="min-w-[76px] text-center text-xl font-bold tabular-nums text-stone-950 dark:text-stone-50">
                  {targetCount}{' '}
                  <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                    {isHi ? 'लेख' : targetCount === 1 ? 'guide' : 'guides'}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => onSetTarget(targetCount + 1)}
                  disabled={targetCount >= 20}
                  aria-label={isHi ? 'लक्ष्य बढ़ाएँ' : 'Increase target'}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-stone-700 dark:text-stone-200 hover:border-stone-400 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onSetTarget(preset)}
                    aria-pressed={targetCount === preset}
                    className={`min-h-[38px] px-3 rounded-xl border text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      targetCount === preset
                        ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
                        : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 7-Day Activity Chart */}
          <div className="pt-5 border-t border-[#EFEAE0] dark:border-stone-800">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-stone-600 dark:text-stone-300 inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
                <span>{isHi ? UI_HI.goalActivityTitle : 'Last 7 Days Activity'}</span>
              </h3>
              <span className="text-xs tabular-nums text-stone-500 dark:text-stone-400">
                {allCompletions.length} {isHi ? 'कुल पठन' : 'total logged'}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-20">
              {last7Days.map((day) => {
                const heightPct = day.count === 0 ? 10 : Math.min(100, Math.round((day.count / maxDayCount) * 100));
                const metDaily = period === 'daily' && day.count >= targetCount;
                return (
                  <div key={day.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[11px] font-semibold tabular-nums text-stone-500 dark:text-stone-400">
                      {day.count > 0 ? day.count : ''}
                    </span>
                    <div className="w-full max-w-[30px] flex-1 flex items-end">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full rounded-t-md transition-all duration-300 ${
                          day.count === 0
                            ? 'bg-[#EFEAE0] dark:bg-stone-800'
                            : metDaily
                              ? 'bg-emerald-600 dark:bg-emerald-400'
                              : 'bg-blue-800 dark:bg-blue-400'
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[11px] whitespace-nowrap ${
                        day.isToday
                          ? 'font-bold text-blue-800 dark:text-blue-400'
                          : 'font-medium text-stone-500 dark:text-stone-400'
                      }`}
                    >
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Completed & Suggested Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6">
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50 mb-4 flex items-center justify-between">
            <span>{isHi ? UI_HI.goalCompletedArticles : 'Completed This Period'}</span>
            <span className="text-xs font-semibold tabular-nums text-stone-500 dark:text-stone-400">
              {completedArticles.length}
            </span>
          </h2>

          {completedArticles.length === 0 ? (
            <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed py-4">
              {isHi
                ? UI_HI.goalNoCompletedYet
                : 'No completed guides logged yet for this period. Scroll to the end of any guide or tap “Mark as read” inside an article.'}
            </p>
          ) : (
            <div className="divide-y divide-[#EFEAE0] dark:divide-stone-800">
              {completedArticles.map((article) => {
                const localized = getLocalizedArticle(article, language);
                const catName = getLocalizedCategoryName(
                  article.categoryId,
                  CATEGORY_MAP[article.categoryId]?.name ?? article.categoryId,
                  language
                );
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-semibold mb-0.5">
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{catName}</span>
                      </div>
                      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors truncate">
                        {localized.title}
                      </p>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6">
          <h2 className="text-base font-bold text-stone-950 dark:text-stone-50 mb-4">
            {isHi ? UI_HI.goalNextUp : 'Recommended Next Up'}
          </h2>

          <div className="divide-y divide-[#EFEAE0] dark:divide-stone-800">
            {suggestedArticles.map((article) => {
              const localized = getLocalizedArticle(article, language);
              const catName = getLocalizedCategoryName(
                article.categoryId,
                CATEGORY_MAP[article.categoryId]?.name ?? article.categoryId,
                language
              );
              const stats = calculateReadingTime(localized.content, language, localized.title);
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 mb-0.5">
                      <CategoryIcon
                        categoryId={article.categoryId}
                        className="w-3.5 h-3.5 shrink-0 text-blue-800 dark:text-blue-400"
                      />
                      <span className="font-semibold text-blue-800 dark:text-blue-400 truncate">
                        {catName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums shrink-0">{stats.label}</span>
                    </div>
                    <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors truncate">
                      {localized.title}
                    </p>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
