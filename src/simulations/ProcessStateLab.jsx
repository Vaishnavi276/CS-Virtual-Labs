import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const TRANSITIONS = {
  New: [{ label: 'Admit → Ready', next: 'Ready' }],
  Ready: [{ label: 'Dispatch → Running', next: 'Running' }],
  Running: [
    { label: 'Time Quantum / Preempt → Ready', next: 'Ready' },
    { label: 'I/O Wait → Waiting', next: 'Waiting' },
    { label: 'Exit → Terminated', next: 'Terminated' },
  ],
  Waiting: [{ label: 'I/O Complete → Ready', next: 'Ready' }],
  Terminated: [],
};

const ALL_STATES = ['New', 'Ready', 'Running', 'Waiting', 'Terminated'];

export default function ProcessStateLab() {
  const [state, setState] = useState('New');
  const [history, setHistory] = useState(['New']);

  const trigger = (next) => {
    setState(next);
    setHistory((prev) => [...prev, next]);
  };

  const reset = () => {
    setState('New');
    setHistory(['New']);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {ALL_STATES.map((s) => (
          <div
            key={s}
            className={`rounded-xl border px-3 py-3 text-center text-xs font-bold transition-all ${
              s === state
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            {s}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {TRANSITIONS[state].map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => trigger(t.next)}
            className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {t.label}
          </button>
        ))}
        {state === 'Terminated' && (
          <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
            Process exited cleanly (PCB awaiting parent wait()).
          </span>
        )}
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <p className="font-mono text-xs text-slate-600">
        History: {history.join(' → ')}
      </p>
    </div>
  );
}
