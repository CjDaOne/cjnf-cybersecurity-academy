import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from 'chart.js';
import {
  AlertTriangle,
  BookOpen,
  FolderGit2,
  PlayCircle,
  Sparkles,
  Timer,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { DOMAINS } from '../data/domains';
import { OBJECTIVES } from '../data/objectives';
import type { DomainId, ViewId } from '../types/academy';

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

interface DashboardViewProps {
  mastered: Record<string, boolean>;
  projDone: Record<string, boolean>;
  bestScore: number | null;
  onNavigate: (view: ViewId) => void;
  onSelectDomain: (domain: DomainId) => void;
  onRequestReset: () => void;
}

export function DashboardView({
  mastered,
  projDone,
  bestScore,
  onNavigate,
  onSelectDomain,
  onRequestReset,
}: DashboardViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  const totalMastered = Object.values(mastered).filter(Boolean).length;
  const totalProj = Object.values(projDone).filter(Boolean).length;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartRef.current) {
      chartRef.current.destroy();
    }
    chartRef.current = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: DOMAINS.map((d) => `${d.num} (${d.weight}%)`),
        datasets: [
          {
            data: DOMAINS.map((d) => d.weight),
            backgroundColor: DOMAINS.map((d) => d.color),
            borderColor: '#0f172a',
            borderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#cbd5e1',
              font: { size: 11, family: 'Inter' },
              boxWidth: 12,
              padding: 10,
            },
          },
        },
      },
    });
    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, []);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/50 border border-slate-800 p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Learn → Practice → Build → Demonstrate
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                3 Skill Tiers (Entry / Int / Adv)
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                5–10 Learner Pilot Ready
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              CJNF Cybersecurity Academy · SY0-801 (V8)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Designed for <strong>Security+ candidates</strong>, <strong>career changers</strong>,
              and <strong>IT professionals</strong>. Move beyond memorization by connecting all{' '}
              <strong>27 Security+ objectives</strong> to{' '}
              <strong>5 structured 9-part engineering projects</strong> that produce verifiable
              GitHub evidence.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('modules')}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm transition flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" /> 1. Learn Modules
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm border border-slate-700 transition flex items-center gap-2"
              >
                <Timer className="w-4 h-4 text-cyan-400" aria-hidden="true" /> 2. Practice Exam
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cjnf')}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs sm:text-sm transition flex items-center gap-2"
              >
                <FolderGit2 className="w-4 h-4" aria-hidden="true" /> 3. Build &amp; Demonstrate (5 Labs)
              </button>
              <a
                href="https://notebook.google.com/notebook/59a00cf0-ef73-4962-8225-458a51bee85e"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 font-semibold text-xs sm:text-sm border border-indigo-500/30 transition flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" /> NotebookLM Hub
              </a>
              <a
                href="https://youtu.be/7zHwX8R-_xY"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 font-semibold text-xs sm:text-sm border border-rose-500/30 transition flex items-center gap-2"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" /> Video Course
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-72">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-[11px] text-slate-400">Exam Target</div>
              <div className="text-lg font-bold text-white mt-0.5">Up to 90 Qs</div>
              <div className="text-[11px] text-slate-400">90 Min · 750 Pass</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-[11px] text-slate-400">Engineering Labs</div>
              <div className="text-lg font-bold text-cyan-400 mt-0.5">{totalProj} / 5</div>
              <div className="text-[11px] text-slate-400">9-Part Framework</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-[11px] text-slate-400">Objectives</div>
              <div className="text-lg font-bold text-emerald-400 mt-0.5">{totalMastered} / 27</div>
              <div className="text-[11px] text-slate-400">Mastered</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-[11px] text-slate-400">Best Mock Score</div>
              <div className="text-lg font-bold text-amber-400 mt-0.5">
                {bestScore ? `${bestScore} / 900` : '—'}
              </div>
              <div className="text-[11px] text-slate-400">Scale: 100–900</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="font-bold text-emerald-400 mb-1">1. Learn</div>
          <p className="text-slate-400">
            27 Security+ modules, plain-English explanations, exam tips, and inline quick checks.
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="font-bold text-cyan-400 mb-1">2. Practice</div>
          <p className="text-slate-400">
            32 flashcards, 4 interactive PBQ labs, and timed 100–900 scaled mock exams.
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="font-bold text-indigo-400 mb-1">3. Build</div>
          <p className="text-slate-400">
            5 labs (Network, SOC, IAM, Vuln Mgmt, 800-171) with Entry/Intermediate/Advanced paths.
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <div className="font-bold text-amber-400 mb-1">4. Demonstrate</div>
          <p className="text-slate-400">
            Validation commands, troubleshooting, GitHub evidence, and independent learner reflections.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-white">SY0-801 Exam Domain Weights</h3>
              <p className="text-xs text-slate-400">Aligned blueprint distribution</p>
            </div>
            <span className="text-xs font-semibold text-emerald-400">100% Total</span>
          </div>
          <div className="relative h-64 w-full">
            <canvas ref={canvasRef} />
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Domain Mastery &amp; Project Mapping</h3>
              <p className="text-xs text-slate-400">Click any domain to study its objectives</p>
            </div>
            <button
              type="button"
              onClick={onRequestReset}
              className="text-xs text-slate-400 hover:text-rose-400 transition focus:outline-none focus:ring-2 focus:ring-rose-400 rounded px-1.5 py-0.5"
            >
              Reset Progress
            </button>
          </div>
          <div className="space-y-2.5">
            {DOMAINS.map((d) => {
              const objs = OBJECTIVES.filter((o) => o.domain === d.id);
              const done = objs.filter((o) => mastered[o.id]).length;
              const dpct = Math.round((done / objs.length) * 100);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onSelectDomain(d.id);
                    onNavigate('modules');
                  }}
                  className="w-full text-left p-3 rounded-xl bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 transition focus:outline-none focus:ring-2 focus:ring-cyan-400"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5 gap-2">
                    <span className="font-semibold text-white">
                      {d.num} {d.name}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      <strong className="text-white">
                        {done}/{objs.length}
                      </strong>{' '}
                      · {d.weight}% · <span className="text-cyan-300">{d.projects}</span>
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${dpct}%`, background: d.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-slate-900/70 border border-amber-500/30 rounded-2xl p-4 text-xs text-slate-300 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <strong className="text-amber-300">Educational Scope &amp; Independent Verification Notice:</strong>{' '}
          This curriculum is an independent CJNF Cybersecurity Academy training environment. Always
          verify current exam codes, domains, and objectives directly against{' '}
          <a
            href="https://www.comptia.org/en-us/certifications/security/v8/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-300 underline"
          >
            CompTIA&apos;s official documentation
          </a>{' '}
          prior to testing. Project 5 (NIST SP 800-171 Lab) is a simulated educational exercise
          using fictional data—it does not constitute an official compliance assessment or CMMC
          certification.
        </div>
      </div>
    </section>
  );
}
