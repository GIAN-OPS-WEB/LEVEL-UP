import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
  language: Language;
}

export function SearchBar({
  query,
  onChange,
  resultCount,
  totalCount,
  language,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      } else if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        if (hasQuery) {
          onChange('');
        } else {
          inputRef.current?.blur();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasQuery, onChange]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2">
      <div className="relative flex items-center">
        <Search
          aria-hidden="true"
          className="w-[18px] h-[18px] text-stone-400 dark:text-stone-500 absolute left-3.5 pointer-events-none"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            language === 'hi'
              ? UI_HI.searchPlaceholder(totalCount)
              : `Search all ${totalCount} guides by topic, keyword, or tag...`
          }
          aria-label={language === 'hi' ? 'सभी जीवन-कौशल गाइड खोजें' : 'Search all survival guides'}
          className="w-full min-h-[46px] pl-11 pr-20 py-2.5 text-sm sm:text-base rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-800/12 dark:focus:ring-blue-400/20 transition-colors duration-150 [&::-webkit-search-cancel-button]:hidden"
        />

        {hasQuery ? (
          <button
            type="button"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
            aria-label={language === 'hi' ? UI_HI.clearSearch : 'Clear search'}
            className="absolute right-1.5 min-h-[38px] min-w-[38px] px-2 flex items-center justify-center rounded-lg text-stone-500 hover:text-stone-900 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center justify-center absolute right-3.5 text-xs font-medium text-stone-400 dark:text-stone-500 border border-[#E2DCD0] dark:border-stone-700 rounded px-1.5 py-0.5 select-none pointer-events-none"
          >
            /
          </span>
        )}
      </div>

      {hasQuery && (
        <p className="mt-2.5 text-xs sm:text-sm text-stone-500 dark:text-stone-400 tabular-nums">
          {language === 'hi'
            ? resultCount === 0
              ? UI_HI.searchNoMatch
              : UI_HI.searchCount(resultCount)
            : resultCount === 0
              ? 'No matching guides found across all 10 sections'
              : `Showing ${resultCount} ${resultCount === 1 ? 'guide' : 'guides'} across all sections`}
        </p>
      )}
    </div>
  );
}
