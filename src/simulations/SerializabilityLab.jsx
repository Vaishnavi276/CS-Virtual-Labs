import { useMemo, useState } from 'react';

function parseSchedule(text) {
  const tokens = text
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const ops = [];
  for (const tok of tokens) {
    const m = tok.match(/^([RW])(\d+)\(([A-Za-z]\w*)\)$/i);
    if (!m) return { ops: [], error: `Invalid operation "${tok}". Use format like R1(A) or W2(B).` };
    ops.push({ type: m[1].toUpperCase(), tx: Number(m[2]), item: m[3].toUpperCase(), raw: tok.toUpperCase() });
  }
  return { ops, error: null };
}

function analyzeConflictSerializability(ops) {
  const txSet = [...new Set(ops.map((o) => o.tx))].sort((a, b) => a - b);
  const conflicts = [];
  const edgeSet = new Set();
  const adj = new Map(txSet.map((t) => [t, []]));
  const inDeg = new Map(txSet.map((t) => [t, 0]));

  for (let i = 0; i < ops.length; i++) {
    for (let j = i + 1; j < ops.length; j++) {
      const a = ops[i];
      const b = ops[j];
      if (a.tx === b.tx || a.item !== b.item) continue;
      if (a.type === 'R' && b.type === 'R') continue;
      conflicts.push({ from: a, to: b, kind: `${a.type}–${b.type}` });
      const ek = `${a.tx}->${b.tx}`;
      if (!edgeSet.has(ek)) {
        edgeSet.add(ek);
        adj.get(a.tx).push(b.tx);
        inDeg.set(b.tx, (inDeg.get(b.tx) || 0) + 1);
      }
    }
  }

  // Kahn's topological sort
  const queue = txSet.filter((t) => inDeg.get(t) === 0);
  const order = [];
  const degCopy = new Map(inDeg);
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of adj.get(u)) {
      degCopy.set(v, degCopy.get(v) - 1);
      if (degCopy.get(v) === 0) queue.push(v);
    }
  }

  const edges = [...edgeSet].map((ek) => {
    const [u, v] = ek.split('->').map(Number);
    return { from: u, to: v };
  });

  return {
    txs: txSet,
    conflicts,
    edges,
    isSerializable: order.length === txSet.length,
    serialOrder: order.length === txSet.length ? order : null,
  };
}

const PRESET_SCHEDULES = [
  { label: 'Cyclic (Not CS)', value: 'R1(A), W2(A), R2(B), W1(B), R3(B)' },
  { label: 'Acyclic (CS)', value: 'R1(A), R2(A), W1(B), W2(B), R3(B)' },
  { label: 'View Only (Blind W)', value: 'R1(X), W2(X), W1(X), W3(X)' },
];

const TWO_PL_MODES = {
  basic: {
    title: 'Basic 2PL',
    rule: 'Unlock any lock right after last access once growing phase ends (no new locks after first unlock).',
    steps: [
      { phase: 'Growing', action: 'S(A) → Read(A)' },
      { phase: 'Growing', action: 'X(B) → Write(B)  [Lock Point]' },
      { phase: 'Shrinking', action: 'Unlock(A)  (cascading risk if another tx writes A & T1 later aborts)' },
      { phase: 'Shrinking', action: 'Unlock(B)' },
      { phase: 'Done', action: 'Commit' },
    ],
  },
  strict: {
    title: 'Strict 2PL',
    rule: 'Shared (S) locks may be released early; ALL Exclusive (X) locks held until Commit/Abort.',
    steps: [
      { phase: 'Growing', action: 'S(A) → Read(A)' },
      { phase: 'Growing', action: 'X(B) → Write(B)  [Lock Point]' },
      { phase: 'Shrinking', action: 'Unlock(A)  (S-lock released early)' },
      { phase: 'Commit', action: 'Commit' },
      { phase: 'Release', action: 'Unlock(B)  (X-lock held until commit ⇒ Cascadeless & Strict!)' },
    ],
  },
  rigorous: {
    title: 'Rigorous 2PL',
    rule: 'ALL locks (both S and X) are held until Commit/Abort; commit order equals serial order.',
    steps: [
      { phase: 'Growing', action: 'S(A) → Read(A)' },
      { phase: 'Growing', action: 'X(B) → Write(B)' },
      { phase: 'Commit', action: 'Commit  [Lock Point]' },
      { phase: 'Release', action: 'Unlock(A), Unlock(B)  (all locks released together)' },
    ],
  },
};

