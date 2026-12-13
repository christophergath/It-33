import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  GitBranch,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
  Terminal,
  XCircle,
} from 'lucide-react';
import { useTranslation } from '../../../i18n/useTranslation';
import {
  ATTACK_SCENARIOS,
  CODE_PROGRAMS,
  simulateAttackDefense,
  UML_DIAGRAMS,
  type AttackScenarioId,
  type CodeProgramId,
} from '../../../engine/visualSimEngines';

// ============================================================================
// 4. CODE, STRUKTOGRAMM & UML ABLAUF-STEPPER LAB
// ============================================================================

export function CodeUmlStepperLab({ preset }: { preset?: string }) {
  const { l, language } = useTranslation();
  const [viewMode, setViewMode] = useState<'code' | 'uml'>(preset === 'uml' ? 'uml' : 'code');
  const initialProg: CodeProgramId =
    preset === 'bash_backup' || preset === 'array_max' || preset === 'password_while'
      ? preset
      : 'discount_if';
  const [programId, setProgramId] = useState<CodeProgramId>(initialProg);
  const [frameIdx, setFrameIdx] = useState(0);

  // UML state
  const [umlId, setUmlId] = useState<'usecase' | 'sequence' | 'class'>('usecase');
  const [selectedUmlEl, setSelectedUmlEl] = useState<string | null>(null);

  const program = useMemo(
    () => CODE_PROGRAMS.find((p) => p.id === programId) ?? CODE_PROGRAMS[0],
    [programId]
  );
  const safeFrameIdx = Math.min(frameIdx, program.frames.length - 1);
  const frame = program.frames[safeFrameIdx];

  const umlDiagram = useMemo(
    () => UML_DIAGRAMS.find((u) => u.id === umlId) ?? UML_DIAGRAMS[0],
    [umlId]
  );

  return (
    <div className="space-y-4" data-testid="lab-code-uml-stepper">
      {/* Mode Switch */}
      <div className="segmented-rail inline-flex gap-1.5 p-1.5 rounded-xl">
        <button
          type="button"
          onClick={() => setViewMode('code')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
            viewMode === 'code' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Code & Struktogramm-Stepper' : 'Code & Nassi-Shneiderman Stepper'}</span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode('uml')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 ${
            viewMode === 'uml' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'UML-Diagramm-Explorer' : 'UML Diagram Explorer'}</span>
        </button>
      </div>

      {viewMode === 'code' ? (
        <div className="space-y-4">
          {/* Program Selector */}
          <div className="flex flex-wrap gap-1.5">
            {CODE_PROGRAMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setProgramId(p.id);
                  setFrameIdx(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  programId === p.id ? 'btn-accent' : 'btn-secondary'
                }`}
              >
                {l(p.title)}
              </button>
            ))}
          </div>

          {/* Two-Zone Sandbox */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Synchronized Code + Struktogramm Stage (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400">
                  <span>{program.languageLabel}</span>
                  <span className="tabular-nums">
                    {language === 'de' ? 'Schritt' : 'Step'} {safeFrameIdx + 1}/{program.frames.length}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-100 dark:bg-black/30 p-3 font-mono text-xs space-y-1 overflow-x-auto">
                  {program.codeLines.map((line, idx) => {
                    const active = idx === frame.lineIndex;
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 px-2.5 py-1 rounded-lg transition-colors ${
                          active ? 'bg-slate-200/60 dark:bg-white/[0.14] text-slate-900 dark:text-slate-50 font-bold' : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <span className="w-4 text-right text-[10px] opacity-60 tabular-nums">{idx + 1}</span>
                        <span className="whitespace-pre">{line}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Synchronized Nassi-Shneiderman Blocks */}
              <div className="surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {language === 'de' ? 'Synchrones Struktogramm (Nassi-Shneiderman)' : 'Synchronized Nassi-Shneiderman Blocks'}
                </div>
                <div className="space-y-1.5">
                  {program.struktogrammBlocks.map((blk) => {
                    const active = blk.id === frame.blockId;
                    return (
                      <div
                        key={blk.id}
                        style={{ marginLeft: `${blk.indent * 16}px` }}
                        className={`rounded-lg px-3 py-2 border font-mono text-xs transition-all ${
                          active
                            ? 'border-slate-200/80 dark:border-white/35 bg-slate-200/60 dark:bg-white/[0.12] text-slate-900 dark:text-slate-50 font-bold'
                            : 'border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.02] text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {blk.label}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Variable Watcher & Controls (5 cols) */}
            <div className="lg:col-span-5 space-y-3">
              <div className="surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-3">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                  {language === 'de' ? 'Variablen-Beobachter (Trace-Tabelle)' : 'Live Variable Watcher'}
                </div>
                <div className="space-y-1.5">
                  {Object.entries(frame.variables).map(([k, v]) => {
                    const changed = frame.changedVars.includes(k);
                    return (
                      <div
                        key={k}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl border font-mono text-xs tabular-nums ${
                          changed
                            ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 font-bold'
                            : 'border-slate-200/80 dark:border-white/[0.06] bg-slate-200/60 dark:bg-white/[0.02] text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span>{k}</span>
                        <span>{String(v)}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-white/[0.06] text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                  {l(frame.note)}
                </div>

                {/* Console Output */}
                <div className="rounded-xl bg-slate-100 dark:bg-black/30 p-3 border border-slate-200/80 dark:border-white/[0.06] space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3" />
                    <span>{language === 'de' ? 'Konsolen-Ausgabe' : 'Console Output'}</span>
                  </div>
                  {frame.output.length === 0 ? (
                    <div className="font-mono text-xs text-slate-500">—</div>
                  ) : (
                    frame.output.map((out, i) => (
                      <div key={i} className="font-mono text-xs text-emerald-700 dark:text-emerald-300">
                        {out}
                      </div>
                    ))
                  )}
                </div>

                {/* Step Controls */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={safeFrameIdx === 0}
                    onClick={() => setFrameIdx((i) => Math.max(0, i - 1))}
                    className="btn-secondary px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>{language === 'de' ? 'Zurück' : 'Back'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={safeFrameIdx >= program.frames.length - 1}
                    onClick={() => setFrameIdx((i) => Math.min(program.frames.length - 1, i + 1))}
                    className="btn-accent px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  >
                    <span>{language === 'de' ? 'Nächster Schritt' : 'Next Step'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrameIdx(0)}
                    className="btn-secondary p-2 rounded-xl text-xs cursor-pointer"
                    aria-label="Reset"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {UML_DIAGRAMS.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  setUmlId(u.id);
                  setSelectedUmlEl(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  umlId === u.id ? 'btn-accent' : 'btn-secondary'
                }`}
              >
                {l(u.title)}
              </button>
            ))}
          </div>

          <div className="surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-4">
            <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
              {l(umlDiagram.quizPrompt)}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {umlDiagram.elements.map((el) => {
                const picked = selectedUmlEl === el.id;
                const isRight = el.id === umlDiagram.correctElementId;
                return (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => setSelectedUmlEl(el.id)}
                    className={`rounded-xl p-3.5 border text-left space-y-2 cursor-pointer transition-all ${
                      picked
                        ? isRight
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100'
                          : 'border-amber-400/50 bg-amber-500/15 text-amber-900 dark:text-amber-100'
                        : 'border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03] hover:bg-slate-200/70 dark:hover:bg-white/[0.06] text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-200/60 dark:bg-white/[0.07]">
                        {el.badge}
                      </span>
                      {picked &&
                        (isRight ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        ))}
                    </div>
                    <div className="text-xs font-bold">{el.label}</div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{l(el.explanation)}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. ATTACK & DEFENSE SIMULATOR LAB (Red-Team vs. Blue-Team)
// ============================================================================

export function AttackDefenseLab({ preset }: { preset?: string }) {
  const { l, language } = useTranslation();
  const initialScenario: AttackScenarioId =
    preset === 'arp_spoof' || preset === 'xss' || preset === 'ransomware' ? preset : 'sqli';

  const [scenarioId, setScenarioId] = useState<AttackScenarioId>(initialScenario);
  const [defenseEnabled, setDefenseEnabled] = useState(false);

  const meta = useMemo(
    () => ATTACK_SCENARIOS.find((s) => s.id === scenarioId) ?? ATTACK_SCENARIOS[0],
    [scenarioId]
  );
  const result = useMemo(
    () => simulateAttackDefense(scenarioId, defenseEnabled),
    [scenarioId, defenseEnabled]
  );

  return (
    <div className="space-y-4" data-testid="lab-attack-defense-sim">
      {/* Scenario Selector */}
      <div className="segmented-rail flex flex-wrap gap-1.5 p-1.5 rounded-xl">
        {ATTACK_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setScenarioId(sc.id);
              setDefenseEnabled(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              scenarioId === sc.id
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]'
            }`}
          >
            {l(sc.title)}
          </button>
        ))}
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* VISUAL EXECUTION STAGE (7 cols) */}
        <div className="lg:col-span-7 surface-inset rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-white/[0.07] space-y-4">
          {/* Status Outcome Header (Explicit Icon + Text) */}
          <div
            className={`rounded-xl p-3.5 border flex items-center gap-2.5 text-xs sm:text-sm font-bold ${
              result.compromised
                ? 'border-rose-400/50 bg-rose-500/15 text-rose-900 dark:text-rose-100'
                : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100'
            }`}
          >
            {result.compromised ? (
              <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            ) : (
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            )}
            <span>{l(result.outcomeBadge)}</span>
          </div>

          {/* Payload vs Executed Artifact */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {l(result.executedArtifactLabel)}
            </div>
            <pre className="rounded-xl bg-slate-100 dark:bg-black/35 p-3.5 font-mono text-xs text-slate-900 dark:text-slate-100 whitespace-pre-wrap overflow-x-auto border border-slate-200/80 dark:border-white/[0.07]">
              {result.executedArtifactCode}
            </pre>
          </div>

          {/* Killchain / Defense Timeline */}
          <div className="space-y-2">
            {result.timeline.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-xl px-3.5 py-2.5 border text-xs flex items-start gap-2.5 ${
                  item.status === 'danger'
                    ? 'border-rose-400/30 bg-rose-500/10 text-rose-900 dark:text-rose-100'
                    : item.status === 'blocked'
                      ? 'border-amber-400/35 bg-amber-500/10 text-amber-900 dark:text-amber-100'
                      : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
                }`}
              >
                {item.status === 'danger' ? (
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                <span>{item.step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BLUE-TEAM CONTROL DECK (5 cols) */}
        <div className="lg:col-span-5 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.07] space-y-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {language === 'de' ? 'Angriffs-Payload' : 'Attack Vector'}
            </div>
            <div className="rounded-lg bg-slate-100 dark:bg-black/30 px-3 py-2 font-mono text-xs text-rose-800 dark:text-rose-200 break-all border border-rose-400/20">
              {meta.payloadLabel}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/[0.06]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {language === 'de' ? 'Schutzmaßnahme umschalten' : 'Toggle Security Control'}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDefenseEnabled(false)}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer border ${
                  !defenseEnabled
                    ? 'border-rose-400/50 bg-rose-500/20 text-rose-900 dark:text-rose-100'
                    : 'btn-secondary'
                }`}
              >
                <ShieldOff className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Ungeschützt' : 'Vulnerable'}</span>
              </button>
              <button
                type="button"
                onClick={() => setDefenseEnabled(true)}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer border ${
                  defenseEnabled
                    ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-900 dark:text-emerald-100'
                    : 'btn-secondary'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Abwehr AKTIV' : 'Defense ON'}</span>
              </button>
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">{language === 'de' ? 'Schutz:' : 'Control:'}</strong>{' '}
              {l(meta.defenseName)}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/[0.06] text-xs">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{l(result.technicalExplanation)}</p>
            <div className="rounded-xl p-3 border border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.03] text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
              {l(result.ihkRule)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
