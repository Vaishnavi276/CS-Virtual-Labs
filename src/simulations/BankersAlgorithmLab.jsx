import { useState } from 'react';

const MAX = [9, 4, 6];
const ALLOC = [6, 2, 3];
const NEED = MAX.map((m, i) => m - ALLOC[i]); // [3, 2, 3]

function runSafety(avail) {
  let work = avail;
  const finish = [false, false, false];
  const seq = [];
  for (let round = 0; round < 3; round++) {
    for (let i = 0; i < 3; i++) {
      if (!finish[i] && NEED[i] <= work) {
        work += ALLOC[i];
        finish[i] = true;
        seq.push(`P${i}`);
      }
    }
  }
  return { safe: seq.length === 3, seq, finalWork: work };
}

export default function BankersAlgorithmLab() {
  const [tab, setTab] = useState('banker');
  const [available, setAvailable] = useState(3);
  const [mutex, setMutex] = useState(1);
  const [holder, setHolder] = useState(null);

  const { safe, seq, finalWork } = runSafety(available);

  const tryEnter = (proc) => {
    if (mutex === 1) {
      setMutex(0);
      setHolder(proc);
    }
  };
  const leave = (proc) => {
    if (holder === proc) {
      setMutex(1);
      setHolder(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('banker')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${tab === 'banker' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
        >
          Banker’s Safety Check
        </button>
        <button
          type="button"
          onClick={() => setTab('semaphore')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${tab === 'semaphore' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
        >
          Mutex / Critical Section
        </button>
      </div>

      {tab === 'banker' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-xs font-semibold">
            <label htmlFor="banker-avail">
              Available Resource Instances = <span className="font-mono text-indigo-700">{available}</span>
            </label>
            <input
              id="banker-avail"
              type="range"
              min="0"
              max="6"
              value={available}
              onChange={(e) => setAvailable(Number(e.target.value))}
              className="w-44 accent-indigo-600"
            />
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-center font-mono text-xs">
              <thead className="bg-slate-50 font-sans text-slate-600">
                <tr>
                  <th className="px-3 py-2">Process</th>
                  <th className="px-3 py-2">Max</th>
                  <th className="px-3 py-2">Allocation</th>
                  <th className="px-3 py-2">Need (Max − Alloc)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[0, 1, 2].map((i) => (
                  <tr key={i}>
                    <td className="px-3 py-2 font-bold text-slate-900">P{i}</td>
                    <td className="px-3 py-2">{MAX[i]}</td>
                    <td className="px-3 py-2">{ALLOC[i]}</td>
                    <td className="px-3 py-2 font-bold text-indigo-700">{NEED[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={`rounded-xl border px-4 py-3 text-xs font-bold ${safe ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'}`}>
            {safe
              ? `SAFE STATE — Sequence: ⟨${seq.join(', ')}⟩ (Final Work = ${finalWork})`
              : `UNSAFE STATE — Deadlock risk! Insufficient Available (${available}) to satisfy any process Need (min Need = 2).`}
          </div>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono font-bold text-slate-900">
              Binary Semaphore mutex = {mutex}
            </span>
            <span className="rounded-full bg-indigo-100 px-3 py-1 font-bold text-indigo-800">
              Inside Critical Section: {holder || 'None'}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {['P1', 'P2'].map((p) => (
              <div key={p} className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
                <p className="font-bold text-slate-900">Process {p}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={mutex === 0}
                    onClick={() => tryEnter(p)}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
                  >
                    wait(mutex)
                  </button>
                  <button
                    type="button"
                    disabled={holder !== p}
                    onClick={() => leave(p)}
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-800 disabled:opacity-40"
                  >
                    signal(mutex)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
