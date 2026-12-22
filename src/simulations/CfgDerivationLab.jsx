import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const DERIVATIONS = {
  lmd: {
    label: 'Leftmost Derivation (LMD)',
    steps: [
      { form: 'E', rule: 'Start symbol' },
      { form: 'E + E', rule: 'Expand leftmost E → E + E' },
      { form: 'id + E', rule: 'Expand leftmost E → id' },
      { form: 'id + E * E', rule: 'Expand leftmost E → E * E' },
      { form: 'id + id * E', rule: 'Expand leftmost E → id' },
      { form: 'id + id * id', rule: 'Expand leftmost E → id (Complete)' },
    ],
  },
  rmd: {
    label: 'Rightmost Derivation (RMD)',
    steps: [
      { form: 'E', rule: 'Start symbol' },
      { form: 'E + E', rule: 'Expand rightmost E → E + E' },
      { form: 'E + E * E', rule: 'Expand rightmost E → E * E' },
      { form: 'E + E * id', rule: 'Expand rightmost E → id' },
      { form: 'E + id * id', rule: 'Expand rightmost E → id' },
      { form: 'id + id * id', rule: 'Expand rightmost E → id (Complete)' },
    ],
  },
};

export default function CfgDerivationLab() {
  const [mode, setMode] = useState('lmd');
  const [step, setStep] = useState(0);

  const current = DERIVATIONS[mode];
  const visible = current.steps.slice(0, step + 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {Object.entries(DERIVATIONS).map(([key, info]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setMode(key);
                setStep(0);
              }}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                mode === key ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {info.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-slate-600">
          Grammar: E → E + E | E * E | id
        </span>
      </div>

      <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        {visible.map((s, idx) => (
          <div
            key={idx}
            className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-xs ${
              idx === step ? 'border-indigo-500 bg-indigo-50 font-bold text-indigo-900' : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <span className="font-mono text-sm">
              {idx > 0 ? '⇒ ' : ''}
              {s.form}
            </span>
            <span className="text-[11px] font-medium text-slate-500">{s.rule}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          disabled={step >= current.steps.length - 1}
          onClick={() => setStep((s) => Math.min(current.steps.length - 1, s + 1))}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
        >
          Next Derivation Step
        </button>
        <button
          type="button"
          onClick={() => setStep(current.steps.length - 1)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          Show All
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
