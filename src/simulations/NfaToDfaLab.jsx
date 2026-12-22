import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

// Subset construction on NFA ending in "01": q0 --0--> {q0,q1}, q0 --1--> {q0}, q1 --1--> {q2}
const SUBSET_STEPS = [
  { state: '{q0}', on0: '{q0, q1}', on1: '{q0}', accept: false, note: 'Start with ε-closure({q0}) = {q0}. Discover new subset {q0, q1}.' },
  { state: '{q0, q1}', on0: '{q0, q1}', on1: '{q0, q2}', accept: false, note: 'Compute union of moves from q0 and q1. Discover accepting subset {q0, q2}.' },
  { state: '{q0, q2}', on0: '{q0, q1}', on1: '{q0}', accept: true, note: 'Contains NFA final state q2 → mark {q0, q2} as accepting. No new subsets left!' },
];

const THOMPSON_STEPS = [
  { stage: '1. Base symbols', desc: 'Build 2-state gadgets for literal 0 (s0 —0→ s1) and 1 (s2 —1→ s3).' },
  { stage: '2. Union (0 + 1)', desc: 'Add new start/end with ε-splits into 0 and 1 branches.' },
  { stage: '3. Kleene Star (0 + 1)*', desc: 'Wrap union gadget with ε-bypass (zero repeats) and ε-loopback (repeat).' },
  { stage: '4. Concat suffix · 0 · 1', desc: 'Link (0+1)* accept state via ε to gadget 0, then via ε to gadget 1 → final state.' },
];

export default function NfaToDfaLab() {
  const [tab, setTab] = useState('subset');
  const [step, setStep] = useState(1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setTab('subset');
            setStep(1);
          }}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === 'subset' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
          }`}
        >
          NFA → DFA (Subset Construction)
        </button>
        <button
          type="button"
          onClick={() => setTab('thompson')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === 'thompson' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
          }`}
        >
          RE → ε-NFA (Thompson)
        </button>
      </div>

      {tab === 'subset' ? (
        <div className="space-y-4">
          <p className="text-xs text-slate-600">
            Source NFA (ends in <span className="font-mono font-bold">01</span>): δ(q0, 0) = {'{q0, q1}'}, δ(q0, 1) = {'{q0}'}, δ(q1, 1) = {'{q2}'}, F = {'{q2}'}.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-center font-mono text-xs">
              <thead className="bg-slate-50 font-sans text-slate-600">
                <tr>
                  <th className="px-4 py-2.5">DFA Subset State</th>
                  <th className="px-4 py-2.5">On 0</th>
                  <th className="px-4 py-2.5">On 1</th>
                  <th className="px-4 py-2.5">Accepting?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SUBSET_STEPS.slice(0, step).map((row) => (
                  <tr key={row.state} className={row.accept ? 'bg-emerald-50/60 font-bold' : ''}>
                    <td className="px-4 py-2.5 text-indigo-800">{row.state}</td>
                    <td className="px-4 py-2.5">{row.on0}</td>
                    <td className="px-4 py-2.5">{row.on1}</td>
                    <td className="px-4 py-2.5">{row.accept ? 'YES (contains q2)' : 'No'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs font-medium text-slate-700">{SUBSET_STEPS[step - 1].note}</p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={step >= SUBSET_STEPS.length}
              onClick={() => setStep((s) => Math.min(SUBSET_STEPS.length, s + 1))}
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
            >
              Next Subset State
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            Target Regular Expression: <span className="font-mono font-bold text-indigo-700">(0 + 1)*01</span>
          </p>
          {THOMPSON_STEPS.map((s) => (
            <div key={s.stage} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
              <p className="font-bold text-slate-900">{s.stage}</p>
              <p className="mt-1 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
