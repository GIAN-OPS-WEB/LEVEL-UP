import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Hospital,
  MapPin,
  Phone,
  PhoneCall,
  Search,
  ShieldAlert,
  TrainFront,
  Wrench,
  X,
  Zap,
  Scale,
} from 'lucide-react';
import {
  HELPLINE_CATEGORIES,
  HelplineCategoryId,
  HelplineEntry,
  VERIFIED_HELPLINES,
} from '../data/helplines';
import { UI_HI } from '../data/translations/uiHi';
import { Language } from '../hooks/useLanguage';

interface HelplinesDirectoryProps {
  language: Language;
}

function getCategoryIcon(category: HelplineCategoryId, className = 'w-4 h-4') {
  switch (category) {
    case 'emergency':
      return <ShieldAlert aria-hidden="true" className={className} />;
    case 'hospital':
      return <Hospital aria-hidden="true" className={className} />;
    case 'hardware':
      return <Wrench aria-hidden="true" className={className} />;
    case 'utilities':
      return <Zap aria-hidden="true" className={className} />;
    case 'travel':
      return <TrainFront aria-hidden="true" className={className} />;
    case 'civic-legal':
      return <Scale aria-hidden="true" className={className} />;
  }
}

function normalizeDialHref(phone: string): string {
  const cleaned = phone.replace(/[^+\d]/g, '');
  return `tel:${cleaned}`;
}

export function HelplinesDirectory({ language }: HelplinesDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | HelplineCategoryId>('all');
  const [cgOnly, setCgOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isHi = language === 'hi';

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: VERIFIED_HELPLINES.length };
    for (const cat of HELPLINE_CATEGORIES) {
      counts[cat.id] = 0;
    }
    for (const item of VERIFIED_HELPLINES) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredHelplines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_HELPLINES.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (cgOnly && !item.isChhattisgarhFocus) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.nameHi,
        item.phone,
        item.altPhone ?? '',
        item.region,
        item.regionHi,
        item.notes,
        item.notesHi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [cgOnly, query, selectedCategory]);

  const handleCopy = async (entry: HelplineEntry, numberToCopy: string, suffix = '') => {
    try {
      await navigator.clipboard.writeText(numberToCopy);
      setCopiedId(`${entry.id}${suffix}`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === `${entry.id}${suffix}` ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted frames — tel: link still works directly
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#E5DFD3] dark:border-stone-800">
        <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 inline-flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {isHi
              ? UI_HI.helplinesKicker
              : 'Verified Offline Directory · Chhattisgarh & Pan-India'}
          </span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
          {isHi ? UI_HI.helplinesTitle : 'Verified Emergency & Help Numbers'}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400 max-w-3xl">
          {isHi
            ? UI_HI.helplinesSubtitle
            : 'Real, verified phone lines for hospitals, hardware & repair care, utilities, roadside rescue, cyber fraud, and legal aid — stored offline for instant dialing.'}
        </p>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isHi
                  ? UI_HI.helplinesSearchPlaceholder
                  : 'Search hospital, hardware, plumbing, city, or phone number...'
              }
              className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isHi ? UI_HI.clearSearch : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setCgOnly((prev) => !prev)}
            aria-pressed={cgOnly}
            className={`min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-2 transition-colors cursor-pointer ${
              cgOnly
                ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
            }`}
          >
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isHi ? UI_HI.helplinesCgToggle : 'Chhattisgarh Focus'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-950 dark:border-stone-100'
                : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
            }`}
          >
            <span>{isHi ? UI_HI.helplinesAllCategories : 'All Categories'}</span>
            <span className="tabular-nums opacity-75">({categoryCounts.all})</span>
          </button>

          {HELPLINE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={active}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-800 text-white border-blue-800 dark:bg-blue-500 dark:text-stone-950 dark:border-blue-500'
                    : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
                }`}
              >
                {getCategoryIcon(cat.id, 'w-3.5 h-3.5 shrink-0')}
                <span>{isHi ? cat.labelHi : cat.label}</span>
                <span className="tabular-nums opacity-75">({categoryCounts[cat.id] ?? 0})</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
          {isHi
            ? UI_HI.helplinesOfflineTip
            : 'All numbers stay cached on your device offline. Tap any phone number button on a phone to open your dialer immediately.'}
        </p>
      </div>

      {/* Directory Grid */}
      {filteredHelplines.length === 0 ? (
        <div className="bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 rounded-2xl p-8 text-center">
          <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
            {isHi
              ? UI_HI.helplinesEmpty
              : 'No verified numbers match your current filter. Try clearing the search or filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
              setCgOnly(false);
            }}
            className="mt-4 min-h-[40px] px-4 py-2 rounded-xl bg-blue-800 text-white text-sm font-semibold hover:bg-blue-900 transition-colors cursor-pointer"
          >
            {isHi ? UI_HI.clearSearch : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredHelplines.map((entry) => {
            const catMeta = HELPLINE_CATEGORIES.find((c) => c.id === entry.category);
            const isPrimaryCopied = copiedId === entry.id;
            const isAltCopied = copiedId === `${entry.id}-alt`;

            return (
              <article
                key={entry.id}
                className="bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-[0_1px_2px_rgba(24,20,14,0.03)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-blue-800 dark:text-blue-400">
                      {getCategoryIcon(entry.category, 'w-3.5 h-3.5 shrink-0')}
                      <span>{isHi ? catMeta?.labelHi : catMeta?.label}</span>
                    </span>
                    <span className="font-medium text-right">
                      {isHi ? entry.availabilityHi : entry.availability}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-stone-950 dark:text-stone-50 leading-snug">
                    {isHi ? entry.nameHi : entry.name}
                  </h2>

                  <p className="mt-1 text-xs font-medium text-stone-500 dark:text-stone-400 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{isHi ? entry.regionHi : entry.region}</span>
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {isHi ? entry.notesHi : entry.notes}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFEAE0] dark:border-stone-800 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <a
                      href={normalizeDialHref(entry.phone)}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 font-bold text-base tabular-nums tracking-tight inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{entry.phone}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(entry, entry.phone)}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPrimaryCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>{isHi ? UI_HI.helplinesCopied : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isHi ? UI_HI.helplinesCopy : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {entry.altPhone && (
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-600 dark:text-stone-400 pt-1">
                      <div className="inline-flex items-center gap-1.5 flex-wrap">
                        <span>{isHi ? UI_HI.helplinesAltCall : 'Alternate:'}</span>
                        <a
                          href={normalizeDialHref(entry.altPhone)}
                          className="font-semibold text-blue-800 dark:text-blue-400 hover:underline tabular-nums"
                        >
                          {entry.altPhone}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(entry, entry.altPhone!, '-alt')}
                        className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isAltCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            <span>{isHi ? UI_HI.helplinesCopied : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>{isHi ? UI_HI.helplinesCopy : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
