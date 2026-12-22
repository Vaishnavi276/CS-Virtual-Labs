import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const NODES = {
  50: { val: 50, left: 30, right: 70, x: 240, y: 36 },
  30: { val: 30, left: 20, right: 40, x: 130, y: 100 },
  70: { val: 70, left: 60, right: 80, x: 350, y: 100 },
  20: { val: 20, left: null, right: null, x: 75, y: 164 },
  40: { val: 40, left: null, right: null, x: 185, y: 164 },
  60: { val: 60, left: null, right: null, x: 295, y: 164 },
  80: { val: 80, left: null, right: null, x: 405, y: 164 },
};

const EDGES = [
  [50, 30], [50, 70], [30, 20], [30, 40], [70, 60], [70, 80],
];

const ORDERS = {
  inorder: { label: 'Inorder (L-Root-R)', seq: [20, 30, 40, 50, 60, 70, 80], note: 'Sorted ascending order for a BST.' },
  preorder: { label: 'Preorder (Root-L-R)', seq: [50, 30, 20, 40, 70, 60, 80], note: 'Root visited before subtrees; ideal for copying a tree.' },
  postorder: { label: 'Postorder (L-R-Root)', seq: [20, 40, 30, 60, 80, 70, 50], note: 'Children visited before parent; ideal for deleting/freeing.' },
  level: { label: 'Level-Order (BFS)', seq: [50, 30, 70, 20, 40, 60, 80], note: 'Breadth-first traversal using a queue.' },
};

export default function TreeTraversalLab() {
  const [orderKey, setOrderKey] = useState('inorder');
  const [step, setStep] = useState(0);

  const current = ORDERS[orderKey];
  const visited = current.seq.slice(0, step);
  const activeNode = step > 0 ? current.seq[step - 1] : null;

  const handleSelectOrder = (key) => {
    setOrderKey(key);
    setStep(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {Object.entries(ORDERS).map(([key, info]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleSelectOrder(key)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              orderKey === key
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {info.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <svg viewBox="0 0 480 200" className="mx-auto h-48 w-full max-w-lg" role="img" aria-label="BST traversal simulator">
          {EDGES.map(([u, v]) => (
            <line
              key={`${u}-${v}`}
              x1={NODES[u].x}
              y1={NODES[u].y}
              x2={NODES[v].x}
              y2={NODES[v].y}
              stroke="#94a3b8"
              strokeWidth="2.2"
            />
          ))}
          {Object.values(NODES).map((node) => {
            const isActive = node.val === activeNode;
            const isVisited = visited.includes(node.val);
            return (
              <g key={node.val}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="19"
                  fill={isActive ? '#4f46e5' : isVisited ? '#ecfdf5' : '#ffffff'}
                  stroke={isActive ? '#312e81' : isVisited ? '#059669' : '#0f172a'}
                  strokeWidth="2.4"
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={isActive ? '#ffffff' : '#0f172a'}
                >
                  {node.val}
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
            disabled={step >= current.seq.length}
            onClick={() => setStep((s) => Math.min(s + 1, current.seq.length))}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            {step === 0 ? 'Start / Step' : step < current.seq.length ? 'Next Node' : 'Complete'}
          </button>
          <button
            type="button"
            onClick={() => setStep(current.seq.length)}
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Show All
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <p className="font-mono text-xs font-bold text-slate-800">
          Output: [{visited.join(', ')}]
        </p>
      </div>
      <p className="text-xs text-slate-600">{current.note}</p>
    </div>
  );
}
