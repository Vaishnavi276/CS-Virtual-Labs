import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const POS = {
  A: { x: 80, y: 95 },
  B: { x: 200, y: 40 },
  C: { x: 200, y: 150 },
  D: { x: 330, y: 40 },
  E: { x: 330, y: 150 },
  F: { x: 440, y: 95 },
};

const ADJ = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'E'],
  D: ['B', 'F'],
  E: ['B', 'C', 'F'],
  F: ['D', 'E'],
};

const EDGES = [
  ['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'E'], ['D', 'F'], ['E', 'F'],
];

function computeOrder(mode, start) {
  const visited = [];
  const seen = new Set();
  if (mode === 'bfs') {
    const queue = [start];
    seen.add(start);
    while (queue.length > 0) {
      const u = queue.shift();
      visited.push(u);
      for (const v of ADJ[u]) {
        if (!seen.has(v)) {
          seen.add(v);
          queue.push(v);
        }
      }
    }
  } else {
    const dfs = (u) => {
      seen.add(u);
      visited.push(u);
      for (const v of ADJ[u]) {
        if (!seen.has(v)) dfs(v);
      }
    };
    dfs(start);
  }
  return visited;
}

export default function GraphTraversalLab() {
  const [mode, setMode] = useState('bfs');
  const [start, setStart] = useState('A');
  const [step, setStep] = useState(1);

  const fullOrder = computeOrder(mode, start);
  const visited = fullOrder.slice(0, step);
  const active = visited[visited.length - 1] || null;

  const reset = (nextMode = mode, nextStart = start) => {
    setMode(nextMode);
    setStart(nextStart);
    setStep(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {['bfs', 'dfs'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => reset(m, start)}
              className={`rounded-lg border px-4 py-1.5 text-xs font-semibold uppercase transition-colors ${
                mode === m
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
              }`}
            >
              {m === 'bfs' ? 'BFS (Queue)' : 'DFS (Stack)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span>Start node:</span>
          {Object.keys(POS).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => reset(mode, n)}
              className={`h-7 w-7 rounded-md border font-bold ${
                start === n
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <svg viewBox="0 0 520 190" className="mx-auto h-48 w-full max-w-lg" role="img" aria-label="Interactive BFS and DFS graph traversal">
          {EDGES.map(([u, v]) => (
            <line
              key={`${u}-${v}`}
              x1={POS[u].x}
              y1={POS[u].y}
              x2={POS[v].x}
              y2={POS[v].y}
              stroke="#94a3b8"
              strokeWidth="2.4"
            />
          ))}
          {Object.entries(POS).map(([node, { x, y }]) => {
            const isActive = node === active;
            const isVisited = visited.includes(node);
            return (
              <g key={node}>
                <circle
                  cx={x}
                  cy={y}
                  r="19"
                  fill={isActive ? '#4f46e5' : isVisited ? '#ecfdf5' : '#ffffff'}
                  stroke={isActive ? '#312e81' : isVisited ? '#059669' : '#0f172a'}
                  strokeWidth="2.4"
                />
                <text
                  x={x}
                  y={y + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={isActive ? '#ffffff' : '#0f172a'}
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step >= fullOrder.length}
            onClick={() => setStep((s) => Math.min(s + 1, fullOrder.length))}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            {step < fullOrder.length ? 'Next Step' : 'Complete'}
          </button>
          <button
            type="button"
            onClick={() => setStep(fullOrder.length)}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Show Full
          </button>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <p className="font-mono text-xs font-bold text-slate-800">
          Order: {visited.join(' → ')}
        </p>
      </div>
    </div>
  );
}
