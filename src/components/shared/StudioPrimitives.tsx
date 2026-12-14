import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface StudioPageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  meta?: ReactNode;
  actions?: ReactNode;
  leading?: ReactNode;
  className?: string;
}

/**
 * Open, box-free Editorial Studio header used consistently across views.
 * Eliminates bulky hero boxes and enforces a crisp 1-line subtitle.
 */
export function StudioPageHeader({
  eyebrow,
  title,
  subtitle,
  meta,
  actions,
  leading,
  className = '',
}: StudioPageHeaderProps) {
  return (
    <header
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/[0.07] ${className}`}
    >
      <div className="flex items-start gap-4 min-w-0">
        {leading && <div className="shrink-0 mt-0.5">{leading}</div>}
        <div className="min-w-0 space-y-1.5">
          {eyebrow && (
            <div className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {eyebrow}
            </div>
          )}
          <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[14.5px] text-slate-500 dark:text-slate-400 max-w-[62ch] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {(meta || actions) && (
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {meta}
          {actions}
        </div>
      )}
    </header>
  );
}

interface StudioSectionHeadingProps {
  title: string;
  meta?: string;
  action?: ReactNode;
  className?: string;
}

export function StudioSectionHeading({
  title,
  meta,
  action,
  className = '',
}: StudioSectionHeadingProps) {
  return (
    <div className={`flex items-baseline justify-between gap-3 ${className}`}>
      <div className="flex items-baseline gap-2.5 min-w-0">
        <h2 className="font-display text-[17px] font-semibold tracking-tight text-slate-900 dark:text-slate-50 truncate">
          {title}
        </h2>
        {meta && (
          <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
            {meta}
          </span>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface StudioTabItem<T extends string> {
  id: T;
  label: string;
  count?: string | number;
  accentDot?: string;
  testId?: string;
}

interface StudioSegmentedTabsProps<T extends string> {
  items: StudioTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  variant?: 'rail' | 'underline';
  className?: string;
}

export function StudioSegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  variant = 'rail',
  className = '',
}: StudioSegmentedTabsProps<T>) {
  if (variant === 'underline') {
    return (
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-slate-200/85 dark:border-white/[0.08] ${className}`}
      >
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={item.testId}
              onClick={() => onChange(item.id)}
              className={`relative shrink-0 inline-flex items-center gap-2 px-3.5 py-3 text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 rounded-t-lg ${
                active
                  ? 'text-slate-900 dark:text-slate-50'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {item.accentDot && (
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accentDot }}
                  aria-hidden="true"
                />
              )}
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span className="font-mono text-[11.5px] tabular-nums text-slate-400 dark:text-slate-500">
                  {item.count}
                </span>
              )}
              {active && (
                <span
                  className="absolute left-2 right-2 bottom-0 h-[2px] rounded-full"
                  style={{ backgroundColor: item.accentDot || 'var(--accent-primary)' }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-0.5 p-1 rounded-xl segmented-rail overflow-x-auto no-scrollbar max-w-full ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-testid={item.testId}
            onClick={() => onChange(item.id)}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 ${
              active
                ? 'segmented-btn-active'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {item.accentDot && (
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.accentDot }}
                aria-hidden="true"
              />
            )}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span className="font-mono text-[11px] tabular-nums opacity-65">
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface StudioListProps {
  children: ReactNode;
  className?: string;
}

export function StudioList({ children, className = '' }: StudioListProps) {
  return <div className={`studio-list ${className}`}>{children}</div>;
}

interface StudioListRowProps {
  onClick?: () => void;
  leading?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  showChevron?: boolean;
  testId?: string;
  className?: string;
}

/**
 * Airy 60px+ single-elevation list row. Clickable as a whole without noisy CTA buttons.
 */
export function StudioListRow({
  onClick,
  leading,
  title,
  subtitle,
  meta,
  trailing,
  showChevron = true,
  testId,
  className = '',
}: StudioListRowProps) {
  if (!onClick) {
    return (
      <div
        data-testid={testId}
        className={`studio-row-static flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 sm:py-4 ${className}`}
      >
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          {leading && <div className="shrink-0">{leading}</div>}
          <div className="min-w-0 flex-1">
            <div className="text-[14.5px] font-semibold text-slate-900 dark:text-slate-50 truncate">
              {title}
            </div>
            {subtitle && (
              <div className="text-[13px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                {subtitle}
              </div>
            )}
          </div>
        </div>
        {(meta || trailing) && (
          <div className="flex items-center gap-3 shrink-0">
            {meta && (
              <div className="hidden sm:block font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                {meta}
              </div>
            )}
            {trailing}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`studio-row group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 ${className}`}
    >
      <button
        type="button"
        data-testid={testId}
        onClick={onClick}
        className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 rounded-lg"
      >
        {leading && <div className="shrink-0">{leading}</div>}
        <div className="min-w-0 flex-1">
          <div className="text-[14.5px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors truncate">
            {title}
          </div>
          {subtitle && (
            <div className="text-[13px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
              {subtitle}
            </div>
          )}
        </div>
        {meta && (
          <div className="hidden sm:block font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums whitespace-nowrap shrink-0 pl-2">
            {meta}
          </div>
        )}
      </button>

      <div className="flex items-center gap-2 shrink-0">
        {trailing}
        {showChevron && (
          <ChevronRight
            className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all pointer-events-none shrink-0"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
