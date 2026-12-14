import { Cloud, CloudOff, Download, Menu, ShieldCheck, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { isSupabaseConfigured } from '../lib/supabase';
import type { CloudSyncStatus } from '../services/cloudSync';
import type { ViewId } from '../types/academy';

interface HeaderProps {
  activeView: ViewId;
  readinessPct: number;
  syncStatus: CloudSyncStatus;
  signedInEmail: string | null;
  onSelectView: (view: ViewId) => void;
  onExportProgress: () => void;
  onImportProgress: (jsonText: string) => void;
  onOpenSyncModal: () => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'dashboard', label: 'Overview' },
  { id: 'modules', label: 'Modules' },
  { id: 'cjnf', label: 'CJNF Lab & DoD' },
  { id: 'pbqs', label: 'PBQ Labs' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'exam', label: 'Practice Exam' },
  { id: 'video', label: 'Video & Plan' },
];

export function Header({
  activeView,
  readinessPct,
  syncStatus,
  signedInEmail,
  onSelectView,
  onExportProgress,
  onImportProgress,
  onOpenSyncModal,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelect = (view: ViewId) => {
    onSelectView(view);
    setMobileOpen(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportProgress(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-white truncate">
                CJNF Cybersecurity Academy
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                SY0-801 (V8)
              </span>
            </div>
            <p className="text-xs text-slate-400 truncate">Learn · Practice · Build · Demonstrate</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isActive
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 border border-slate-700 rounded-full px-3 py-1">
            <span className="text-[11px] text-slate-400">Readiness</span>
            <span className="text-xs font-bold text-emerald-400">{readinessPct}%</span>
          </div>
          <button
            type="button"
            onClick={onOpenSyncModal}
            title={signedInEmail ? `Cloud Sync (${signedInEmail})` : 'Supabase Cloud Sync'}
            aria-label="Supabase Cloud Sync"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
              signedInEmail
                ? syncStatus === 'error'
                  ? 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                  : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            {isSupabaseConfigured ? (
              <Cloud className="w-4 h-4" aria-hidden="true" />
            ) : (
              <CloudOff className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {signedInEmail
                ? syncStatus === 'syncing'
                  ? 'Syncing'
                  : 'Synced'
                : isSupabaseConfigured
                  ? 'Sign In'
                  : 'Local'}
            </span>
          </button>
          <button
            type="button"
            onClick={onExportProgress}
            title="Export progress JSON"
            aria-label="Export progress JSON"
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Import progress JSON"
            aria-label="Import progress JSON"
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-800 bg-slate-900 px-4 py-2 grid grid-cols-2 sm:grid-cols-4 gap-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-2 rounded-lg text-xs font-medium text-left ${
                  isActive ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
