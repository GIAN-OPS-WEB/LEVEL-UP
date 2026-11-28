import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Printer } from 'lucide-react';
import { DOCUMENT_TEMPLATES } from '../data/templates';
import { ARTICLES } from '../data/articles';
import { Article } from '../types/guide';
import { Language } from '../hooks/useLanguage';

interface TemplatesToolboxProps {
  language: Language;
  onSelectArticle: (article: Article) => void;
}

export function TemplatesToolbox({ language, onSelectArticle }: TemplatesToolboxProps) {
  const isHi = language === 'hi';
  const [activeTemplateId, setActiveTemplateId] = useState(DOCUMENT_TEMPLATES[0].id);
  const [formValues, setFormValues] = useState<Record<string, Record<string, string>>>({});
  const [copied, setCopied] = useState(false);

  const activeTemplate = useMemo(
    () => DOCUMENT_TEMPLATES.find((t) => t.id === activeTemplateId) ?? DOCUMENT_TEMPLATES[0],
    [activeTemplateId]
  );

  const currentFieldValues = useMemo(() => {
    const custom = formValues[activeTemplate.id] ?? {};
    const merged: Record<string, string> = {};
    for (const field of activeTemplate.fields) {
      merged[field.key] = custom[field.key]?.trim() ? custom[field.key] : field.defaultValue;
    }
    return merged;
  }, [activeTemplate, formValues]);

  const draftText = useMemo(
    () =>
      isHi
        ? activeTemplate.renderBodyHi(currentFieldValues)
        : activeTemplate.renderBody(currentFieldValues),
    [activeTemplate, currentFieldValues, isHi]
  );

  const relatedArticle = useMemo(
    () => ARTICLES.find((a) => a.id === activeTemplate.relatedArticleId),
    [activeTemplate.relatedArticleId]
  );

  const handleFieldChange = (fieldKey: string, val: string) => {
    setFormValues((prev) => ({
      ...prev,
      [activeTemplate.id]: {
        ...(prev[activeTemplate.id] ?? {}),
        [fieldKey]: val,
      },
    }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-5">
      {/* Template selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 no-print">
        {DOCUMENT_TEMPLATES.map((tpl) => {
          const active = tpl.id === activeTemplate.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => {
                setActiveTemplateId(tpl.id);
                setCopied(false);
              }}
              aria-pressed={active}
              className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                active
                  ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
                  : 'bg-white dark:bg-[#1C1917] text-stone-900 dark:text-stone-100 border-[#E5DFD3] dark:border-stone-800 hover:border-blue-800/45'
              }`}
            >
              <span
                className={`block text-[11px] font-semibold mb-1 ${
                  active ? 'opacity-85' : 'text-blue-800 dark:text-blue-400'
                }`}
              >
                {isHi ? tpl.categoryLabelHi : tpl.categoryLabel}
              </span>
              <span className="block text-sm font-bold leading-snug">
                {isHi ? tpl.titleHi : tpl.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Form Inputs */}
        <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 space-y-4 no-print">
          <div>
            <h2 className="text-base font-bold text-stone-950 dark:text-stone-50 inline-flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-800 dark:text-blue-400 shrink-0" aria-hidden="true" />
              <span>{isHi ? activeTemplate.titleHi : activeTemplate.title}</span>
            </h2>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
              {isHi ? activeTemplate.summaryHi : activeTemplate.summary}
            </p>
          </div>

          <div className="space-y-3">
            {activeTemplate.fields.map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  {isHi ? field.labelHi : field.label}
                </label>
                <input
                  type="text"
                  value={formValues[activeTemplate.id]?.[field.key] ?? ''}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
                />
              </div>
            ))}
          </div>

          {relatedArticle && (
            <div className="pt-3 border-t border-[#EFEAE0] dark:border-stone-800">
              <button
                type="button"
                onClick={() => onSelectArticle(relatedArticle)}
                className="text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {isHi ? 'संबंधित गाइड पढ़ें' : 'Read full guide for context'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>

        {/* Live Draft Preview */}
        <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0] dark:border-stone-800 no-print">
            <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
              {isHi ? 'तैयार ड्राफ़्ट पूर्वावलोकन' : 'Live Fill-and-Copy Draft'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'प्रिंट' : 'Print'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'कॉपी हुआ' : 'Copied Draft'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'ड्राफ़्ट कॉपी करें' : 'Copy Draft'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <pre className="whitespace-pre-wrap font-serif text-sm sm:text-[15px] leading-relaxed text-stone-800 dark:text-stone-200 bg-[#FAF8F4] dark:bg-[#141210] border border-[#EFEAE0] dark:border-stone-800 rounded-xl p-4 sm:p-5 overflow-x-auto">
            {draftText}
          </pre>
        </section>
      </div>
    </div>
  );
}
