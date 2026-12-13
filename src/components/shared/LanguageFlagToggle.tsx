import { motion } from 'motion/react';
import type { Language } from '../../types/core';
import { SPRING_TACTILE } from '../../config/motion';

interface LanguageFlagToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
  ariaLabel?: string;
  /** Unique layoutId per mount location so Framer Motion pills do not collide across views/modals */
  layoutId?: string;
  /** 'compact' shows flag + subtle DE/EN code; 'full' shows flag + Deutsch / English */
  variant?: 'compact' | 'full';
}

function FlagGermany({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} rounded-[3px] shrink-0 shadow-[0_0_0_1px_rgba(255,255,255,0.18)]`}
      aria-hidden="true"
    >
      <rect width="24" height="5.34" y="0" fill="#111318" />
      <rect width="24" height="5.34" y="5.33" fill="#DD1C1A" />
      <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
    </svg>
  );
}

function FlagUK({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} rounded-[3px] shrink-0 shadow-[0_0_0_1px_rgba(255,255,255,0.18)]`}
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

const OPTIONS: Array<{
  code: Language;
  shortLabel: string;
  fullLabel: string;
  title: string;
}> = [
  { code: 'de', shortLabel: 'DE', fullLabel: 'Deutsch', title: 'Deutsch (DE)' },
  { code: 'en', shortLabel: 'EN', fullLabel: 'English', title: 'English (EN)' },
];

export function LanguageFlagToggle({
  language,
  onChange,
  ariaLabel = 'Sprache wechseln / Switch language',
  layoutId = 'lang-flag-pill',
  variant = 'compact',
}: LanguageFlagToggleProps) {
  const isFull = variant === 'full';

  return (
    <div
      className={`segmented-rail inline-flex items-center shrink-0 ${
        isFull ? 'p-1 rounded-xl gap-0.5' : 'p-0.5 rounded-lg gap-0.5'
      }`}
      role="group"
      aria-label={ariaLabel}
    >
      {OPTIONS.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            data-testid={`lang-flag-${opt.code}`}
            onClick={() => onChange(opt.code)}
            aria-pressed={active}
            aria-label={opt.title}
            title={opt.title}
            className={`relative inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
              isFull
                ? 'px-3.5 py-1.5 rounded-lg text-xs font-semibold'
                : 'px-2 py-1 rounded-md text-[11px] font-mono font-semibold'
            } ${
              active
                ? 'text-slate-900 dark:text-slate-50'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 opacity-80 hover:opacity-100'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_TACTILE}
                className={`absolute inset-0 segmented-btn-active ${
                  isFull ? 'rounded-lg' : 'rounded-md'
                }`}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {opt.code === 'de' ? (
                <FlagGermany className={isFull ? 'w-5 h-3.5' : 'w-[18px] h-3'} />
              ) : (
                <FlagUK className={isFull ? 'w-5 h-3.5' : 'w-[18px] h-3'} />
              )}
              {isFull ? (
                <span>{opt.fullLabel}</span>
              ) : (
                <span className="hidden sm:inline tracking-wide">{opt.shortLabel}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
