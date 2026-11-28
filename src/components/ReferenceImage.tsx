import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ReferenceImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackLabel?: string;
}

export function ReferenceImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-video',
  fallbackLabel,
}: ReferenceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClassName} w-full rounded-xl bg-gradient-to-br from-[#F1ECE2] via-[#E8E1D3] to-[#DDD4C3] dark:from-stone-900 dark:via-stone-800 dark:to-stone-900 border border-stone-200 dark:border-stone-800 flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <BookOpen className="w-7 h-7 text-stone-500 dark:text-stone-400 mb-2" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`${aspectClassName} w-full overflow-hidden rounded-xl bg-[#EFECE5] dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
