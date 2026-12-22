import { useState } from 'react';

const ITEMS = [
  { id: 'A', value: 60, weight: 10 },
  { id: 'B', value: 100, weight: 20 },
  { id: 'C', value: 120, weight: 30 },
  { id: 'D', value: 45, weight: 15 },
];

export default function GreedyKnapsackLab() {
  const [capacity, setCapacity] = useState(50);

  const sorted = [...ITEMS]
    .map((item) => ({ ...item, ratio: item.value / item.weight }))
    .sort((a, b) => b.ratio - a.ratio);

  let remaining = capacity;
  const allocation = sorted.map((item) => {
    if (remaining <= 0) return { ...item, taken: 0, fraction: 0, gain: 0 };
    const taken = Math.min(item.weight, remaining);
    const fraction = taken / item.weight;
    const gain = fraction * item.value;
    remaining -= taken;
    return { ...item, taken, fraction, gain };
  });

  const totalProfit = allocation.reduce((s, x) => s + x.gain, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
        <label htmlFor="knap-cap" className="text-sm font-semibold text-slate-900">
          Knapsack Capacity W = <span className="font-mono text-indigo-700">{capacity}</span>
        </label>
        <input
          id="knap-cap"
          type="range"
          min="10"
          max="75"
          step="5"
          value={capacity}
          onChange={(e) => setCapacity(Number(e.target.value))}
          className="w-full max-w-xs accent-indigo-600"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[460px] text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-2.5">Item</th>
              <th className="px-4 py-2.5">Value</th>
              <th className="px-4 py-2.5">Weight</th>
              <th className="px-4 py-2.5">v / w Ratio</th>
              <th className="px-4 py-2.5">Fraction Taken</th>
              <th className="px-4 py-2.5">Profit Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-xs">
            {allocation.map((row) => (
              <tr key={row.id} className={row.fraction > 0 ? 'bg-indigo-50/50' : 'text-slate-400'}>
                <td className="px-4 py-2.5 font-bold text-slate-900">{row.id}</td>
                <td className="px-4 py-2.5">{row.value}</td>
                <td className="px-4 py-2.5">{row.weight}</td>
                <td className="px-4 py-2.5 font-bold text-indigo-700">{row.ratio.toFixed(1)}</td>
                <td className="px-4 py-2.5">{Math.round(row.fraction * 100)}% ({row.taken}/{row.weight})</td>
                <td className="px-4 py-2.5 font-bold text-emerald-700">+{row.gain.toFixed(0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm font-bold text-slate-900">
        Total Greedy Profit: <span className="font-mono text-indigo-700">{totalProfit.toFixed(0)}</span>{' '}
        <span className="text-xs font-normal text-slate-500">
          (Items ordered descending by value/weight ratio)
        </span>
      </p>
    </div>
  );
}
