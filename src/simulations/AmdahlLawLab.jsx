import { useState } from 'react';

export default function AmdahlLawLab() {
  const [parallelPct, setParallelPct] = useState(80);
  const [cores, setCores] = useState(8);

  const p = parallelPct / 100;
  const serial = 1 - p;
  const speedup = 1 / (serial + p / cores);
  const maxCeiling = serial > 0 ? 1 / serial : Infinity;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
        <label className="space-y-2 text-xs font-semibold text-slate-800">
          <div className="flex justify-between">
            <span>Parallelizable Fraction (P)</span>
            <span className="font-mono text-indigo-700">{parallelPct}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="95"
            step="5"
            value={parallelPct}
            onChange={(e) => setParallelPct(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </label>
        <label className="space-y-2 text-xs font-semibold text-slate-800">
          <div className="flex justify-between">
            <span>Processor Cores (N)</span>
            <span className="font-mono text-indigo-700">{cores}</span>
          </div>
          <input
            type="range"
            min="1"
            max="64"
            value={cores}
            onChange={(e) => setCores(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Serial Portion (1 − P)</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900">{100 - parallelPct}%</p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
          <p className="text-xs text-indigo-700">Speedup S({cores})</p>
          <p className="mt-1 font-mono text-xl font-bold text-indigo-900">{speedup.toFixed(2)}×</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
          <p className="text-xs text-emerald-700">Max Ceiling (N → ∞)</p>
          <p className="mt-1 font-mono text-xl font-bold text-emerald-900">{maxCeiling.toFixed(2)}×</p>
        </div>
      </div>

      <p className="font-mono text-xs text-slate-600">
        Formula: S(N) = 1 / ((1 − {p.toFixed(2)}) + {p.toFixed(2)} / {cores}) = {speedup.toFixed(2)}×
      </p>
    </div>
  );
}
