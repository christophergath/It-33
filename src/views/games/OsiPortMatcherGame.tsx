import { useState } from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import { OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import {
  StudioPageHeader,
  StudioSegmentedTabs,
} from '../../components/shared/StudioPrimitives';
import { OsiTrainingArena } from '../../components/osi/OsiTrainingArena';
import { OsiTowerExplorer } from '../../components/osi/OsiTowerExplorer';
import { OsiPortExplorer } from '../../components/osi/OsiPortExplorer';

type OsiStudioTab = 'training' | 'tower' | 'explorer';

export function OsiPortMatcherGame() {
  const { setActiveView } = useGameStore();
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = useState<OsiStudioTab>('training');
  const [explorerLayerJump, setExplorerLayerJump] = useState<number | 'all'>('all');

  const handleJumpToExplorer = (layer: number) => {
    setExplorerLayerJump(layer);
    setActiveTab('explorer');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setActiveView('game-hub')}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('backToHub')}</span>
        </button>

        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {language === 'de'
            ? 'Entspannt · Ohne Zeitdruck'
            : 'Relaxed · Zero Timer'}
        </span>
      </div>

      <StudioPageHeader
        leading={
          <span
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--accent-soft)' }}
          >
            <Layers
              className="w-5 h-5"
              style={{ color: 'var(--accent-primary)' }}
            />
          </span>
        }
        title={language === 'de' ? 'OSI & Ports Studio' : 'OSI & Ports Studio'}
        subtitle={
          language === 'de'
            ? '46 IHK-Protokolle, alle 7 OSI-Schichten, Transport & Sicherheitspaare — abwechslungsreich trainieren und visuell nachschlagen.'
            : '46 IHK protocols, all 7 OSI layers, transport & security pairs — varied relaxed drills plus an interactive stack reference.'
        }
      />

      <StudioSegmentedTabs
        variant="underline"
        ariaLabel={language === 'de' ? 'OSI & Ports Bereiche' : 'OSI & Ports sections'}
        value={activeTab}
        onChange={(next) => {
          if (next === 'explorer') setExplorerLayerJump('all');
          setActiveTab(next);
        }}
        items={[
          {
            id: 'training',
            label: language === 'de' ? 'Training (4 Modi)' : 'Training (4 Modes)',
          },
          {
            id: 'tower',
            label: language === 'de' ? 'Interaktiver OSI-Turm' : 'Interactive OSI Tower',
            count: 'L1–L7',
          },
          {
            id: 'explorer',
            label: language === 'de' ? 'Port-Explorer' : 'Port Explorer',
            count: OSI_PORT_MATRIX.length,
          },
        ]}
      />

      {activeTab === 'training' && <OsiTrainingArena />}
      {activeTab === 'tower' && (
        <OsiTowerExplorer onJumpToExplorer={handleJumpToExplorer} />
      )}
      {activeTab === 'explorer' && (
        <OsiPortExplorer
          key={String(explorerLayerJump)}
          initialLayerFilter={explorerLayerJump}
        />
      )}
    </div>
  );
}
