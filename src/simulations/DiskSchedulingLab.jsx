import { useState } from 'react';

const REQUESTS = [98, 183, 37, 122, 14, 124, 65, 67];
const HEAD_START = 53;
const DISK_MAX = 199;

function computeDiskPath(algo) {
  const left = REQUESTS.filter((r) => r < HEAD_START).sort((a, b) => b - a);
  const right = REQUESTS.filter((r) => r >= HEAD_START).sort((a, b) => a - b);

  let order = [HEAD_START];
  if (algo === 'fcfs') {
    order = [HEAD_START, ...REQUESTS];
  } else if (algo === 'sstf') {
    const rem = [...REQUESTS];
    let cur = HEAD_START;
    while (rem.length > 0) {
      let bestIdx = 0;
      for (let i = 1; i < rem.length; i++) {
        if (Math.abs(rem[i] - cur) < Math.abs(rem[bestIdx] - cur)) bestIdx = i;
      }
      cur = rem.splice(bestIdx, 1)[0];
      order.push(cur);
    }
  } else if (algo === 'scan') {
    order = [HEAD_START, ...right, DISK_MAX, ...left];
  } else if (algo === 'cscan') {
    order = [HEAD_START, ...right, DISK_MAX, 0, ...[...left].reverse()];
  } else if (algo === 'look') {
    order = [HEAD_START, ...right, ...left];
  } else {
    order = [HEAD_START, ...right, ...[...left].reverse()];
  }

  let seek = 0;
  for (let i = 1; i < order.length; i++) {
    seek += Math.abs(order[i] - order[i - 1]);
  }
  return { order, seek };
}

export default function DiskSchedulingLab() {
  const [algo, setAlgo] = useState('sstf');
  const { order, seek } = computeDiskPath(algo);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['fcfs', 'FCFS'],
          ['sstf', 'SSTF'],
          ['scan', 'SCAN'],
          ['cscan', 'C-SCAN'],
          ['look', 'LOOK'],
          ['clook', 'C-LOOK'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setAlgo(id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              algo === id ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <svg viewBox="0 0 560 190" className="mx-auto h-48 w-full max-w-2xl" role="img" aria-label="Disk head movement trajectory">
          <line x1="30" y1="22" x2="530" y2="22" stroke="#94a3b8" strokeWidth="1.5" />
          {[0, 50, 100, 150, 199].map((c) => {
            const x = 30 + (c / DISK_MAX) * 500;
            return (
              <text key={c} x={x} y="15" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">{c}</text>
            );
          })}
          {order.slice(1).map((cyl, idx) => {
            const x1 = 30 + (order[idx] / DISK_MAX) * 500;
            const y1 = 34 + (idx / Math.max(order.length - 1, 1)) * 138;
            const x2 = 30 + (cyl / DISK_MAX) * 500;
            const y2 = 34 + ((idx + 1) / Math.max(order.length - 1, 1)) * 138;
            return (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4f46e5" strokeWidth="2.4" />
            );
          })}
          {order.map((cyl, idx) => {
            const x = 30 + (cyl / DISK_MAX) * 500;
            const y = 34 + (idx / Math.max(order.length - 1, 1)) * 138;
            return (
              <g key={`${cyl}-${idx}`}>
                <circle cx={x} cy={y} r="4.5" fill={idx === 0 ? '#059669' : '#4f46e5'} />
                <text x={x + 6} y={y + 3} fontSize="8.5" fontWeight="700" fill="#0f172a">{cyl}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-1 text-xs">
        <p className="font-mono font-bold text-indigo-700">
          Total Head Movement: {seek} cylinders
        </p>
        <p className="font-mono text-slate-600">
          Sequence: {order.join(' → ')}
        </p>
      </div>
    </div>
  );
}
