import { useState } from 'react';
import { Calculator, FileText, Wrench } from 'lucide-react';
import { Article } from '../types/guide';
import { Language } from '../hooks/useLanguage';
import { UI_HI } from '../data/translations/uiHi';
import { TemplatesToolbox } from './TemplatesToolbox';
import { SurvivalCalculators } from './SurvivalCalculators';

interface ToolkitPanelProps {
  language: Language;
  onSelectArticle: (article: Article) => void;
}

export function ToolkitPanel({ language, onSelectArticle }: ToolkitPanelProps) {
  const isHi = language === 'hi';
  const [subTab, setSubTab] = useState<'templates' | 'calculators'>('templates');

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#E5DFD3] dark:border-stone-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 inline-flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? UI_HI.toolkitTab : 'Field Toolkit'}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
            {isHi ? UI_HI.toolkitTitle : 'Offline Templates & Survival Calculators'}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400 max-w-2xl">
            {isHi
              ? UI_HI.toolkitSubtitle
              : 'Ready-to-copy legal & bank dispute templates alongside zero-network calculators for emergency savings, EMI prepayment, and highway fuel stops.'}
          </p>
        </div>

        <div
          role="group"
          aria-label={isHi ? 'टूलकिट अनुभाग' : 'Toolkit mode'}
          className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 self-start sm:self-auto no-print"
        >
          <button
            type="button"
            onClick={() => setSubTab('templates')}
            aria-pressed={subTab === 'templates'}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              subTab === 'templates'
                ? 'bg-blue-800 text-white dark:bg-blue-500 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? UI_HI.templatesSection : 'Templates'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('calculators')}
            aria-pressed={subTab === 'calculators'}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              subTab === 'calculators'
                ? 'bg-blue-800 text-white dark:bg-blue-500 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-100'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? UI_HI.calculatorsSection : 'Calculators'}</span>
          </button>
        </div>
      </div>

      {subTab === 'templates' ? (
        <TemplatesToolbox language={language} onSelectArticle={onSelectArticle} />
      ) : (
        <SurvivalCalculators language={language} />
      )}
    </div>
  );
}
