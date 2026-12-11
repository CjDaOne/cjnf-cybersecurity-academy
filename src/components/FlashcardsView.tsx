import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FLASHCARDS } from '../data/flashcards';
import type { Flashcard } from '../types/academy';
import { shuffleArray } from '../utils/exam';

interface FlashcardsViewProps {
  knownCards: Record<string, boolean>;
  onMarkCard: (term: string, known: boolean) => void;
  onToast: (msg: string) => void;
}

export function FlashcardsView({ knownCards, onMarkCard, onToast }: FlashcardsViewProps) {
  const [filter, setFilter] = useState('all');
  const [deck, setDeck] = useState<Flashcard[]>(() => [...FLASHCARDS]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[index] ?? deck[0];
  const knownTotal = Object.values(knownCards).filter(Boolean).length;

  const handleFilterChange = (val: string) => {
    setFilter(val);
    if (val === 'all') setDeck([...FLASHCARDS]);
    else if (val === 'v8') setDeck(FLASHCARDS.filter((c) => c.v8));
    else setDeck(FLASHCARDS.filter((c) => c.domain === val));
    setIndex(0);
    setFlipped(false);
  };

  const nextCard = useCallback(() => {
    setIndex((i) => (i + 1) % deck.length);
    setFlipped(false);
  }, [deck.length]);

  const prevCard = useCallback(() => {
    setIndex((i) => (i - 1 + deck.length) % deck.length);
    setFlipped(false);
  }, [deck.length]);

  const handleShuffle = () => {
    setDeck((prev) => shuffleArray(prev));
    setIndex(0);
    setFlipped(false);
    onToast('Deck shuffled');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        nextCard();
      } else if (e.code === 'ArrowLeft') {
        prevCard();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextCard, prevCard]);

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">SY0-801 Flashcards &amp; New Acronyms</h2>
          <p className="text-xs text-slate-400">
            Click card or press{' '}
            <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700">Space</kbd>{' '}
            to flip · Use{' '}
            <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700">←</kbd>{' '}
            <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700">→</kbd> to
            navigate
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="fc-filter" className="sr-only">
            Filter flashcards by domain
          </label>
          <select
            id="fc-filter"
            value={filter}
            onChange={(e) => handleFilterChange(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Cards (32)</option>
            <option value="v8">New in SY0-801 (V8)</option>
            <option value="D1">Domain 1: General Concepts</option>
            <option value="D2">Domain 2: Threats &amp; AI</option>
            <option value="D3">Domain 3: Architecture</option>
            <option value="D4">Domain 4: Security Ops</option>
            <option value="D5">Domain 5: GRC &amp; Oversight</option>
          </select>
          <button
            type="button"
            onClick={handleShuffle}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 flex items-center gap-1.5"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" /> Shuffle
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Card {index + 1} of {deck.length}
          </span>
          <span className="text-emerald-400 font-medium">
            {knownTotal} / {FLASHCARDS.length} marked known
          </span>
        </div>

        <div
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={`Flashcard: ${card.term}. Press Space or Enter to flip.`}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          className="perspective-1000 cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-2xl"
        >
          <div className={`card-flip relative w-full h-64 sm:h-72 transform-style-3d ${flipped ? 'flipped' : ''}`}>
            <div className="backface-hidden absolute inset-0 bg-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {card.v8 ? `${card.domain} · New in V8` : card.domain}
                </span>
                <span className="text-[11px] text-slate-500">Click to reveal answer</span>
              </div>
              <div className="text-center px-2">
                <div className="text-xl sm:text-2xl font-bold text-white">{card.term}</div>
              </div>
              <div className="text-center text-xs text-slate-500">Term / Concept</div>
            </div>

            <div className="backface-hidden rotate-y-180 absolute inset-0 bg-gradient-to-br from-slate-900 to-emerald-950/40 border border-emerald-500/40 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-emerald-400">
                  Definition &amp; Exam Context
                </span>
                <span className="text-[11px] text-slate-400">Click to flip back</span>
              </div>
              <div className="text-center px-2 overflow-y-auto">
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{card.def}</p>
              </div>
              <div className="text-center text-xs text-emerald-300/90">{card.tip}</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={prevCard}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 flex items-center gap-1.5"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Prev
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                onMarkCard(card.term, false);
                nextCard();
              }}
              className="px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-semibold"
            >
              Review Again
            </button>
            <button
              type="button"
              onClick={() => {
                onMarkCard(card.term, true);
                nextCard();
              }}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-semibold"
            >
              Know It
            </button>
          </div>
          <button
            type="button"
            onClick={nextCard}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 flex items-center gap-1.5"
          >
            Next <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
