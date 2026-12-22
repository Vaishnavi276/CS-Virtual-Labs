import { useState } from 'react';

const SEQUENCE = [0, 4, 0, 8, 0, 4, 0, 8];

function simulate(mapping) {
  const log = [];
  let hits = 0;
  if (mapping === 'direct') {
    const cache = Array(4).fill(null);
    for (const block of SEQUENCE) {
      const idx = block % 4;
      const hit = cache[idx] === block;
      if (hit) hits++;
      else cache[idx] = block;
      log.push({ block, slot: `Line ${idx}`, hit, state: [...cache] });
    }
  } else {
    // 2-way set associative, 2 sets (LRU)
    const sets = [[], []];
    for (const block of SEQUENCE) {
      const setIdx = block % 2;
      const s = sets[setIdx];
      const pos = s.indexOf(block);
      const hit = pos !== -1;
      if (hit) {
        hits++;
        s.splice(pos, 1);
        s.push(block);
      } else {
        if (s.length >= 2) s.shift();
        s.push(block);
      }
      log.push({
        block,
        slot: `Set ${setIdx}`,
        hit,
        state: [`S0:[${sets[0].join(',')}]`, `S1:[${sets[1].join(',')}]`],
      });
    }
  }
  return { log, hits, misses: SEQUENCE.length - hits };
}

export default function CacheMappingLab() {
  const [mapping, setMapping] = useState('direct');
  const { log, hits, misses } = simulate(mapping);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {[
            ['direct', 'Direct-Mapped (4 lines)'],
            ['2way', '2-Way Set-Assoc (2 sets)'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMapping(id)}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                mapping === id ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 font-mono text-xs font-bold text-indigo-800 ring-1 ring-indigo-100">
          Hits: {hits} · Misses: {misses} · Hit Ratio: {Math.round((hits / SEQUENCE.length) * 100)}%
        </span>
      </div>

      <p className="text-xs text-slate-600">
        Access sequence (block numbers): <span className="font-mono font-bold text-slate-900">[{SEQUENCE.join(', ')}]</span>
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[440px] text-center text-xs font-mono">
          <thead className="bg-slate-50 font-sans font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-3 py-2">Access</th>
              <th className="px-3 py-2">Target</th>
              <th className="px-3 py-2">Outcome</th>
              <th className="px-3 py-2 text-left">Cache State After</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {log.map((row, idx) => (
              <tr key={idx}>
                <td className="px-3 py-2 font-bold text-slate-900">Block {row.block}</td>
                <td className="px-3 py-2 text-slate-600">{row.slot}</td>
                <td className="px-3 py-2">
                  <span className={`rounded-full px-2.5 py-0.5 font-sans text-[11px] font-bold ${row.hit ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {row.hit ? 'HIT' : 'MISS'}
                  </span>
                </td>
                <td className="px-3 py-2 text-left text-slate-600">
                  {row.state.map((v) => (v === null ? '—' : v)).join(' | ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
