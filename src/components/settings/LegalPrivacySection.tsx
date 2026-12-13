import { Database, Lock, Mail, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface LegalPrivacySectionProps {
  language: 'de' | 'en';
}

export function LegalPrivacySection({ language }: LegalPrivacySectionProps) {
  const highlights =
    language === 'de' ? SITE_CONFIG.privacy.highlightsDe : SITE_CONFIG.privacy.highlightsEn;

  return (
    <div id="legal-section" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Datenschutz & Lokale Speicherung */}
      <section
        data-testid="settings-privacy-card"
        className="surface-card rounded-3xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? 'Datenschutz & Lokale Speicherung'
                : 'Privacy & Local Storage Notice'}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            <Lock className="w-3 h-3" />
            <span>{language === 'de' ? 'DSGVO' : 'GDPR'}</span>
          </span>
        </div>

        <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          {highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <Database
                className="w-3.5 h-3.5 shrink-0 mt-0.5"
                style={{ color: 'var(--accent-primary)' }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Impressum & Projekt-Hinweis */}
      <section
        data-testid="settings-imprint-card"
        className="surface-card rounded-3xl p-6 space-y-4 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Scale className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'Impressum & Projekt-Hinweis' : 'Imprint & Project Notice'}
              </h3>
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {SITE_CONFIG.classLabel} · v{SITE_CONFIG.version}
            </span>
          </div>

          <div className="surface-inset rounded-2xl p-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <div className="font-semibold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? SITE_CONFIG.imprint.responsibleName
                : SITE_CONFIG.imprint.responsibleNameEn}
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              {language === 'de' ? SITE_CONFIG.imprint.roleDe : SITE_CONFIG.imprint.roleEn}
            </div>
            <div className="flex items-center gap-2 pt-1 text-slate-700 dark:text-slate-300 font-mono text-[11.5px]">
              <Mail className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
              <span>{SITE_CONFIG.imprint.contactEmail}</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'de'
                ? SITE_CONFIG.imprint.addressPlaceholderDe
                : SITE_CONFIG.imprint.addressPlaceholderEn}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === 'de'
              ? SITE_CONFIG.imprint.disclaimerDe
              : SITE_CONFIG.imprint.disclaimerEn}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.06] text-[11px] text-slate-500 dark:text-slate-400">
          {language === 'de'
            ? 'Hinweis vor Upload: Angaben zentral in src/config/siteConfig.ts anpassbar.'
            : 'Before publishing: Edit details centrally in src/config/siteConfig.ts.'}
        </div>
      </section>
    </div>
  );
}
