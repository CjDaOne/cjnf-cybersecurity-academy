import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { PersistedAcademyState } from '../types/academy';
import { sanitizePersistedState } from '../utils/storage';

export type CloudSyncStatus = 'local' | 'syncing' | 'synced' | 'error';

export async function fetchCloudProgress(
  userId: string
): Promise<{ state: PersistedAcademyState | null; error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { state: null, error: null };
  }

  const { data, error } = await supabase
    .from('academy_progress')
    .select('state')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    return { state: null, error: error.message };
  }

  if (!data || !data.state) {
    return { state: null, error: null };
  }

  return { state: sanitizePersistedState(data.state), error: null };
}

export async function upsertCloudProgress(
  userId: string,
  state: PersistedAcademyState
): Promise<{ error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: null };
  }

  const { error } = await supabase.from('academy_progress').upsert(
    {
      user_id: userId,
      state,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );

  return { error: error ? error.message : null };
}
