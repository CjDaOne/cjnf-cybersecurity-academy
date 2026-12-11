import { useState } from 'react';
import { PBQ_LABS } from '../data/pbqs';

export function PbqLabsView() {
  const [activeLabId, setActiveLabId] = useState(PBQ_LABS[0].id);
  const [selections, setSelections] = useState<Record<string, { risk: string; ctrl: string }>>({});
  const [gradedLab, setGradedLab] = useState<Record<string, boolean>>({});

  const lab = PBQ_LABS.find((l) => l.id === activeLabId) ?? PBQ_LABS[0];
  const isGraded = !!gradedLab[lab.id];

  let score = 0;
  const total = lab.rows.length * 2;
  if (isGraded) {
    lab.rows.forEach((r, i) => {
      const sel = selections[`${lab.id}_${i}`];
      if (sel?.risk === r.riskAns) score++;
      if (sel?.ctrl === r.ctrlAns) score++;
    });
  }
  const pct = Math.round((score / total) * 100);

  const handleReset = () => {
    setSelections((prev) => {
      const next = { ...prev };
      lab.rows.forEach((_, i) => delete next[`${lab.id}_${i}`]);
      return next;
    });
    setGradedLab((prev) => ({ ...prev, [lab.id]: false }));
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Performance-Based Question (PBQ) Labs</h2>
          <p className="text-xs text-slate-400">
            Hands-on scenario labs modeled after SY0-801&apos;s interactive PBQ format.
          </p>
        </div>
        <div className="flex gap-2">
          {PBQ_LABS.map((l, idx) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setActiveLabId(l.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                activeLabId === l.id
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              Lab {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white">{lab.title}</h3>
          <p className="text-xs text-slate-400 mt-1">{lab.desc}</p>
        </div>

        {lab.logSnippet && (
          <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] sm:text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
            {lab.logSnippet}
          </pre>
        )}

        <div className="space-y-3">
          {lab.rows.map((r, i) => {
            const key = `${lab.id}_${i}`;
            const sel = selections[key] ?? { risk: '', ctrl: '' };
            const rOk = sel.risk === r.riskAns;
            const cOk = sel.ctrl === r.ctrlAns;

            return (
              <div
                key={key}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2.5"
              >
                <p className="text-xs sm:text-sm font-medium text-slate-100">{r.scenario}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor={`pbq-r-${key}`}
                      className="block text-[11px] text-slate-400 mb-1"
                    >
                      Classification / Placement
                    </label>
                    <select
                      id={`pbq-r-${key}`}
                      value={sel.risk}
                      onChange={(e) =>
                        setSelections((prev) => ({
                          ...prev,
                          [key]: { ...sel, risk: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="">-- Select --</option>
                      {r.riskOpts.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor={`pbq-c-${key}`}
                      className="block text-[11px] text-slate-400 mb-1"
                    >
                      Best Control / Action
                    </label>
                    <select
                      id={`pbq-c-${key}`}
                      value={sel.ctrl}
                      onChange={(e) =>
                        setSelections((prev) => ({
                          ...prev,
                          [key]: { ...sel, ctrl: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="">-- Select --</option>
                      {r.ctrlOpts.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {isGraded && (
                  <div
                    className={`text-xs p-2.5 rounded-lg border ${
                      rOk && cOk
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    {rOk && cOk ? (
                      <strong>2/2 Correct!</strong>
                    ) : (
                      <>
                        <strong>Expected:</strong> {r.riskAns} + <em>{r.ctrlAns}</em>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
          >
            Reset Lab
          </button>
          <button
            type="button"
            onClick={() => setGradedLab((prev) => ({ ...prev, [lab.id]: true }))}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
          >
            Grade Lab
          </button>
        </div>

        {isGraded && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-semibold ${
              pct >= 75
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
            }`}
          >
            Lab Score: {score} / {total} ({pct}%)
          </div>
        )}
      </div>
    </section>
  );
}
