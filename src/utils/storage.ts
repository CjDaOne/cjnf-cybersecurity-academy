import type { LearningTierId, PersistedAcademyState, SocVerdict } from '../types/academy';

const STORAGE_KEY = 'sy0_801_course_state_v3';

export const DEFAULT_PERSISTED_STATE: PersistedAcademyState = {
  mastered: {},
  knownCards: {},
  studyChecks: {},
  projTasks: {},
  projDone: {},
  projReflections: {},
  pilotChecks: {},
  kevTriaged: {},
  nistChecks: {},
  socVerdicts: {},
  learningTier: 'entry',
  bestScore: null,
};

const VALID_TIERS: ReadonlySet<string> = new Set(['entry', 'intermediate', 'advanced']);

function isRecordOfBooleans(val: unknown): val is Record<string, boolean> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  return Object.values(val).every((v) => typeof v === 'boolean');
}

function isRecordOfStrings(val: unknown): val is Record<string, string> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  return Object.values(val).every((v) => typeof v === 'string');
}

function sanitizeSocVerdicts(val: unknown): Record<string, SocVerdict> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const result: Record<string, SocVerdict> = {};
  for (const [k, v] of Object.entries(val)) {
    if (v === 'tp' || v === 'fp') {
      result[k] = v;
    }
  }
  return result;
}

export function sanitizePersistedState(raw: unknown): PersistedAcademyState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...DEFAULT_PERSISTED_STATE };
  }
  const obj = raw as Record<string, unknown>;
  const tier: LearningTierId =
    typeof obj.learningTier === 'string' && VALID_TIERS.has(obj.learningTier)
      ? (obj.learningTier as LearningTierId)
      : 'entry';

  return {
    mastered: isRecordOfBooleans(obj.mastered) ? obj.mastered : {},
    knownCards: isRecordOfBooleans(obj.knownCards) ? obj.knownCards : {},
    studyChecks: isRecordOfBooleans(obj.studyChecks) ? obj.studyChecks : {},
    projTasks: isRecordOfBooleans(obj.projTasks) ? obj.projTasks : {},
    projDone: isRecordOfBooleans(obj.projDone) ? obj.projDone : {},
    projReflections: isRecordOfStrings(obj.projReflections) ? obj.projReflections : {},
    pilotChecks: isRecordOfBooleans(obj.pilotChecks) ? obj.pilotChecks : {},
    kevTriaged: isRecordOfBooleans(obj.kevTriaged) ? obj.kevTriaged : {},
    nistChecks: isRecordOfBooleans(obj.nistChecks) ? obj.nistChecks : {},
    socVerdicts: sanitizeSocVerdicts(obj.socVerdicts),
    learningTier: tier,
    bestScore:
      typeof obj.bestScore === 'number' && obj.bestScore >= 100 && obj.bestScore <= 900
        ? obj.bestScore
        : null,
  };
}

export function loadPersistedState(): { state: PersistedAcademyState; error: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: { ...DEFAULT_PERSISTED_STATE }, error: false };
    return { state: sanitizePersistedState(JSON.parse(raw)), error: false };
  } catch {
    return { state: { ...DEFAULT_PERSISTED_STATE }, error: true };
  }
}

export function savePersistedState(state: PersistedAcademyState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
