import { CheckCircle2, Circle, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { DOMAINS } from '../data/domains';
import { OBJECTIVES } from '../data/objectives';
import type { DomainId } from '../types/academy';

interface ModulesViewProps {
  activeDomain: DomainId;
  mastered: Record<string, boolean>;
  onSelectDomain: (domain: DomainId) => void;
  onToggleMastered: (id: string) => void;
}

export function ModulesView({
  activeDomain,
  mastered,
  onSelectDomain,
  onToggleMastered,
}: ModulesViewProps) {
  const [search, setSearch] = useState('');
  const [quickChecks, setQuickChecks] = useState<Record<string, number>>({});

  const normalized = search.trim().toLowerCase();
  const filtered = normalized
    ? OBJECTIVES.filter((o) =>
        `${o.id} ${o.title} ${o.summary} ${o.keyPoints.join(' ')}`
          .toLowerCase()
          .includes(normalized)
      )
    : OBJECTIVES.filter((o) => o.domain === activeDomain);

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Interactive Course Modules</h2>
          <p className="text-xs text-slate-400">
            Study every SY0-801 objective, test yourself with inline checks, and see which CJNF Lab
            project reinforces each domain.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="module-search" className="sr-only">
            Filter objectives or keywords
          </label>
          <input
            id="module-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter objectives or keywords..."
            className="w-full sm:w-64 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Security+ Domains">
        {DOMAINS.map((d) => {
          const isActive = !normalized && activeDomain === d.id;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSearch('');
                onSelectDomain(d.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                isActive
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {d.num} {d.name.split(' ')[0]} ({d.weight}%)
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-400 bg-slate-900 border border-slate-800 rounded-2xl">
          No objectives matched &ldquo;{search.trim()}&rdquo;.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((obj) => {
            const isDone = !!mastered[obj.id];
            const chosen = quickChecks[obj.id];
            const isRight = chosen !== undefined && chosen === obj.check.ans;

            return (
              <article
                key={obj.id}
                className={`bg-slate-900 border ${
                  isDone ? 'border-emerald-500/40' : 'border-slate-800'
                } rounded-2xl p-5 space-y-4`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-800 text-cyan-300">
                        Objective {obj.id}
                      </span>
                      {obj.badges.map((b) => (
                        <span
                          key={b}
                          className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                            b.includes('NEW') || b.includes('V8')
                              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                              : b.includes('Project')
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white">{obj.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleMastered(obj.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                      isDone
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4 h-4" aria-hidden="true" />
                    )}
                    {isDone ? 'Mastered' : 'Mark Mastered'}
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{obj.summary}</p>

                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 bg-slate-950/60 border border-slate-800/80 rounded-xl p-4">
                  {obj.keyPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-start gap-2.5 bg-amber-500/10 border border-amber-500/25 rounded-xl p-3 text-xs text-amber-200">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong>On the Exam:</strong> {obj.examTip}
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-3 space-y-2">
                  <div className="text-xs font-semibold text-cyan-300">
                    Quick Check: {obj.check.q}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {obj.check.opts.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuickChecks((prev) => ({ ...prev, [obj.id]: idx }))}
                        className={`text-left px-3 py-2 rounded-lg border text-xs transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                          chosen === idx
                            ? 'bg-slate-800 border-cyan-400 text-white'
                            : 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-200'
                        }`}
                      >
                        <span className="font-bold text-slate-400 mr-1.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    ))}
                  </div>
                  {chosen !== undefined && (
                    <div
                      className={`text-xs p-2.5 rounded-lg border ${
                        isRight
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                          : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                      }`}
                    >
                      <strong>{isRight ? 'Correct!' : 'Not quite.'}</strong> {obj.check.exp}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
