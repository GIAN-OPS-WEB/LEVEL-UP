import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Trash2 } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from './data/categories';
import { ARTICLES } from './data/articles';
import { ARTICLES_HI_MAP } from './data/translations/articlesHi';
import { CATEGORY_HI, UI_HI } from './data/translations/uiHi';
import { Article, NavTabId } from './types/guide';
import { useTheme } from './hooks/useTheme';
import { useBookmarks } from './hooks/useBookmarks';
import { useReadLater } from './hooks/useReadLater';
import { useReadingProgress } from './hooks/useReadingProgress';
import { useReadingGoal } from './hooks/useReadingGoal';
import { useArticleNotes } from './hooks/useArticleNotes';
import { useLanguage } from './hooks/useLanguage';
import { useRecentlyViewed } from './hooks/useRecentlyViewed';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { getLocalizedCategory } from './utils/localize';
import { Header } from './components/Header';
import { NavigationBar } from './components/NavigationBar';
import { SearchBar } from './components/SearchBar';
import { ArticleCard } from './components/ArticleCard';
import { EmptyState } from './components/EmptyState';
import { ArticleDetail } from './components/ArticleDetail';
import { GuideChatDrawer } from './components/GuideChatDrawer';
import { OfflineIndiaMap } from './components/OfflineIndiaMap';
import { CategoryIcon } from './components/CategoryIcon';
import { RecentlyViewedSection } from './components/RecentlyViewedSection';
import { OfflineToast } from './components/OfflineToast';
import { HelplinesDirectory } from './components/HelplinesDirectory';
import { ReadingGoalDashboard } from './components/ReadingGoalDashboard';
import { GoalCelebrationToast } from './components/GoalCelebrationToast';
import { IceWalletPanel } from './components/IceWalletPanel';
import { ToolkitPanel } from './components/ToolkitPanel';
import { SurvivalDrills } from './components/SurvivalDrills';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { bookmarkedIds, isBookmarked, toggleBookmark } = useBookmarks();
  const { readLaterIds, isInReadLater, toggleReadLater, clearReadLater } = useReadLater();
  const { getArticleProgress, updateArticleProgress } = useReadingProgress();
  const {
    period: goalPeriod,
    targetCount: goalTarget,
    completedCount: goalCompleted,
    progressRatio: goalProgressRatio,
    goalReached,
    periodCompletions,
    allCompletions,
    justHitGoal,
    isCompletedInPeriod,
    markArticleCompleted,
    toggleArticleCompleted,
    setGoalPeriod,
    setGoalTarget,
    resetPeriodProgress,
    dismissGoalCelebration,
  } = useReadingGoal();
  const {
    getNote,
    saveNote,
    clearNote,
    getCheckedSteps,
    toggleChecklistStep,
    resetChecklistSteps,
  } = useArticleNotes();
  const { language, setLanguage } = useLanguage();
  const { recentIds, recordViewed, clearRecentlyViewed } = useRecentlyViewed();
  const isOnline = useOnlineStatus();
  const isOffline = !isOnline;

  const [activeTab, setActiveTab] = useState<NavTabId>('home-auto');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [focusedMapPlaceId, setFocusedMapPlaceId] = useState<string | null>(null);

  const tabScrollPositions = useRef<Record<string, number>>({});
  const listScrollBeforeDetail = useRef<number>(0);
  const pendingRestoreScroll = useRef<number | null>(null);

  const trimmedQuery = searchQuery.trim();
  const isSearchActive = trimmedQuery.length > 0;
  const isBookmarksTab = !isSearchActive && activeTab === 'bookmarks';
  const isRecentTab = !isSearchActive && activeTab === 'recent';
  const isReadLaterTab = !isSearchActive && activeTab === 'read-later';
  const isGoalsTab = !isSearchActive && activeTab === 'goals';
  const isIndiaMapTab = !isSearchActive && activeTab === 'india-map';
  const isHelplinesTab = !isSearchActive && activeTab === 'helplines';
  const isIceCardTab = !isSearchActive && activeTab === 'ice-card';
  const isToolkitTab = !isSearchActive && activeTab === 'toolkit';
  const isDrillsTab = !isSearchActive && activeTab === 'drills';

  const recentArticles = useMemo(
    () =>
      recentIds
        .map((id) => ARTICLES.find((article) => article.id === id))
        .filter((article): article is Article => Boolean(article)),
    [recentIds]
  );

  const filteredArticles = useMemo(() => {
    if (isSearchActive) {
      const tokens = trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean);
      return ARTICLES.filter((article) => {
        const categoryName = CATEGORY_MAP[article.categoryId]?.name ?? '';
        const categoryNameHi = CATEGORY_HI[article.categoryId]?.name ?? '';
        const hi = ARTICLES_HI_MAP[article.id];
        const haystack = [
          article.title,
          categoryName,
          article.tags.join(' '),
          article.content,
          hi?.title ?? '',
          categoryNameHi,
          hi ? hi.tags.join(' ') : '',
          hi?.content ?? '',
        ]
          .join(' ')
          .toLowerCase();
        return tokens.every((token) => haystack.includes(token));
      });
    }

    if (activeTab === 'recent') {
      return recentArticles;
    }

    if (activeTab === 'read-later') {
      return readLaterIds
        .map((id) => ARTICLES.find((article) => article.id === id))
        .filter((article): article is Article => Boolean(article));
    }

    if (activeTab === 'bookmarks') {
      return bookmarkedIds
        .map((id) => ARTICLES.find((article) => article.id === id))
        .filter((article): article is Article => Boolean(article));
    }

    return ARTICLES.filter((article) => article.categoryId === activeTab);
  }, [activeTab, bookmarkedIds, isSearchActive, readLaterIds, recentArticles, trimmedQuery]);

  const selectedArticle = useMemo(
    () => (selectedArticleId ? ARTICLES.find((a) => a.id === selectedArticleId) ?? null : null),
    [selectedArticleId]
  );

  const nextArticle = useMemo(() => {
    if (!selectedArticle) return undefined;
    const categoryArticles = ARTICLES.filter((a) => a.categoryId === selectedArticle.categoryId);
    if (categoryArticles.length <= 1) return undefined;
    const currentIndex = categoryArticles.findIndex((a) => a.id === selectedArticle.id);
    return categoryArticles[(currentIndex + 1) % categoryArticles.length];
  }, [selectedArticle]);

  const activeCategoryRaw =
    activeTab !== 'bookmarks' &&
    activeTab !== 'recent' &&
    activeTab !== 'read-later' &&
    activeTab !== 'goals' &&
    activeTab !== 'india-map' &&
    activeTab !== 'helplines' &&
    activeTab !== 'ice-card' &&
    activeTab !== 'toolkit' &&
    activeTab !== 'drills'
      ? CATEGORY_MAP[activeTab]
      : undefined;
  const activeCategory = activeCategoryRaw
    ? getLocalizedCategory(activeCategoryRaw, language)
    : undefined;

  const handleSelectTab = useCallback(
    (nextTabId: NavTabId) => {
      if (isSearchActive) {
        setSearchQuery('');
      } else {
        tabScrollPositions.current[activeTab] = window.scrollY;
      }

      if (nextTabId === activeTab && !isSearchActive) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (nextTabId !== 'india-map') {
        setFocusedMapPlaceId(null);
      }

      pendingRestoreScroll.current = tabScrollPositions.current[nextTabId] ?? 0;
      setActiveTab(nextTabId);
    },
    [activeTab, isSearchActive]
  );

  const handleOpenArticle = useCallback(
    (article: Article) => {
      listScrollBeforeDetail.current = window.scrollY;
      recordViewed(article.id);
      setSelectedArticleId(article.id);
    },
    [recordViewed]
  );

  const handleBackToList = useCallback(() => {
    pendingRestoreScroll.current = listScrollBeforeDetail.current;
    setSelectedArticleId(null);
  }, []);

  const handleOpenOnMap = useCallback((placeId: string) => {
    setFocusedMapPlaceId(placeId);
    setSearchQuery('');
    setSelectedArticleId(null);
    pendingRestoreScroll.current = 0;
    setActiveTab('india-map');
  }, []);

  const handleOpenGoals = useCallback(() => {
    setSearchQuery('');
    setSelectedArticleId(null);
    dismissGoalCelebration();
    pendingRestoreScroll.current = 0;
    setActiveTab('goals');
  }, [dismissGoalCelebration]);

  const handleResetHome = useCallback(() => {
    setSearchQuery('');
    setSelectedArticleId(null);
    setFocusedMapPlaceId(null);
    setActiveTab('home-auto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useLayoutEffect(() => {
    if (selectedArticleId !== null) return;
    if (pendingRestoreScroll.current !== null) {
      const targetY = pendingRestoreScroll.current;
      pendingRestoreScroll.current = null;
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      });
    }
  }, [activeTab, selectedArticleId]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F4] dark:bg-[#141210] text-stone-900 dark:text-stone-100">
        <AnimatePresence mode="wait">
          {selectedArticle ? (
            <ArticleDetail
              key={`detail-${selectedArticle.id}`}
              article={selectedArticle}
              nextArticle={nextArticle}
              onBack={handleBackToList}
              onSelectArticle={handleOpenArticle}
              onOpenOnMap={handleOpenOnMap}
              isBookmarked={isBookmarked(selectedArticle.id)}
              onToggleBookmark={toggleBookmark}
              isInReadLater={isInReadLater(selectedArticle.id)}
              onToggleReadLater={toggleReadLater}
              isCompletedInGoal={isCompletedInPeriod(selectedArticle.id)}
              onToggleCompletedInGoal={toggleArticleCompleted}
              onProgressChange={updateArticleProgress}
              onMarkAutoCompleted={markArticleCompleted}
              initialProgress={getArticleProgress(selectedArticle.id)}
              goalCompleted={goalCompleted}
              goalTarget={goalTarget}
              goalPeriod={goalPeriod}
              onOpenGoals={handleOpenGoals}
              checkedSteps={getCheckedSteps(selectedArticle.id)}
              onToggleChecklistStep={toggleChecklistStep}
              onResetChecklistSteps={resetChecklistSteps}
              fieldNote={getNote(selectedArticle.id)?.text ?? ''}
              onSaveFieldNote={saveNote}
              onClearFieldNote={clearNote}
              theme={theme}
              onToggleTheme={toggleTheme}
              language={language}
              onSetLanguage={setLanguage}
            />
          ) : (
            <motion.div
              key="list-shell"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="min-h-screen flex flex-col"
            >
              <Header
                theme={theme}
                onToggleTheme={toggleTheme}
                language={language}
                onSetLanguage={setLanguage}
                isOffline={isOffline}
                onResetHome={handleResetHome}
                goalCompleted={goalCompleted}
                goalTarget={goalTarget}
                goalPeriod={goalPeriod}
                onOpenGoals={handleOpenGoals}
              />

              <NavigationBar
                categories={CATEGORIES}
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                isSearchActive={isSearchActive}
                readLaterCount={readLaterIds.length}
                recentCount={recentArticles.length}
                bookmarkCount={bookmarkedIds.length}
                goalCompleted={goalCompleted}
                goalTarget={goalTarget}
                language={language}
              />

              <main className="flex-1 pb-24">
                <SearchBar
                  query={searchQuery}
                  onChange={setSearchQuery}
                  resultCount={filteredArticles.length}
                  totalCount={ARTICLES.length}
                  language={language}
                />

                <section
                  aria-live="polite"
                  className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6"
                >
                  {!isSearchActive &&
                    !isIndiaMapTab &&
                    !isHelplinesTab &&
                    !isIceCardTab &&
                    !isToolkitTab &&
                    !isDrillsTab &&
                    !isGoalsTab &&
                    !isReadLaterTab &&
                    !isRecentTab && (
                      <RecentlyViewedSection
                        articles={recentArticles}
                        onSelectArticle={handleOpenArticle}
                        onClear={clearRecentlyViewed}
                        language={language}
                      />
                    )}

                  {!isSearchActive && activeCategory && (
                    <div className="mb-6 pb-5 border-b border-[#E5DFD3] dark:border-stone-800">
                      <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 tabular-nums inline-flex items-center gap-1.5">
                        <CategoryIcon categoryId={activeCategory.id} className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {language === 'hi' ? UI_HI.sectionKicker : 'Section Guide · 6 Articles'}
                        </span>
                      </p>
                      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
                        {activeCategory.name}
                      </h1>
                      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400 max-w-2xl">
                        {activeCategory.description}
                      </p>
                    </div>
                  )}

                  {isReadLaterTab && (
                    <div className="mb-6 pb-5 border-b border-[#E5DFD3] dark:border-stone-800 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
                          {language === 'hi' ? UI_HI.readLaterTitle : 'Read Later Queue'}
                        </h1>
                        <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400 max-w-2xl">
                          {language === 'hi'
                            ? UI_HI.readLaterSubtitle
                            : 'Temporary reading queue for staging articles. Partially viewed articles show a Continue Reading indicator so you can pick up where you left off.'}
                        </p>
                      </div>

                      {filteredArticles.length > 0 && (
                        <button
                          type="button"
                          onClick={clearReadLater}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-700 dark:text-stone-300 inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{language === 'hi' ? UI_HI.clearQueue : 'Clear queue'}</span>
                        </button>
                      )}
                    </div>
                  )}

                  {isRecentTab && (
                    <div className="mb-6 pb-5 border-b border-[#E5DFD3] dark:border-stone-800 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
                          {language === 'hi' ? UI_HI.recentlyViewedTitle : 'Recently Viewed'}
                        </h1>
                        <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400">
                          {language === 'hi'
                            ? UI_HI.recentlyViewedSubtitle
                            : 'Your last 5 opened survival guides stored locally for quick one-tap access.'}
                        </p>
                      </div>

                      {recentArticles.length > 0 && (
                        <button
                          type="button"
                          onClick={clearRecentlyViewed}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-700 dark:text-stone-300 inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{language === 'hi' ? UI_HI.clearHistory : 'Clear history'}</span>
                        </button>
                      )}
                    </div>
                  )}

                  {isBookmarksTab && (
                    <div className="mb-6 pb-5 border-b border-[#E5DFD3] dark:border-stone-800">
                      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
                        {language === 'hi' ? UI_HI.bookmarksTitle : 'Bookmarks'}
                      </h1>
                      <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400">
                        {language === 'hi'
                          ? UI_HI.bookmarksSubtitle
                          : 'Saved survival guides persisted locally on your device for instant offline reference.'}
                      </p>
                    </div>
                  )}

                  {isIndiaMapTab ? (
                    <OfflineIndiaMap
                      articles={ARTICLES}
                      onSelectArticle={handleOpenArticle}
                      language={language}
                      initialPlaceId={focusedMapPlaceId}
                    />
                  ) : isHelplinesTab ? (
                    <HelplinesDirectory language={language} />
                  ) : isIceCardTab ? (
                    <IceWalletPanel language={language} />
                  ) : isToolkitTab ? (
                    <ToolkitPanel language={language} onSelectArticle={handleOpenArticle} />
                  ) : isDrillsTab ? (
                    <SurvivalDrills language={language} onSelectArticle={handleOpenArticle} />
                  ) : isGoalsTab ? (
                    <ReadingGoalDashboard
                      period={goalPeriod}
                      targetCount={goalTarget}
                      completedCount={goalCompleted}
                      progressRatio={goalProgressRatio}
                      goalReached={goalReached}
                      periodCompletions={periodCompletions}
                      allCompletions={allCompletions}
                      articles={ARTICLES}
                      readLaterIds={readLaterIds}
                      onSetPeriod={setGoalPeriod}
                      onSetTarget={setGoalTarget}
                      onResetPeriodProgress={resetPeriodProgress}
                      onSelectArticle={handleOpenArticle}
                      language={language}
                    />
                  ) : filteredArticles.length === 0 ? (
                    isReadLaterTab ? (
                      <EmptyState
                        mode="read-later"
                        onAction={() => handleSelectTab('home-auto')}
                        language={language}
                      />
                    ) : isRecentTab ? (
                      <EmptyState
                        mode="recent"
                        onAction={() => handleSelectTab('home-auto')}
                        language={language}
                      />
                    ) : isBookmarksTab ? (
                      <EmptyState
                        mode="bookmarks"
                        onAction={() => handleSelectTab('home-auto')}
                        language={language}
                      />
                    ) : (
                      <EmptyState
                        mode="search"
                        query={trimmedQuery}
                        onAction={() => setSearchQuery('')}
                        language={language}
                      />
                    )
                  ) : (
                    <div
                      key={isSearchActive ? `search-${trimmedQuery}` : activeTab}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
                    >
                      {filteredArticles.map((article, index) => (
                        <ArticleCard
                          key={article.id}
                          article={article}
                          onSelect={handleOpenArticle}
                          isBookmarked={isBookmarked(article.id)}
                          onToggleBookmark={toggleBookmark}
                          isInReadLater={isInReadLater(article.id)}
                          onToggleReadLater={toggleReadLater}
                          readingProgress={getArticleProgress(article.id)}
                          isCompletedInGoal={isCompletedInPeriod(article.id)}
                          language={language}
                          index={index}
                        />
                      ))}
                    </div>
                  )}
                </section>
              </main>
            </motion.div>
          )}
        </AnimatePresence>

        <GoalCelebrationToast
          visible={justHitGoal}
          period={goalPeriod}
          targetCount={goalTarget}
          onDismiss={dismissGoalCelebration}
          onOpenGoals={handleOpenGoals}
          language={language}
        />
        <OfflineToast isOffline={isOffline} language={language} />
        <GuideChatDrawer activeArticle={selectedArticle} language={language} />
      </div>
    </MotionConfig>
  );
}
