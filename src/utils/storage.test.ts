import { describe, expect, it } from 'vitest';
import { CISA_KEV_SAMPLE } from '../data/cisaKev';
import { NIST_800_171_CONTROLS } from '../data/nist800171';
import { SOC_LOG_DATASET } from '../data/socLogs';
import { DEFAULT_PERSISTED_STATE, sanitizePersistedState } from './storage';

describe('storage sanitization and external lab datasets', () => {
  it('returns defaults when given malformed or non-object input', () => {
    expect(sanitizePersistedState(null)).toEqual(DEFAULT_PERSISTED_STATE);
    expect(sanitizePersistedState(['invalid'])).toEqual(DEFAULT_PERSISTED_STATE);
    expect(sanitizePersistedState('corrupt')).toEqual(DEFAULT_PERSISTED_STATE);
  });

  it('filters invalid socVerdicts, learningTier, and out-of-range bestScore', () => {
    const sanitized = sanitizePersistedState({
      learningTier: 'hacker-god',
      bestScore: 9999,
      socVerdicts: {
        'SOC-001': 'tp',
        'SOC-003': 'fp',
        'SOC-999': 'malicious-value',
      },
      kevTriaged: { 'CVE-2024-0001': true },
      nistChecks: { '03.01.01': true },
    });

    expect(sanitized.learningTier).toBe('entry');
    expect(sanitized.bestScore).toBeNull();
    expect(sanitized.socVerdicts).toEqual({ 'SOC-001': 'tp', 'SOC-003': 'fp' });
    expect(sanitized.kevTriaged).toEqual({ 'CVE-2024-0001': true });
    expect(sanitized.nistChecks).toEqual({ '03.01.01': true });
  });

  it('includes curated datasets for Projects 2, 4, and 5', () => {
    expect(SOC_LOG_DATASET).toHaveLength(10);
    expect(SOC_LOG_DATASET.some((e) => e.expectedVerdict === 'tp')).toBe(true);
    expect(SOC_LOG_DATASET.some((e) => e.expectedVerdict === 'fp')).toBe(true);
    expect(CISA_KEV_SAMPLE).toHaveLength(12);
    expect(NIST_800_171_CONTROLS).toHaveLength(16);
  });
});
