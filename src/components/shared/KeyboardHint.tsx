interface KeyboardHintProps {
  keys: string;
  label?: string;
}

export function KeyboardHint({ keys, label }: KeyboardHintProps) {
  return (
    <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
      <kbd className="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300 surface-inset rounded">
        {keys}
      </kbd>
      {label && <span>{label}</span>}
    </span>
  );
}
