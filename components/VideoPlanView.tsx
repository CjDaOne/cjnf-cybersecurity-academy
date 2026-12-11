import { ExternalLink } from 'lucide-react';
import { STUDY_PLAN, VIDEO_CHAPTERS } from '../data/videoAndPlan';

interface VideoPlanViewProps {
  studyChecks: Record<string, boolean>;
  onToggleWeek: (id: string) => void;
}

export function VideoPlanView({ studyChecks, onToggleWeek }: VideoPlanViewProps) {
  const doneWeeks = STUDY_PLAN.filter((w) => studyChecks[w.id]).length;

  return (
    <section className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Video Course Companion &amp; Study Plan</h2>
            <p className="text-xs text-slate-400">
              Full 22h 52m lecture by François B. Arthanas mapped to SY0-801 (V8) + CJNF Portfolio
              Labs.
            </p>
          </div>
          <a
            href="https://youtu.be/7zHwX8R-_xY"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold inline-flex items-center gap-2 shrink-0"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" /> Open Full Video on YouTube
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {VIDEO_CHAPTERS.map((ch) => (
            <a
              key={ch.time}
              href={`https://youtu.be/7zHwX8R-_xY?t=${ch.sec}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-xl bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800 hover:border-rose-500/40 transition"
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-mono font-bold text-rose-400">{ch.time}</span>
                <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                  {ch.domain}
                </span>
              </div>
              <div className="text-sm font-bold text-white">{ch.title}</div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ch.note}</p>
            </a>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">
              6-Week SY0-801 + CJNF Lab Readiness Checklist
            </h3>
            <p className="text-xs text-slate-400">
              Check off milestones as you progress (saved automatically)
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-400">
            {doneWeeks} / {STUDY_PLAN.length} Weeks
          </span>
        </div>

        <div className="space-y-2">
          {STUDY_PLAN.map((w) => {
            const checked = !!studyChecks[w.id];
            return (
              <label
                key={w.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/70 border ${
                  checked ? 'border-emerald-500/40' : 'border-slate-800'
                } cursor-pointer hover:bg-slate-900 transition`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleWeek(w.id)}
                  className="mt-1 accent-emerald-500 w-4 h-4 rounded"
                />
                <div>
                  <div
                    className={`text-xs sm:text-sm font-bold ${
                      checked ? 'text-emerald-300 line-through' : 'text-white'
                    }`}
                  >
                    {w.title}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{w.desc}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </section>
  );
}
