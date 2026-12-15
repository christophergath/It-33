import { Suspense, lazy, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { GameStoreProvider, useGameStore } from './store/useGameStore';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { AppFooter } from './components/layout/AppFooter';
import { ToastSystem } from './components/layout/ToastSystem';
import { WelcomeModal } from './components/onboarding/WelcomeModal';
import { DashboardView } from './views/DashboardView';
import { PAGE_VARIANTS } from './config/motion';

const MicroLessonsView = lazy(() => import('./views/MicroLessonsView').then((m) => ({ default: m.MicroLessonsView })));
const GameHubView = lazy(() => import('./views/GameHubView').then((m) => ({ default: m.GameHubView })));
const CalcLabView = lazy(() => import('./views/CalcLabView').then((m) => ({ default: m.CalcLabView })));
const MistakeVaultView = lazy(() => import('./views/MistakeVaultView').then((m) => ({ default: m.MistakeVaultView })));
const CheatSheetView = lazy(() => import('./views/CheatSheetView').then((m) => ({ default: m.CheatSheetView })));
const AnalyticsView = lazy(() => import('./views/AnalyticsView').then((m) => ({ default: m.AnalyticsView })));
const AchievementsView = lazy(() => import('./views/AchievementsView').then((m) => ({ default: m.AchievementsView })));
const GuideView = lazy(() => import('./views/GuideView').then((m) => ({ default: m.GuideView })));
const AffirmationsView = lazy(() => import('./views/AffirmationsView').then((m) => ({ default: m.AffirmationsView })));
const SettingsView = lazy(() => import('./views/SettingsView').then((m) => ({ default: m.SettingsView })));
const RapidQuizGame = lazy(() => import('./views/games/RapidQuizGame').then((m) => ({ default: m.RapidQuizGame })));
const SubnetBlitzGame = lazy(() => import('./views/games/SubnetBlitzGame').then((m) => ({ default: m.SubnetBlitzGame })));
const OsiPortMatcherGame = lazy(() => import('./views/games/OsiPortMatcherGame').then((m) => ({ default: m.OsiPortMatcherGame })));
const RaidArchitectGame = lazy(() => import('./views/games/RaidArchitectGame').then((m) => ({ default: m.RaidArchitectGame })));
const IncidentTerminalGame = lazy(() => import('./views/games/IncidentTerminalGame').then((m) => ({ default: m.IncidentTerminalGame })));
const FlashcardForgeGame = lazy(() => import('./views/games/FlashcardForgeGame').then((m) => ({ default: m.FlashcardForgeGame })));
const BinaryHexSprintGame = lazy(() => import('./views/games/BinaryHexSprintGame').then((m) => ({ default: m.BinaryHexSprintGame })));
const ExamSimulatorGame = lazy(() => import('./views/games/ExamSimulatorGame').then((m) => ({ default: m.ExamSimulatorGame })));
const WeeklyBossGame = lazy(() => import('./views/games/WeeklyBossGame').then((m) => ({ default: m.WeeklyBossGame })));
const GamesArcadeView = lazy(() => import('./views/GamesArcadeView').then((m) => ({ default: m.GamesArcadeView })));
const OsiCookieClickerGame = lazy(() => import('./views/arcade/OsiCookieClickerGame').then((m) => ({ default: m.OsiCookieClickerGame })));
const PortInvadersGame = lazy(() => import('./views/arcade/PortInvadersGame').then((m) => ({ default: m.PortInvadersGame })));
const SubnetSnakeGame = lazy(() => import('./views/arcade/SubnetSnakeGame').then((m) => ({ default: m.SubnetSnakeGame })));
const BinaryDropGame = lazy(() => import('./views/arcade/BinaryDropGame').then((m) => ({ default: m.BinaryDropGame })));
const PacketBreakoutGame = lazy(() => import('./views/arcade/PacketBreakoutGame').then((m) => ({ default: m.PacketBreakoutGame })));
const SqlKitchenGame = lazy(() => import('./views/arcade/SqlKitchenGame').then((m) => ({ default: m.SqlKitchenGame })));
const BitRunner3DGame = lazy(() => import('./views/arcade/BitRunner3DGame').then((m) => ({ default: m.BitRunner3DGame })));

function ViewLoadingFallback() {
  return (
    <div className="max-w-5xl mx-auto space-y-4 animate-pulse" aria-busy="true">
      <div className="h-24 rounded-2xl surface-card" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-36 rounded-2xl surface-card" />
        <div className="h-36 rounded-2xl surface-card" />
        <div className="h-36 rounded-2xl surface-card" />
      </div>
    </div>
  );
}

function AppShell() {
  const { state, activeView, navigationRevision } = useGameStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trainingSheetOpen, setTrainingSheetOpen] = useState(false);
  const [welcomeDismissed, setWelcomeDismissed] = useState(false);

  const skipWelcomeByUrl = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const showWelcomeModal =
    !state.profile.displayName && !welcomeDismissed && !skipWelcomeByUrl;

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'guide':
        return <GuideView />;
      case 'affirmations':
        return <AffirmationsView />;
      case 'lessons':
        return <MicroLessonsView />;
      case 'calc-lab':
        return <CalcLabView />;
      case 'game-hub':
        return <GameHubView />;
      case 'mistake-vault':
        return <MistakeVaultView />;
      case 'cheat-sheets':
        return <CheatSheetView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'achievements':
        return <AchievementsView />;
      case 'settings':
        return <SettingsView />;
      case 'game-rapid-quiz':
        return <RapidQuizGame />;
      case 'game-subnet-blitz':
        return <SubnetBlitzGame />;
      case 'game-osi-port':
        return <OsiPortMatcherGame />;
      case 'game-raid-architect':
        return <RaidArchitectGame />;
      case 'game-incident-terminal':
        return <IncidentTerminalGame />;
      case 'game-flashcard-forge':
        return <FlashcardForgeGame />;
      case 'game-binary-hex':
        return <BinaryHexSprintGame />;
      case 'game-exam-simulator':
        return <ExamSimulatorGame />;
      case 'game-weekly-boss':
        return <WeeklyBossGame />;
      case 'arcade-hub':
        return <GamesArcadeView />;
      case 'arcade-osi-clicker':
        return <OsiCookieClickerGame />;
      case 'arcade-port-invaders':
        return <PortInvadersGame />;
      case 'arcade-subnet-snake':
        return <SubnetSnakeGame />;
      case 'arcade-binary-drop':
        return <BinaryDropGame />;
      case 'arcade-packet-breakout':
        return <PacketBreakoutGame />;
      case 'arcade-sql-kitchen':
        return <SqlKitchenGame />;
      case 'arcade-bit-runner':
        return <BitRunner3DGame />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen app-canvas text-ink overflow-x-clip">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <TopBar
        sidebarCollapsed={sidebarCollapsed}
        onOpenMobileMenu={() => {
          setTrainingSheetOpen(false);
          setMobileMenuOpen(true);
        }}
      />

      <main
        className={`pt-14 lg:pt-16 min-h-screen transition-[padding-left] duration-200 pl-0 ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[260px]'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-7 pb-24 lg:py-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeView}-${navigationRevision}`}
              variants={PAGE_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Suspense fallback={<ViewLoadingFallback />}>{renderActiveView()}</Suspense>
            </motion.div>
          </AnimatePresence>
          <AppFooter />
        </div>
      </main>

      <MobileBottomNav
        trainingSheetOpen={trainingSheetOpen}
        onToggleTrainingSheet={() => {
          setMobileMenuOpen(false);
          setTrainingSheetOpen((v) => !v);
        }}
        onCloseTrainingSheet={() => setTrainingSheetOpen(false)}
        onOpenMenuDrawer={() => {
          setTrainingSheetOpen(false);
          setMobileMenuOpen(true);
        }}
      />

      <AnimatePresence>
        {showWelcomeModal && (
          <WelcomeModal onDismiss={() => setWelcomeDismissed(true)} />
        )}
      </AnimatePresence>

      <ToastSystem />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GameStoreProvider>
        <AppShell />
      </GameStoreProvider>
    </MotionConfig>
  );
}
