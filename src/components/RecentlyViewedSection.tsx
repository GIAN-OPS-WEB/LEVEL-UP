import { ChevronRight, Clock, Trash2 } from 'lucide-react';
import { Article } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';
import { getLocalizedArticle, getLocalizedCategoryName } from '../utils/localize';
import { CategoryIcon } from './CategoryIcon';

interface RecentlyViewedSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onClear: () => void;
  language: Language;
}

export function RecentlyViewedSection({
  articles,
  onSelectArticle,
  onClear,
  language,
}: RecentlyViewedSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-label={language === 'hi' ? UI_HI.recentlyViewedTitle : 'Recently viewed survival guides'}
      className="mb-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Clock
            aria-hidden="true"
            className="w-4 h-4 text-blue-800 dark:text-blue-400 shrink-0"
          />
          <h2 className="text-sm font-semibold text-stone-950 dark:text-stone-50 truncate">
            {language === 'hi' ? UI_HI.recentlyViewedTitle : 'Recently Viewed'}
          </h2>
          <span className="text-xs font-medium text-stone-400 dark:text-stone-500 tabular-nums shrink-0">
            ({articles.length}/5)
          </span>
        </div>

        <button
          type="button"
          onClick={onClear}
          aria-label={language === 'hi' ? UI_HI.clearHistory : 'Clear recently viewed history'}
          className="min-h-[34px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-stone-100 dark:hover:bg-stone-800 transition-colors shrink-0 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{language === 'hi' ? UI_HI.clearHistory : 'Clear'}</span>
        </button>
      </div>

      <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1">
        {articles.map((article) => {
          const localizedArticle = getLocalizedArticle(article, language);
          const category = CATEGORY_MAP[article.categoryId];
          const categoryName = getLocalizedCategoryName(
            article.categoryId,
            category ? category.name : article.categoryId,
            language
          );

          return (
            <button
              key={article.id}
              type="button"
              onClick={() => onSelectArticle(article)}
              className="group w-[225px] sm:w-[240px] shrink-0 text-left p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/50 dark:hover:border-blue-400/50 transition-colors flex flex-col justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
            >
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-800 dark:text-blue-400 mb-1">
                  <CategoryIcon categoryId={article.categoryId} className="w-3 h-3 shrink-0" />
                  <span className="truncate">{categoryName}</span>
                </div>
                <p className="text-xs sm:text-[13px] font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                  {localizedArticle.title}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 pt-1">
                <span className="tabular-nums">{localizedArticle.readTime}</span>
                <ChevronRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
