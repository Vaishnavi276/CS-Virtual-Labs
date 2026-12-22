import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

// Binary Increment (+1) Turing Machine starting at rightmost bit
function traceTmIncrement(raw) {
  const clean = raw.replace(/[^01]/g, '') || '0';
  const tape = ['⊔', ...clean.split(''), '⊔'];
  let head = tape.length - 2; // rightmost bit
  let state = 'q0';
  const steps = [{ tape: [...tape], head, state, note: 'Head positioned at LSB. Start carry addition (+1).' }];

  for (let guard = 0; guard < 16 && state === 'q0'; guard++) {
    const sym = tape[head];
    if (sym === '1') {
      tape[head] = '0';
      head -= 1;
      steps.push({ tape: [...tape], head, state, note: 'δ(q0, 1) = (q0, 0, L) — write 0, propagate carry left.' });
    } else if (sym === '0') {
      tape[head] = '1';
      state = 'q_halt';
      steps.push({ tape: [...tape], head, state, note: 'δ(q0, 0) = (q_halt, 1, S) — absorb carry and HALT.' });
    } else {
      tape[head] = '1';
      state = 'q_halt';
      steps.push({ tape: [...tape], head, state, note: 'δ(q0, ⊔) = (q_halt, 1, S) — write carry 1 into blank and HALT.' });
    }
  }
  return steps;
}

export default function TuringMachineLab() {
  const [input, setInput] = useState('1011');
  const [stepIdx, setStepIdx] = useState(0);

  const steps = traceTmIncrement(input);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <label className="flex items-center gap-2 font-semibold text-slate-700">
          Binary Number (+1):
          <input
            type="text"
            maxLength={8}
            value={input}
            onChange={(e) => {
              setInput(e.target.value.replace(/[^01]/g, ''));
              setStepIdx(0);
            }}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
          />
        </label>
        {['101', '1011', '1111'].map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setInput(ex);
              setStepIdx(0);
            }}
            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-bold hover:border-indigo-300"
          >
            {ex}
          </button>
        ))}
        <span className={`rounded-full px-3 py-1 font-mono font-bold ${cur.state === 'q_halt' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'}`}>
          State: {cur.state}
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex min-w-max justify-center gap-1.5">
          {cur.tape.map((cell, idx) => {
            const isHead = idx === cur.head;
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg border font-mono text-base font-bold ${
                    isHead
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-300 bg-white text-slate-900'
                  }`}
                >
                  {cell}
                </div>
                <span className="h-4 text-[10px] font-bold text-indigo-700">
                  {isHead ? '▲ HEAD' : ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            disabled={safeIdx >= steps.length - 1}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
          >
            Next Transition
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
        <span className="text-xs font-medium text-slate-500">Step {safeIdx + 1} / {steps.length}</span>
      </div>

      <p aria-live="polite" className="text-xs font-semibold text-slate-700">{cur.note}</p>
    </div>
  );
}
