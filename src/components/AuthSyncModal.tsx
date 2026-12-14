import { Cloud, CloudOff, LogOut, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { CloudSyncStatus } from '../services/cloudSync';

interface AuthSyncModalProps {
  open: boolean;
  user: User | null;
  syncStatus: CloudSyncStatus;
  onSyncNow: () => Promise<void>;
  onToast: (msg: string) => void;
  onClose: () => void;
}

export function AuthSyncModal({
  open,
  user,
  syncStatus,
  onSyncNow,
  onToast,
  onClose,
}: AuthSyncModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setErrorMsg(error.message);
        } else {
          onToast('Signed in — syncing cloud progress');
          onClose();
        }
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setErrorMsg(error.message);
        } else if (data.session) {
          onToast('Account created — cloud sync enabled');
          onClose();
        } else {
          onToast('Check your email to confirm your account');
          onClose();
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    setSubmitting(true);
    try {
      await supabase.auth.signOut();
      onToast('Signed out — using local storage');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-sync-modal-title"
    >
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {isSupabaseConfigured ? (
              <Cloud className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />
            ) : (
              <CloudOff className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
            )}
            <h3 id="auth-sync-modal-title" className="text-base font-bold text-white">
              Supabase Cloud Sync
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cloud sync dialog"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {!isSupabaseConfigured ? (
          <div className="space-y-3 text-xs text-slate-300">
            <p className="leading-relaxed">
              Supabase environment variables are not configured yet, so the academy is running
              safely in <strong className="text-emerald-300">Local Mode</strong> using browser
              storage and JSON export/import.
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-[11px] text-cyan-300">
              <div>1. Run supabase/schema.sql in Supabase SQL Editor</div>
              <div>2. Add VITE_SUPABASE_URL to Vercel</div>
              <div>3. Add VITE_SUPABASE_ANON_KEY to Vercel</div>
            </div>
          </div>
        ) : user ? (
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="text-slate-400">Signed in as</div>
              <div className="font-semibold text-white break-all">{user.email}</div>
              <div className="text-[11px] text-emerald-300">
                Status:{' '}
                {syncStatus === 'syncing'
                  ? 'Syncing...'
                  : syncStatus === 'synced'
                    ? 'Synced with Supabase'
                    : syncStatus === 'error'
                      ? 'Sync error (saved locally)'
                      : 'Local'}
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => void onSyncNow()}
                disabled={submitting || syncStatus === 'syncing'}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center gap-1.5 border border-slate-700 disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Sync Now
              </button>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                disabled={submitting}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold flex items-center gap-1.5 disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => void handleAuth(e)} className="space-y-3 text-xs">
            <div className="flex gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setErrorMsg(null);
                }}
                className={`flex-1 py-1.5 rounded-lg font-semibold transition ${
                  mode === 'signin' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setErrorMsg(null);
                }}
                className={`flex-1 py-1.5 rounded-lg font-semibold transition ${
                  mode === 'signup' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                }`}
              >
                Create Account
              </button>
            </div>

            <div>
              <label htmlFor="supabase-email" className="block text-slate-300 font-medium mb-1">
                Email
              </label>
              <input
                id="supabase-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="learner@cjnfsolutions.com"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label htmlFor="supabase-password" className="block text-slate-300 font-medium mb-1">
                Password
              </label>
              <input
                id="supabase-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition disabled:opacity-50"
            >
              {submitting
                ? 'Connecting...'
                : mode === 'signin'
                  ? 'Sign In & Sync Progress'
                  : 'Create Pilot Learner Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
