import { UI_COPY } from '../data/translations';
import type { Language } from '../types';

interface BackBarProps {
  language: Language;
  onBack: () => void;
  contextLabel?: string;
}

export function BackBar({ language, onBack, contextLabel }: BackBarProps) {
  const t = UI_COPY[language];

  return (
    <div className="sticky top-[61px] z-30 border-b border-[#C5A869]/22 bg-[#0A0F1B]/65 backdrop-blur-[14px]">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-2.5 md:px-8">
        <button
          type="button"
          onClick={onBack}
          className="water-droplet-glass inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg px-4 py-1.5 font-display text-xs font-bold tracking-[0.14em] text-[#D6C296] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A869]"
        >
          {t.backBtn}
        </button>

        {contextLabel && (
          <p className="truncate font-display text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A869]">
            {contextLabel}
          </p>
        )}
      </div>
    </div>
  );
}
