import { useEffect, useRef } from 'react';
import {
  Bookmark,
  Clock,
  HeartPulse,
  ListPlus,
  Map,
  Phone,
  Target,
  Wrench,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Category, NavTabId } from '../types/guide';
import { Language } from '../hooks/useLanguage';
import { CategoryIcon } from './CategoryIcon';
import { UI_HI } from '../data/translations/uiHi';
import { getLocalizedCategoryName } from '../utils/localize';

interface NavigationBarProps {
  categories: Category[];
  activeTab: NavTabId;
  onSelectTab: (tabId: NavTabId) => void;
  isSearchActive: boolean;
  readLaterCount: number;
  recentCount: number;
  bookmarkCount: number;
  goalCompleted: number;
  goalTarget: number;
  language: Language;
}

export function NavigationBar({
  categories,
  activeTab,
  onSelectTab,
  isSearchActive,
  readLaterCount,
  recentCount,
  bookmarkCount,
  goalCompleted,
  goalTarget,
  language,
}: NavigationBarProps) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const allTabIds: NavTabId[] = [
    ...categories.map((c) => c.id),
    'india-map',
    'helplines',
    'ice-card',
    'toolkit',
    'drills',
    'read-later',
    'goals',
    'recent',
    'bookmarks',
  ];

  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeTab]);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextId = allTabIds[(index + 1) % allTabIds.length];
      onSelectTab(nextId);
      tabRefs.current[nextId]?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevId = allTabIds[(index - 1 + allTabIds.length) % allTabIds.length];
      onSelectTab(prevId);
      tabRefs.current[prevId]?.focus();
    }
  };

  return (
    <nav
      aria-label={language === 'hi' ? 'गाइड अनुभाग' : 'Guide sections'}
      className="sticky top-0 z-30 bg-[#FAF8F4]/95 dark:bg-[#141210]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-stone-800 no-print"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label={
            language === 'hi'
              ? 'जीवन-कौशल अनुभाग, मानचित्र, सहायता नंबर, ICE कार्ड, टूलकिट, अभ्यास, बाद में पढ़ें, पठन लक्ष्य, हालिया और बुकमार्क'
              : 'Survival guide sections, offline India map, helplines, ICE card, toolkit, drills, read later, reading goal, recent, and bookmarks'
          }
          className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar -mx-2 px-2"
        >
          {categories.map((category, index) => {
            const isActive = !isSearchActive && activeTab === category.id;
            const displayName = getLocalizedCategoryName(category.id, category.name, language);
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[category.id] = el;
                }}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectTab(category.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
                  isActive
                    ? 'font-semibold text-blue-800 dark:text-blue-400'
                    : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <CategoryIcon categoryId={category.id} className="w-3.5 h-3.5 shrink-0" />
                <span>{displayName}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                    className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
                  />
                )}
              </button>
            );
          })}

          <div
            aria-hidden="true"
            className="h-5 w-px bg-[#DFD9CC] dark:bg-stone-800 mx-1 shrink-0"
          />

          <button
            ref={(el) => {
              tabRefs.current['india-map'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'india-map'}
            onClick={() => onSelectTab('india-map')}
            onKeyDown={(e) => handleKeyDown(e, categories.length)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'india-map'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Map aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.indiaMapTab : 'India Map'}</span>
            {!isSearchActive && activeTab === 'india-map' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['helplines'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'helplines'}
            onClick={() => onSelectTab('helplines')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 1)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'helplines'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Phone aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.helplinesTab : 'Helplines'}</span>
            {!isSearchActive && activeTab === 'helplines' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['ice-card'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'ice-card'}
            onClick={() => onSelectTab('ice-card')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 2)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'ice-card'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <HeartPulse aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.iceTab : 'ICE Card'}</span>
            {!isSearchActive && activeTab === 'ice-card' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['toolkit'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'toolkit'}
            onClick={() => onSelectTab('toolkit')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 3)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'toolkit'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Wrench aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.toolkitTab : 'Toolkit'}</span>
            {!isSearchActive && activeTab === 'toolkit' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['drills'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'drills'}
            onClick={() => onSelectTab('drills')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 4)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'drills'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Zap aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.drillsTab : 'Drills'}</span>
            {!isSearchActive && activeTab === 'drills' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['read-later'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'read-later'}
            onClick={() => onSelectTab('read-later')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 5)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'read-later'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <ListPlus aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.readLaterTab : 'Read Later'}</span>
            {readLaterCount > 0 && (
              <span className="tabular-nums text-xs opacity-75">({readLaterCount})</span>
            )}
            {!isSearchActive && activeTab === 'read-later' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['goals'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'goals'}
            onClick={() => onSelectTab('goals')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 6)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'goals'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Target aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.readingGoalTab : 'Reading Goal'}</span>
            <span className="tabular-nums text-xs opacity-75">
              ({goalCompleted}/{goalTarget})
            </span>
            {!isSearchActive && activeTab === 'goals' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['recent'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'recent'}
            onClick={() => onSelectTab('recent')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 7)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'recent'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Clock aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'hi' ? UI_HI.recentTab : 'Recent'}</span>
            {recentCount > 0 && (
              <span className="tabular-nums text-xs opacity-75">({recentCount})</span>
            )}
            {!isSearchActive && activeTab === 'recent' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['bookmarks'] = el;
            }}
            role="tab"
            type="button"
            aria-selected={!isSearchActive && activeTab === 'bookmarks'}
            onClick={() => onSelectTab('bookmarks')}
            onKeyDown={(e) => handleKeyDown(e, categories.length + 8)}
            className={`relative min-h-[46px] px-3 py-2.5 text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800 cursor-pointer ${
              !isSearchActive && activeTab === 'bookmarks'
                ? 'font-semibold text-blue-800 dark:text-blue-400'
                : 'font-medium text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            <Bookmark
              aria-hidden="true"
              className={`w-3.5 h-3.5 shrink-0 ${
                !isSearchActive && activeTab === 'bookmarks' ? 'fill-current' : ''
              }`}
            />
            <span>{language === 'hi' ? UI_HI.bookmarksTab : 'Bookmarks'}</span>
            {bookmarkCount > 0 && (
              <span className="tabular-nums text-xs opacity-75">({bookmarkCount})</span>
            )}
            {!isSearchActive && activeTab === 'bookmarks' && (
              <motion.div
                layoutId="activeTabIndicator"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                className="absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-blue-800 dark:bg-blue-400"
              />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
