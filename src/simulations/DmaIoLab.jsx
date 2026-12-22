import { useState } from 'react';

export default function DmaIoLab() {
  const [rateMb, setRateMb] = useState(4);
  const cpuHz = 1_000_000_000; // 1 GHz
  const wordsPerSec = (rateMb * 1_000_000) / 4; // 4-byte words

  const pollOverhead = Math.min(100, ((wordsPerSec * 120) / cpuHz) * 100);
  const irqOverhead = Math.min(100, ((wordsPerSec * 50) / cpuHz) * 100);
  const dmaOverhead = Math.min(100, ((wordsPerSec * 2) / cpuHz) * 100);

  const bars = [
    { label: 'Programmed I/O (120 cycles/word)', pct: pollOverhead, color: 'bg-rose-500' },
    { label: 'Interrupt-Driven (50 cycles/word)', pct: irqOverhead, color: 'bg-amber-500' },
    { label: 'Cycle-Stealing DMA (2 cycles/word)', pct: dmaOverhead, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
        <label htmlFor="dma-rate" className="text-sm font-semibold text-slate-900">
          Device Transfer Rate = <span className="font-mono text-indigo-700">{rateMb} MB/s</span>
        </label>
        <input
          id="dma-rate"
          type="range"
          min="1"
          max="20"
          value={rateMb}
          onChange={(e) => setRateMb(Number(e.target.value))}
          className="w-full max-w-xs accent-indigo-600"
        />
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
        {bars.map((b) => (
          <div key={b.label} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{b.label}</span>
              <span className="font-mono text-slate-900">{b.pct.toFixed(2)}% CPU</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full transition-all ${b.color}`} style={{ width: `${Math.max(1.5, b.pct)}%` }} />
            </div>
          </div>
        ))}
        <p className="pt-1 text-[11px] text-slate-500">
          Modeled on a 1 GHz CPU transferring 4-byte words ({wordsPerSec.toLocaleString()} words/sec).
        </p>
      </div>
    </div>
  );
}
