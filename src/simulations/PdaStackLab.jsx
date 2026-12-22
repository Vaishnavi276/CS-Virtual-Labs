import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

function tracePda0n1n(raw) {
  const w = raw.replace(/[^01]/g, '');
  let state = 'q0';
  let stack = ['Z0'];
  const steps = [{ pos: 0, state, stack: [...stack], action: 'Initial configuration', status: 'running' }];

  for (let i = 0; i < w.length; i++) {
    const ch = w[i];
    if (state === 'q0' && ch === '0') {
      stack = ['0', ...stack];
      steps.push({ pos: i + 1, state, stack: [...stack], action: 'Read 0 → PUSH 0 onto stack', status: 'running' });
    } else if ((state === 'q0' || state === 'q1') && ch === '1') {
      if (stack[0] !== '0') {
        steps.push({ pos: i + 1, state: 'REJECT', stack: [...stack], action: 'Read 1 but top is not 0 → REJECT', status: 'reject' });
        return { w, steps };
      }
      state = 'q1';
      stack = stack.slice(1);
      steps.push({ pos: i + 1, state, stack: [...stack], action: 'Read 1 → POP 0 from stack', status: 'running' });
    } else {
      steps.push({ pos: i + 1, state: 'REJECT', stack: [...stack], action: `Saw ${ch} in state ${state} → REJECT`, status: 'reject' });
      return { w, steps };
    }
  }

  if (state === 'q1' && stack.length === 1 && stack[0] === 'Z0') {
    steps.push({ pos: w.length, state: 'qf', stack: [...stack], action: 'End of input & stack back to Z0 → ACCEPT', status: 'accept' });
  } else {
    steps.push({ pos: w.length, state: 'REJECT', stack: [...stack], action: 'Unmatched 0s or empty input → REJECT', status: 'reject' });
  }
  return { w, steps };
}

export default function PdaStackLab() {
  const [input, setInput] = useState('0011');
  const [stepIdx, setStepIdx] = useState(0);

  const { w, steps } = tracePda0n1n(input);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const cur = steps[safeIdx];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <label className="flex items-center gap-2 font-semibold text-slate-700">
          Test String (L = 0ⁿ1ⁿ, n ≥ 1):
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value.replace(/[^01]/g, ''));
              setStepIdx(0);
            }}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
          />
        </label>
        {['0011', '000111', '001', '0101'].map((ex) => (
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
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
          <p className="font-mono font-bold text-slate-900">
            ID: ({cur.state}, {w.slice(cur.pos) || 'ε'}, {cur.stack.join('')})
          </p>
          <p className={`rounded-lg border px-3 py-2 font-semibold ${
            cur.status === 'accept'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : cur.status === 'reject'
                ? 'border-rose-200 bg-rose-50 text-rose-800'
                : 'border-indigo-100 bg-white text-slate-700'
          }`}>
            {cur.action}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={safeIdx >= steps.length - 1}
              onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
            >
              Next Move
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-xs font-bold text-slate-700">LIFO Stack (Top ↑)</p>
          <div className="mx-auto flex max-w-[140px] flex-col gap-1.5">
            {cur.stack.map((sym, idx) => (
              <div
                key={`${sym}-${idx}`}
                className={`rounded-lg border py-1.5 text-center font-mono text-xs font-bold ${
                  idx === 0
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : sym === 'Z0'
                      ? 'border-slate-300 bg-slate-100 text-slate-600'
                      : 'border-indigo-200 bg-indigo-50 text-indigo-800'
                }`}
              >
                {sym}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
