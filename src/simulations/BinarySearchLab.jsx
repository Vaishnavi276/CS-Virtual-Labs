import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const SORTED = [4, 9, 15, 22, 31, 40, 52, 67, 79];

function buildSteps(target) {
  let low = 0;
  let high = SORTED.length - 1;
  const steps = [];
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    const val = SORTED[mid];
    if (val === target) {
      steps.push({ low, mid, high, found: true, note: `Found ${target} at index ${mid}!` });
      return steps;
    }
    if (val < target) {
      steps.push({ low, mid, high, found: false, note: `arr[${mid}] = ${val} < ${target} → discard left half, set low = ${mid + 1}.` });
      low = mid + 1;
    } else {
      steps.push({ low, mid, high, found: false, note: `arr[${mid}] = ${val} > ${target} → discard right half, set high = ${mid - 1}.` });
      high = mid - 1;
    }
  }
  steps.push({ low, mid: -1, high, found: false, note: `Target ${target} not found (low > high).` });
  return steps;
}

export default function BinarySearchLab() {
  const [target, setTarget] = useState(52);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = buildSteps(target);
  const cur = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
        <span>Target value:</span>
        {[9, 22, 52, 79, 35].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTarget(t);
              setStepIdx(0);
            }}
            className={`rounded-lg border px-3 py-1.5 font-mono font-bold transition-colors ${
              target === t
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex min-w-max justify-center gap-2">
          {SORTED.map((val, idx) => {
            const inRange = idx >= cur.low && idx <= cur.high;
            const isMid = idx === cur.mid;
            const tags = [];
            if (idx === cur.low) tags.push('L');
            if (idx === cur.mid) tags.push('M');
            if (idx === cur.high) tags.push('H');
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg border font-mono text-sm font-bold transition-all ${
                    isMid && cur.found
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : isMid
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : inRange
                          ? 'border-slate-300 bg-white text-slate-900'
                          : 'border-slate-200 bg-slate-100 text-slate-400 opacity-60'
                  }`}
                >
                  {val}
                </div>
                <span className="font-mono text-[10px] text-slate-500">[{idx}]</span>
                <span className="h-4 font-mono text-[10px] font-bold text-indigo-700">
                  {tags.join('/')}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            Next Comparison
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Comparisons: {stepIdx + 1} / {steps.length}
        </span>
      </div>

      <p aria-live="polite" className="text-xs font-semibold text-slate-700">
        {cur.note}
      </p>
    </div>
  );
}
