import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

function compare(a, b, isMin) {
  return isMin ? a < b : a > b;
}

function siftUp(arr, idx, isMin) {
  const heap = [...arr];
  let i = idx;
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2);
    if (compare(heap[i], heap[parent], isMin)) {
      [heap[i], heap[parent]] = [heap[parent], heap[i]];
      i = parent;
    } else break;
  }
  return heap;
}

function siftDown(arr, idx, isMin) {
  const heap = [...arr];
  let i = idx;
  const n = heap.length;
  while (true) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    let best = i;
    if (left < n && compare(heap[left], heap[best], isMin)) best = left;
    if (right < n && compare(heap[right], heap[best], isMin)) best = right;
    if (best !== i) {
      [heap[i], heap[best]] = [heap[best], heap[i]];
      i = best;
    } else break;
  }
  return heap;
}

function buildHeap(arr, isMin) {
  let heap = [...arr];
  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
    heap = siftDown(heap, i, isMin);
  }
  return heap;
}

const DEFAULT_SAMPLE = [30, 10, 40, 20, 50, 15];

export default function BinaryHeapLab() {
  const [mode, setMode] = useState('min');
  const [heap, setHeap] = useState(() => buildHeap(DEFAULT_SAMPLE, true));
  const [inputVal, setInputVal] = useState('5');
  const [status, setStatus] = useState('Initialized Min-Heap via O(n) build-heap.');

  const isMin = mode === 'min';

  const switchMode = (newMode) => {
    setMode(newMode);
    setHeap((prev) => buildHeap(prev, newMode === 'min'));
    setStatus(`Rebuilt as ${newMode === 'min' ? 'Min-Heap' : 'Max-Heap'}.`);
  };

  const handleInsert = (e) => {
    e.preventDefault();
    const num = Number(inputVal);
    if (!Number.isFinite(num) || heap.length >= 11) {
      setStatus(!Number.isFinite(num) ? 'Enter a valid number.' : 'Max 11 nodes shown.');
      return;
    }
    const next = siftUp([...heap, num], heap.length, isMin);
    setHeap(next);
    setInputVal(String(num + 7));
    setStatus(`Inserted ${num} and restored ${isMin ? 'Min' : 'Max'}-Heap via sift-up.`);
  };

  const handleExtract = () => {
    if (heap.length === 0) {
      setStatus('Heap is empty.');
      return;
    }
    const root = heap[0];
    if (heap.length === 1) {
      setHeap([]);
    } else {
      const next = siftDown([heap[heap.length - 1], ...heap.slice(1, -1)], 0, isMin);
      setHeap(next);
    }
    setStatus(`Extracted ${isMin ? 'min' : 'max'} value ${root} and heapified root.`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {['min', 'max'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                mode === m
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
              }`}
            >
              {m === 'min' ? 'Min-Heap' : 'Max-Heap'}
            </button>
          ))}
        </div>

        <form onSubmit={handleInsert} className="flex flex-wrap items-center gap-2">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            aria-label="Key to insert"
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
          />
          <button type="submit" className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700">
            Insert
          </button>
          <button type="button" onClick={handleExtract} className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100">
            Extract {isMin ? 'Min' : 'Max'}
          </button>
          <button
            type="button"
            onClick={() => {
              setHeap(buildHeap(DEFAULT_SAMPLE, isMin));
              setStatus('Reset heap to sample values.');
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="mb-3 text-xs font-semibold text-slate-600">
          0-Based Array Representation
        </p>
        <div className="flex min-w-max gap-2">
          {heap.map((val, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-sm font-bold ${
                  idx === 0
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-300 bg-white text-slate-900'
                }`}
              >
                {val}
              </div>
              <span className="mt-1 font-mono text-[10px] text-slate-500">[{idx}]</span>
            </div>
          ))}
          {heap.length === 0 && (
            <span className="text-sm text-slate-500">Heap is empty.</span>
          )}
        </div>
      </div>

      <p aria-live="polite" className="text-xs font-medium text-slate-600">
        {status}
      </p>
    </div>
  );
}
