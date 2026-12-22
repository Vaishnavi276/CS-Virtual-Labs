import { useState } from 'react';

const toBin4 = (n) => ((n & 0xf) >>> 0).toString(2).padStart(4, '0');
const fromSigned8 = (v) => (v & 0x80 ? (v & 0xff) - 256 : v & 0xff);

function runBooth4(m, q) {
  let ac = 0;
  let qr = q & 0xf;
  let qm1 = 0;
  const rows = [
    { cycle: 'Init', ac: toBin4(ac), q: toBin4(qr), qm1, action: 'Load M and Q; AC = 0, Q₋₁ = 0' },
  ];

  for (let i = 1; i <= 4; i++) {
    const q0 = qr & 1;
    let action = 'Shift only';
    if (q0 === 1 && qm1 === 0) {
      ac = (ac - m) & 0xf;
      action = 'AC ← AC − M, then ASR';
    } else if (q0 === 0 && qm1 === 1) {
      ac = (ac + m) & 0xf;
      action = 'AC ← AC + M, then ASR';
    }
    const combined = (ac << 5) | (qr << 1) | qm1;
    const signBit = (ac >> 3) & 1;
    const shifted = (combined >> 1) | (signBit << 8);
    ac = (shifted >> 5) & 0xf;
    qr = (shifted >> 1) & 0xf;
    qm1 = shifted & 1;
    rows.push({ cycle: `Cycle ${i}`, ac: toBin4(ac), q: toBin4(qr), qm1, action });
  }

  const productVal = fromSigned8((ac << 4) | qr);
  return { rows, productBin: `${toBin4(ac)} ${toBin4(qr)}`, productVal };
}

export default function BoothMultiplierLab() {
  const [m, setM] = useState(3);
  const [q, setQ] = useState(-4);

  const { rows, productBin, productVal } = runBooth4(m, q);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-xs font-semibold text-slate-700">
        <label className="flex items-center gap-2">
          M (Multiplicand):
          <select
            value={m}
            onChange={(e) => setM(Number(e.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono"
          >
            {[-7, -5, -4, -3, -2, 2, 3, 4, 5, 7].map((v) => (
              <option key={v} value={v}>{v} ({toBin4(v)})</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2">
          Q (Multiplier):
          <select
            value={q}
            onChange={(e) => setQ(Number(e.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono"
          >
            {[-7, -5, -4, -3, -2, 2, 3, 4, 5, 7].map((v) => (
              <option key={v} value={v}>{v} ({toBin4(v)})</option>
            ))}
          </select>
        </label>
        <span className="rounded-full bg-indigo-600 px-3 py-1 font-mono text-white">
          Product = {productVal} ({productBin})
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[460px] text-center text-xs">
          <thead className="bg-slate-50 font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-3 py-2.5">Step</th>
              <th className="px-3 py-2.5">AC</th>
              <th className="px-3 py-2.5">Q</th>
              <th className="px-3 py-2.5">Q₋₁</th>
              <th className="px-3 py-2.5 text-left">Operation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {rows.map((r, i) => (
              <tr key={r.cycle} className={i === rows.length - 1 ? 'bg-emerald-50 font-bold text-emerald-900' : 'text-slate-700'}>
                <td className="px-3 py-2">{r.cycle}</td>
                <td className="px-3 py-2">{r.ac}</td>
                <td className="px-3 py-2">{r.q}</td>
                <td className="px-3 py-2">{r.qm1}</td>
                <td className="px-3 py-2 text-left font-sans">{r.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
