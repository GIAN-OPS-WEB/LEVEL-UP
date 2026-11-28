import { Bookmark, BookOpen, Check, ChevronRight, ListCheck, ListPlus } from 'lucide-react';
import { motion } from 'motion/react';
import { Article } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { ARTICLE_VISUALS } from '../data/articleVisuals';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';
import { getLocalizedArticle, getLocalizedCategoryName } from '../utils/localize';
import { calculateReadingTime } from '../utils/readingTime';
import { CategoryIcon } from './CategoryIcon';
import { ReferenceImage } from './ReferenceImage';
import { StickmanDiagram } from './StickmanDiagram';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  isInReadLater: boolean;
  onToggleReadLater: (articleId: string) => void;
  readingProgress?: number;
  isCompletedInGoal?: boolean;
  language: Language;
  index?: number;
}

function getPreviewExcerpt(content: string): string {
  const firstParagraph = content
    .split('\n\n')
    .find((block) => block.trim().length > 0 && !block.trim().startsWith('##'));
  return firstParagraph ? firstParagraph.replace(/\*\*/g, '').trim() : '';
}

export function ArticleCard({
  article,
  onSelect,
  isBookmarked,
  onToggleBookmark,
  isInReadLater,
  onToggleReadLater,
  readingProgress = 0,
  isCompletedInGoal = false,
  language,
  index = 0,
}: ArticleCardProps) {
  const category = CATEGORY_MAP[article.categoryId];
  const localizedArticle = getLocalizedArticle(article, language);
  const categoryName = getLocalizedCategoryName(
    article.categoryId,
    category ? category.name : article.categoryId,
    language
  );
  const readingStats = calculateReadingTime(
    localizedArticle.content,
    language,
    localizedArticle.title
  );
  const excerpt = getPreviewExcerpt(localizedArticle.content);
  const visual = ARTICLE_VISUALS[article.id];

  const partialPct = Math.round(readingProgress * 100);
  const showContinueReading = isInReadLater && partialPct >= 5 && partialPct < 92;

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, delay: Math.min(index * 0.025, 0.16), ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/45 dark:hover:border-blue-400/45 transition-colors duration-150 p-5 sm:p-6 flex flex-col justify-between gap-4"
    >
      <div className="w-full">
        {visual && (
          <button
            type="button"
            onClick={() => onSelect(article)}
            aria-label={
              language === 'hi'
                ? `गाइड खोलें: ${localizedArticle.title}`
                : `Open guide: ${localizedArticle.title}`
            }
            className="w-full block mb-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
          >
            {visual.cardVisual.kind === 'photo' ? (
              <ReferenceImage
                src={visual.cardVisual.src}
                alt={visual.cardVisual.alt}
                aspectClassName="aspect-[16/9]"
                fallbackLabel={categoryName}
              />
            ) : (
              <StickmanDiagram
                diagramId={visual.cardVisual.diagramId}
                caption={visual.cardVisual.alt}
                compact
              />
            )}
          </button>
        )}

        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-stone-500 dark:text-stone-400 min-w-0">
            <CategoryIcon
              categoryId={article.categoryId}
              className="w-3.5 h-3.5 shrink-0 text-blue-800 dark:text-blue-400"
            />
            <span className="text-blue-800 dark:text-blue-400 font-semibold truncate">
              {categoryName}
            </span>
            <span aria-hidden="true">·</span>
            <span
              className="tabular-nums shrink-0"
              title={
                language === 'hi'
                  ? `${readingStats.wordCount} शब्द`
                  : `${readingStats.wordCount} words`
              }
            >
              {readingStats.label}
            </span>
            {isCompletedInGoal && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? UI_HI.markedAsRead : 'Read'}</span>
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-0.5 shrink-0 -mr-2">
            <button
              type="button"
              onClick={() => onToggleReadLater(article.id)}
              aria-pressed={isInReadLater}
              aria-label={
                language === 'hi'
                  ? isInReadLater
                    ? `${localizedArticle.title} को बाद में पढ़ें कतार से हटाएँ`
                    : `${localizedArticle.title} को बाद में पढ़ें में जोड़ें`
                  : isInReadLater
                    ? `Remove ${localizedArticle.title} from Read Later queue`
                    : `Add ${localizedArticle.title} to Read Later queue`
              }
              title={
                language === 'hi'
                  ? isInReadLater
                    ? UI_HI.removeFromReadLater
                    : UI_HI.addToReadLater
                  : isInReadLater
                    ? 'Remove from Read Later'
                    : 'Add to Read Later'
              }
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 shrink-0 cursor-pointer hover:bg-[#F3EFE6] dark:hover:bg-stone-800 ${
                isInReadLater
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-stone-400 hover:text-stone-700 dark:text-stone-500 dark:hover:text-stone-200'
              }`}
            >
              {isInReadLater ? (
                <ListCheck aria-hidden="true" className="w-[18px] h-[18px]" />
              ) : (
                <ListPlus aria-hidden="true" className="w-[18px] h-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              aria-pressed={isBookmarked}
              aria-label={
                language === 'hi'
                  ? isBookmarked
                    ? `${localizedArticle.title} को बुकमार्क से हटाएँ`
                    : `${localizedArticle.title} को सहेजें`
                  : isBookmarked
                    ? `Remove ${localizedArticle.title} from bookmarks`
                    : `Bookmark ${localizedArticle.title}`
              }
              title={
                language === 'hi'
                  ? isBookmarked
                    ? 'बुकमार्क हटाएँ'
                    : UI_HI.saveBookmark
                  : isBookmarked
                    ? 'Remove bookmark'
                    : 'Save bookmark'
              }
              className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 shrink-0 cursor-pointer hover:bg-[#F3EFE6] dark:hover:bg-stone-800 ${
                isBookmarked
                  ? 'text-blue-800 dark:text-blue-400'
                  : 'text-stone-400 hover:text-stone-700 dark:text-stone-500 dark:hover:text-stone-200'
              }`}
            >
              <Bookmark
                aria-hidden="true"
                className={`w-[18px] h-[18px] transition-transform duration-150 ${
                  isBookmarked ? 'fill-current scale-105' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {showContinueReading && (
          <div className="mb-2.5 space-y-1">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-800 dark:text-amber-400">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {language === 'hi'
                    ? UI_HI.continueReading(partialPct)
                    : `Continue Reading · ${partialPct}%`}
                </span>
              </span>
            </div>
            <div className="h-1 w-full rounded-full bg-[#EFEAE0] dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full w-full bg-amber-600 dark:bg-amber-400 origin-left"
                style={{ transform: `scaleX(${Math.min(Math.max(readingProgress, 0.05), 1)})` }}
              />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => onSelect(article)}
          className="w-full text-left rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
        >
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors duration-150 leading-snug text-balance">
            {localizedArticle.title}
          </h2>

          {excerpt && (
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-stone-600 dark:text-stone-400 line-clamp-2">
              {excerpt}
            </p>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(article)}
        className="w-full flex items-center justify-between pt-3 border-t border-[#EFECE5] dark:border-stone-800/80 text-xs sm:text-sm font-medium text-stone-500 dark:text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 rounded-b-lg cursor-pointer"
      >
        <span className={showContinueReading ? 'text-amber-800 dark:text-amber-400 font-semibold' : ''}>
          {showContinueReading
            ? language === 'hi'
              ? UI_HI.continueReading(partialPct)
              : `Continue reading · ${partialPct}%`
            : language === 'hi'
              ? UI_HI.readGuide
              : 'Read guide'}
        </span>
        <ChevronRight
          aria-hidden="true"
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      </button>
    </motion.article>
  );
}
