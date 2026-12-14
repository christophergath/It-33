import { Lock } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';

export function AppFooter() {
  const { setActiveView, launchGame } = useGameStore();
  const { language } = useTranslation();

  return (
    <footer
      data-testid="app-footer"
      className="mt-10 pt-5 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[12px] text-slate-500 dark:text-slate-400"
    >
      <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
        <span className="font-display font-bold text-slate-700 dark:text-slate-300">
          {SITE_CONFIG.appName}
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1">
          <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          <span>
            {language === 'de'
              ? '100 % lokal im Browser (kein Tracking)'
              : '100% local in browser (no tracking)'}
          </span>
        </span>
        <span aria-hidden="true">·</span>
        <span data-testid="footer-dedication">
          Gecoded von KI &amp; ausgedacht von{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            Christopher Gath
          </span>{' '}
          für die{' '}
          <span
            className="font-display font-bold"
            style={{ color: 'var(--accent-primary)' }}
          >
            IT-33
          </span>{' '}
          <span aria-hidden="true">❤️</span>
        </span>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <button
          type="button"
          onClick={() => setActiveView('guide')}
          className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          {language === 'de' ? 'Anleitung' : 'Guide'}
        </button>
        <button
          type="button"
          data-testid="footer-legal-link"
          onClick={() => launchGame('settings', { scrollToSection: 'legal-section' })}
          className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          {language === 'de' ? 'Datenschutz & Impressum' : 'Privacy & Imprint'}
        </button>
      </div>
    </footer>
  );
}
