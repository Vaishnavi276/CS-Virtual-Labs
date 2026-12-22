import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';

function crcDivide(dividendBits, divisorBits) {
  const work = dividendBits.split('');
  const gLen = divisorBits.length;
  const steps = [];

  for (let i = 0; i <= work.length - gLen; i++) {
    if (work[i] === '1') {
      const slice = work.slice(i, i + gLen).join('');
      for (let j = 0; j < gLen; j++) {
        work[i + j] = work[i + j] === divisorBits[j] ? '0' : '1';
      }
      steps.push(`Pos ${i}: ${slice} ⊕ ${divisorBits} = ${work.slice(i, i + gLen).join('')}`);
    }
  }
  const remainder = work.slice(work.length - (gLen - 1)).join('');
  return { remainder, steps };
}

export default function CrcCalculatorLab() {
  const [dataBits, setDataBits] = useState('1101011011');
  const [genBits, setGenBits] = useState('10011');
  const [flipPos, setFlipPos] = useState(-1);

  const cleanData = dataBits.replace(/[^01]/g, '');
  const cleanGen = genBits.replace(/[^01]/g, '');
  const valid = cleanData.length >= 1 && cleanGen.length >= 2 && cleanGen.startsWith('1');

  const result = useMemo(() => {
    if (!valid) return null;
    const r = cleanGen.length - 1;
    const padded = cleanData + '0'.repeat(r);
    const enc = crcDivide(padded, cleanGen);
    const transmitted = cleanData + enc.remainder;

    // Optionally introduce single-bit flip for receiver test
    let received = transmitted;
    if (flipPos >= 0 && flipPos < transmitted.length) {
      const arr = transmitted.split('');
      arr[flipPos] = arr[flipPos] === '1' ? '0' : '1';
      received = arr.join('');
    }
    const check = crcDivide(received, cleanGen);
    const isZero = /^0+$/.test(check.remainder);

    return {
      r,
      padded,
      remainder: enc.remainder,
      steps: enc.steps,
      transmitted,
      received,
      syndrome: check.remainder,
      errorDetected: !isZero,
    };
  }, [cleanData, cleanGen, flipPos, valid]);

  const reset = () => {
    setDataBits('1101011011');
    setGenBits('10011');
    setFlipPos(-1);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-600">
          Enter binary Data M and Generator G (must start with 1). Click any transmitted bit below to inject a bit error and watch the receiver syndrome check.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">Data Bits (M)</label>
          <input
            value={dataBits}
            onChange={(e) => { setDataBits(e.target.value); setFlipPos(-1); }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
            placeholder="1101011011"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">Generator Polynomial G(x)</label>
          <input
            value={genBits}
            onChange={(e) => { setGenBits(e.target.value); setFlipPos(-1); }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
            placeholder="10011"
          />
        </div>
      </div>

      {!valid ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          Enter binary digits only (0/1). Generator must have length ≥ 2 and start with 1.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="text-[10px] font-bold uppercase text-slate-400">Appended M || 0^{result.r}</div>
              <div className="mt-1 break-all font-mono font-bold text-slate-800">{result.padded}</div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
              <div className="text-[10px] font-bold uppercase text-amber-700">CRC Remainder (R)</div>
              <div className="mt-1 break-all font-mono text-sm font-bold text-amber-900">{result.remainder}</div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
              <div className="text-[10px] font-bold uppercase text-indigo-700">Transmitted Frame T</div>
              <div className="mt-1 break-all font-mono font-bold text-indigo-900">{result.transmitted}</div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>Channel Simulation — click a bit to flip it:</span>
              {flipPos >= 0 && (
                <button
                  type="button"
                  onClick={() => setFlipPos(-1)}
                  className="text-[11px] font-semibold text-indigo-600 hover:underline"
                >
                  Clear injected error
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1">
              {result.received.split('').map((bit, idx) => {
                const isFlipped = idx === flipPos;
                const isCrc = idx >= cleanData.length;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFlipPos(flipPos === idx ? -1 : idx)}
                    className={`h-8 w-7 rounded font-mono text-xs font-bold transition ${
                      isFlipped
                        ? 'border-2 border-rose-600 bg-rose-500 text-white'
                        : isCrc
                        ? 'border border-amber-400 bg-amber-100 text-amber-900 hover:bg-amber-200'
                        : 'border border-slate-300 bg-white text-slate-800 hover:bg-indigo-50'
                    }`}
                  >
                    {bit}
                  </button>
                );
              })}
            </div>
            <div
              className={`mt-2 rounded-lg border px-3 py-2 text-xs font-bold ${
                result.errorDetected
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              Receiver Syndrome = <span className="font-mono">{result.syndrome}</span> →{' '}
              {result.errorDetected ? 'NON-ZERO: Error Detected! Frame Dropped ✗' : 'ZERO: No Error Detected — Frame Accepted ✓'}
            </div>
          </div>

          <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3">
            <div className="mb-1 text-xs font-bold text-slate-700">Modulo-2 XOR Division Steps</div>
            <ol className="list-decimal space-y-0.5 pl-4 font-mono text-[11px] text-slate-600">
              {result.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