export default function SerializabilityLab() {
  const [tab, setTab] = useState('cs');
  const [scheduleText, setScheduleText] = useState(PRESET_SCHEDULES[0].value);
  const [plMode, setPlMode] = useState('strict');

  const parsed = useMemo(() => parseSchedule(scheduleText), [scheduleText]);
  const analysis = useMemo(
    () => (parsed.error ? null : analyzeConflictSerializability(parsed.ops)),
    [parsed],
  );

  // Arrange nodes evenly on a circle for the precedence graph SVG
  const nodePos = useMemo(() => {
    if (!analysis) return {};
    const pos = {};
    const cx = 200;
    const cy = 95;
    const r = 64;
    const n = analysis.txs.length;
    analysis.txs.forEach((tx, idx) => {
      if (n === 1) {
        pos[tx] = { x: cx, y: cy };
      } else {
        const angle = (2 * Math.PI * idx) / n - Math.PI / 2;
        pos[tx] = { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
      }
    });
    return pos;
  }, [analysis]);

  const current2pl = TWO_PL_MODES[plMode];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('cs')}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
            tab === 'cs' ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
          }`}
        >
          Conflict Serializability &amp; Graph
        </button>
        <button
          type="button"
          onClick={() => setTab('2pl')}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
            tab === '2pl' ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
          }`}
        >
          Two-Phase Locking (2PL) Timeline
        </button>
      </div>

      {tab === 'cs' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {PRESET_SCHEDULES.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setScheduleText(p.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-indigo-50"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">Schedule Operations</label>
            <input
              value={scheduleText}
              onChange={(e) => setScheduleText(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm"
              placeholder="R1(A), W2(A), R2(B), W1(B)"
            />
          </div>

          {parsed.error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
              {parsed.error}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <svg viewBox="0 0 400 190" role="img" aria-label={analysis.isSerializable ? 'Acyclic transaction precedence graph' : 'Cyclic transaction precedence graph'} className="mx-auto h-auto w-full max-w-sm">
                  <defs>
                    <marker id="simPgArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path
                        d="M0,0 L8,4 L0,8 Z"
                        fill={analysis.isSerializable ? '#4f46e5' : '#e11d48'}
                      />
                    </marker>
                  </defs>
                  {analysis.edges.map((e) => {
                    const p1 = nodePos[e.from];
                    const p2 = nodePos[e.to];
                    const hasReverse = analysis.edges.some((x) => x.from === e.to && x.to === e.from);
                    const dx = p2.x - p1.x;
                    const dy = p2.y - p1.y;
                    const len = Math.hypot(dx, dy) || 1;
                    const nx = -dy / len;
                    const ny = dx / len;
                    const curve = hasReverse ? 22 : 0;
                    const mx = (p1.x + p2.x) / 2 + nx * curve;
                    const my = (p1.y + p2.y) / 2 + ny * curve;
                    const sx = p1.x + (dx / len) * 21;
                    const sy = p1.y + (dy / len) * 21;
                    const ex = p2.x - (dx / len) * 21;
                    const ey = p2.y - (dy / len) * 21;
                    return (
                      <path
                        key={`${e.from}-${e.to}`}
                        d={`M${sx},${sy} Q${mx},${my} ${ex},${ey}`}
                        fill="none"
                        stroke={analysis.isSerializable ? '#4f46e5' : '#e11d48'}
                        strokeWidth="2.2"
                        markerEnd="url(#simPgArr)"
                      />
                    );
                  })}
                  {analysis.txs.map((tx) => (
                    <g key={tx}>
                      <circle
                        cx={nodePos[tx].x}
                        cy={nodePos[tx].y}
                        r="20"
                        fill="#f8fafc"
                        stroke="#0f172a"
                        strokeWidth="2.2"
                      />
                      <text
                        x={nodePos[tx].x}
                        y={nodePos[tx].y + 4}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="700"
                        fill="#0f172a"
                      >
                        T{tx}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="space-y-3">
                <div
                  className={`rounded-xl border p-3.5 text-xs ${
                    analysis.isSerializable
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-rose-200 bg-rose-50 text-rose-900'
                  }`}
                >
                  <div className="text-sm font-bold">
                    {analysis.isSerializable
                      ? 'CONFLICT SERIALIZABLE (Acyclic) ✓'
                      : 'NOT CONFLICT SERIALIZABLE (Cycle Detected) ✗'}
                  </div>
                  <p className="mt-1">
                    {analysis.isSerializable
                      ? `Equivalent serial order: ${analysis.serialOrder.map((t) => `T${t}`).join(' → ')}`
                      : 'No topological ordering exists because of a directed cycle in the precedence graph.'}
                  </p>
                </div>

                <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3">
                  <div className="mb-1.5 text-xs font-bold text-slate-700">
                    Conflicting Pairs ({analysis.conflicts.length})
                  </div>
                  {analysis.conflicts.length === 0 ? (
                    <p className="text-xs text-slate-500">No conflicting operation pairs.</p>
                  ) : (
                    <ul className="space-y-1 font-mono text-[11px] text-slate-700">
                      {analysis.conflicts.map((c, idx) => (
                        <li key={idx}>
                          {c.from.raw} before {c.to.raw} <span className="text-indigo-600">({c.kind})</span> ⇒ T{c.from.tx}→T{c.to.tx}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(TWO_PL_MODES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPlMode(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  plMode === key ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                {cfg.title}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900">{current2pl.title}</h4>
              <p className="text-xs text-slate-600">{current2pl.rule}</p>
            </div>
            <div className="space-y-2">
              {current2pl.steps.map((s, idx) => {
                const badgeClass =
                  s.phase === 'Growing'
                    ? 'bg-emerald-100 text-emerald-800'
                    : s.phase === 'Shrinking'
                    ? 'bg-amber-100 text-amber-800'
                    : s.phase === 'Commit'
                    ? 'bg-indigo-100 text-indigo-800'
                    : 'bg-slate-200 text-slate-700';
                return (
                  <div key={idx} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                    <span className={`w-20 shrink-0 rounded-full px-2 py-0.5 text-center font-bold ${badgeClass}`}>
                      {s.phase}
                    </span>
                    <span className="font-mono text-slate-800">{s.action}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
