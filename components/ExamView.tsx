import { Flag } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { EXAM_BANK } from '../data/examBank';
import type { ExamMode, ExamQuestion } from '../types/academy';
import { buildExamConfig, calculateScaledScore } from '../utils/exam';

interface ExamViewProps {
  onRecordScore: (scaled: number) => void;
}

interface ActiveExam {
  questions: ExamQuestion[];
  answers: Record<number, number>;
  flags: Record<number, boolean>;
  current: number;
  secondsLeft: number;
}

export function ExamView({ onRecordScore }: ExamViewProps) {
  const [exam, setExam] = useState<ActiveExam | null>(null);
  const [submittedExam, setSubmittedExam] = useState<ActiveExam | null>(null);

  const handleSubmit = useCallback(() => {
    setExam((curr) => {
      if (!curr) return null;
      let correct = 0;
      curr.questions.forEach((q, i) => {
        if (curr.answers[i] === q.ans) correct++;
      });
      const { scaled } = calculateScaledScore(correct, curr.questions.length);
      onRecordScore(scaled);
      setSubmittedExam(curr);
      return null;
    });
  }, [onRecordScore]);

  useEffect(() => {
    if (!exam) return;
    const timer = window.setInterval(() => {
      setExam((prev) => {
        if (!prev) return null;
        if (prev.secondsLeft <= 1) {
          window.setTimeout(handleSubmit, 0);
          return { ...prev, secondsLeft: 0 };
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [exam !== null, handleSubmit]);

  const startExam = (mode: ExamMode) => {
    const { questions, minutes } = buildExamConfig(EXAM_BANK, mode);
    setSubmittedExam(null);
    setExam({
      questions,
      answers: {},
      flags: {},
      current: 0,
      secondsLeft: minutes * 60,
    });
  };

  if (submittedExam) {
    let correct = 0;
    const byDomain: Record<string, { c: number; t: number }> = {};
    submittedExam.questions.forEach((q, i) => {
      if (!byDomain[q.d]) byDomain[q.d] = { c: 0, t: 0 };
      byDomain[q.d].t++;
      if (submittedExam.answers[i] === q.ans) {
        correct++;
        byDomain[q.d].c++;
      }
    });
    const { scaled, pct, passed } = calculateScaledScore(
      correct,
      submittedExam.questions.length
    );

    return (
      <section className="space-y-5">
        <div
          className={`bg-slate-900 border ${
            passed ? 'border-emerald-500/50' : 'border-amber-500/50'
          } rounded-2xl p-6 space-y-5`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {passed ? 'PASSING SCORE ACHIEVED' : 'KEEP PRACTICING (TARGET: 750)'}
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-2">
                Scaled Score: {scaled} / 900
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {correct} of {submittedExam.questions.length} correct ({pct}%)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubmittedExam(null)}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
            >
              New Practice Exam
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {Object.keys(byDomain)
              .sort()
              .map((d) => {
                const s = byDomain[d];
                return (
                  <div
                    key={d}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                  >
                    <div className="text-slate-400">{d}</div>
                    <div className="font-bold text-white text-sm mt-0.5">
                      {s.c} / {s.t} ({Math.round((s.c / s.t) * 100)}%)
                    </div>
                  </div>
                );
              })}
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800">
            <h4 className="text-sm font-bold text-white">Question-by-Question Review</h4>
            {submittedExam.questions.map((q, i) => {
              const userAns = submittedExam.answers[i];
              const isOk = userAns === q.ans;
              return (
                <div
                  key={i}
                  className={`p-4 rounded-xl bg-slate-950/70 border ${
                    isOk ? 'border-emerald-500/30' : 'border-rose-500/30'
                  } space-y-1.5 text-xs`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-bold ${isOk ? 'text-emerald-400' : 'text-rose-400'}`}>
                      Q{i + 1} · {isOk ? 'Correct' : 'Incorrect'} ({q.d} Obj {q.obj})
                    </span>
                  </div>
                  <p className="text-slate-100 font-medium">{q.q}</p>
                  <p className="text-slate-400">
                    Your answer:{' '}
                    <span className="text-slate-200">
                      {userAns !== undefined ? q.opts[userAns] : 'Unanswered'}
                    </span>{' '}
                    · Correct: <span className="text-emerald-300 font-semibold">{q.opts[q.ans]}</span>
                  </p>
                  <p className="text-slate-300 bg-slate-900 p-2 rounded-lg border border-slate-800">
                    {q.exp}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (exam) {
    const q = exam.questions[exam.current];
    const mins = String(Math.floor(exam.secondsLeft / 60)).padStart(2, '0');
    const secs = String(exam.secondsLeft % 60).padStart(2, '0');

    return (
      <section className="space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-white">
              Question {exam.current + 1} / {exam.questions.length}
            </span>
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-800 text-cyan-300">
              {q.d} · Obj {q.obj}
              {q.v8 ? ' · V8' : ''}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setExam((prev) =>
                  prev
                    ? {
                        ...prev,
                        flags: { ...prev.flags, [prev.current]: !prev.flags[prev.current] },
                      }
                    : null
                )
              }
              className={`px-2.5 py-1 rounded-lg bg-slate-800 text-xs border flex items-center gap-1 ${
                exam.flags[exam.current]
                  ? 'text-amber-300 border-amber-500/50'
                  : 'text-slate-300 border-slate-700 hover:text-amber-300'
              }`}
            >
              <Flag className="w-3.5 h-3.5" aria-hidden="true" /> Flag
            </button>
            <div className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono font-bold text-emerald-400">
              {mins}:{secs}
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
            >
              Submit Exam
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-9 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <p className="text-sm sm:text-base font-medium text-white leading-relaxed">{q.q}</p>
            <div className="space-y-2.5">
              {q.opts.map((opt, idx) => {
                const selected = exam.answers[exam.current] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setExam((prev) =>
                        prev
                          ? { ...prev, answers: { ...prev.answers, [prev.current]: idx } }
                          : null
                      )
                    }
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ${
                      selected
                        ? 'bg-cyan-500/15 border-cyan-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className={`font-bold ${selected ? 'text-cyan-300' : 'text-slate-500'}`}>
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <button
                type="button"
                disabled={exam.current === 0}
                onClick={() =>
                  setExam((prev) => (prev ? { ...prev, current: Math.max(0, prev.current - 1) } : null))
                }
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-white"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={exam.current === exam.questions.length - 1}
                onClick={() =>
                  setExam((prev) =>
                    prev
                      ? { ...prev, current: Math.min(prev.questions.length - 1, prev.current + 1) }
                      : null
                  )
                }
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 text-xs font-bold"
              >
                Next Question
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <div className="text-xs font-bold text-slate-300 mb-2.5">Question Navigator</div>
            <div className="grid grid-cols-5 gap-1.5">
              {exam.questions.map((_, i) => {
                const isCurr = i === exam.current;
                const isAns = exam.answers[i] !== undefined;
                const isFlag = exam.flags[i];
                let cls = 'bg-slate-950 text-slate-400 border-slate-800';
                if (isAns) cls = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
                if (isFlag) cls = 'bg-amber-500/20 text-amber-300 border-amber-500/50';
                if (isCurr) cls += ' ring-2 ring-cyan-400';
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setExam((prev) => (prev ? { ...prev, current: i } : null))}
                    className={`h-8 rounded-lg border text-xs font-semibold ${cls}`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-3xl mx-auto space-y-5">
        <div>
          <h2 className="text-xl font-bold text-white">SY0-801 Practice Exam Simulator</h2>
          <p className="text-xs text-slate-400 mt-1">
            Weighted to the V8 blueprint with CompTIA 100–900 scaled scoring (750 passing
            threshold).
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => startExam('sprint')}
            className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/60 text-left transition"
          >
            <div className="text-xs font-semibold text-emerald-400">Quick Sprint</div>
            <div className="text-lg font-bold text-white mt-1">15 Questions</div>
            <div className="text-xs text-slate-400 mt-1">15 min · Balanced across all 5 domains</div>
          </button>
          <button
            type="button"
            onClick={() => startExam('full')}
            className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 hover:border-emerald-400 text-left transition"
          >
            <div className="text-xs font-semibold text-cyan-400">Full Mock Exam</div>
            <div className="text-lg font-bold text-white mt-1">45 Questions</div>
            <div className="text-xs text-slate-400 mt-1">45 min · Weighted V8 simulation</div>
          </button>
          <button
            type="button"
            onClick={() => startExam('ai')}
            className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/60 text-left transition"
          >
            <div className="text-xs font-semibold text-indigo-400">V8 New Topics Drill</div>
            <div className="text-lg font-bold text-white mt-1">12 Questions</div>
            <div className="text-xs text-slate-400 mt-1">15 min · AI (2.6/4.6), Passkeys, Quishing</div>
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
          <span className="text-xs text-slate-400">Or drill a single domain:</span>
          {(['D1', 'D2', 'D3', 'D4', 'D5'] as const).map((d) => {
            const weights = { D1: '16%', D2: '24%', D3: '19%', D4: '27%', D5: '14%' };
            return (
              <button
                key={d}
                type="button"
                onClick={() => startExam(d)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
              >
                {d} ({weights[d]})
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
