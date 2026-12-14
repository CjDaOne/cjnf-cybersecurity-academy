import { describe, expect, it } from 'vitest';
import { isSupabaseConfigured } from '../lib/supabase';
import { DEFAULT_PERSISTED_STATE } from '../utils/storage';
import { fetchCloudProgress, upsertCloudProgress } from './cloudSync';

describe('cloudSync fallback when Supabase env vars are unset', () => {
  it('reports unconfigured when VITE_SUPABASE_URL/KEY are absent and falls back cleanly', async () => {
    expect(isSupabaseConfigured).toBe(false);
    const fetched = await fetchCloudProgress('test-user-id');
    expect(fetched).toEqual({ state: null, error: null });

    const upserted = await upsertCloudProgress('test-user-id', DEFAULT_PERSISTED_STATE);
    expect(upserted).toEqual({ error: null });
  });
});
