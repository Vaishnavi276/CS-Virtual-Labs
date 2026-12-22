import { useState } from 'react';

const FORMULAS = [
  {
    id: 'impl',
    label: 'P → Q',
    description: 'Material implication: false only when P is T and Q is F.',
    evaluate: (p, q) => !p || q,
  },
  {
    id: 'bicond',
    label: 'P ↔ Q',
    description: 'Biconditional: true when P and Q share the same truth value.',
    evaluate: (p, q) => p === q,
  },
  {
    id: 'impl-eq',
    label: '(P → Q) ↔ (¬P ∨ Q)',
    description: 'Fundamental implication equivalence (always True).',
    evaluate: (p, q) => (!p || q) === (!p || q),
  },
  {
    id: 'contrapositive',
    label: '(P → Q) ↔ (¬Q → ¬P)',
    description: 'Implication is always equivalent to its contrapositive.',
    evaluate: (p, q) => (!p || q) === (q || !p),
  },
  {
    id: 'demorgan-check',
    label: '¬(P ∧ Q) ↔ (¬P ∨ ¬Q)',
    description: 'De Morgan’s law expressed as a tautology.',
    evaluate: (p, q) => !(p && q) === (!p || !q),
  },
  {
    id: 'contradiction',
    label: '(P → Q) ∧ (P ∧ ¬Q)',
    description: 'A formula and its negation can never both be True.',
    evaluate: (p, q) => (!p || q) && p && !q,
  },
];

const ROWS = [
  { p: false, q: false },
  { p: false, q: true },
  { p: true, q: false },
  { p: true, q: true },
];

const fmt = (v) => (v ? 'T' : 'F');

export default function TruthTableLab() {
  const [formulaId, setFormulaId] = useState('impl');
  const [pVal, setPVal] = useState(true);
  const [qVal, setQVal] = useState(false);

  const formula = FORMULAS.find((f) => f.id === formulaId) || FORMULAS[0];
  const results = ROWS.map((r) => ({ ...r, out: formula.evaluate(r.p, r.q) }));
  const currentOut = formula.evaluate(pVal, qVal);

  const allTrue = results.every((r) => r.out);
  const allFalse = results.every((r) => !r.out);
  const classification = allTrue
    ? 'Tautology (Valid)'
    : allFalse
      ? 'Contradiction (Unsatisfiable)'
      : 'Contingency (Satisfiable)';

  const badgeClass = allTrue
    ? 'bg-emerald-100 text-emerald-800'
    : allFalse
      ? 'bg-rose-100 text-rose-800'
      : 'bg-indigo-100 text-indigo-800';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Select logical formula">
        {FORMULAS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFormulaId(item.id)}
            className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              item.id === formulaId
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-sm font-bold text-slate-900">
              {formula.label}
            </p>
            <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${badgeClass}`}>
              {classification}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-slate-600">
            {formula.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setPVal((prev) => !prev)}
              className={`rounded-lg border px-4 py-2 text-xs font-bold transition-colors ${
                pVal
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              P = {fmt(pVal)}
            </button>
            <button
              type="button"
              onClick={() => setQVal((prev) => !prev)}
              className={`rounded-lg border px-4 py-2 text-xs font-bold transition-colors ${
                qVal
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              Q = {fmt(qVal)}
            </button>
          </div>

          <div
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
              currentOut
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            Result for (P={fmt(pVal)}, Q={fmt(qVal)}): {currentOut ? 'TRUE (T)' : 'FALSE (F)'}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-center text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-3 py-2.5">P</th>
                  <th className="px-3 py-2.5">Q</th>
                  <th className="px-3 py-2.5 font-mono">{formula.label}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {results.map((row) => {
                  const active = row.p === pVal && row.q === qVal;
                  return (
                    <tr
                      key={`${row.p}-${row.q}`}
                      onClick={() => {
                        setPVal(row.p);
                        setQVal(row.q);
                      }}
                      className={`cursor-pointer transition-colors ${
                        active
                          ? 'bg-indigo-50 font-bold text-indigo-900'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-3 py-2.5">{fmt(row.p)}</td>
                      <td className="px-3 py-2.5">{fmt(row.q)}</td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold ${
                            row.out
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {fmt(row.out)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
