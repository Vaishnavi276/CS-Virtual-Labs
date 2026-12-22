import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const MAX_SIZE = 7;

export default function StackQueueLab() {
  const [mode, setMode] = useState('stack');
  const [items, setItems] = useState([10, 20, 30]);
  const [inputVal, setInputVal] = useState('40');
  const [message, setMessage] = useState('Ready. Push/enqueue or pop/dequeue values.');

  const handleInsert = (e) => {
    e.preventDefault();
    const num = Number(inputVal);
    if (!Number.isFinite(num)) {
      setMessage('Enter a valid number.');
      return;
    }
    if (items.length >= MAX_SIZE) {
      setMessage(`${mode === 'stack' ? 'Stack' : 'Queue'} overflow (max ${MAX_SIZE} items).`);
      return;
    }
    setItems((prev) => [...prev, num]);
    setInputVal(String(num + 10));
    setMessage(mode === 'stack' ? `Pushed ${num} onto top.` : `Enqueued ${num} at rear.`);
  };

  const handleRemove = () => {
    if (items.length === 0) {
      setMessage(`${mode === 'stack' ? 'Stack' : 'Queue'} underflow (empty).`);
      return;
    }
    if (mode === 'stack') {
      const removed = items[items.length - 1];
      setItems((prev) => prev.slice(0, -1));
      setMessage(`Popped ${removed} from top (LIFO).`);
    } else {
      const removed = items[0];
      setItems((prev) => prev.slice(1));
      setMessage(`Dequeued ${removed} from front (FIFO).`);
    }
  };

  const handleReset = () => {
    setItems([10, 20, 30]);
    setInputVal('40');
    setMessage('Reset to [10, 20, 30].');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {['stack', 'queue'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setMessage(`Switched to ${m === 'stack' ? 'Stack (LIFO)' : 'Queue (FIFO)'}.`);
              }}
              className={`rounded-lg border px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                mode === m
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
              }`}
            >
              {m === 'stack' ? 'Stack (LIFO)' : 'Queue (FIFO)'}
            </button>
          ))}
        </div>

        <form onSubmit={handleInsert} className="flex flex-wrap items-center gap-2">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            aria-label="Value to insert"
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono text-slate-900"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            {mode === 'stack' ? 'Push' : 'Enqueue'}
          </button>
          <button
            type="button"
            onClick={handleRemove}
            className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            {mode === 'stack' ? 'Pop' : 'Dequeue'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">Empty ({mode}).</p>
        ) : mode === 'stack' ? (
          <div className="mx-auto flex max-w-[180px] flex-col-reverse gap-2">
            {items.map((val, idx) => {
              const isTop = idx === items.length - 1;
              return (
                <div
                  key={`${val}-${idx}`}
                  className={`flex items-center justify-between rounded-lg border px-4 py-2 font-mono text-sm font-bold ${
                    isTop
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <span>{val}</span>
                  {isTop && <span className="text-[10px] font-semibold uppercase">Top</span>}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {items.map((val, idx) => {
              const isFront = idx === 0;
              const isRear = idx === items.length - 1;
              return (
                <div key={`${val}-${idx}`} className="flex flex-col items-center gap-1">
                  <div
                    className={`flex h-12 w-14 items-center justify-center rounded-lg border font-mono text-sm font-bold ${
                      isFront
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : isRear
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    {val}
                  </div>
                  <span className="text-[10px] font-semibold uppercase text-slate-500">
                    {isFront && isRear ? 'F / R' : isFront ? 'Front' : isRear ? 'Rear' : idx}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p aria-live="polite" className="text-xs font-medium text-slate-600">
        {message} · Size: {items.length}/{MAX_SIZE}
      </p>
    </div>
  );
}
