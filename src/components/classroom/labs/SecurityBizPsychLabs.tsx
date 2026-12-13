import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  CheckCircle2,
  Fingerprint,
  HeartPulse,
  KeyRound,
  Lock,
  Pause,
  Play,
  Scale,
  Wallet,
} from 'lucide-react';
import {
  computeDeterministicHashHex,
  computeGermanBruttoNetto,
} from '../../../engine/classroomLabEngines';
import { solveNutzwertanalyse } from '../../../engine/caseStudyEngines';
import { audioEngine } from '../../../engine/audioEngine';
import { useTranslation } from '../../../i18n/useTranslation';

/* ============================================================================
 * LAB 13: CRYPTO HASH AVALANCHE & SYMMETRIC / ASYMMETRIC / TLS 1.3 LAB
 * ============================================================================ */

export function CryptoFirewallLab() {
  const { language } = useTranslation();
  const [tab, setTab] = useState<'hash' | 'keys'>('hash');
  const [text, setText] = useState('IHK-FISI-2026');
  const [cryptoMode, setCryptoMode] = useState<'sym' | 'asym' | 'hybrid'>('hybrid');

  const baselineHash = useMemo(() => computeDeterministicHashHex('IHK-FISI-2026'), []);
  const currentHash = useMemo(() => computeDeterministicHashHex(text), [text]);

  const diffCount = useMemo(() => {
    let diff = 0;
    for (let i = 0; i < currentHash.length; i++) {
      if (currentHash[i] !== baselineHash[i]) diff += 1;
    }
    return diff;
  }, [baselineHash, currentHash]);

  return (
    <div className="space-y-4" data-testid="lab-crypto-firewall">
      <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('hash');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'hash'
              ? 'segmented-btn-active'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Fingerprint className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Hash-Lawineneffekt (Live)' : 'Hash Avalanche Effect (Live)'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('keys');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'keys'
              ? 'segmented-btn-active'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>
            {language === 'de'
              ? 'Symmetrisch vs. Asymmetrisch / TLS'
              : 'Symmetric vs. Asymmetric / TLS'}
          </span>
        </button>
      </div>

      {tab === 'hash' ? (
        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <label className="text-xs text-slate-700 dark:text-slate-300">
              {language === 'de'
                ? 'Ändere nur EIN einzelnes Zeichen (z. B. 6 → 7) und beobachte den Fingerabdruck:'
                : 'Change just ONE character (e.g., 6 → 7) and watch the avalanche effect:'}
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full surface-inset rounded-xl px-4 py-2.5 font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="surface-inset rounded-xl p-4 space-y-2.5 font-mono">
            <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
              <span>Original ("IHK-FISI-2026"):</span>
              <span>{baselineHash}</span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-700 dark:text-slate-300">
                {language === 'de' ? 'Dein Hash:' : 'Your Hash:'}
              </span>
              <div className="flex flex-wrap gap-0.5 text-sm font-bold">
                {currentHash.split('').map((ch, idx) => {
                  const changed = ch !== baselineHash[idx];
                  return (
                    <span
                      key={idx}
                      className={
                        changed
                          ? 'px-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }
                    >
                      {ch}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="text-xs font-sans text-slate-700 dark:text-slate-300 pt-1 border-t border-slate-200/80 dark:border-white/[0.06]">
              {diffCount === 0
                ? language === 'de'
                  ? 'Identische Eingabe = exakt identischer Hash (100 % deterministisch).'
                  : 'Identical input = exact same hash (100% deterministic).'
                : language === 'de'
                  ? `${diffCount} von ${currentHash.length} Zeichen verändert! So erkennt man Manipulation an Downloads oder Verträgen sofort.`
                  : `${diffCount} of ${currentHash.length} characters changed! That is how tampering in downloads or contracts is detected immediately.`}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'sym', label: language === 'de' ? 'Symmetrisch (AES-256)' : 'Symmetric (AES-256)' },
                { id: 'asym', label: language === 'de' ? 'Asymmetrisch (RSA / ECC)' : 'Asymmetric (RSA / ECC)' },
                { id: 'hybrid', label: 'Hybrid (HTTPS / TLS 1.3)' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setCryptoMode(m.id);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  cryptoMode === m.id
                    ? 'btn-accent border-transparent'
                    : 'surface-inset text-slate-700 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="surface-inset rounded-xl p-4 space-y-2.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
            <div className="flex items-center gap-2 font-semibold" style={{ color: 'var(--accent-primary)' }}>
              <Lock className="w-4 h-4" />
              <span>
                {cryptoMode === 'sym'
                  ? language === 'de'
                    ? '1 gemeinsamer Geheimschlüssel (wie ein Haustürschlüssel)'
                    : '1 shared secret key (like a front-door house key)'
                  : cryptoMode === 'asym'
                    ? language === 'de'
                      ? 'Schlüsselpaar: Public Key (Vorhängeschloss) + Private Key (nur Empfänger!)'
                      : 'Key pair: Public Key (open padlock) + Private Key (recipient only!)'
                    : language === 'de'
                      ? 'Best of Both Worlds: Asymmetrischer Schlüsselaustausch + schneller AES-Sitzungsschlüssel'
                      : 'Best of both worlds: Asymmetric key exchange + fast AES session key'}
              </span>
            </div>
            {cryptoMode === 'sym' && (
              <p>
                {language === 'de'
                  ? 'Extrem schnell für große Datenmengen (Festplatten, Backup, VPN-Tunnel). Problem: Wie bekommt der Empfänger den geheimen Schlüssel sicher über das unsichere Internet?'
                  : 'Extremely fast for large data volumes (disk encryption, backups, VPN tunnels). Catch: How do you safely deliver the secret key over an untrusted network?'}
              </p>
            )}
            {cryptoMode === 'asym' && (
              <p>
                {language === 'de' ? (
                  <>
                    Jeder darf mit deinem <strong>Public Key</strong> verschlüsseln, aber NUR dein{' '}
                    <strong>Private Key</strong> kann entschlüsseln. Umgekehrt beweist eine Verschlüsselung mit
                    dem Private Key die Echtheit (<strong>Digitale Signatur</strong>). Nachteil: Sehr langsam für
                    große Dateien!
                  </>
                ) : (
                  <>
                    Anyone can encrypt using your <strong>Public Key</strong>, but ONLY your{' '}
                    <strong>Private Key</strong> can decrypt it. Conversely, signing with your Private Key proves
                    authenticity (<strong>Digital Signature</strong>). Downside: Too slow for large files!
                  </>
                )}
              </p>
            )}
            {cryptoMode === 'hybrid' && (
              <p>
                {language === 'de'
                  ? 'So funktioniert HTTPS (TLS 1.3) im echten Leben: 1) Browser prüft das X.509-Zertifikat der Website (CA-Vertrauenskette). 2) Per asymmetrischer Kryptografie (ECDHE) handeln beide einen einmaligen Sitzungsschlüssel aus. 3) Alle Nutzdaten laufen blitzschnell symmetrisch über AES-GCM!'
                  : 'How HTTPS (TLS 1.3) works in practice: 1) Browser validates the website X.509 certificate (CA trust chain). 2) Asymmetric crypto (ECDHE) negotiates a one-time session key. 3) All payload traffic runs blazingly fast via symmetric AES-GCM!'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * LAB 14: BWL NUTZWERT / BRUTTO-NETTO & LERNPSYCHOLOGIE 4-7-8 BREATHING COACH
 * ============================================================================ */

const BREATH_PHASES = [
  { labelDe: 'Ruhig einatmen (Nase)', labelEn: 'Breathe in gently (nose)', seconds: 4, scale: 1.25 },
  { labelDe: 'Sanft anhalten', labelEn: 'Hold gently', seconds: 7, scale: 1.25 },
  { labelDe: 'Langsam ausatmen (Mund)', labelEn: 'Exhale slowly (mouth)', seconds: 8, scale: 0.85 },
];

export function BizPsychCoachLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [tab, setTab] = useState<'nwa' | 'brutto' | 'psych'>(
    preset === 'psych' ? 'psych' : preset === 'brutto' ? 'brutto' : 'nwa'
  );

  // NWA sliders
  const [costWeight, setCostWeight] = useState(50);
  const haWeight = 100 - costWeight;
  const nwa = useMemo(
    () =>
      solveNutzwertanalyse([
        { id: 'cost', label: { de: 'Kosten', en: 'Cost' }, weightPercent: costWeight, scoreA: 9, scoreB: 5 },
        { id: 'ha', label: { de: 'Ausfallsicherheit', en: 'HA' }, weightPercent: haWeight, scoreA: 6, scoreB: 9 },
      ]),
    [costWeight, haWeight]
  );

  // Brutto/Netto slider
  const [gross, setGross] = useState(3200);
  const bn = useMemo(() => computeGermanBruttoNetto(gross), [gross]);

  // 4-7-8 Breathing Timer
  const [breathing, setBreathing] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secInPhase, setSecInPhase] = useState(4);
  const [triageChecked, setTriageChecked] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    if (!breathing) return;
    const id = window.setTimeout(() => {
      if (secInPhase > 1) {
        setSecInPhase((s) => s - 1);
      } else {
        const nextIdx = (phaseIdx + 1) % BREATH_PHASES.length;
        setPhaseIdx(nextIdx);
        setSecInPhase(BREATH_PHASES[nextIdx].seconds);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [breathing, phaseIdx, secInPhase]);

  const curBreath = BREATH_PHASES[phaseIdx];

  const triageSteps =
    language === 'de'
      ? [
          'Durchgang 1 (0–20 Min.): Alle sicheren „Geschenk-Aufgaben“ zuerst lösen → gibt sofort Dopamin & Sicherheit!',
          'Durchgang 2 (20–65 Min.): Normale Rechen- & Fallaufgaben ruhig Schritt für Schritt abarbeiten (Teilpunkte sammeln!).',
          'Durchgang 3 (Restzeit): Harte Nüsse knacken — NIE ein Feld komplett leer lassen (Formel/Ansatz gibt oft Teilpunkte!).',
        ]
      : [
          'Pass 1 (0–20 min): Solve all easy guaranteed points first → instant confidence & calm momentum!',
          'Pass 2 (20–65 min): Work calmly through standard calculations & case studies step by step (collect partial credit!).',
          'Pass 3 (remaining time): Tackle tough questions — NEVER leave a box completely blank (formulas/steps earn partial credit!).',
        ];

  return (
    <div className="space-y-4" data-testid="lab-biz-psych">
      <div className="segmented-rail p-1 rounded-xl inline-flex flex-wrap gap-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('nwa');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'nwa'
              ? 'segmented-btn-active'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Nutzwertanalyse' : 'Weighted Scoring'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('brutto');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'brutto'
              ? 'segmented-btn-active'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Wallet className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Brutto → Netto (SV)' : 'Gross → Net Salary'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('psych');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'psych'
              ? 'segmented-btn-active'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Brain className="w-3.5 h-3.5" />
          <span>{language === 'de' ? '4-7-8-Atmung & Blackout-Plan' : '4-7-8 Breathing & Exam Plan'}</span>
        </button>
      </div>

      {tab === 'nwa' && (
        <div className="space-y-4">
          <div className="surface-inset rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-700 dark:text-slate-300">
                {language === 'de' ? 'Gewichtung Kosten:' : 'Cost weight:'} {costWeight} %
              </span>
              <span style={{ color: 'var(--accent-primary)' }} className="font-bold">
                {language === 'de' ? 'Ausfallsicherheit (HA):' : 'High Availability (HA):'} {haWeight} %
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={90}
              step={5}
              value={costWeight}
              onChange={(e) => setCostWeight(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className="surface-inset rounded-xl p-4 border"
              style={nwa.winner === 'A' ? { borderColor: 'var(--accent-primary)' } : undefined}
            >
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de'
                  ? 'Anbieter A (Günstig: 9/10 · HA: 6/10)'
                  : 'Vendor A (Budget: 9/10 · HA: 6/10)'}
              </div>
              <div className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                {nwa.totalA.toFixed(2)} {language === 'de' ? 'Pkt.' : 'pts'}
              </div>
              {nwa.winner === 'A' && (
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  {language === 'de' ? '✓ Empfohlener Sieger' : '✓ Recommended Winner'}
                </div>
              )}
            </div>
            <div
              className="surface-inset rounded-xl p-4 border"
              style={nwa.winner === 'B' ? { borderColor: 'var(--accent-primary)' } : undefined}
            >
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de'
                  ? 'Anbieter B (Teurer: 5/10 · HA: 9/10)'
                  : 'Vendor B (Pricier: 5/10 · HA: 9/10)'}
              </div>
              <div className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                {nwa.totalB.toFixed(2)} {language === 'de' ? 'Pkt.' : 'pts'}
              </div>
              {nwa.winner === 'B' && (
                <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  {language === 'de' ? '✓ Empfohlener Sieger' : '✓ Recommended Winner'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'brutto' && (
        <div className="space-y-4">
          <div className="surface-inset rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-700 dark:text-slate-300">
                {language === 'de'
                  ? 'Monatliches Brutto-Gehalt (FISI-Einstieg)'
                  : 'Monthly Gross Salary (Junior FISI)'}
              </span>
              <span style={{ color: 'var(--accent-primary)' }} className="font-bold text-base tabular-nums">
                {bn.grossEur.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')} €
              </span>
            </div>
            <input
              type="range"
              min={1200}
              max={6000}
              step={100}
              value={gross}
              onChange={(e) => setGross(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs font-mono">
            {[
              { label: language === 'de' ? 'Renten-V. (RV)' : 'Pension (RV)', val: `-${bn.pensionEur} €`, cls: 'text-amber-700 dark:text-amber-300' },
              { label: language === 'de' ? 'Kranken-V. (KV)' : 'Health (KV)', val: `-${bn.healthEur} €`, cls: 'text-amber-700 dark:text-amber-300' },
              { label: language === 'de' ? 'Arbeitsl. (AV)' : 'Unempl. (AV)', val: `-${bn.unemploymentEur} €`, cls: 'text-amber-700 dark:text-amber-300' },
              { label: language === 'de' ? 'Pflege-V. (PV)' : 'Care (PV)', val: `-${bn.careEur} €`, cls: 'text-amber-700 dark:text-amber-300' },
              { label: language === 'de' ? 'Lohnsteuer' : 'Income Tax', val: `-${bn.incomeTaxEur} €`, cls: 'text-rose-700 dark:text-rose-300' },
              { label: language === 'de' ? 'Netto ca.' : 'Est. Net', val: `${bn.netEur} € (${bn.netPct}%)`, cls: 'text-emerald-600 dark:text-emerald-400 font-bold' },
            ].map((item) => (
              <div key={item.label} className="surface-inset rounded-xl p-3">
                <div className="text-[10px] text-slate-600 dark:text-slate-400">{item.label}</div>
                <div className={`text-sm font-bold tabular-nums mt-1 ${item.cls}`}>{item.val}</div>
              </div>
            ))}
          </div>
          <div className="text-[11px] text-slate-600 dark:text-slate-400">
            {language === 'de' ? (
              <>
                Hinweis: Die 5. Säule der Sozialversicherung — die <strong>Unfallversicherung (BG)</strong> — zahlt zu 100 % der Arbeitgeber allein!
              </>
            ) : (
              <>
                Note: The 5th pillar of German social security — <strong>Accident Insurance (BG)</strong> — is paid 100% by the employer alone!
              </>
            )}
          </div>
        </div>
      )}

      {tab === 'psych' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Animated 4-7-8 Breathing Circle */}
          <div className="lg:col-span-6 surface-inset rounded-2xl p-5 flex flex-col items-center gap-4 text-center">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <HeartPulse className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {language === 'de'
                  ? '4-7-8-Atemtechnik (senkt Prüfungs-Puls in 60 Sek.)'
                  : '4-7-8 Breathing (calms exam heart rate in 60 sec)'}
              </span>
            </div>

            <div className="relative h-36 w-36 flex items-center justify-center">
              <motion.div
                animate={{ scale: breathing ? curBreath.scale : 1 }}
                transition={{ duration: breathing ? curBreath.seconds * 0.85 : 0.4, ease: 'easeInOut' }}
                className="w-24 h-24 rounded-full border-2 flex flex-col items-center justify-center"
                style={{
                  borderColor: 'var(--accent-primary)',
                  backgroundColor: 'var(--accent-soft)',
                }}
              >
                <span className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                  {breathing ? secInPhase : '4·7·8'}
                </span>
              </motion.div>
            </div>

            <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
              {breathing
                ? language === 'de'
                  ? curBreath.labelDe
                  : curBreath.labelEn
                : language === 'de'
                  ? 'Drücke Start vor der Prüfung oder bei Lernblockade'
                  : 'Press Start before an exam or whenever you feel stuck'}
            </div>

            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                if (!breathing) {
                  setPhaseIdx(0);
                  setSecInPhase(4);
                  setBreathing(true);
                } else {
                  setBreathing(false);
                }
              }}
              className="btn-accent px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              {breathing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>
                {breathing
                  ? language === 'de'
                    ? 'Pause'
                    : 'Pause'
                  : language === 'de'
                    ? 'Atem-Übung starten'
                    : 'Start Breathing'}
              </span>
            </button>
          </div>

          {/* 3-Pass Blackout Triage Checklist */}
          <div className="lg:col-span-6 surface-inset rounded-2xl p-5 space-y-3">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? 'IHK-Blackout-Notfallplan (3-Durchgänge-Methode)'
                : 'IHK Blackout Emergency Plan (3-Pass Method)'}
            </div>
            {triageSteps.map((stepText, idx) => (
              <label key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer leading-relaxed">
                <input
                  type="checkbox"
                  checked={triageChecked[idx]}
                  onChange={() => {
                    audioEngine.playClick();
                    setTriageChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                  }}
                  className="mt-0.5 accent-[var(--accent-primary)]"
                />
                <span className={triageChecked[idx] ? 'text-emerald-700 dark:text-emerald-300' : ''}>{stepText}</span>
              </label>
            ))}
            {triageChecked.every(Boolean) && (
              <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {language === 'de'
                    ? 'Du hast deinen persönlichen Notfallplan verinnerlicht!'
                    : 'You have locked in your personal exam emergency plan!'}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
