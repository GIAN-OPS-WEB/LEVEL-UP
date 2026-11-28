import { Bookmark, Clock, ListPlus } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';

interface EmptyStateProps {
  mode: 'search' | 'bookmarks' | 'recent' | 'read-later';
  query?: string;
  onAction: () => void;
  language: Language;
}

export function EmptyState({ mode, query = '', onAction, language }: EmptyStateProps) {
  if (mode === 'read-later') {
    return (
      <div className="py-16 sm:py-24 px-4 flex flex-col items-center text-center">
        <div
          className="w-16 h-16 mb-5 rounded-2xl bg-[#EFECE5] dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-800 flex items-center justify-center text-blue-800 dark:text-blue-400"
          aria-hidden="true"
        >
          <ListPlus className="w-7 h-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
          {language === 'hi' ? UI_HI.emptyReadLaterTitle : 'Your Read Later queue is empty'}
        </h2>
        <p className="mt-2 max-w-md text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
          {language === 'hi'
            ? UI_HI.emptyReadLaterBody
            : 'Tap the Read Later queue icon on any guide card to stage articles temporarily. Partially read guides here display a Continue Reading indicator.'}
        </p>

        <button
          type="button"
          onClick={onAction}
          className="mt-6 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
        >
          {language === 'hi' ? UI_HI.browseGuides : 'Browse guides'}
        </button>
      </div>
    );
  }

  if (mode === 'recent') {
    return (
      <div className="py-16 sm:py-24 px-4 flex flex-col items-center text-center">
        <div
          className="w-16 h-16 mb-5 rounded-2xl bg-[#EFECE5] dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-800 flex items-center justify-center text-blue-800 dark:text-blue-400"
          aria-hidden="true"
        >
          <Clock className="w-7 h-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
          {language === 'hi' ? UI_HI.emptyRecentTitle : 'No recently viewed guides yet'}
        </h2>
        <p className="mt-2 max-w-md text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
          {language === 'hi'
            ? UI_HI.emptyRecentBody
            : 'Once you read a survival guide, your last 5 opened articles will appear here for fast one-tap return.'}
        </p>

        <button
          type="button"
          onClick={onAction}
          className="mt-6 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
        >
          {language === 'hi' ? UI_HI.browseGuides : 'Browse guides'}
        </button>
      </div>
    );
  }

  if (mode === 'bookmarks') {
    return (
      <div className="py-16 sm:py-24 px-4 flex flex-col items-center text-center">
        <div
          className="w-16 h-16 mb-5 rounded-2xl bg-[#EFECE5] dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-800 flex items-center justify-center text-blue-800 dark:text-blue-400"
          aria-hidden="true"
        >
          <Bookmark className="w-7 h-7" />
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
          {language === 'hi' ? UI_HI.emptyBookmarksTitle : 'No bookmarked guides yet'}
        </h2>
        <p className="mt-2 max-w-md text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
          {language === 'hi'
            ? UI_HI.emptyBookmarksBody
            : 'Tap the bookmark icon on any guide card or inside an article to save quick offline references here.'}
        </p>

        <button
          type="button"
          onClick={onAction}
          className="mt-6 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
        >
          {language === 'hi' ? UI_HI.browseGuides : 'Browse guides'}
        </button>
      </div>
    );
  }

  return (
    <div className="py-16 sm:py-24 px-4 flex flex-col items-center text-center">
      <div className="w-20 h-20 mb-6 text-stone-300 dark:text-stone-700" aria-hidden="true">
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="36" cy="36" r="24" stroke="currentColor" strokeWidth="2.5" />
          <circle
            cx="36"
            cy="36"
            r="14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M53.5 53.5L68 68"
            stroke="#1E40AF"
            className="dark:stroke-blue-400"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M36 27V45M27 36H45"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 text-balance">
        {language === 'hi' ? UI_HI.emptySearchTitle(query) : `No guides match “${query}”`}
      </h2>
      <p className="mt-2 max-w-md text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
        {language === 'hi' ? (
          UI_HI.emptySearchHint
        ) : (
          <>
            Try a broader keyword like <span className="text-stone-900 dark:text-stone-200 font-medium">bleeding</span>,{' '}
            <span className="text-stone-900 dark:text-stone-200 font-medium">lease</span>,{' '}
            <span className="text-stone-900 dark:text-stone-200 font-medium">credit</span>, or{' '}
            <span className="text-stone-900 dark:text-stone-200 font-medium">passport</span>, or return to the section tabs.
          </>
        )}
      </p>

      <button
        type="button"
        onClick={onAction}
        className="mt-6 min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer"
      >
        {language === 'hi' ? UI_HI.clearSearch : 'Clear search'}
      </button>
    </div>
  );
}
