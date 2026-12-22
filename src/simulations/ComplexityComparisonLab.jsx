import { useState } from 'react';

const CLASSES = [
  { id: 'const', label: 'O(1)', fn: () => 1, color: 'bg-emerald-500' },
  { id: 'logn', label: 'O(log₂ n)', fn: (n) => Math.max(1, Math.log2(n)), color: 'bg-sky-500' },
  { id: 'n', label: 'O(n)', fn: (n) => n, color: 'bg-indigo-500' },
  { id: 'nlogn', label: 'O(n log₂ n)', fn: (n) => n * Math.max(1, Math.log2(n)), color: 'bg-violet-500' },
  { id: 'n2', label: 'O(n²)', fn: (n) => n * n, color: 'bg-amber-500' },
  { id: '2n', label: 'O(2ⁿ)', fn: (n) => 2 ** n, color: 'bg-rose-500' },
];

export default function ComplexityComparisonLab() {
  const [n, setN] = useState(10);

  const values = CLASSES.map((c) => ({ ...c, ops: Math.round(c.fn(n)) }));
  const maxLog = Math.max(...values.map((v) => Math.log10(v.ops + 1)), 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
        <label htmlFor="complexity-n" className="text-sm font-semibold text-slate-900">
          Input Size (n) = <span className="font-mono text-indigo-700">{n}</span>
        </label>
        <input
          id="complexity-n"
          type="range"
          min="2"
          max="24"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="w-full max-w-xs accent-indigo-600"
        />
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        {values.map((item) => {
          const widthPct = Math.max(4, (Math.log10(item.ops + 1) / maxLog) * 100);
          return (
            <div key={item.id} className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="font-mono text-slate-900">{item.label}</span>
                <span className="font-mono text-slate-600">
                  {item.ops.toLocaleString()} ops
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${item.color}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
        <p className="pt-2 text-[11px] text-slate-500">
          Bar lengths use a logarithmic visual scale so all six curves remain visible simultaneously; exact operation counts are shown on the right.
        </p>
      </div>
    </div>
  );
}
