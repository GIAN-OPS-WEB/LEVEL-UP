import { useEffect, useRef, useState } from 'react';
import { MessageSquare, RotateCcw, Send, X, Zap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Article } from '../types/guide';
import { CATEGORY_MAP } from '../data/categories';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';
import { getLocalizedArticle, getLocalizedCategoryName } from '../utils/localize';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface GuideChatDrawerProps {
  activeArticle: Article | null;
  language: Language;
}

const STARTER_PROMPTS = [
  'Walk me through shutting off water and gas safely.',
  'How do I dispute a surprise medical bill?',
  'Give me a 60-second panic grounding routine.',
];

const STARTER_PROMPTS_HI = [
  'आपातकाल में पानी और गैस की मुख्य लाइन सुरक्षित कैसे बंद करें?',
  'अप्रत्याशित अस्पताल बिल पर आपत्ति कैसे दर्ज करें?',
  'घबराहट शांत करने के लिए 60 सेकंड की ग्राउंडिंग विधि बताएँ।',
];

export function GuideChatDrawer({ activeArticle, language }: GuideChatDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'standard' | 'fast'>('standard');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const threadEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeCategory = activeArticle ? CATEGORY_MAP[activeArticle.categoryId] : undefined;
  const localizedArticle = activeArticle ? getLocalizedArticle(activeArticle, language) : null;
  const localizedCategoryName = activeArticle
    ? getLocalizedCategoryName(
        activeArticle.categoryId,
        activeCategory?.name ?? activeArticle.categoryId,
        language
      )
    : undefined;

  useEffect(() => {
    if (isOpen) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          language,
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
          articleContext: localizedArticle
            ? {
                title: localizedArticle.title,
                category: localizedCategoryName ?? localizedArticle.categoryId,
              }
            : undefined,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            (language === 'hi'
              ? 'अभी उत्तर तैयार नहीं हो सका।'
              : 'Unable to generate a response right now.')
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : language === 'hi'
            ? 'कनेक्शन विफल रहा। कृपया पुनः प्रयास करें।'
            : 'Connection failed. Please try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([]);
    setError(null);
    inputRef.current?.focus();
  };

  const prompts = localizedArticle
    ? language === 'hi'
      ? [
          `“${localizedArticle.title}” की मुख्य चेकलिस्ट संक्षेप में बताएँ।`,
          'इस स्थिति में किन आम गलतियों से बचना चाहिए?',
          STARTER_PROMPTS_HI[0],
        ]
      : [
          `Summarize the key checklist from "${localizedArticle.title}".`,
          `What common mistakes should I avoid for this situation?`,
          ...STARTER_PROMPTS.slice(0, 1),
        ]
    : language === 'hi'
      ? STARTER_PROMPTS_HI
      : STARTER_PROMPTS;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={language === 'hi' ? UI_HI.askCoach : 'Open Level Up Coach chat'}
        className={`fixed bottom-5 right-5 z-40 min-h-[48px] px-4 py-3 rounded-full bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 shadow-lg shadow-stone-900/15 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 cursor-pointer ${
          isOpen ? 'opacity-0 pointer-events-none scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <MessageSquare className="w-4 h-4" aria-hidden="true" />
        <span>{language === 'hi' ? UI_HI.askCoach : 'Ask Coach'}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-stone-950/35 backdrop-blur-[2px]"
            />

            <motion.aside
              role="dialog"
              aria-label={language === 'hi' ? UI_HI.coachTitle : 'Level Up Survival Coach'}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 420, damping: 38 }}
              className="relative z-10 w-full max-w-md h-full bg-[#FAF8F4] dark:bg-[#141210] border-l border-[#E5DFD3] dark:border-stone-800 flex flex-col shadow-2xl"
            >
              <header className="px-4 sm:px-5 py-3.5 border-b border-[#E5DFD3] dark:border-stone-800 bg-white/80 dark:bg-[#1C1917]/90 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-stone-950 dark:text-stone-50 truncate">
                    {language === 'hi' ? UI_HI.coachTitle : 'Level Up Coach'}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                    {localizedArticle
                      ? language === 'hi'
                        ? UI_HI.coachReading(localizedArticle.title)
                        : `Reading: ${localizedArticle.title}`
                      : language === 'hi'
                        ? UI_HI.coachSubtitleDefault
                        : 'Practical life-skills advisor'}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={messages.length === 0 || isLoading}
                    aria-label={language === 'hi' ? 'नई बातचीत शुरू करें' : 'Start new conversation'}
                    title={language === 'hi' ? 'नई चैट' : 'New chat'}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-stone-500 hover:text-stone-900 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={language === 'hi' ? 'कोच पैनल बंद करें' : 'Close coach panel'}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-stone-500 hover:text-stone-900 hover:bg-[#EFECE5] dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    <X className="w-[18px] h-[18px]" />
                  </button>
                </div>
              </header>

              <div className="px-4 sm:px-5 py-2.5 border-b border-[#E5DFD3] dark:border-stone-800 flex items-center justify-between gap-2 bg-[#F4F0E7] dark:bg-stone-900/60">
                <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
                  {language === 'hi' ? UI_HI.coachModeLabel : 'Response Mode'}
                </span>
                <div className="inline-flex items-center p-0.5 rounded-lg bg-[#E6E0D3] dark:bg-stone-800">
                  <button
                    type="button"
                    onClick={() => setMode('standard')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      mode === 'standard'
                        ? 'bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-100 shadow-sm'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                    }`}
                  >
                    {language === 'hi' ? UI_HI.coachStandard : 'Coach'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('fast')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md inline-flex items-center gap-1 transition-colors cursor-pointer ${
                      mode === 'fast'
                        ? 'bg-white dark:bg-stone-950 text-blue-800 dark:text-blue-400 shadow-sm'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                    }`}
                  >
                    <Zap className="w-3 h-3" aria-hidden="true" />
                    <span>{language === 'hi' ? UI_HI.coachQuick : 'Quick'}</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4">
                {messages.length === 0 ? (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-4">
                      <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        {language === 'hi'
                          ? UI_HI.coachIntro
                          : 'Ask a step-by-step follow-up on any home repair, first-aid protocol, lease clause, or travel issue.'}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                        {language === 'hi' ? UI_HI.coachTryAsking : 'Try asking'}
                      </p>
                      {prompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void sendMessage(prompt)}
                          className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/50 dark:hover:border-blue-400/50 text-xs sm:text-sm text-stone-700 dark:text-stone-300 transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                          msg.role === 'user'
                            ? 'bg-blue-800 dark:bg-blue-500 text-white dark:text-stone-950 font-medium'
                            : 'bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 text-stone-800 dark:text-stone-200'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl px-4 py-3 bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 text-xs font-medium text-stone-500 dark:text-stone-400">
                      {language === 'hi' ? UI_HI.coachThinking : 'Thinking...'}
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs sm:text-sm text-red-800 dark:text-red-300"
                  >
                    {error}
                  </div>
                )}

                <div ref={threadEndRef} />
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-3.5 sm:p-4 border-t border-[#E5DFD3] dark:border-stone-800 bg-white dark:bg-[#1C1917]"
              >
                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      language === 'hi' ? UI_HI.coachPlaceholder : 'Ask a practical question...'
                    }
                    aria-label={language === 'hi' ? 'लेवल अप कोच से पूछें' : 'Ask Level Up Coach'}
                    disabled={isLoading}
                    className="flex-1 min-h-[44px] px-3.5 py-2 text-sm rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    aria-label={language === 'hi' ? 'संदेश भेजें' : 'Send message'}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
