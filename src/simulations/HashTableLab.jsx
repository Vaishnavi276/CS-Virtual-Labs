import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const TABLE_SIZE = 7;

export default function HashTableLab() {
  const [strategy, setStrategy] = useState('linear');
  const [linearTable, setLinearTable] = useState(() => {
    const arr = Array(TABLE_SIZE).fill(null);
    arr[0] = 14;
    arr[1] = 21;
    arr[3] = 10;
    return arr;
  });
  const [chainTable, setChainTable] = useState(() => {
    const arr = Array.from({ length: TABLE_SIZE }, () => []);
    arr[0] = [14, 21];
    arr[3] = [10];
    return arr;
  });
  const [keyInput, setKeyInput] = useState('28');
  const [status, setStatus] = useState('Hash function: h(k) = k mod 7. Try inserting 28 to observe collision handling.');

  const insertKey = (e) => {
    e.preventDefault();
    const k = Number(keyInput);
    if (!Number.isInteger(k) || k < 0) {
      setStatus('Enter a non-negative integer key.');
      return;
    }
    const base = k % TABLE_SIZE;

    if (strategy === 'chaining') {
      if (chainTable[base].includes(k)) {
        setStatus(`Key ${k} is already in bucket ${base}.`);
        return;
      }
      setChainTable((prev) =>
        prev.map((bucket, idx) => (idx === base ? [...bucket, k] : bucket))
      );
      setStatus(`Inserted ${k} into chain at bucket ${base} (${k} mod 7 = ${base}).`);
    } else {
      for (let i = 0; i < TABLE_SIZE; i++) {
        const idx = (base + i) % TABLE_SIZE;
        if (linearTable[idx] === k) {
          setStatus(`Key ${k} already exists at slot ${idx}.`);
          return;
        }
        if (linearTable[idx] === null || linearTable[idx] === 'DEL') {
          setLinearTable((prev) => prev.map((v, p) => (p === idx ? k : v)));
          setStatus(
            i === 0
              ? `Inserted ${k} directly at slot ${idx} (no collision).`
              : `Collision at ${base}! Linear probed ${i} step(s) → placed ${k} at slot ${idx}.`
          );
          return;
        }
      }
      setStatus('Table is full (α = 1.0). Delete a key or reset.');
    }
  };

  const resetAll = () => {
    const lin = Array(TABLE_SIZE).fill(null);
    lin[0] = 14;
    lin[1] = 21;
    lin[3] = 10;
    setLinearTable(lin);

    const ch = Array.from({ length: TABLE_SIZE }, () => []);
    ch[0] = [14, 21];
    ch[3] = [10];
    setChainTable(ch);
    setKeyInput('28');
    setStatus('Reset hash tables to keys {14, 21, 10}.');
  };

  const itemCount =
    strategy === 'chaining'
      ? chainTable.reduce((sum, b) => sum + b.length, 0)
      : linearTable.filter((v) => typeof v === 'number').length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {[
            ['linear', 'Linear Probing'],
            ['chaining', 'Separate Chaining'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setStrategy(id);
                setStatus(`Switched to ${label} (h(k) = k mod 7).`);
              }}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                strategy === id
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={insertKey} className="flex flex-wrap items-center gap-2">
          <input
            type="number"
            min="0"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            aria-label="Key to insert"
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
          />
          <button type="submit" className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700">
            Insert Key
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="space-y-2">
          {Array.from({ length: TABLE_SIZE }, (_, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white">
                {idx}
              </span>
              {strategy === 'chaining' ? (
                <div className="flex flex-wrap items-center gap-2">
                  {chainTable[idx].length === 0 ? (
                    <span className="font-mono text-xs text-slate-400">NULL</span>
                  ) : (
                    chainTable[idx].map((k) => (
                      <span
                        key={k}
                        className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-mono text-xs font-bold text-indigo-800"
                      >
                        {k}
                      </span>
                    ))
                  )}
                </div>
              ) : (
                <div className="flex h-9 min-w-[80px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs font-bold text-slate-800">
                  {linearTable[idx] === null ? (
                    <span className="text-slate-400">empty</span>
                  ) : (
                    linearTable[idx]
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="text-xs font-medium text-slate-600">
        {status} · Load factor α = {(itemCount / TABLE_SIZE).toFixed(2)} ({itemCount}/{TABLE_SIZE})
      </p>
    </div>
  );
}
