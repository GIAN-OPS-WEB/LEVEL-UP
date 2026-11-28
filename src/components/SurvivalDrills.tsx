import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
  Zap,
} from 'lucide-react';
import { SURVIVAL_QUIZZES } from '../data/survivalQuizzes';
import { ARTICLES } from '../data/articles';
import { Article } from '../types/guide';
import { Language } from '../hooks/useLanguage';
import { useQuizStats } from '../hooks/useQuizStats';
import { UI_HI } from '../data/translations/uiHi';

interface SurvivalDrillsProps {
  language: Language;
  onSelectArticle: (article: Article) => void;
}

export function SurvivalDrills({ language, onSelectArticle }: SurvivalDrillsProps) {
  const isHi = language === 'hi';
  const { completedCount, correctCount, recordQuizAttempt, resetQuizStats } = useQuizStats();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const quiz = SURVIVAL_QUIZZES[currentIndex];
  const options = isHi ? quiz.optionsHi : quiz.options;
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === quiz.correctIndex;

  const relatedArticle = useMemo(
    () => ARTICLES.find((a) => a.id === quiz.articleId),
    [quiz.articleId]
  );

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    recordQuizAttempt(quiz.id, optionIndex === quiz.correctIndex);
  };

  const handleStep = (delta: number) => {
    setSelectedOption(null);
    setCurrentIndex((prev) => (prev + delta + SURVIVAL_QUIZZES.length) % SURVIVAL_QUIZZES.length);
  };

  const accuracyPct =
    completedCount > 0 ? Math.round((correctCount / completedCount) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#E5DFD3] dark:border-stone-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? UI_HI.drillsTab : 'Scenario Drills'}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
            {isHi ? UI_HI.drillsTitle : '2-Minute Survival Drills & Quick Quizzes'}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400 max-w-2xl">
            {isHi
              ? UI_HI.drillsSubtitle
              : 'Practice high-stress decision making offline—immediate rationale plus a direct link to the matching survival guide.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right text-xs text-stone-600 dark:text-stone-300 tabular-nums">
            <span className="font-bold text-stone-950 dark:text-stone-50">
              {correctCount}/{SURVIVAL_QUIZZES.length}
            </span>{' '}
            <span>{isHi ? 'सही उत्तर' : 'mastered'}</span>
            {completedCount > 0 && (
              <span className="block text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                {accuracyPct}% {isHi ? 'सटीकता' : 'accuracy'}
              </span>
            )}
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                resetQuizStats();
                setSelectedOption(null);
              }}
              aria-label={isHi ? 'स्कोर रीसेट करें' : 'Reset drill stats'}
              title={isHi ? 'रीसेट' : 'Reset drill stats'}
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scenario Card */}
      <article className="rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-7 space-y-6">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-blue-800 dark:text-blue-400">
            {isHi ? quiz.categoryLabelHi : quiz.categoryLabel}
          </span>
          <span className="tabular-nums text-stone-500 dark:text-stone-400">
            {isHi
              ? `परिदृश्य ${currentIndex + 1} / ${SURVIVAL_QUIZZES.length}`
              : `Scenario ${currentIndex + 1} of ${SURVIVAL_QUIZZES.length}`}
          </span>
        </div>

        <h2 className="text-lg sm:text-2xl font-bold text-stone-950 dark:text-stone-50 leading-snug text-balance">
          {isHi ? quiz.questionHi : quiz.question}
        </h2>

        <div className="space-y-2.5">
          {options.map((opt, idx) => {
            const isChosen = selectedOption === idx;
            const isRightOption = idx === quiz.correctIndex;

            let stateClass =
              'bg-[#FAF8F4] dark:bg-[#141210] border-[#E2DCD0] dark:border-stone-800 text-stone-800 dark:text-stone-100 hover:border-blue-800/50';
            if (isAnswered) {
              if (isRightOption) {
                stateClass =
                  'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-500 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold';
              } else if (isChosen && !isRightOption) {
                stateClass =
                  'bg-red-50 dark:bg-red-950/35 border-red-400 dark:border-red-500 text-red-950 dark:text-red-100';
              } else {
                stateClass =
                  'bg-[#FAF8F4] dark:bg-[#141210] border-[#E5DFD3] dark:border-stone-800 text-stone-400 dark:text-stone-500 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm sm:text-[15px] flex items-center justify-between gap-3 transition-colors ${stateClass} ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span>{opt}</span>
                {isAnswered && isRightOption && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                )}
                {isAnswered && isChosen && !isRightOption && (
                  <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            role="status"
            className={`rounded-xl p-4 border space-y-2 ${
              isCorrect
                ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/60'
                : 'bg-amber-50/70 dark:bg-amber-950/25 border-amber-200 dark:border-amber-800/60'
            }`}
          >
            <p className="text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 text-stone-900 dark:text-stone-100">
              <Award className="w-4 h-4 text-blue-800 dark:text-blue-400 shrink-0" aria-hidden="true" />
              <span>
                {isCorrect
                  ? isHi
                    ? 'सही प्रतिक्रिया!'
                    : 'Correct response!'
                  : isHi
                    ? 'सही नियम जानें:'
                    : 'Why this matters:'}
              </span>
            </p>
            <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-200">
              {isHi ? quiz.explanationHi : quiz.explanation}
            </p>
            {relatedArticle && (
              <button
                type="button"
                onClick={() => onSelectArticle(relatedArticle)}
                className="pt-1 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{isHi ? 'पूरा गाइड खोलें' : 'Open matching guide'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <div className="pt-3 border-t border-[#EFEAE0] dark:border-stone-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? 'पिछला' : 'Previous'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            className="min-h-[42px] px-5 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{isHi ? 'अगला परिदृश्य' : 'Next Scenario'}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}
