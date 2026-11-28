import { Award, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../hooks/useLanguage';
import { GoalPeriod } from '../hooks/useReadingGoal';
import { UI_HI } from '../data/translations/uiHi';

interface GoalCelebrationToastProps {
  visible: boolean;
  period: GoalPeriod;
  targetCount: number;
  onDismiss: () => void;
  onOpenGoals: () => void;
  language: Language;
}

export function GoalCelebrationToast({
  visible,
  period,
  targetCount,
  onDismiss,
  onOpenGoals,
  language,
}: GoalCelebrationToastProps) {
  const isHi = language === 'hi';

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-16 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 rounded-2xl bg-emerald-900 dark:bg-emerald-950 text-emerald-50 border border-emerald-700/70 shadow-xl px-4 py-3.5"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
              <Award className="w-4 h-4" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-bold leading-snug">
                {isHi ? UI_HI.goalCongratTitle : 'Congratulations! Goal Achieved'}
              </p>
              <p className="mt-0.5 text-xs text-emerald-100/90 leading-relaxed">
                {isHi
                  ? period === 'daily'
                    ? UI_HI.goalCongratBodyDaily(targetCount)
                    : UI_HI.goalCongratBodyWeekly(targetCount)
                  : period === 'daily'
                    ? `You completed your daily reading goal of ${targetCount} ${targetCount === 1 ? 'guide' : 'guides'}.`
                    : `You completed your weekly reading goal of ${targetCount} ${targetCount === 1 ? 'guide' : 'guides'}.`}
              </p>
              <button
                type="button"
                onClick={onOpenGoals}
                className="mt-2 text-xs font-semibold text-emerald-200 hover:text-white underline underline-offset-2 cursor-pointer"
              >
                {isHi ? UI_HI.goalViewDashboard : 'View Reading Goal'}
              </button>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label={isHi ? UI_HI.dismissNotification : 'Dismiss notification'}
              className="min-h-[32px] min-w-[32px] -mr-1 -mt-1 rounded-lg flex items-center justify-center text-emerald-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
