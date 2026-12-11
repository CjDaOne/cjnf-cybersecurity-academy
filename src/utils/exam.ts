import type { ExamMode, ExamQuestion } from '../types/academy';

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildExamConfig(
  bank: readonly ExamQuestion[],
  mode: ExamMode
): { questions: ExamQuestion[]; minutes: number } {
  if (mode === 'sprint') {
    return { questions: shuffleArray(bank).slice(0, 15), minutes: 15 };
  }
  if (mode === 'full') {
    return { questions: shuffleArray(bank).slice(0, 45), minutes: 45 };
  }
  if (mode === 'ai') {
    const v8Pool = bank.filter((q) => q.v8);
    return { questions: shuffleArray(v8Pool).slice(0, 12), minutes: 15 };
  }
  const domainPool = bank.filter((q) => q.d === mode);
  return {
    questions: shuffleArray(domainPool),
    minutes: Math.max(10, domainPool.length),
  };
}

export function calculateScaledScore(
  correct: number,
  total: number
): {
  scaled: number;
  pct: number;
  passed: boolean;
} {
  if (total <= 0) {
    return { scaled: 100, pct: 0, passed: false };
  }
  const ratio = Math.max(0, Math.min(1, correct / total));
  const scaled = Math.round(100 + ratio * 800);
  return {
    scaled,
    pct: Math.round(ratio * 100),
    passed: scaled >= 750,
  };
}
