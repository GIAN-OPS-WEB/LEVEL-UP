import { Check, Moon, Sun, WifiOff } from 'lucide-react';
import { Theme } from '../hooks/useTheme';
import { Language } from '../hooks/useLanguage';
import { GoalPeriod } from '../hooks/useReadingGoal';
import { UI_HI } from '../data/translations/uiHi';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  language: Language;
  onSetLanguage: (lang: Language) => void;
  isOffline: boolean;
  onResetHome: () => void;
  goalCompleted: number;
  goalTarget: number;
  goalPeriod: GoalPeriod;
  onOpenGoals: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  language,
  onSetLanguage,
  isOffline,
  onResetHome,
  goalCompleted,
  goalTarget,
  goalPeriod,
  onOpenGoals,
}: HeaderProps) {
  const ratio = Math.min(goalCompleted / Math.max(1, goalTarget), 1);
  const reached = goalCompleted >= goalTarget;
  const ringRadius = 10;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - ratio);

  return (
    <header className="bg-[#FAF8F4] dark:bg-[#141210] border-b border-[#E5DFD3] dark:border-stone-800 no-print">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onResetHome}
            className="text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800 rounded-md cursor-pointer shrink-0"
          >
            <span className="text-lg font-bold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0">
              {language === 'hi' ? UI_HI.brandName : 'Level Up'}
            </span>
          </button>

          {isOffline && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-400 whitespace-nowrap truncate"
            >
              <WifiOff aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline">
                {language === 'hi' ? UI_HI.offlineBadge : 'Offline ready'}
              </span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 -mr-2">
          <PWAInstallButton language={language} />

          {/* Small Reading Goal Progress Ring */}
          <button
            type="button"
            onClick={onOpenGoals}
            aria-label={
              language === 'hi'
                ? `${goalPeriod === 'daily' ? UI_HI.goalDaily : UI_HI.goalWeekly}: ${goalCompleted} / ${goalTarget}`
                : `${goalPeriod === 'daily' ? 'Daily' : 'Weekly'} reading goal: ${goalCompleted} of ${goalTarget} completed`
            }
            title={
              language === 'hi'
                ? `${UI_HI.readingGoalTab}: ${goalCompleted}/${goalTarget}`
                : `Reading Goal: ${goalCompleted}/${goalTarget}`
            }
            className={`min-h-[40px] px-2.5 rounded-xl border inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 shrink-0 cursor-pointer whitespace-nowrap ${
              reached
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300/80 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300'
                : 'bg-[#FAF8F4] dark:bg-[#1C1917] border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-stone-700 dark:text-stone-200'
            }`}
          >
            <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="12"
                  cy="12"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="2.5"
                  className="stroke-[#E2DCD0] dark:stroke-stone-700"
                />
                <circle
                  cx="12"
                  cy="12"
                  r={ringRadius}
                  fill="none"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className={`transition-all duration-300 ${
                    reached
                      ? 'stroke-emerald-600 dark:stroke-emerald-400'
                      : 'stroke-blue-800 dark:stroke-blue-400'
                  }`}
                />
              </svg>
              {reached && (
                <Check
                  aria-hidden="true"
                  className="w-3 h-3 absolute text-emerald-700 dark:text-emerald-300 stroke-[2.75]"
                />
              )}
            </div>
            <span className="text-xs font-semibold tabular-nums">
              {goalCompleted}/{goalTarget}
            </span>
          </button>

          <div
            role="group"
            aria-label={language === 'hi' ? 'भाषा चुनें' : 'Select language'}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE5] dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-800"
          >
            <button
              type="button"
              onClick={() => onSetLanguage('en')}
              aria-pressed={language === 'en'}
              className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-white dark:bg-[#1C1917] text-blue-800 dark:text-blue-400 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onSetLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                language === 'hi'
                  ? 'bg-white dark:bg-[#1C1917] text-blue-800 dark:text-blue-400 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
              }`}
            >
              हिं
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-stone-600 hover:text-stone-950 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>
    </header>
  );
}
