import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  ListCheck,
  ListPlus,
  Map,
  MapPin,
  Moon,
  Pause,
  Play,
  PlayCircle,
  Printer,
  RotateCcw,
  SkipBack,
  SkipForward,
  Square,
  StickyNote,
  Sun,
  Trash2,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Article } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { ARTICLE_VISUALS } from '../data/articleVisuals';
import { ARTICLE_VIDEOS } from '../data/articleVideos';
import {
  ARTICLE_CHECKLISTS,
  CATEGORY_FALLBACK_CHECKLISTS,
} from '../data/articleChecklists';
import { INDIA_PLACES, PLACE_KIND_META } from '../data/indiaPlaces';
import { Theme } from '../hooks/useTheme';
import { Language } from '../hooks/useLanguage';
import { GoalPeriod } from '../hooks/useReadingGoal';
import { UI_HI } from '../data/translations/uiHi';
import {
  getLocalizedArticle,
  getLocalizedCategoryName,
  getLocalizedPlaceKindLabel,
} from '../utils/localize';
import { calculateReadingTime } from '../utils/readingTime';
import { CategoryIcon } from './CategoryIcon';
import { ReferenceImage } from './ReferenceImage';
import { StickmanDiagram } from './StickmanDiagram';

interface ArticleDetailProps {
  article: Article;
  nextArticle?: Article;
  onBack: () => void;
  onSelectArticle: (article: Article) => void;
  onOpenOnMap?: (placeId: string) => void;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  isInReadLater: boolean;
  onToggleReadLater: (articleId: string) => void;
  isCompletedInGoal: boolean;
  onToggleCompletedInGoal: (articleId: string) => void;
  onProgressChange: (articleId: string, progress: number) => void;
  onMarkAutoCompleted: (articleId: string) => void;
  initialProgress?: number;
  goalCompleted: number;
  goalTarget: number;
  goalPeriod: GoalPeriod;
  onOpenGoals: () => void;
  checkedSteps: string[];
  onToggleChecklistStep: (articleId: string, stepId: string) => void;
  onResetChecklistSteps: (articleId: string) => void;
  fieldNote: string;
  onSaveFieldNote: (articleId: string, text: string) => void;
  onClearFieldNote: (articleId: string) => void;
  theme: Theme;
  onToggleTheme: () => void;
  language: Language;
  onSetLanguage: (lang: Language) => void;
}

interface ContentBlock {
  type: 'h2' | 'paragraph';
  text: string;
}

type SpeechStatus = 'idle' | 'playing' | 'paused';

const SPEED_OPTIONS = [0.85, 1, 1.25, 1.5] as const;

function parseArticleContent(content: string): ContentBlock[] {
  return content
    .split('\n\n')
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith('## ')) {
        return { type: 'h2' as const, text: block.slice(3).trim() };
      }
      return { type: 'paragraph' as const, text: block };
    });
}

