import { useEffect, useState } from 'react';
import { WifiOff, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';

interface OfflineToastProps {
  isOffline: boolean;
  language: Language;
}

export function OfflineToast({ isOffline, language }: OfflineToastProps) {
  const [dismissedForOutage, setDismissedForOutage] = useState(false);

  // Reset dismissal whenever connection drops again
  useEffect(() => {
    if (!isOffline) {
      setDismissedForOutage(false);
    }
  }, [isOffline]);

  const showToast = isOffline && !dismissedForOutage;

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-20 sm:bottom-5 left-4 right-4 sm:right-auto sm:max-w-sm z-40 rounded-2xl bg-stone-900 dark:bg-[#1C1917] text-stone-50 border border-stone-700 dark:border-stone-700 shadow-xl shadow-stone-950/20 p-3.5 sm:p-4 flex items-start gap-3"
        >
          <div
            aria-hidden="true"
            className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5"
          >
            <WifiOff className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
              {language === 'hi'
                ? UI_HI.offlineToastTitle
                : 'Offline Mode — All Content Ready Locally'}
            </p>
            <p className="mt-1 text-xs text-stone-300 leading-relaxed">
              {language === 'hi'
                ? UI_HI.offlineToastBody
                : 'All 60 survival guides, diagrams, bookmarks, and the India map work completely offline.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDismissedForOutage(true)}
            aria-label={language === 'hi' ? UI_HI.dismissNotification : 'Dismiss offline notification'}
            className="min-h-[32px] min-w-[32px] -mr-1 -mt-1 flex items-center justify-center rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
