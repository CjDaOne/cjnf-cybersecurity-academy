import { describe, expect, it } from 'vitest';
import { EXAM_BANK } from '../data/examBank';
import { buildExamConfig, calculateScaledScore, shuffleArray } from './exam';

describe('exam utilities', () => {
  it('shuffleArray preserves elements without mutating input', () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(original);
    expect(shuffled).toHaveLength(original.length);
    expect([...shuffled].sort()).toEqual(original);
    expect(original).toEqual([1, 2, 3, 4, 5]);
  });

  it('calculateScaledScore maps 0% to 100 and 100% to 900 with 750 pass threshold', () => {
    expect(calculateScaledScore(0, 15)).toEqual({ scaled: 100, pct: 0, passed: false });
    expect(calculateScaledScore(15, 15)).toEqual({ scaled: 900, pct: 100, passed: true });
    expect(calculateScaledScore(37, 45).passed).toBe(true);
    expect(calculateScaledScore(36, 45).passed).toBe(false);
  });

  it('buildExamConfig respects sprint, full, ai, and domain modes', () => {
    expect(buildExamConfig(EXAM_BANK, 'sprint').questions).toHaveLength(15);
    expect(buildExamConfig(EXAM_BANK, 'full').questions).toHaveLength(45);
    expect(buildExamConfig(EXAM_BANK, 'ai').questions.every((q) => q.v8)).toBe(true);
    expect(buildExamConfig(EXAM_BANK, 'D2').questions.every((q) => q.d === 'D2')).toBe(true);
  });
});
