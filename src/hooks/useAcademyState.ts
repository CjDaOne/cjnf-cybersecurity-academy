import { useCallback, useEffect, useRef, useState } from 'react';
import type { LearningTierId, PersistedAcademyState, SocVerdict } from '../types/academy';
import {
  DEFAULT_PERSISTED_STATE,
  loadPersistedState,
  sanitizePersistedState,
  savePersistedState,
} from '../utils/storage';

export function useAcademyState() {
  const [persisted, setPersisted] = useState<PersistedAcademyState>(() => loadPersistedState().state);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const reflectionTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (reflectionTimerRef.current) window.clearTimeout(reflectionTimerRef.current);
    };
  }, []);

  const updateAndSave = useCallback(
    (updater: (prev: PersistedAcademyState) => PersistedAcademyState, debounceMs = 0) => {
      setPersisted((prev) => {
        const next = updater(prev);
        if (debounceMs > 0) {
          if (reflectionTimerRef.current) window.clearTimeout(reflectionTimerRef.current);
          reflectionTimerRef.current = window.setTimeout(() => {
            if (!savePersistedState(next)) {
              showToast('Unable to save to browser storage');
            }
          }, debounceMs);
        } else if (!savePersistedState(next)) {
          showToast('Unable to save to browser storage');
        }
        return next;
      });
    },
    [showToast]
  );

  const toggleMastered = useCallback(
    (id: string) => {
      const nextVal = !persisted.mastered[id];
      updateAndSave((prev) => ({
        ...prev,
        mastered: { ...prev.mastered, [id]: nextVal },
      }));
      showToast(nextVal ? `Objective ${id} mastered!` : `Objective ${id} unmarked`);
    },
    [persisted.mastered, showToast, updateAndSave]
  );

  const setLearningTier = useCallback(
    (tier: LearningTierId, label: string) => {
      updateAndSave((prev) => ({ ...prev, learningTier: tier }));
      showToast(`Switched to ${label}`);
    },
    [showToast, updateAndSave]
  );

  const toggleProjTask = useCallback(
    (key: string) => {
      updateAndSave((prev) => ({
        ...prev,
        projTasks: { ...prev.projTasks, [key]: !prev.projTasks[key] },
      }));
    },
    [updateAndSave]
  );

  const toggleProjectDone = useCallback(
    (id: string) => {
      const nextVal = !persisted.projDone[id];
      updateAndSave((prev) => ({
        ...prev,
        projDone: { ...prev.projDone, [id]: nextVal },
      }));
      showToast(nextVal ? 'Portfolio project marked complete!' : 'Project unmarked');
    },
    [persisted.projDone, showToast, updateAndSave]
  );

  const saveReflection = useCallback(
    (pid: string, val: string) => {
      updateAndSave(
        (prev) => ({
          ...prev,
          projReflections: { ...prev.projReflections, [pid]: val },
        }),
        300
      );
    },
    [updateAndSave]
  );

  const togglePilotStep = useCallback(
    (id: string) => {
      updateAndSave((prev) => ({
        ...prev,
        pilotChecks: { ...prev.pilotChecks, [id]: !prev.pilotChecks[id] },
      }));
    },
    [updateAndSave]
  );

  const toggleKevTriaged = useCallback(
    (cveId: string) => {
      updateAndSave((prev) => ({
        ...prev,
        kevTriaged: { ...prev.kevTriaged, [cveId]: !prev.kevTriaged[cveId] },
      }));
    },
    [updateAndSave]
  );

  const toggleNistControl = useCallback(
    (ctrlId: string) => {
      updateAndSave((prev) => ({
        ...prev,
        nistChecks: { ...prev.nistChecks, [ctrlId]: !prev.nistChecks[ctrlId] },
      }));
    },
    [updateAndSave]
  );

  const setSocVerdict = useCallback(
    (logId: string, verdict: SocVerdict) => {
      updateAndSave((prev) => ({
        ...prev,
        socVerdicts: { ...prev.socVerdicts, [logId]: verdict },
      }));
    },
    [updateAndSave]
  );

  const markFlashcard = useCallback(
    (term: string, known: boolean) => {
      updateAndSave((prev) => ({
        ...prev,
        knownCards: { ...prev.knownCards, [term]: known },
      }));
    },
    [updateAndSave]
  );

  const toggleStudyWeek = useCallback(
    (id: string) => {
      updateAndSave((prev) => ({
        ...prev,
        studyChecks: { ...prev.studyChecks, [id]: !prev.studyChecks[id] },
      }));
    },
    [updateAndSave]
  );

  const recordExamScore = useCallback(
    (scaled: number) => {
      updateAndSave((prev) => ({
        ...prev,
        bestScore: prev.bestScore === null || scaled > prev.bestScore ? scaled : prev.bestScore,
      }));
    },
    [updateAndSave]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = { ...DEFAULT_PERSISTED_STATE };
    setPersisted(fresh);
    savePersistedState(fresh);
    showToast('All course & academy progress reset');
  }, [showToast]);

  const exportProgressJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(persisted, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cjnf-academy-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress exported as JSON');
  }, [persisted, showToast]);

  const importProgressJson = useCallback(
    (jsonText: string) => {
      try {
        const parsed = sanitizePersistedState(JSON.parse(jsonText));
        setPersisted(parsed);
        savePersistedState(parsed);
        showToast('Progress imported successfully');
        return true;
      } catch {
        showToast('Invalid progress JSON file');
        return false;
      }
    },
    [showToast]
  );

  return {
    persisted,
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
  };
}
