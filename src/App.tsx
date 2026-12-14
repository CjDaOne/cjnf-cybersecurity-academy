import { useState } from 'react';
import { AuthSyncModal } from './components/AuthSyncModal';
import { CjnfLabView } from './components/CjnfLabView';
import { ConfirmModal } from './components/ConfirmModal';
import { DashboardView } from './components/DashboardView';
import { ExamView } from './components/ExamView';
import { FlashcardsView } from './components/FlashcardsView';
import { Header } from './components/Header';
import { ModulesView } from './components/ModulesView';
import { PbqLabsView } from './components/PbqLabsView';
import { Toast } from './components/Toast';
import { VideoPlanView } from './components/VideoPlanView';
import { OBJECTIVES } from './data/objectives';
import { useAcademyState } from './hooks/useAcademyState';
import type { DomainId, ViewId } from './types/academy';

export function App() {
  const [activeView, setActiveView] = useState<ViewId>('dashboard');
  const [activeDomain, setActiveDomain] = useState<DomainId>('D1');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);

  const {
    persisted,
    user,
    syncStatus,
    syncNow,
    toastMsg,
    showToast,
    toggleMastered,
    setLearningTier,
    toggleProjTask,
    toggleProjectDone,
    saveReflection,
    togglePilotStep,
    toggleKevTriaged,
    toggleNistControl,
    setSocVerdict,
    markFlashcard,
    toggleStudyWeek,
    recordExamScore,
    resetAllProgress,
    exportProgressJson,
    importProgressJson,
  } = useAcademyState();

  const totalMastered = Object.values(persisted.mastered).filter(Boolean).length;
  const totalProj = Object.values(persisted.projDone).filter(Boolean).length;
  const readinessPct = Math.round(((totalMastered + totalProj * 2) / (OBJECTIVES.length + 10)) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Header
        activeView={activeView}
        readinessPct={readinessPct}
        syncStatus={syncStatus}
        signedInEmail={user?.email ?? null}
        onSelectView={setActiveView}
        onExportProgress={exportProgressJson}
        onImportProgress={importProgressJson}
        onOpenSyncModal={() => setSyncModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeView === 'dashboard' && (
          <DashboardView
            mastered={persisted.mastered}
            projDone={persisted.projDone}
            bestScore={persisted.bestScore}
            onNavigate={setActiveView}
            onSelectDomain={setActiveDomain}
            onRequestReset={() => setConfirmResetOpen(true)}
          />
        )}

        {activeView === 'modules' && (
          <ModulesView
            activeDomain={activeDomain}
            mastered={persisted.mastered}
            onSelectDomain={setActiveDomain}
            onToggleMastered={toggleMastered}
          />
        )}

        {activeView === 'cjnf' && (
          <CjnfLabView
            learningTier={persisted.learningTier}
            projTasks={persisted.projTasks}
            projDone={persisted.projDone}
            projReflections={persisted.projReflections}
            pilotChecks={persisted.pilotChecks}
            kevTriaged={persisted.kevTriaged}
            nistChecks={persisted.nistChecks}
            socVerdicts={persisted.socVerdicts}
            onSelectTier={setLearningTier}
            onToggleProjTask={toggleProjTask}
            onToggleProjectDone={toggleProjectDone}
            onSaveReflection={saveReflection}
            onTogglePilotStep={togglePilotStep}
            onToggleKevTriaged={toggleKevTriaged}
            onToggleNistControl={toggleNistControl}
            onSetSocVerdict={setSocVerdict}
            onToast={showToast}
          />
        )}

        {activeView === 'pbqs' && <PbqLabsView />}

        {activeView === 'flashcards' && (
          <FlashcardsView
            knownCards={persisted.knownCards}
            onMarkCard={markFlashcard}
            onToast={showToast}
          />
        )}

        {activeView === 'exam' && <ExamView onRecordScore={recordExamScore} />}

        {activeView === 'video' && (
          <VideoPlanView studyChecks={persisted.studyChecks} onToggleWeek={toggleStudyWeek} />
        )}
      </main>

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset all academy progress?"
        description="This will clear your mastered objectives, completed lab tasks, project reflections, flashcard status, and best exam score. Consider exporting your progress JSON first."
        confirmLabel="Yes, Reset Everything"
        onConfirm={() => {
          resetAllProgress();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />

      <AuthSyncModal
        open={syncModalOpen}
        user={user}
        syncStatus={syncStatus}
        onSyncNow={syncNow}
        onToast={showToast}
        onClose={() => setSyncModalOpen(false)}
      />

      <Toast message={toastMsg} />
    </div>
  );
}

export default App;
