import { useMemo, useState } from 'react';
import { RotateCcw, Send } from 'lucide-react';

const TOTAL_FRAMES = 8;

export default function SlidingWindowLab() {
  const [protocol, setProtocol] = useState('gbn');
  const [seqBits, setSeqBits] = useState(3);
  const [dTrans, setDTrans] = useState(2);
  const [dProp, setDProp] = useState(5);

  const [base, setBase] = useState(0);
  const [nextSeq, setNextSeq] = useState(0);
  const [acked, setAcked] = useState([]);
  const [log, setLog] = useState(['Click "Send Next" to transmit frames inside the active window.']);

  const maxSpace = 2 ** seqBits;
  const maxWin = protocol === 'saw' ? 1 : protocol === 'gbn' ? maxSpace - 1 : maxSpace / 2;
  const windowSize = Math.min(maxWin, TOTAL_FRAMES);
  const a = dTrans > 0 ? dProp / dTrans : 0;
  const efficiency = Math.min(1, windowSize / (1 + 2 * a));

  const reset = (nextProto = protocol) => {
    setProtocol(nextProto);
    setBase(0);
    setNextSeq(0);
    setAcked([]);
    setLog([`Switched to ${nextProto === 'saw' ? 'Stop-and-Wait' : nextProto === 'gbn' ? 'Go-Back-N' : 'Selective Repeat'} mode.`]);
  };

  const sendNext = () => {
    if (nextSeq >= TOTAL_FRAMES || nextSeq >= base + windowSize) return;
    setLog((prev) => [`Sent Frame ${nextSeq} (in-flight: ${nextSeq - base + 1}/${windowSize})`, ...prev].slice(0, 6));
    setNextSeq(nextSeq + 1);
  };

  const ackFrame = (f) => {
    if (f < base || f >= nextSeq || acked.includes(f)) return;
    if (protocol === 'sr') {
      const nextAcked = [...acked, f];
      let newBase = base;
      while (nextAcked.includes(newBase)) newBase++;
      setAcked(nextAcked);
      setBase(newBase);
      setLog((prev) => [`SR: Independent ACK ${f} received${newBase > base ? ` — window slid to ${newBase}` : ' (buffered out-of-order)'}.`, ...prev].slice(0, 6));
    } else {
      // Stop-and-Wait or GBN: cumulative ACK up to f
      const newlyAcked = [];
      for (let i = base; i <= f; i++) if (!acked.includes(i)) newlyAcked.push(i);
      setAcked([...acked, ...newlyAcked]);
      setBase(f + 1);
      setLog((prev) => [`${protocol === 'saw' ? 'S&W' : 'GBN'}: Cumulative ACK ${f} received — window slid to ${f + 1}.`, ...prev].slice(0, 6));
    }
  };

  const loseFrame = (f) => {
    if (f < base || f >= nextSeq || acked.includes(f)) return;
    if (protocol === 'gbn') {
      setLog((prev) => [`GBN Timeout on Frame ${f}! Retransmitting ALL frames from ${f} to ${nextSeq - 1}.`, ...prev].slice(0, 6));
      setNextSeq(f);
    } else {
      setLog((prev) => [`${protocol === 'saw' ? 'S&W' : 'SR'} Timeout on Frame ${f}! Retransmitting ONLY Frame ${f}.`, ...prev].slice(0, 6));
    }
  };

  const metrics = useMemo(() => {
    const minWinForFull = Math.ceil(1 + 2 * a);
    return { minWinForFull };
  }, [a]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'saw', label: 'Stop-and-Wait' },
            { id: 'gbn', label: 'Go-Back-N' },
            { id: 'sr', label: 'Selective Repeat' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => reset(p.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                protocol === p.id ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => reset(protocol)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      {/* Parameter Sliders */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3 text-xs">
        <label className="space-y-1">
          <div className="flex justify-between font-semibold"><span>Seq Bits (k)</span><span className="font-mono">{seqBits} bits</span></div>
          <input type="range" min="2" max="4" value={seqBits} onChange={(e) => { setSeqBits(Number(e.target.value)); reset(protocol); }} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold"><span>d_trans (ms)</span><span className="font-mono">{dTrans}</span></div>
          <input type="range" min="1" max="10" value={dTrans} onChange={(e) => setDTrans(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between font-semibold"><span>d_prop (ms)</span><span className="font-mono">{dProp}</span></div>
          <input type="range" min="1" max="20" value={dProp} onChange={(e) => setDProp(Number(e.target.value))} className="w-full" />
        </label>
      </div>

      {/* Calculated Efficiency Cards */}
      <div className="grid gap-2 sm:grid-cols-4 text-xs">
        <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-2.5">
          <div className="text-[10px] font-bold uppercase text-indigo-700">Max Window (Ws)</div>
          <div className="font-mono text-sm font-bold text-indigo-900">{maxWin}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
          <div className="text-[10px] font-bold uppercase text-slate-500">a = d_prop / d_trans</div>
          <div className="font-mono text-sm font-bold text-slate-900">{a.toFixed(2)}</div>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5">
          <div className="text-[10px] font-bold uppercase text-emerald-700">Efficiency (η)</div>
          <div className="font-mono text-sm font-bold text-emerald-900">{(efficiency * 100).toFixed(1)}%</div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5">
          <div className="text-[10px] font-bold uppercase text-amber-700">Min W for 100%</div>
          <div className="font-mono text-sm font-bold text-amber-900">{metrics.minWinForFull}</div>
        </div>
      </div>

      {/* Interactive Frame Strip */}
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-700">
            Active Window: [{base} .. {Math.min(TOTAL_FRAMES - 1, base + windowSize - 1)}] | NextSeq = {nextSeq}
          </span>
          <button
            type="button"
            onClick={sendNext}
            disabled={nextSeq >= TOTAL_FRAMES || nextSeq >= base + windowSize}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" /> Send Next Frame
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {Array.from({ length: TOTAL_FRAMES }, (_, f) => {
            const isAcked = acked.includes(f);
            const inFlight = f >= base && f < nextSeq && !isAcked;
            const inWindow = f >= base && f < base + windowSize;
            const style = isAcked
              ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
              : inFlight
              ? 'border-amber-500 bg-amber-50 text-amber-900'
              : inWindow
              ? 'border-indigo-400 bg-indigo-50/60 text-indigo-900'
              : 'border-slate-200 bg-slate-50 text-slate-400';
            return (
              <div key={f} className={`rounded-lg border-2 p-2 text-center ${style}`}>
                <div className="font-mono text-sm font-bold">F{f}</div>
                <div className="mt-1 text-[9px] font-bold uppercase">
                  {isAcked ? 'ACKed' : inFlight ? 'In-Flight' : inWindow ? 'Ready' : 'Locked'}
                </div>
                {inFlight && (
                  <div className="mt-1.5 flex justify-center gap-1">
                    <button
                      type="button"
                      onClick={() => ackFrame(f)}
                      className="rounded bg-emerald-600 px-1 py-0.5 text-[9px] font-bold text-white"
                      title="Deliver ACK"
                    >
                      ACK
                    </button>
                    <button
                      type="button"
                      onClick={() => loseFrame(f)}
                      className="rounded bg-rose-600 px-1 py-0.5 text-[9px] font-bold text-white"
                      title="Simulate Timeout/Loss"
                    >
                      Drop
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
        <div className="mb-1 font-bold text-slate-800">Protocol Event Trace</div>
        <ul className="space-y-0.5 font-mono text-[11px] text-slate-700">
          {log.map((l, i) => (
            <li key={i}>• {l}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
