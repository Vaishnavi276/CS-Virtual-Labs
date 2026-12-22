import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const INITIAL = [38, 12, 29, 7, 45, 19];

function generateSteps(algo, source) {
  const arr = [...source];
  const steps = [{ arr: [...arr], active: [], sorted: [], note: `Initial array: [${arr.join(', ')}]` }];
  const n = arr.length;

  if (algo === 'bubble') {
    const sorted = [];
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          steps.push({ arr: [...arr], active: [j, j + 1], sorted: [...sorted], note: `Swapped ${arr[j + 1]} and ${arr[j]} at indices ${j}, ${j + 1}.` });
        } else {
          steps.push({ arr: [...arr], active: [j, j + 1], sorted: [...sorted], note: `Compared ${arr[j]} ≤ ${arr[j + 1]} — no swap.` });
        }
      }
      sorted.push(n - 1 - i);
    }
    steps.push({ arr: [...arr], active: [], sorted: arr.map((_, i) => i), note: 'Array fully sorted (Bubble Sort).' });
  } else if (algo === 'selection') {
    const sorted = [];
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        steps.push({ arr: [...arr], active: [i, minIdx], sorted: [...sorted], note: `Placed pass minimum ${arr[i]} at index ${i} (swapped with ${arr[minIdx]}).` });
      } else {
        steps.push({ arr: [...arr], active: [i], sorted: [...sorted], note: `${arr[i]} is already the minimum at index ${i}.` });
      }
      sorted.push(i);
    }
    steps.push({ arr: [...arr], active: [], sorted: arr.map((_, i) => i), note: 'Array fully sorted (Selection Sort).' });
  } else {
    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = key;
      steps.push({
        arr: [...arr],
        active: [j + 1],
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        note: `Inserted key ${key} into sorted prefix at index ${j + 1}.`,
      });
    }
    steps.push({ arr: [...arr], active: [], sorted: arr.map((_, i) => i), note: 'Array fully sorted (Insertion Sort).' });
  }
  return steps;
}

export default function SortingVisualizerLab() {
  const [algo, setAlgo] = useState('bubble');
  const [stepIdx, setStepIdx] = useState(0);

  const steps = generateSteps(algo, INITIAL);
  const current = steps[Math.min(stepIdx, steps.length - 1)];
  const maxVal = Math.max(...INITIAL);

  const switchAlgo = (next) => {
    setAlgo(next);
    setStepIdx(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['bubble', 'Bubble Sort'],
          ['selection', 'Selection Sort'],
          ['insertion', 'Insertion Sort'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => switchAlgo(id)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              algo === id
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex h-48 items-end justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-6 pb-4 pt-8">
        {current.arr.map((val, idx) => {
          const isActive = current.active.includes(idx);
          const isSorted = current.sorted.includes(idx);
          const heightPct = Math.round((val / maxVal) * 100);
          return (
            <div key={idx} className="flex h-full flex-1 max-w-[56px] flex-col items-center justify-end gap-1">
              <span className="font-mono text-xs font-bold text-slate-700">{val}</span>
              <div
                className={`w-full rounded-t-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600'
                    : isSorted
                      ? 'bg-emerald-500'
                      : 'bg-slate-300'
                }`}
                style={{ height: `${Math.max(12, heightPct)}%` }}
              />
              <span className="font-mono text-[10px] text-slate-400">[{idx}]</span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Prev
          </button>
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            Next Step
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(steps.length - 1)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Sort All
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
          Step {stepIdx + 1} / {steps.length}
        </span>
      </div>

      <p aria-live="polite" className="text-xs font-medium text-slate-700">
        {current.note}
      </p>
    </div>
  );
}
