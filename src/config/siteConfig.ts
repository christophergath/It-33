/**
 * Zentrale Veröffentlichungs-, Branding- und Rechtskonfiguration für Lernzentrale IT-33.
 *
 * Tipp vor dem Upload auf GitHub Pages, Netlify oder Vercel:
 * Passe bei Bedarf einfach die Angaben im Block `imprint` unten an einer einzigen Stelle an.
 */
export const SITE_CONFIG = {
  appName: 'Lernzentrale IT-33',
  appSubtitleDe: 'FISI IHK-Prüfungstraining (AP1 & AP2)',
  appSubtitleEn: 'FISI IHK Exam Training Suite (AP1 & AP2)',
  classLabel: 'IT-33',
  version: '2.0',
  credits: 'Gecoded von KI & ausgedacht von Christopher Gath für die IT-33 ❤️',
  creditsEn: 'Coded with AI & created by Christopher Gath for Class IT-33 ❤️',

  /**
   * Impressums-Angaben (nicht-kommerzielles Klassen-Lernprojekt).
   * Vor öffentlicher Freigabe außerhalb des privaten Kreises bitte prüfen/ausfüllen.
   */
  imprint: {
    responsibleName: 'Christopher Gath (Klasse IT-33)',
    responsibleNameEn: 'Christopher Gath (Class IT-33)',
    roleDe: 'Privates, nicht-kommerzielles Lernprojekt für Auszubildende (FISI)',
    roleEn: 'Private, non-commercial study project for IT-33 apprentices (FISI)',
    contactEmail: 'kontakt@beispiel-it33.de',
    addressPlaceholderDe: 'Optional: Straße & Hausnummer, PLZ Ort (bei öffentlicher Web-Veröffentlichung ergänzen)',
    addressPlaceholderEn: 'Optional: Street, Postal Code City (add if publishing publicly)',
    disclaimerDe:
      'Alle Inhalte, Prüfungsaufgaben und Lernkarten wurden ausschließlich zu Übungszwecken für die IHK-Ausbildung (Fachinformatiker für Systemintegration) erstellt und stehen in keiner offiziellen Verbindung zur IHK.',
    disclaimerEn:
      'All content, drills, and flashcards were created purely for study purposes for the German FISI apprenticeship and are not officially affiliated with the IHK.',
  },

  /**
   * DSGVO- & Lokal-Speicher-Hinweise
   */
  privacy: {
    highlightsDe: [
      '100 % lokale Speicherung: Dein Profil, Lernfortschritt, XP, Serien und Fehlerdaten liegen ausschließlich im localStorage deines eigenen Browsers.',
      'Keine Server-Übertragung & kein Tracking: Es gibt keinen Account-Zwang, keine Werbe-Cookies, keine Analytics-Skripte und keine Datenübertragung an Dritte.',
      'DSGVO-konforme lokale Schriftarten: Alle Schriften werden direkt aus dem App-Paket geladen – ohne Anfragen an externe Google-Fonts-Server.',
      'Gerätewechsel & Sicherung: Wenn du Browserdaten löschst oder das Gerät wechselst, nutze oben einfach „Sicherung exportieren (JSON)“ und importiere die Datei auf dem neuen Gerät.',
    ],
    highlightsEn: [
      '100% local storage: Your profile, study progress, XP, streaks, and mistake history are stored exclusively in your browser localStorage.',
      'Zero tracking & no server telemetry: No mandatory account, no tracking cookies, no third-party analytics, and no external data collection.',
      'Self-hosted local fonts: All typography is bundled directly with the app—zero requests to external Google Fonts servers.',
      'Switching devices: Clearing browser storage resets local progress. Use "Export Backup (JSON)" above to transfer your save safely.',
    ],
  },
} as const;
