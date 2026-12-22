import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const NODES = {
  S: { x: 80, y: 95 },
  B: { x: 220, y: 145 },
  A: { x: 220, y: 45 },
  C: { x: 380, y: 95 },
};

const STEPS = [
  {
    settled: [],
    dist: { S: 0, A: '∞', B: '∞', C: '∞' },
    activeEdge: null,
    note: 'Initialize dist[S] = 0 and all other distances to ∞.',
  },
  {
    settled: ['S'],
    dist: { S: 0, A: 4, B: 2, C: '∞' },
    activeEdge: 'S-B',
    note: 'Settle S (0). Relax edges S→A (4) and S→B (2).',
  },
  {
    settled: ['S', 'B'],
    dist: { S: 0, A: 3, B: 2, C: 7 },
    activeEdge: 'B-A',
    note: 'Settle min unsettled B (2). Relax B→A (2+1=3 < 4!) and B→C (2+5=7).',
  },
  {
    settled: ['S', 'B', 'A'],
    dist: { S: 0, A: 3, B: 2, C: 5 },
    activeEdge: 'A-C',
    note: 'Settle min unsettled A (3). Relax A→C (3+2=5 < 7!).',
  },
  {
    settled: ['S', 'B', 'A', 'C'],
    dist: { S: 0, A: 3, B: 2, C: 5 },
    activeEdge: null,
    note: 'Settle C (5). Shortest paths finalized: {S:0, B:2, A:3, C:5}.',
  },
];

const EDGES = [
  { id: 'S-A', u: 'S', v: 'A', w: 4, lx: 140, ly: 58 },
  { id: 'S-B', u: 'S', v: 'B', w: 2, lx: 140, ly: 136 },
  { id: 'B-A', u: 'B', v: 'A', w: 1, lx: 204, ly: 98 },
  { id: 'B-C', u: 'B', v: 'C', w: 5, lx: 308, ly: 136 },
  { id: 'A-C', u: 'A', v: 'C', w: 2, lx: 308, ly: 58 },
];

export default function ShortestPathLab() {
  const [idx, setIdx] = useState(0);
  const step = STEPS[idx];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <svg viewBox="0 0 460 190" className="mx-auto h-48 w-full max-w-md" role="img" aria-label="Dijkstra shortest path trace">
          {EDGES.map((e) => {
            const hot = step.activeEdge === e.id;
            return (
              <g key={e.id}>
                <line
                  x1={NODES[e.u].x}
                  y1={NODES[e.u].y}
                  x2={NODES[e.v].x}
                  y2={NODES[e.v].y}
                  stroke={hot ? '#4f46e5' : '#94a3b8'}
                  strokeWidth={hot ? 3.5 : 2}
                />
                <rect x={e.lx - 10} y={e.ly - 10} width="20" height="18" rx="4" fill="#ffffff" stroke={hot ? '#4f46e5' : '#cbd5e1'} />
                <text x={e.lx} y={e.ly + 3} textAnchor="middle" fontSize="11" fontWeight="700" fill={hot ? '#4f46e5' : '#475569'}>{e.w}</text>
              </g>
            );
          })}
          {Object.entries(NODES).map(([id, p]) => {
            const isSettled = step.settled.includes(id);
            return (
              <g key={id}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="22"
                  fill={isSettled ? '#4f46e5' : '#ffffff'}
                  stroke={isSettled ? '#312e81' : '#0f172a'}
                  strokeWidth="2.4"
                />
                <text x={p.x} y={p.y - 2} textAnchor="middle" fontSize="12" fontWeight="700" fill={isSettled ? '#fff' : '#0f172a'}>{id}</text>
                <text x={p.x} y={p.y + 12} textAnchor="middle" fontSize="10" fontFamily="monospace" fill={isSettled ? '#e0e7ff' : '#475569'}>d={step.dist[id]}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={idx >= STEPS.length - 1}
            onClick={() => setIdx((s) => Math.min(STEPS.length - 1, s + 1))}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            Next Step
          </button>
          <button
            type="button"
            onClick={() => setIdx(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="text-xs font-medium text-slate-500">Step {idx + 1} / {STEPS.length}</span>
      </div>
      <p aria-live="polite" className="text-xs font-semibold text-slate-700">{step.note}</p>
    </div>
  );
}
