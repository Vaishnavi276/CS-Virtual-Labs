import { useMemo, useState } from 'react';

const NODES = ['A', 'B', 'C', 'D', 'E'];
const NODE_POS = {
  A: { x: 65, y: 105 },
  B: { x: 205, y: 40 },
  C: { x: 205, y: 170 },
  D: { x: 355, y: 65 },
  E: { x: 355, y: 165 },
};

const INITIAL_EDGES = [
  { u: 'A', v: 'B', w: 2 },
  { u: 'A', v: 'C', w: 5 },
  { u: 'B', v: 'C', w: 1 },
  { u: 'B', v: 'D', w: 6 },
  { u: 'C', v: 'D', w: 2 },
  { u: 'C', v: 'E', w: 4 },
  { u: 'D', v: 'E', w: 1 },
];

function runDijkstra(source, edges) {
  const adj = Object.fromEntries(NODES.map((n) => [n, []]));
  for (const e of edges) {
    adj[e.u].push({ to: e.v, w: e.w });
    adj[e.v].push({ to: e.u, w: e.w });
  }

  const dist = Object.fromEntries(NODES.map((n) => [n, Infinity]));
  const prev = Object.fromEntries(NODES.map((n) => [n, null]));
  const visited = new Set();
  const steps = [];
  dist[source] = 0;

  for (let i = 0; i < NODES.length; i++) {
    let u = null;
    for (const n of NODES) {
      if (!visited.has(n) && (u === null || dist[n] < dist[u])) u = n;
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    const relaxed = [];
    for (const { to, w } of adj[u]) {
      if (!visited.has(to) && dist[u] + w < dist[to]) {
        dist[to] = dist[u] + w;
        prev[to] = u;
        relaxed.push(`${to}=${dist[to]}`);
      }
    }
    steps.push(`Pick ${u} (dist ${dist[u]})${relaxed.length ? ` → relax ${relaxed.join(', ')}` : ' → no updates'}`);
  }

  // Build routing table (Next Hop & Full Path)
  const table = NODES.map((dest) => {
    if (dest === source) return { dest, cost: 0, nextHop: '— (local)', path: source };
    if (dist[dest] === Infinity) return { dest, cost: '∞', nextHop: '—', path: 'unreachable' };
    const path = [];
    let cur = dest;
    while (cur !== null) {
      path.unshift(cur);
      cur = prev[cur];
    }
    return { dest, cost: dist[dest], nextHop: path[1], path: path.join(' → ') };
  });

  // Collect shortest-path tree edges
  const treeEdges = new Set();
  for (const n of NODES) {
    if (prev[n]) {
      const k = [n, prev[n]].sort().join('-');
      treeEdges.add(k);
    }
  }

  return { dist, prev, table, steps, treeEdges };
}

export default function RoutingAlgorithmLab() {
  const [source, setSource] = useState('A');
  const [edges, setEdges] = useState(INITIAL_EDGES);

  const result = useMemo(() => runDijkstra(source, edges), [source, edges]);

  const updateWeight = (idx, nextW) => {
    const val = Math.max(1, Math.min(20, Number(nextW) || 1));
    setEdges((prev) => prev.map((e, i) => (i === idx ? { ...e, w: val } : e)));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-700">Source Router:</span>
          {NODES.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setSource(n)}
              className={`h-7 w-7 rounded-lg font-bold ${
                source === n ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setEdges(INITIAL_EDGES)}
          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Reset Costs
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Topology SVG */}
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <svg viewBox="0 0 420 215" role="img" aria-label={`Router topology graph showing shortest-path tree from router ${source}`} className="mx-auto h-auto w-full max-w-md">
            {edges.map((e) => {
              const p1 = NODE_POS[e.u];
              const p2 = NODE_POS[e.v];
              const isTree = result.treeEdges.has([e.u, e.v].sort().join('-'));
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              return (
                <g key={`${e.u}-${e.v}`}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isTree ? '#4f46e5' : '#cbd5e1'}
                    strokeWidth={isTree ? '3.6' : '2'}
                  />
                  <circle cx={mx} cy={my} r="10" fill="#fff" stroke={isTree ? '#4f46e5' : '#94a3b8'} strokeWidth="1.4" />
                  <text
                    x={mx}
                    y={my + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill={isTree ? '#312e81' : '#64748b'}
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}
            {NODES.map((n) => {
              const p = NODE_POS[n];
              const isSrc = n === source;
              return (
                <g key={n}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="20"
                    fill={isSrc ? '#4f46e5' : '#eef2ff'}
                    stroke="#4f46e5"
                    strokeWidth="2.2"
                  />
                  <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={isSrc ? '#fff' : '#1e293b'}>
                    {n}
                  </text>
                  <text x={p.x} y={p.y + 32} textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">
                    d={result.dist[n]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Routing Table */}
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-900">
              Routing Table at Router {source} (Dijkstra)
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-3 py-1.5">Dest</th>
                  <th className="px-3 py-1.5">Cost</th>
                  <th className="px-3 py-1.5">Next Hop</th>
                  <th className="px-3 py-1.5">Shortest Path</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {result.table.map((row) => (
                  <tr key={row.dest}>
                    <td className="px-3 py-1.5 font-bold">{row.dest}</td>
                    <td className="px-3 py-1.5 text-indigo-700 font-bold">{row.cost}</td>
                    <td className="px-3 py-1.5">{row.nextHop}</td>
                    <td className="px-3 py-1.5 text-slate-600">{row.path}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
            <div className="mb-1 font-bold text-slate-800">Dijkstra Relaxation Steps</div>
            <ol className="list-decimal space-y-0.5 pl-4 font-mono text-[11px] text-slate-700">
              {result.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Adjustable Link Costs */}
      <div className="rounded-xl border border-slate-200 bg-white p-3">
        <div className="mb-2 text-xs font-bold text-slate-700">Adjust Link Costs (1–20) to Recompute Shortest Paths</div>
        <div className="flex flex-wrap gap-2">
          {edges.map((e, idx) => (
            <label key={`${e.u}-${e.v}`} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono">
              <span className="font-bold text-slate-700">{e.u}–{e.v}:</span>
              <input
                type="number"
                min="1"
                max="20"
                value={e.w}
                onChange={(ev) => updateWeight(idx, ev.target.value)}
                className="w-12 rounded border border-slate-300 bg-white px-1 py-0.5 text-center"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
