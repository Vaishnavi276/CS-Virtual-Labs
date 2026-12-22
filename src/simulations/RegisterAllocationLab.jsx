import { useState } from 'react';

const NODES = {
  a: { x: 100, y: 50 },
  b: { x: 240, y: 50 },
  c: { x: 170, y: 140 },
  d: { x: 340, y: 140 },
};

const EDGES = [
  ['a', 'b'], ['b', 'c'], ['a', 'c'], ['c', 'd'],
];

const ADJ = {
  a: ['b', 'c'],
  b: ['a', 'c'],
  c: ['a', 'b', 'd'],
  d: ['c'],
};

const COLORS = [
  { name: 'R1', fill: '#4f46e5', text: '#fff' },
  { name: 'R2', fill: '#059669', text: '#fff' },
  { name: 'R3', fill: '#d97706', text: '#fff' },
  { name: 'R4', fill: '#0ea5e9', text: '#fff' },
];

function colorGraph(k) {
  const assign = {};
  const spilled = [];
  for (const v of ['a', 'b', 'c', 'd']) {
    const used = new Set(ADJ[v].map((n) => assign[n]).filter(Boolean));
    const free = COLORS.slice(0, k).find((c) => !used.has(c.name));
    if (free) assign[v] = free.name;
    else {
      assign[v] = 'SPILL';
      spilled.push(v);
    }
  }
  return { assign, spilled };
}

export default function RegisterAllocationLab() {
  const [k, setK] = useState(3);
  const { assign, spilled } = colorGraph(k);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-xs font-semibold">
        <span>Available Physical Registers (k):</span>
        <div className="flex gap-2">
          {[2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setK(num)}
              className={`rounded-lg border px-3.5 py-1.5 font-mono font-bold ${
                k === num ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              k = {num}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <svg viewBox="0 0 440 190" className="mx-auto h-44 w-full max-w-md" role="img" aria-label="Interference graph coloring for register allocation">
          {EDGES.map(([u, v]) => (
            <line key={`${u}-${v}`} x1={NODES[u].x} y1={NODES[u].y} x2={NODES[v].x} y2={NODES[v].y} stroke="#94a3b8" strokeWidth="2.4" />
          ))}
          {Object.entries(NODES).map(([id, p]) => {
            const reg = assign[id];
            const colorObj = COLORS.find((c) => c.name === reg);
            const fill = colorObj ? colorObj.fill : '#e11d48';
            return (
              <g key={id}>
                <circle cx={p.x} cy={p.y} r="25" fill={fill} stroke="#0f172a" strokeWidth="2" />
                <text x={p.x} y={p.y - 3} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">{id}</text>
                <text x={p.x} y={p.y + 12} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill="#f8fafc">{reg}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className={`rounded-lg border px-4 py-2.5 text-xs font-semibold ${spilled.length ? 'border-rose-200 bg-rose-50 text-rose-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}>
        {spilled.length
          ? `Cannot 2-color triangle {a, b, c}! Variable(s) spilled to RAM: ${spilled.join(', ')}.`
          : `All 4 variables fit cleanly in ${k} registers with zero spills (d reuses R1).`}
      </p>
    </div>
  );
}
