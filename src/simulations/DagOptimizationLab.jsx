import { useState } from 'react';

const STAGES = [
  {
    id: 'raw',
    label: '1. Unoptimized Block',
    note: 'Original Three-Address Code with redundant subexpression, constant math, and dead variable.',
    lines: ['t1 = 2 * 3', 't2 = a + b', 't3 = a + b', 't4 = t2 + t3', 'dead = t1 * 5', 'return t4'],
  },
  {
    id: 'fold',
    label: '2. Constant Folding',
    note: 'Evaluate 2 * 3 = 6 and propagate into dead = 6 * 5 = 30 at compile time.',
    lines: ['t1 = 6', 't2 = a + b', 't3 = a + b', 't4 = t2 + t3', 'dead = 30', 'return t4'],
  },
  {
    id: 'cse',
    label: '3. DAG CSE',
    note: 'Common subexpression (a + b) shares one DAG node; t3 reuses t2 directly.',
    lines: ['t1 = 6', 't2 = a + b', 't4 = t2 + t2', 'dead = 30', 'return t4'],
  },
  {
    id: 'dce',
    label: '4. Dead Code Elim.',
    note: 'Variables t1 and dead are never read before exit — safely eliminated!',
    lines: ['t2 = a + b', 't4 = t2 + t2', 'return t4'],
  },
];

export default function DagOptimizationLab() {
  const [idx, setIdx] = useState(0);
  const s = STAGES[idx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {STAGES.map((st, i) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              idx === i ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 font-mono text-xs text-slate-100">
        {s.lines.map((line, i) => (
          <div key={i} className="py-1">
            <span className="mr-4 select-none text-slate-500">{i + 1}</span>
            <span>{line}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="font-medium text-slate-700">{s.note}</p>
        <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
          Instructions: {s.lines.length} (down from 6)
        </span>
      </div>
    </div>
  );
}
