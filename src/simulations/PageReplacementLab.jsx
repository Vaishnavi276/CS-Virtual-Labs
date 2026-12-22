import { useState } from 'react';

const DEFAULT_REFS = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];

function simulate(policy, refs, cap) {
  let frames = [];
  let faults = 0;
  let hits = 0;
  const recent = [];
  const log = [];

  for (let i = 0; i < refs.length; i++) {
    const page = refs[i];
    const hit = frames.includes(page);
    if (hit) {
      hits++;
      if (policy === 'lru') {
        const idx = recent.indexOf(page);
        if (idx >= 0) recent.splice(idx, 1);
        recent.push(page);
      }
    } else {
      faults++;
      if (frames.length < cap) {
        frames.push(page);
      } else if (policy === 'fifo') {
        frames.shift();
        frames.push(page);
      } else if (policy === 'lru') {
        const victim = recent.shift();
        frames = frames.map((p) => (p === victim ? page : p));
      } else {
        // Optimal
        let victimIdx = 0;
        let farthest = -1;
        for (let f = 0; f < frames.length; f++) {
          const nextUse = refs.slice(i + 1).indexOf(frames[f]);
          if (nextUse === -1) {
            victimIdx = f;
            break;
          }
          if (nextUse > farthest) {
            farthest = nextUse;
            victimIdx = f;
          }
        }
        frames[victimIdx] = page;
      }
      if (policy === 'lru') recent.push(page);
    }
    log.push({ page, hit, frames: [...frames] });
  }
  return { log, faults, hits };
}

export default function PageReplacementLab() {
  const [tab, setTab] = useState('replace');
  const [policy, setPolicy] = useState('fifo');
  const [cap, setCap] = useState(3);
  const [virtAddr, setVirtAddr] = useState(9000);
  const [pageSize, setPageSize] = useState(4096);

  const { log, faults, hits } = simulate(policy, DEFAULT_REFS, cap);
  const pageNum = Math.floor(virtAddr / pageSize);
  const offset = virtAddr % pageSize;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('replace')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${tab === 'replace' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
        >
          Page Replacement
        </button>
        <button
          type="button"
          onClick={() => setTab('paging')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${tab === 'paging' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
        >
          Paging Translator
        </button>
      </div>

      {tab === 'replace' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {['fifo', 'lru', 'optimal'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPolicy(p)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase ${
                    policy === p ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span>Frames:</span>
              {[3, 4].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setCap(f)}
                  className={`rounded border px-2.5 py-1 font-mono ${cap === f ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-600">
            Reference string (Belady’s classic): <span className="font-mono font-bold text-slate-900">{DEFAULT_REFS.join(', ')}</span>
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[480px] text-center font-mono text-xs">
              <thead className="bg-slate-50 font-sans text-slate-600">
                <tr>
                  <th className="px-2 py-2">Page</th>
                  {log.map((r, i) => (
                    <th key={i} className="px-2 py-2 font-bold text-slate-900">{r.page}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100">
                  <td className="px-2 py-2 font-sans font-semibold text-slate-600">Result</td>
                  {log.map((r, i) => (
                    <td key={i} className="px-1 py-2">
                      <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${r.hit ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                        {r.hit ? 'H' : 'F'}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <p className="font-mono text-xs font-bold text-slate-900">
            Page Faults: <span className="text-rose-700">{faults}</span> · Hits: <span className="text-emerald-700">{hits}</span>{' '}
            {policy === 'fifo' && cap === 4 && (
              <span className="font-sans font-medium text-amber-700">(Belady’s anomaly: FIFO has 10 faults with 4 frames vs 9 with 3 frames!)</span>
            )}
          </p>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs">
          <div className="flex flex-wrap gap-4">
            <label className="flex items-center gap-2 font-semibold text-slate-700">
              Virtual Address (dec):
              <input
                type="number"
                min="0"
                value={virtAddr}
                onChange={(e) => setVirtAddr(Math.max(0, Number(e.target.value)))}
                className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
              />
            </label>
            <label className="flex items-center gap-2 font-semibold text-slate-700">
              Page Size:
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
              >
                <option value={1024}>1 KiB (1024 B)</option>
                <option value={2048}>2 KiB (2048 B)</option>
                <option value={4096}>4 KiB (4096 B)</option>
              </select>
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-indigo-200 bg-white p-4">
              <p className="text-slate-500">Page Number (p = ⌊Addr / PageSize⌋)</p>
              <p className="mt-1 font-mono text-xl font-bold text-indigo-700">{pageNum}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-white p-4">
              <p className="text-slate-500">Page Offset (d = Addr mod PageSize)</p>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-700">{offset}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
