import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  FileCheck2,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  FACHGESPRAECH_CARDS,
  PROJECT_CHECKLIST_ITEMS,
  PROJECT_TITLE_EXAMPLES,
  type OralDomainId,
} from '../data/projectStudioData';
import { validateProjectProposal } from '../engine/caseStudyEngines';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { audioEngine } from '../engine/audioEngine';
import { EASE_OUT_EXPO, SPRING_TACTILE } from '../config/motion';
import type { FachgespraechConfidence, ProjectPhaseHours } from '../types/core';

export function ProjectStudioView() {
  const { state, updateProjectPlan, rateFachgespraechCard } = useGameStore();
  const { t, l, language } = useTranslation();

  const [tab, setTab] = useState<'proposal' | 'oral'>('proposal');

  // Oral exam trainer state
  const [domainFilter, setDomainFilter] = useState<OralDomainId>('all');
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60); // official 15-min Fachgespräch

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, secondsLeft]);

  const draft = state.projectPlan;
  const validation = useMemo(() => validateProjectProposal(draft), [draft]);

  const filteredCards = useMemo(
    () =>
      domainFilter === 'all'
        ? FACHGESPRAECH_CARDS
        : FACHGESPRAECH_CARDS.filter((c) => c.domain === domainFilter),
    [domainFilter]
  );
  const currentCard = filteredCards[cardIdx % Math.max(1, filteredCards.length)];

  const solidCount = Object.values(state.fachgespraechRatings).filter((r) => r === 'solid').length;

  const updateHour = (phase: keyof ProjectPhaseHours, val: number) => {
    const safe = Math.max(0, Math.min(40, Math.round(val)));
    updateProjectPlan({ hours: { ...draft.hours, [phase]: safe } });
  };

  const toggleCheck = (key: string) => {
    audioEngine.playClick();
    updateProjectPlan({ checklist: { ...draft.checklist, [key]: !draft.checklist[key] } });
  };

  const handleRateOral = (rating: FachgespraechConfidence) => {
    if (!currentCard) return;
    audioEngine.playClick();
    rateFachgespraechCard(currentCard.id, rating);
    setRevealed(false);
    setCardIdx((idx) => (idx + 1) % filteredCards.length);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const phaseRows: { key: keyof ProjectPhaseHours; label: string; hint: string }[] = [
    { key: 'analyse', label: language === 'de' ? '1. Ist-Analyse & Soll-Konzept' : '1. Analysis & Target', hint: '4–6 h' },
    { key: 'planung', label: language === 'de' ? '2. Planung, Alternativen & BWL' : '2. Architecture & ROI', hint: '6–10 h' },
    { key: 'realisierung', label: language === 'de' ? '3. Technische Realisierung' : '3. Implementation', hint: '14–18 h' },
    { key: 'test', label: language === 'de' ? '4. Tests, Abnahme & Übergabe' : '4. Testing & Handover', hint: '4–6 h' },
    { key: 'doku', label: language === 'de' ? '5. Projektdokumentation' : '5. Documentation', hint: '6–8 h' },
  ];

  const domainLabels: { id: OralDomainId; label: string }[] = [
    { id: 'all', label: language === 'de' ? 'Alle (12)' : 'All (12)' },
    { id: 'network', label: language === 'de' ? 'Netzwerk/VLAN' : 'Network' },
    { id: 'security', label: 'Security/DSGVO' },
    { id: 'virtualization', label: 'HA/Docker' },
    { id: 'storage', label: 'RAID/Backup' },
    { id: 'server_itil', label: 'Linux/Monitoring' },
    { id: 'business', label: 'BWL/ROI' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <section className="surface-card rounded-2xl p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
            <Award className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>IHK AP2 · 50 % {language === 'de' ? 'der Abschlussnote (Sperrfach)' : 'of Final Grade'}</span>
            <span>·</span>
            <span className="text-emerald-600 dark:text-emerald-400 tabular-nums">
              {solidCount}/{FACHGESPRAECH_CARDS.length} {language === 'de' ? 'Prüferfragen sicher' : 'oral cards solid'}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            {t('projectStudioTitle')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {t('projectStudioSubtitle')}
          </p>
        </div>

        <div className="segmented-rail grid grid-cols-1 sm:grid-cols-2 p-1 rounded-xl gap-1 max-w-xl">
          {([
            { id: 'proposal', label: t('projectTabProposal'), icon: FileCheck2 },
            { id: 'oral', label: t('projectTabOral'), icon: MessageSquare },
          ] as const).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`project-tab-${item.id}`}
                onClick={() => {
                  audioEngine.playClick();
                  setTab(item.id);
                }}
                className={`relative py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                  active ? 'text-slate-900 dark:text-slate-50' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-studio-tab-pill"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 rounded-lg segmented-btn-active"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10 shrink-0" />
                <span className="relative z-10 whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
        >
          {tab === 'proposal' ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* Left: 40h Planner & Mandatory Checklist (7 cols) */}
              <div className="xl:col-span-7 space-y-4">
                <div className="surface-card rounded-2xl p-5 space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-600 dark:text-slate-400 mb-1.5">
                      {language === 'de' ? 'Dein FISI-Projekttitel (offen formuliert!)' : 'Your FISI Project Title'}
                    </label>
                    <input
                      type="text"
                      data-testid="project-title-input"
                      value={draft.title}
                      onChange={(e) => updateProjectPlan({ title: e.target.value })}
                      placeholder={
                        language === 'de'
                          ? 'z. B. Evaluation und Einführung einer hochverfügbaren Backup-Lösung...'
                          : 'e.g. Evaluation and rollout of an immutable backup architecture...'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200/80 dark:border-white/[0.12] bg-slate-100 dark:bg-black/30 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-white/30"
                    />
                  </div>

                  {/* 40-Hour Budget Bars */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                        {language === 'de' ? '40-Stunden-Zeitplanung (AO 2020)' : '40-Hour Budget Breakdown'}
                      </span>
                      <span
                        data-testid="project-total-hours"
                        className={`font-mono text-sm font-bold tabular-nums ${
                          validation.totalHours === 40
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : validation.totalHours > 40
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {validation.totalHours} / 40 h
                      </span>
                    </div>

                    <div className="h-2.5 rounded-full bg-slate-200/60 dark:bg-white/[0.06] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          validation.totalHours > 40
                            ? 'bg-rose-500'
                            : validation.totalHours === 40
                            ? 'bg-emerald-400'
                            : 'bg-amber-400'
                        }`}
                        style={{ width: `${Math.min(100, (validation.totalHours / 40) * 100)}%` }}
                      />
                    </div>

                    <div className="space-y-2.5">
                      {phaseRows.map((p) => (
                        <div key={p.key} className="surface-inset rounded-xl p-3 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-slate-800 dark:text-slate-200">{p.label}</div>
                            <div className="text-[11px] font-mono text-slate-500">
                              {language === 'de' ? 'Richtwert' : 'Target'}: {p.hint}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <input
                              type="range"
                              min={0}
                              max={30}
                              value={draft.hours[p.key]}
                              onChange={(e) => updateHour(p.key, Number(e.target.value))}
                              className="w-24 sm:w-32 accent-current"
                              style={{ color: 'var(--accent-primary)' }}
                            />
                            <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100 w-9 text-right tabular-nums">
                              {draft.hours[p.key]} h
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mandatory AO-2020 Checklist */}
                <div className="surface-card rounded-2xl p-5 space-y-3">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                    {language === 'de'
                      ? 'IHK-Pflichtkriterien für Genehmigung & Doku'
                      : 'Mandatory IHK Approval & Documentation Checklist'}
                  </h3>
                  <div className="space-y-2">
                    {PROJECT_CHECKLIST_ITEMS.map((item) => {
                      const checked = Boolean(draft.checklist[item.key]);
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => toggleCheck(item.key)}
                          className={`w-full text-left p-3 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                            checked
                              ? 'border-emerald-500/40 bg-emerald-500/[0.07]'
                              : 'border-slate-200/80 dark:border-white/[0.07] bg-slate-200/60 dark:bg-white/[0.02] hover:bg-slate-200/70 dark:hover:bg-white/[0.04]'
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              checked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600'
                            }`}
                          />
                          <div>
                            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">{l(item.label)}</div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                              {l(item.hint)}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Live Examiner Validation & Title Examples (5 cols) */}
              <div className="xl:col-span-5 space-y-4">
                <div className="surface-card rounded-2xl p-5 space-y-4" data-testid="project-validation-panel">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                      {language === 'de' ? 'Prüfungsausschuss-Check' : 'Committee Readiness'}
                    </span>
                    <span
                      className={`font-mono text-lg font-bold tabular-nums ${
                        validation.approvedLikely ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {validation.readinessPercent} %
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {validation.issues.map((issue, idx) => (
                      <div key={idx} className="surface-inset rounded-xl p-3 flex items-start gap-2.5 text-xs">
                        {issue.severity === 'ok' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : issue.severity === 'error' ? (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        )}
                        <span className="text-slate-800 dark:text-slate-200 leading-relaxed">{l(issue.message)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Good vs Bad FISI Titles */}
                <div className="surface-card rounded-2xl p-5 space-y-3">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {language === 'de'
                      ? 'Genehmigt vs. Abgelehnt (Echte IHK-Praxis)'
                      : 'Approved vs. Rejected Proposal Titles'}
                  </h3>
                  {PROJECT_TITLE_EXAMPLES.map((ex, i) => (
                    <div key={i} className="surface-inset rounded-xl p-3.5 space-y-2 text-xs">
                      <div className="text-rose-700 dark:text-rose-300">✕ {l(ex.bad)}</div>
                      <div className="text-emerald-700 dark:text-emerald-300 font-medium">✓ {l(ex.good)}</div>
                      <div className="text-slate-600 dark:text-slate-400 text-[11px]">{l(ex.reason)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Oral Domain Filter + 15-Min Timer */}
              <div className="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="segmented-rail inline-flex flex-wrap p-1 rounded-xl gap-1">
                  {domainLabels.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        setDomainFilter(d.id);
                        setCardIdx(0);
                        setRevealed(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        domainFilter === d.id
                          ? 'segmented-btn-active text-slate-900 dark:text-slate-50'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums px-2.5 py-1 rounded-lg surface-inset">
                    <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    {formatTimer(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="btn-secondary p-2 rounded-lg cursor-pointer"
                    aria-label="Toggle timer"
                  >
                    {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(15 * 60);
                    }}
                    className="btn-secondary p-2 rounded-lg cursor-pointer"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {currentCard && (
                <div className="surface-card rounded-2xl p-6 space-y-5 max-w-4xl mx-auto">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span>
                      {language === 'de' ? 'Prüferfrage' : 'Examiner Question'}{' '}
                      {(cardIdx % filteredCards.length) + 1} / {filteredCards.length} ·{' '}
                      {currentCard.domain.toUpperCase()}
                    </span>
                    <span>
                      {state.fachgespraechRatings[currentCard.id]
                        ? `${language === 'de' ? 'Status' : 'Status'}: ${state.fachgespraechRatings[currentCard.id]}`
                        : language === 'de'
                        ? 'Noch unbewertet'
                        : 'Not rated yet'}
                    </span>
                  </div>

                  <blockquote className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50 leading-relaxed">
                    „{l(currentCard.question)}“
                  </blockquote>

                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {language === 'de'
                      ? 'Sprich deine Antwort 60–90 Sekunden laut aus — prüfe danach ehrlich anhand der IHK-Erwartungskriterien (100 % offline).'
                      : 'Answer aloud for 60–90 seconds, then self-check honestly against the IHK examiner rubric (100% offline).'}
                  </p>

                  {!revealed ? (
                    <button
                      type="button"
                      data-testid="oral-reveal-btn"
                      onClick={() => {
                        audioEngine.playClick();
                        setRevealed(true);
                      }}
                      className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      {language === 'de' ? 'Erwartungshorizont & Prüfer-Falle aufdecken' : 'Reveal Examiner Rubric & Trap'}
                    </button>
                  ) : (
                    <div className="space-y-4 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                      <div className="rounded-xl p-3.5 border border-amber-500/30 bg-amber-500/[0.07] text-xs text-amber-800 dark:text-amber-200">
                        <strong className="font-mono block mb-1">
                          {language === 'de' ? 'Typische Prüfer-Nachfrage / Falle:' : 'Classic Examiner Trap:'}
                        </strong>
                        {l(currentCard.examinerTrap)}
                      </div>

                      <div className="surface-inset rounded-xl p-4 space-y-2">
                        <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
                          {language === 'de' ? 'Must-Have-Kriterien für volle Punktzahl:' : 'Expected Key Arguments:'}
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                          {currentCard.expectedCriteria.map((crit, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <span>{l(crit)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="surface-inset rounded-xl p-4 space-y-1.5">
                        <div className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
                          {language === 'de' ? 'Muster-Argumentation (IHK Note 1):' : 'Model Answer (Grade 1):'}
                        </div>
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{l(currentCard.modelAnswer)}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                          {language === 'de' ? 'Wie sicher konntest du argumentieren?' : 'How confident was your answer?'}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleRateOral('gap')}
                            className="px-3.5 py-2 rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200 text-xs font-semibold cursor-pointer"
                          >
                            {language === 'de' ? 'Lücke (nochmal)' : 'Gap (retry)'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRateOral('review')}
                            className="px-3.5 py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-semibold cursor-pointer"
                          >
                            {language === 'de' ? 'Nachschärfen' : 'Needs Polish'}
                          </button>
                          <button
                            type="button"
                            data-testid="oral-rate-solid"
                            onClick={() => handleRateOral('solid')}
                            className="px-3.5 py-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 text-xs font-semibold cursor-pointer"
                          >
                            {language === 'de' ? 'Sicher sitzen (+25 XP)' : 'Solid (+25 XP)'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
