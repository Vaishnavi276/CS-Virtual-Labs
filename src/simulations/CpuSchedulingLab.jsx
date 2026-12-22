import { useState } from 'react';

const PROCESSES = [
  { id: 'P1', at: 0, bt: 8 },
  { id: 'P2', at: 0, bt: 4 },
  { id: 'P3', at: 0, bt: 2 },
];

function schedule(algo, quantum) {
  const gantt = [];
  const ct = {};
  if (algo === 'fcfs' || algo === 'sjf') {
    const ordered =
      algo === 'sjf' ? [...PROCESSES].sort((a, b) => a.bt - b.bt) : [...PROCESSES];
    let t = 0;
    for (const p of ordered) {
      gantt.push({ id: p.id, start: t, end: t + p.bt });
      t += p.bt;
      ct[p.id] = t;
    }
  } else {
    const queue = PROCESSES.map((p) => ({ ...p, rem: p.bt }));
    let t = 0;
    while (queue.length > 0) {
      const p = queue.shift();
      const slice = Math.min(quantum, p.rem);
      gantt.push({ id: p.id, start: t, end: t + slice });
      t += slice;
      p.rem -= slice;
      if (p.rem > 0) queue.push(p);
      else ct[p.id] = t;
    }
  }
  const rows = PROCESSES.map((p) => {
    const tat = ct[p.id] - p.at;
    const wt = tat - p.bt;
    return { ...p, ct: ct[p.id], tat, wt };
  });
  const avgTat = rows.reduce((s, r) => s + r.tat, 0) / rows.length;
  const avgWt = rows.reduce((s, r) => s + r.wt, 0) / rows.length;
  return { gantt, rows, avgTat, avgWt };
}

const COLORS = {
  P1: 'bg-indigo-600',
  P2: 'bg-emerald-600',
  P3: 'bg-amber-500',
};

export default function CpuSchedulingLab() {
  const [algo, setAlgo] = useState('fcfs');
  const [quantum, setQuantum] = useState(2);

  const { gantt, rows, avgTat, avgWt } = schedule(algo, quantum);
  const totalTime = gantt[gantt.length - 1]?.end || 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            ['fcfs', 'FCFS'],
            ['sjf', 'SJF (Non-Preemptive)'],
            ['rr', 'Round Robin'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setAlgo(id)}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${
                algo === id ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {algo === 'rr' && (
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            Time Quantum q:
            <select
              value={quantum}
              onChange={(e) => setQuantum(Number(e.target.value))}
              className="rounded border border-slate-300 bg-white px-2 py-1 font-mono"
            >
              {[1, 2, 3, 4].map((q) => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-bold text-slate-700">Gantt Chart</p>
        <div className="flex w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
          {gantt.map((seg, i) => {
            const w = ((seg.end - seg.start) / totalTime) * 100;
            return (
              <div
                key={i}
                style={{ width: `${w}%` }}
                className={`flex flex-col items-center justify-center border-r border-white py-2.5 text-[11px] font-bold text-white ${COLORS[seg.id]}`}
              >
                <span>{seg.id}</span>
                <span className="font-mono text-[9px] opacity-90">{seg.start}–{seg.end}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-center font-mono text-xs">
          <thead className="bg-slate-50 font-sans text-slate-600">
            <tr>
              <th className="px-3 py-2">Process</th>
              <th className="px-3 py-2">AT</th>
              <th className="px-3 py-2">BT</th>
              <th className="px-3 py-2">CT</th>
              <th className="px-3 py-2">TAT</th>
              <th className="px-3 py-2">WT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-3 py-2 font-bold text-slate-900">{r.id}</td>
                <td className="px-3 py-2">{r.at}</td>
                <td className="px-3 py-2">{r.bt}</td>
                <td className="px-3 py-2 font-bold text-indigo-700">{r.ct}</td>
                <td className="px-3 py-2">{r.tat}</td>
                <td className="px-3 py-2">{r.wt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-xs font-bold text-slate-800">
        Avg Turnaround Time = {avgTat.toFixed(2)} · Avg Waiting Time = {avgWt.toFixed(2)}
      </p>
    </div>
  );
}
