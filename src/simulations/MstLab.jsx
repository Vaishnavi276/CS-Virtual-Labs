import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const NODES = {
  A: { x: 90, y: 95 },
  B: { x: 220, y: 38 },
  C: { x: 220, y: 152 },
  D: { x: 350, y: 95 },
};

const EDGES = [
  { id: 'A-B', u: 'A', v: 'B', w: 1, lx: 145, ly: 55 },
  { id: 'B-C', u: 'B', v: 'C', w: 2, lx: 220, ly: 95 },
  { id: 'C-D', u: 'C', v: 'D', w: 3, lx: 295, ly: 135 },
  { id: 'A-C', u: 'A', v: 'C', w: 4, lx: 145, ly: 135 },
  { id: 'B-D', u: 'B', v: 'D', w: 6, lx: 295, ly: 55 },
];

const TRACE = {
  kruskal: [
    { chosen: [], note: 'Sort edges ascending: (A,B:1), (B,C:2), (C,D:3), (A,C:4), (B,D:6).' },
    { chosen: ['A-B'], note: 'Add (A,B:1) — unions {A} and {B}. Weight = 1.' },
    { chosen: ['A-B', 'B-C'], note: 'Add (B,C:2) — unions {A,B} and {C}. Weight = 3.' },
    { chosen: ['A-B', 'B-C', 'C-D'], note: 'Add (C,D:3) — all 4 vertices connected (V − 1 = 3 edges). Total MST weight = 6.' },
  ],
  prim: [
    { chosen: [], note: 'Start Prim’s at root vertex A. Tree = {A}.' },
    { chosen: ['A-B'], note: 'Cheapest frontier edge from {A} is (A,B:1). Tree = {A, B}. Weight = 1.' },
    { chosen: ['A-B', 'B-C'], note: 'Cheapest edge leaving {A, B} is (B,C:2). Tree = {A, B, C}. Weight = 3.' },
    { chosen: ['A-B', 'B-C', 'C-D'], note: 'Cheapest edge leaving {A, B, C} is (C,D:3). Total MST weight = 6.' },
  ],
};

export default function MstLab() {
  const [algo, setAlgo] = useState('kruskal');
  const [stepIdx, setStepIdx] = useState(0);

  const steps = TRACE[algo];
  const current = steps[Math.min(stepIdx, steps.length - 1)];
  const totalWeight = EDGES.filter((e) => current.chosen.includes(e.id)).reduce((s, e) => s + e.w, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          ['kruskal', 'Kruskal’s Algorithm'],
          ['prim', 'Prim’s Algorithm'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setAlgo(id);
              setStepIdx(0);
            }}
            className={`rounded-lg border px-4 py-1.5 text-xs font-semibold transition-colors ${
              algo === id
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <svg viewBox="0 0 440 190" className="mx-auto h-48 w-full max-w-md" role="img" aria-label="Minimum Spanning Tree visualizer">
          {EDGES.map((e) => {
            const inMst = current.chosen.includes(e.id);
            return (
              <g key={e.id}>
                <line
                  x1={NODES[e.u].x}
                  y1={NODES[e.u].y}
                  x2={NODES[e.v].x}
                  y2={NODES[e.v].y}
                  stroke={inMst ? '#4f46e5' : '#cbd5e1'}
                  strokeWidth={inMst ? 4 : 2}
                />
                <rect x={e.lx - 10} y={e.ly - 10} width="20" height="18" rx="4" fill={inMst ? '#eef2ff' : '#ffffff'} stroke={inMst ? '#4f46e5' : '#cbd5e1'} />
                <text x={e.lx} y={e.ly + 3} textAnchor="middle" fontSize="11" fontWeight="700" fill={inMst ? '#312e81' : '#64748b'}>{e.w}</text>
              </g>
            );
          })}
          {Object.entries(NODES).map(([id, p]) => (
            <g key={id}>
              <circle cx={p.x} cy={p.y} r="19" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">{id}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            Next Safe Edge
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <p className="font-mono text-xs font-bold text-indigo-700">
          Selected MST Weight: {totalWeight} ({current.chosen.length}/3 edges)
        </p>
      </div>

      <p aria-live="polite" className="text-xs font-medium text-slate-700">{current.note}</p>
    </div>
  );
}