function stripMarkdownBold(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\s+/g, ' ').trim();
}

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-stone-950 dark:text-stone-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ArticleDetail({
  article,
  nextArticle,
  onBack,
  onSelectArticle,
  onOpenOnMap,
  isBookmarked,
  onToggleBookmark,
  isInReadLater,
  onToggleReadLater,
  isCompletedInGoal,
  onToggleCompletedInGoal,
  onProgressChange,
  onMarkAutoCompleted,
  initialProgress = 0,
  goalCompleted,
  goalTarget,
  goalPeriod,
  onOpenGoals,
  checkedSteps,
  onToggleChecklistStep,
  onResetChecklistSteps,
  fieldNote,
  onSaveFieldNote,
  onClearFieldNote,
  theme,
  onToggleTheme,
  language,
  onSetLanguage,
}: ArticleDetailProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyTitle, setShowStickyTitle] = useState(false);
  const [resumeRatioSnapshot, setResumeRatioSnapshot] = useState<number>(() =>
    initialProgress >= 0.05 && initialProgress < 0.92 ? initialProgress : 0
  );
  const [fontScaleIndex, setFontScaleIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    try {
      const saved = Number(window.localStorage.getItem('levelup-reader-font-size'));
      return Number.isInteger(saved) && saved >= 0 && saved <= 3 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [noteDraft, setNoteDraft] = useState(fieldNote);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const autoCompletedRef = useRef(false);

  const FONT_SCALE_CLASSES = [
    'text-[15px] sm:text-[16px] leading-[1.72]',
    'text-[17px] sm:text-[18px] leading-[1.78]',
    'text-[19px] sm:text-[20px] leading-[1.82]',
    'text-[21px] sm:text-[22px] leading-[1.85]',
  ] as const;

  useEffect(() => {
    setNoteDraft(fieldNote);
  }, [article.id, fieldNote]);

  const handleAdjustFont = (delta: number) => {
    setFontScaleIndex((prev) => {
      const next = Math.min(Math.max(prev + delta, 0), 3);
      try {
        window.localStorage.setItem('levelup-reader-font-size', String(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const activeChecklist =
    ARTICLE_CHECKLISTS[article.id] ?? CATEGORY_FALLBACK_CHECKLISTS[article.categoryId];

  // Text-to-Speech (Web Speech API) state
  const isSpeechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window;

  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [currentChunkIndex, setCurrentChunkIndex] = useState<number>(0);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);

  const speechSessionRef = useRef<number>(0);
  const rateRef = useRef<number>(speechRate);
  const voiceURIRef = useRef<string>(selectedVoiceURI);
  const articleBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    rateRef.current = speechRate;
  }, [speechRate]);

  useEffect(() => {
    voiceURIRef.current = selectedVoiceURI;
  }, [selectedVoiceURI]);

  const category = CATEGORY_MAP[article.categoryId];
  const categoryName = getLocalizedCategoryName(
    article.categoryId,
    category ? category.name : article.categoryId,
    language
  );
  const displayArticle = useMemo(
    () => getLocalizedArticle(article, language),
    [article, language]
  );
  const displayNextArticle = useMemo(
    () => (nextArticle ? getLocalizedArticle(nextArticle, language) : undefined),
    [language, nextArticle]
  );

  const visual = ARTICLE_VISUALS[article.id];
  const videos = ARTICLE_VIDEOS[article.id] ?? [];
  const blocks = useMemo(() => parseArticleContent(displayArticle.content), [displayArticle.content]);
  const progressPercent = Math.round(scrollProgress * 100);
  const readingStats = useMemo(
    () => calculateReadingTime(displayArticle.content, language, displayArticle.title),
    [displayArticle.content, displayArticle.title, language]
  );
  const resumePercent = Math.round(resumeRatioSnapshot * 100);
  const goalReached = goalCompleted >= goalTarget;

  // Spoken chunks: index 0 is title/intro, indices 1..N map 1:1 to blocks[index - 1]
  const spokenChunks = useMemo(() => {
    const intro =
      language === 'hi'
        ? `${displayArticle.title}. ${categoryName} गाइड। ${displayArticle.readTime}.`
        : `${displayArticle.title}. ${categoryName} guide. ${displayArticle.readTime}.`;
    return [intro, ...blocks.map((b) => stripMarkdownBold(b.text))];
  }, [blocks, categoryName, displayArticle.readTime, displayArticle.title, language]);

  const relatedPlaces = useMemo(() => {
    const direct = INDIA_PLACES.filter((p) => p.articleIds.includes(article.id));
    if (direct.length > 0) {
      return [...direct]
        .sort((a, b) => Number(Boolean(b.isChhattisgarh)) - Number(Boolean(a.isChhattisgarh)))
        .slice(0, 4);
    }
    return INDIA_PLACES.filter((p) => p.categoryId === article.categoryId)
      .sort((a, b) => Number(Boolean(b.isChhattisgarh)) - Number(Boolean(a.isChhattisgarh)))
      .slice(0, 4);
  }, [article.categoryId, article.id]);

  const secondaryInsertIndex = useMemo(() => {
    let h2Count = 0;
    for (let i = 0; i < blocks.length; i++) {
      if (blocks[i].type === 'h2') {
        h2Count++;
        if (h2Count === 2) {
          return i;
        }
      }
    }
    return -1;
  }, [blocks]);

  const stopSpeech = useCallback(() => {
    speechSessionRef.current += 1;
    if (isSpeechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus('idle');
    setCurrentChunkIndex(0);
    setSpeechError(null);
  }, [isSpeechSupported]);

  // Populate available Web Speech API voices aligned with active language
  useEffect(() => {
    if (!isSpeechSupported) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (available.length === 0) return;

      const targetPrefix = language === 'hi' ? 'hi' : 'en';
      const matchingVoices = available.filter((v) =>
        v.lang.toLowerCase().startsWith(targetPrefix)
      );
      const list = matchingVoices.length > 0 ? matchingVoices : available;
      setVoices(list);

      setSelectedVoiceURI((prev) => {
        if (
          prev &&
          list.some((v) => v.voiceURI === prev && v.lang.toLowerCase().startsWith(targetPrefix))
        ) {
          return prev;
        }
        const preferred =
          (language === 'hi'
            ? list.find((v) => v.lang.toLowerCase() === 'hi-in') ||
              list.find((v) => v.lang.toLowerCase().startsWith('hi'))
            : list.find((v) => v.lang.toLowerCase() === 'en-in') ||
              list.find((v) => v.default)) || list[0];
        return preferred ? preferred.voiceURI : '';
      });
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [isSpeechSupported, language]);

  // Stop speech cleanly if user switches language mid-playback
  useEffect(() => {
    stopSpeech();
  }, [language, stopSpeech]);

  const speakChunkAt = useCallback(
    (index: number, customRate?: number, customVoiceURI?: string) => {
      if (!isSpeechSupported) return;
      if (index < 0 || index >= spokenChunks.length) {
        stopSpeech();
        return;
      }

      speechSessionRef.current += 1;
      const sessionId = speechSessionRef.current;

      window.speechSynthesis.cancel();
      setSpeechError(null);
      setCurrentChunkIndex(index);
      setSpeechStatus('playing');

      const utterance = new SpeechSynthesisUtterance(spokenChunks[index]);
      utterance.rate = customRate ?? rateRef.current;
      utterance.pitch = 1;

      const targetVoiceURI = customVoiceURI ?? voiceURIRef.current;
      const available = window.speechSynthesis.getVoices();
      const matchedVoice = available.find((v) => v.voiceURI === targetVoiceURI);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        utterance.lang = matchedVoice.lang;
      } else {
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      }

      utterance.onend = () => {
        if (speechSessionRef.current !== sessionId) return;
        if (index + 1 < spokenChunks.length) {
          speakChunkAt(index + 1, customRate, customVoiceURI);
        } else {
          setSpeechStatus('idle');
          setCurrentChunkIndex(0);
        }
      };

      utterance.onerror = (event) => {
        if (speechSessionRef.current !== sessionId) return;
        if (event.error === 'interrupted' || event.error === 'canceled') return;
        setSpeechStatus('idle');
        setSpeechError(
          language === 'hi'
            ? 'इस ब्राउज़र पर वॉइस प्लेबैक जारी नहीं रह सका।'
            : 'Voice playback could not continue on this browser.'
        );
      };

      window.speechSynthesis.speak(utterance);
    },
    [isSpeechSupported, language, spokenChunks, stopSpeech]
  );

  const handleTogglePlayPause = useCallback(() => {
    if (!isSpeechSupported) return;

    if (speechStatus === 'idle') {
      speakChunkAt(0);
      return;
    }

    if (speechStatus === 'playing') {
      window.speechSynthesis.pause();
      setSpeechStatus('paused');
      return;
    }

    if (speechStatus === 'paused') {
      window.speechSynthesis.resume();
      setSpeechStatus('playing');
    }
  }, [isSpeechSupported, speakChunkAt, speechStatus]);

  const handleSkipChunk = useCallback(
    (delta: number) => {
      if (!isSpeechSupported) return;
      const nextIndex = Math.max(0, Math.min(spokenChunks.length - 1, currentChunkIndex + delta));
      speakChunkAt(nextIndex);
    },
    [currentChunkIndex, isSpeechSupported, speakChunkAt, spokenChunks.length]
  );

  const handleChangeSpeed = useCallback(
    (nextRate: number) => {
      setSpeechRate(nextRate);
      rateRef.current = nextRate;
      if (speechStatus === 'playing') {
        speakChunkAt(currentChunkIndex, nextRate);
      }
    },
    [currentChunkIndex, speakChunkAt, speechStatus]
  );

  const handleChangeVoice = useCallback(
    (nextURI: string) => {
      setSelectedVoiceURI(nextURI);
      voiceURIRef.current = nextURI;
      if (speechStatus === 'playing') {
        speakChunkAt(currentChunkIndex, undefined, nextURI);
      }
    },
    [currentChunkIndex, speakChunkAt, speechStatus]
  );

  // Stop speech cleanly on unmount or article switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setScrollProgress(0);
    setShowStickyTitle(false);
    autoCompletedRef.current = false;
    setResumeRatioSnapshot(
      initialProgress >= 0.05 && initialProgress < 0.92 ? initialProgress : 0
    );
    stopSpeech();

    return () => {
      speechSessionRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [article.id, stopSpeech]);

  const handleJumpToResume = useCallback(() => {
    const bodyEl = articleBodyRef.current;
    const docMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (docMax <= 0) return;
    const contentTargetScroll = bodyEl
      ? Math.max(1, Math.min(docMax, bodyEl.offsetTop + bodyEl.offsetHeight - window.innerHeight * 0.72))
      : docMax;
    const targetY = Math.round(contentTargetScroll * resumeRatioSnapshot);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    setResumeRatioSnapshot(0);
  }, [resumeRatioSnapshot]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      let progress = 0;
      if (docMax > 0 && scrollTop > 0) {
        const bodyEl = articleBodyRef.current;
        if (bodyEl) {
          const bodyBottom = bodyEl.offsetTop + bodyEl.offsetHeight;
          const contentTargetScroll = Math.max(
            1,
            Math.min(docMax, bodyBottom - window.innerHeight * 0.72)
          );
          progress = Math.min(Math.max(scrollTop / contentTargetScroll, 0), 1);
        } else {
          progress = Math.min(Math.max(scrollTop / docMax, 0), 1);
        }
      }

      setScrollProgress(progress);
      setShowStickyTitle(scrollTop > 120);

      if (progress >= 0.04) {
        onProgressChange(article.id, progress);
      }
      if (progress >= 0.85 && !autoCompletedRef.current) {
        autoCompletedRef.current = true;
        onMarkAutoCompleted(article.id);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [article.id, language, onMarkAutoCompleted, onProgressChange]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        stopSpeech();
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, stopSpeech]);

  const activeBlockIndex = speechStatus !== 'idle' ? currentChunkIndex - 1 : -1;

  return (
    <motion.div
      key={article.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-[#FAF8F4] dark:bg-[#141210]"
    >
      <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 dark:bg-[#141210]/95 backdrop-blur-md border-b border-[#E5DFD3] dark:border-stone-800 no-print">
        <div
          role="progressbar"
          aria-label={language === 'hi' ? 'लेख पठन प्रगति' : 'Article reading progress'}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          className="h-1.5 w-full bg-[#E5DFD3] dark:bg-stone-800 overflow-hidden"
        >
          <div
            className="h-full w-full bg-gradient-to-r from-blue-800 via-blue-700 to-blue-600 dark:from-blue-500 dark:to-blue-300 origin-left transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              onBack();
            }}
            className="min-h-[44px] -ml-2 px-3 rounded-lg inline-flex items-center gap-2 text-sm font-semibold text-stone-800 hover:text-blue-800 hover:bg-[#EFECE5] dark:text-stone-200 dark:hover:text-blue-400 dark:hover:bg-stone-800 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'hi' ? UI_HI.back : 'Back'}</span>
          </button>

          <span
            className={`text-sm font-semibold text-stone-900 dark:text-stone-100 truncate transition-opacity duration-150 ${
              showStickyTitle ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {displayArticle.title}
          </span>

          <div className="flex items-center gap-1 shrink-0 -mr-2">
            <span
              aria-hidden="true"
              className="inline-block text-xs font-semibold tabular-nums text-blue-800 dark:text-blue-400 px-1.5"
            >
              {progressPercent}%
            </span>

            {isSpeechSupported && speechStatus !== 'idle' && (
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={
                  language === 'hi'
                    ? speechStatus === 'playing'
                      ? UI_HI.pauseAudio
                      : UI_HI.resumeAudio
                    : speechStatus === 'playing'
                      ? 'Pause voice guide'
                      : 'Resume voice guide'
                }
                title={
                  language === 'hi'
                    ? speechStatus === 'playing'
                      ? UI_HI.pauseAudio
                      : UI_HI.resumeAudio
                    : speechStatus === 'playing'
                      ? 'Pause voice guide'
                      : 'Resume voice guide'
                }
                className="min-h-[44px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-400 bg-blue-800/8 dark:bg-blue-400/10 cursor-pointer"
              >
                {speechStatus === 'playing' ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="hidden md:inline">
                  {language === 'hi'
                    ? speechStatus === 'playing'
                      ? UI_HI.pauseAudio
                      : UI_HI.resumeAudio
                    : speechStatus === 'playing'
                      ? 'Pause'
                      : 'Resume'}
                </span>
              </button>
            )}

            <div
              role="group"
              aria-label={language === 'hi' ? 'भाषा चुनें' : 'Select language'}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE5] dark:bg-stone-900 border border-[#E2DCD0] dark:border-stone-800"
            >
              <button
                type="button"
                onClick={() => onSetLanguage('en')}
                aria-pressed={language === 'en'}
                className={`min-h-[30px] px-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
                className={`min-h-[30px] px-2 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
              onClick={() => onToggleReadLater(article.id)}
              aria-pressed={isInReadLater}
              aria-label={
                language === 'hi'
                  ? isInReadLater
                    ? UI_HI.removeFromReadLater
                    : UI_HI.addToReadLater
                  : isInReadLater
                    ? 'Remove from Read Later'
                    : 'Add to Read Later'
              }
              title={
                language === 'hi'
                  ? isInReadLater
                    ? UI_HI.removeFromReadLater
                    : UI_HI.addToReadLater
                  : isInReadLater
                    ? 'Remove from Read Later'
                    : 'Read Later'
              }
              className={`min-h-[44px] px-2 rounded-lg inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer ${
                isInReadLater
                  ? 'text-amber-800 dark:text-amber-400 bg-amber-500/10'
                  : 'text-stone-600 hover:text-stone-950 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800'
              }`}
            >
              {isInReadLater ? (
                <ListCheck aria-hidden="true" className="w-[17px] h-[17px]" />
              ) : (
                <ListPlus aria-hidden="true" className="w-[17px] h-[17px]" />
              )}
              <span className="hidden md:inline whitespace-nowrap">
                {language === 'hi'
                  ? isInReadLater
                    ? UI_HI.readLaterTab
                    : UI_HI.readLaterTab
                  : isInReadLater
                    ? 'Queued'
                    : 'Queue'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              aria-pressed={isBookmarked}
              aria-label={
                language === 'hi'
                  ? isBookmarked
                    ? 'बुकमार्क हटाएँ'
                    : UI_HI.saveBookmark
                  : isBookmarked
                    ? 'Remove bookmark'
                    : 'Save bookmark'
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
              className={`min-h-[44px] px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer ${
                isBookmarked
                  ? 'text-blue-800 dark:text-blue-400 bg-blue-800/8 dark:bg-blue-400/10'
                  : 'text-stone-600 hover:text-stone-950 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark
                aria-hidden="true"
                className={`w-[17px] h-[17px] ${isBookmarked ? 'fill-current' : ''}`}
              />
              <span className="hidden sm:inline">
                {language === 'hi'
                  ? isBookmarked
                    ? UI_HI.savedBookmark
                    : UI_HI.saveBookmark
                  : isBookmarked
                    ? 'Saved'
                    : 'Save'}
              </span>
            </button>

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

      <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-24">
        <header className="max-w-prose pb-7 border-b border-[#E5DFD3] dark:border-stone-800">
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-stone-500 dark:text-stone-400 mb-3.5">
            <CategoryIcon
              categoryId={article.categoryId}
              className="w-4 h-4 shrink-0 text-blue-800 dark:text-blue-400"
            />
            <span className="text-blue-800 dark:text-blue-400 font-semibold">
              {categoryName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{readingStats.label}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-950 dark:text-stone-50 leading-[1.15] text-balance">
            {displayArticle.title}
          </h1>

          {resumePercent >= 5 && (
            <div className="mt-4">
              <button
                type="button"
                onClick={handleJumpToResume}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300/80 dark:border-amber-800/70 text-xs font-semibold text-amber-900 dark:text-amber-300 inline-flex items-center gap-1.5 hover:border-amber-500 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {language === 'hi'
                    ? UI_HI.continueReading(resumePercent)
                    : `Continue Reading from ${resumePercent}%`}
                </span>
              </button>
            </div>
          )}
        </header>

        {/* Reader Comfort Controls: A-/A+ Font Scale & Print/PDF Card */}
        <div className="max-w-prose mt-5 flex flex-wrap items-center justify-between gap-2 no-print">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800">
            <button
              type="button"
              onClick={() => handleAdjustFont(-1)}
              disabled={fontScaleIndex === 0}
              aria-label={language === 'hi' ? UI_HI.fontSizeSmaller : 'Decrease font size'}
              title={language === 'hi' ? UI_HI.fontSizeSmaller : 'Smaller text'}
              className="min-h-[34px] px-2.5 rounded-lg text-xs font-bold text-stone-700 dark:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer"
            >
              A-
            </button>
            <span className="text-[11px] font-semibold tabular-nums text-stone-500 dark:text-stone-400 px-1">
              {['S', 'M', 'L', 'XL'][fontScaleIndex]}
            </span>
            <button
              type="button"
              onClick={() => handleAdjustFont(1)}
              disabled={fontScaleIndex === 3}
              aria-label={language === 'hi' ? UI_HI.fontSizeLarger : 'Increase font size'}
              title={language === 'hi' ? UI_HI.fontSizeLarger : 'Larger text'}
              className="min-h-[34px] px-2.5 rounded-lg text-xs font-bold text-stone-700 dark:text-stone-200 hover:bg-[#EFECE5] dark:hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? UI_HI.printGuide : 'Print / Save PDF'}</span>
          </button>
        </div>

        {/* Hands-Free Text-to-Speech Audio Guide Bar */}
        <section
          aria-label={language === 'hi' ? 'हैंड्स-फ़्री वॉइस गाइड नियंत्रण' : 'Hands-free voice guide controls'}
          className="max-w-prose mt-4 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-4 no-print"
        >
          {!isSpeechSupported ? (
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              <Volume2 className="w-4 h-4 shrink-0 text-stone-400" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? UI_HI.ttsUnsupported
                  : 'Hands-free audio playback is unavailable in this browser environment.'}
              </span>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlayPause}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {speechStatus === 'playing' ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        <span>{language === 'hi' ? UI_HI.pauseAudio : 'Pause Audio'}</span>
                      </>
                    ) : speechStatus === 'paused' ? (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
                        <span>{language === 'hi' ? UI_HI.resumeAudio : 'Resume Audio'}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        <span>{language === 'hi' ? UI_HI.listenHandsFree : 'Listen Hands-Free'}</span>
                      </>
                    )}
                  </button>

                  {speechStatus !== 'idle' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSkipChunk(-1)}
                        disabled={currentChunkIndex === 0}
                        aria-label={language === 'hi' ? 'पिछला भाग' : 'Previous spoken section'}
                        title={language === 'hi' ? 'पिछला भाग' : 'Previous section'}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#EFECE5] dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-[#E5DFD3] dark:hover:bg-stone-700 disabled:opacity-40 transition-colors cursor-pointer"
                      >
                        <SkipBack className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSkipChunk(1)}
                        disabled={currentChunkIndex >= spokenChunks.length - 1}
                        aria-label={language === 'hi' ? 'अगला भाग' : 'Next spoken section'}
                        title={language === 'hi' ? 'अगला भाग' : 'Next section'}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#EFECE5] dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-[#E5DFD3] dark:hover:bg-stone-700 disabled:opacity-40 transition-colors cursor-pointer"
                      >
                        <SkipForward className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={stopSpeech}
                        aria-label={language === 'hi' ? 'आवाज़ बंद करें' : 'Stop voice playback'}
                        title={language === 'hi' ? 'बंद करें' : 'Stop'}
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-[#EFECE5] dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Square className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </>
                  )}
                </div>

                {/* Speed segmented control */}
                <div className="inline-flex items-center gap-0.5 p-1 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800">
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleChangeSpeed(rate)}
                      className={`min-h-[30px] px-2.5 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                        speechRate === rate
                          ? 'bg-white dark:bg-[#1C1917] text-blue-800 dark:text-blue-400 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                      }`}
                    >
                      {rate}×
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-[#EFECE5] dark:border-stone-800/80 text-xs text-stone-500 dark:text-stone-400">
                <span className="tabular-nums">
                  {speechStatus === 'idle'
                    ? language === 'hi'
                      ? UI_HI.ttsIdleHint
                      : 'Offline Web Speech API · Built for hands-free first-aid & travel emergencies'
                    : speechStatus === 'playing'
                      ? language === 'hi'
                        ? UI_HI.ttsReadingPart(currentChunkIndex + 1, spokenChunks.length)
                        : `Reading part ${currentChunkIndex + 1} of ${spokenChunks.length}`
                      : language === 'hi'
                        ? UI_HI.ttsPausedPart(currentChunkIndex + 1, spokenChunks.length)
                        : `Paused at part ${currentChunkIndex + 1} of ${spokenChunks.length}`}
                </span>

                {voices.length > 0 && (
                  <label className="inline-flex items-center gap-1.5 max-w-full">
                    <span className="sr-only">
                      {language === 'hi' ? 'वॉइस चुनें' : 'Speech voice'}
                    </span>
                    <select
                      value={selectedVoiceURI}
                      onChange={(e) => handleChangeVoice(e.target.value)}
                      aria-label={
                        language === 'hi' ? 'टेक्स्ट-टू-स्पीच वॉइस चुनें' : 'Select text-to-speech voice'
                      }
                      className="max-w-[220px] truncate rounded-lg bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 px-2 py-1 text-xs font-medium text-stone-700 dark:text-stone-300 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
                    >
                      {voices.map((voice) => (
                        <option key={voice.voiceURI} value={voice.voiceURI}>
                          {voice.name} ({voice.lang})
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              {speechError && (
                <p role="alert" className="text-xs font-medium text-red-700 dark:text-red-400">
                  {speechError}
                </p>
              )}
            </div>
          )}
        </section>

        {visual && (
          <figure className="max-w-prose mt-7 mb-8">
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
              />
            )}
            <figcaption className="mt-2.5 text-xs sm:text-[13px] font-serif italic text-stone-600 dark:text-stone-400">
              {visual.detailCaption}
            </figcaption>
          </figure>
        )}

        <div ref={articleBodyRef} className="max-w-prose">
          {blocks.map((block, index) => {
            const shouldInsertSecondaryHere =
              visual?.secondaryStepVisual && index === secondaryInsertIndex;
            const isBeingSpoken = activeBlockIndex === index;

            if (block.type === 'h2') {
              return (
                <div key={index}>
                  {shouldInsertSecondaryHere && visual?.secondaryStepVisual && (
                    <figure className="my-8">
                      {visual.secondaryStepVisual.kind === 'photo' ? (
                        <ReferenceImage
                          src={visual.secondaryStepVisual.src}
                          alt={visual.secondaryStepVisual.alt}
                          aspectClassName="aspect-[16/9]"
                          fallbackLabel={categoryName}
                        />
                      ) : (
                        <StickmanDiagram
                          diagramId={visual.secondaryStepVisual.diagramId}
                          caption={visual.secondaryStepVisual.caption}
                        />
                      )}
                      <figcaption className="mt-2.5 text-xs sm:text-[13px] font-serif italic text-stone-600 dark:text-stone-400">
                        {visual.secondaryStepVisual.caption}
                      </figcaption>
                    </figure>
                  )}

                  <h2
                    className={`font-sans text-xl sm:text-2xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 mt-10 mb-4 first:mt-0 text-balance transition-colors ${
                      isBeingSpoken ? 'bg-blue-800/8 dark:bg-blue-400/12 rounded-xl px-3 py-1.5 -mx-3' : ''
                    }`}
                  >
                    {block.text}
                  </h2>
                </div>
              );
            }
            return (
              <p
                key={index}
                className={`font-serif ${FONT_SCALE_CLASSES[fontScaleIndex]} text-stone-800 dark:text-stone-200/95 mb-5 transition-colors ${
                  isBeingSpoken ? 'bg-blue-800/7 dark:bg-blue-400/10 rounded-xl px-3 py-2 -mx-3' : ''
                }`}
              >
                {renderFormattedText(block.text)}
              </p>
            );
          })}
        </div>

        {/* Interactive Step-by-Step Emergency Checklist */}
        {activeChecklist && (
          <section
            aria-label={language === 'hi' ? UI_HI.checklistTitle : 'Interactive emergency checklist'}
            className="max-w-prose mt-10 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 inline-flex items-center gap-1.5 mb-0.5">
                  <CheckSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{language === 'hi' ? UI_HI.checklistTitle : 'Interactive Action Checklist'}</span>
                </p>
                <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                  {language === 'hi' ? activeChecklist.titleHi : activeChecklist.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold tabular-nums text-stone-500 dark:text-stone-400">
                  {language === 'hi'
                    ? UI_HI.checklistDoneCount(
                        activeChecklist.items.filter((it) => checkedSteps.includes(it.id)).length,
                        activeChecklist.items.length
                      )
                    : `${activeChecklist.items.filter((it) => checkedSteps.includes(it.id)).length}/${activeChecklist.items.length}`}
                </span>
                {checkedSteps.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onResetChecklistSteps(article.id)}
                    aria-label={language === 'hi' ? UI_HI.checklistReset : 'Reset checklist'}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer no-print"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {activeChecklist.items.map((item) => {
                const checked = checkedSteps.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleChecklistStep(article.id, item.id)}
                    aria-pressed={checked}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-sm flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-800/70 text-stone-600 dark:text-stone-400 line-through'
                        : 'bg-[#FAF8F4] dark:bg-[#141210] border-[#E5DFD3] dark:border-stone-800 text-stone-800 dark:text-stone-100 hover:border-blue-800/45'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-emerald-700 border-emerald-700 dark:bg-emerald-500 dark:border-emerald-500 text-white dark:text-stone-950'
                          : 'border-stone-400 dark:border-stone-600 bg-white dark:bg-[#1C1917]'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                    </span>
                    <span className="leading-snug">{language === 'hi' ? item.textHi : item.text}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Personal Field Notes (Home/Auto/Custom Local Storage) */}
        <section
          aria-label={language === 'hi' ? UI_HI.notesTitle : 'Personal field notes'}
          className="max-w-prose mt-6 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-stone-950 dark:text-stone-50 inline-flex items-center gap-2">
              <StickyNote className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? UI_HI.notesTitle : 'Personal Field Notes (Stored Offline)'}</span>
            </h3>
            {fieldNote && (
              <button
                type="button"
                onClick={() => {
                  onClearFieldNote(article.id);
                  setNoteDraft('');
                }}
                className="text-xs font-medium text-stone-500 hover:text-red-700 dark:hover:text-red-400 inline-flex items-center gap-1 cursor-pointer no-print"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
                <span>{language === 'hi' ? UI_HI.notesClear : 'Clear'}</span>
              </button>
            )}
          </div>

          <textarea
            rows={2}
            value={noteDraft}
            onChange={(e) => {
              const nextVal = e.target.value;
              setNoteDraft(nextVal);
              onSaveFieldNote(article.id, nextVal);
              setNoteSavedFeedback(true);
              window.setTimeout(() => setNoteSavedFeedback(false), 1200);
            }}
            placeholder={
              language === 'hi'
                ? UI_HI.notesPlaceholder
                : 'Add personal details for your home or car (e.g., “Main water shutoff valve is behind the kitchen sink”, “MCB key is in top drawer”)...'
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400 resize-y"
          />

          <p className="text-[11px] text-stone-500 dark:text-stone-400 no-print">
            {noteSavedFeedback
              ? language === 'hi'
                ? UI_HI.notesSaved
                : 'Saved locally to this device'
              : language === 'hi'
                ? 'आपके ब्राउज़र में स्वतः सुरक्षित'
                : 'Auto-saved privately to localStorage'}
          </p>
        </section>

        <div className="max-w-prose mt-8 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-stone-500 dark:text-stone-400 tabular-nums">
              {goalPeriod === 'daily'
                ? language === 'hi'
                  ? `${UI_HI.goalDaily}: ${goalCompleted}/${goalTarget}`
                  : `Daily Reading Goal · ${goalCompleted}/${goalTarget} completed`
                : language === 'hi'
                  ? `${UI_HI.goalWeekly}: ${goalCompleted}/${goalTarget}`
                  : `Weekly Reading Goal · ${goalCompleted}/${goalTarget} completed`}
            </p>
            {goalReached ? (
              <p className="mt-1 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? UI_HI.goalCongratTitle
                    : 'Congratulations — you hit your reading goal!'}
                </span>
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  onOpenGoals();
                }}
                className="mt-1 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {language === 'hi' ? UI_HI.goalViewDashboard : 'Open Reading Goal dashboard'}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleCompletedInGoal(article.id)}
            aria-pressed={isCompletedInGoal}
            className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto ${
              isCompletedInGoal
                ? 'bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-stone-950 border-transparent'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-800 dark:text-stone-100 border-[#E2DCD0] dark:border-stone-700 hover:border-blue-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? isCompletedInGoal
                  ? UI_HI.markedAsRead
                  : UI_HI.markAsRead
                : isCompletedInGoal
                  ? 'Completed'
                  : 'Mark as read'}
            </span>
          </button>
        </div>

        <footer className="max-w-prose mt-10 pt-8 border-t border-[#E5DFD3] dark:border-stone-800 space-y-8">
          <div className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
            <span className="font-semibold text-stone-700 dark:text-stone-300 mr-2">
              {language === 'hi' ? UI_HI.topics : 'Topics:'}
            </span>
            {displayArticle.tags.map((tag, idx) => (
              <span key={tag}>
                <span>{tag}</span>
                {idx < displayArticle.tags.length - 1 && (
                  <span aria-hidden="true" className="mx-2 text-stone-300 dark:text-stone-700">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* Related Video Tutorials Section */}
          {videos.length > 0 && (
            <section
              aria-label={
                language === 'hi' ? UI_HI.relatedVideosHeading : 'Related video tutorials'
              }
              className="rounded-2xl border border-[#E5DFD3] dark:border-stone-800 bg-white dark:bg-[#1C1917] p-5"
            >
              <div className="mb-3.5">
                <div className="flex items-center gap-2">
                  <PlayCircle
                    className="w-4 h-4 text-blue-800 dark:text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-stone-950 dark:text-stone-50">
                    {language === 'hi' ? UI_HI.relatedVideosHeading : 'Related Video Tutorials'}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                  {language === 'hi'
                    ? UI_HI.relatedVideosSub
                    : 'External video demonstrations from YouTube and official safety portals (internet required)'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {videos.map((video) => (
                  <a
                    key={video.url}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/50 dark:hover:border-blue-400/50 transition-colors flex items-start justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-blue-800 dark:text-blue-400 mb-1">
                        {video.source}
                      </span>
                      <span className="block text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors leading-snug">
                        {language === 'hi' ? video.titleHi : video.title}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                        {language === 'hi' ? UI_HI.watchVideo : 'Watch video'}
                      </span>
                    </div>
                    <ExternalLink
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0 mt-0.5 text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors"
                    />
                  </a>
                ))}
              </div>
            </section>
          )}

          {onOpenOnMap && relatedPlaces.length > 0 && (
            <div className="rounded-2xl border border-[#E5DFD3] dark:border-stone-800 bg-white dark:bg-[#1C1917] p-5">
              <div className="flex items-center gap-2 mb-3">
                <Map className="w-4 h-4 text-blue-800 dark:text-blue-400" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-stone-950 dark:text-stone-50">
                  {language === 'hi'
                    ? UI_HI.mapSectionHeading
                    : 'Highlighted Places on Offline India Map'}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {relatedPlaces.map((place) => {
                  const meta = PLACE_KIND_META[place.kind];
                  const kindText = getLocalizedPlaceKindLabel(
                    place.kind,
                    place.kindLabel,
                    language
                  );
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        onOpenOnMap(place.id);
                      }}
                      className="group text-left p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/50 dark:hover:border-blue-400/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className={`text-[11px] font-semibold ${meta.colorClass} truncate`}>
                          {kindText}
                        </span>
                        <span className="text-[11px] text-stone-400 tabular-nums shrink-0">
                          {place.lat.toFixed(2)}°N, {place.lon.toFixed(2)}°E
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-stone-400" aria-hidden="true" />
                        <span className="truncate">{place.name}</span>
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 pl-5 truncate">
                        {place.city}, {place.state}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {displayNextArticle && nextArticle && (
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                onSelectArticle(nextArticle);
              }}
              className="group w-full text-left rounded-2xl border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/45 dark:hover:border-blue-400/45 bg-white dark:bg-[#1C1917] p-5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <span className="block text-xs font-medium text-blue-800 dark:text-blue-400 mb-1">
                  {language === 'hi'
                    ? `${UI_HI.nextIn} ${categoryName}`
                    : `Next in ${categoryName}`}
                </span>
                <span className="block text-base sm:text-lg font-semibold text-stone-900 dark:text-stone-100 group-hover:text-blue-800 dark:group-hover:text-blue-400 transition-colors duration-150 truncate">
                  {displayNextArticle.title}
                </span>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="w-5 h-5 text-stone-400 group-hover:text-blue-800 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all duration-150 shrink-0"
              />
            </button>
          )}
        </footer>
      </article>
    </motion.div>
  );
}
