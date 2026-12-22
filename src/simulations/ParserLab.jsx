import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const FIRST_FOLLOW = [
  { nt: 'E', prod: 'T E′', first: '{ (, id }', follow: '{ ), $ }' },
  { nt: 'E′', prod: '+ T E′ | ε', first: '{ +, ε }', follow: '{ ), $ }' },
  { nt: 'T', prod: 'F T′', first: '{ (, id }', follow: '{ +, ), $ }' },
  { nt: 'T′', prod: '* F T′ | ε', first: '{ *, ε }', follow: '{ +, ), $ }' },
  { nt: 'F', prod: '( E ) | id', first: '{ (, id }', follow: '{ *, +, ), $ }' },
];

const LL1_TABLE = {
  E: { id: ['T', "E'"], '(': ['T', "E'"] },
  "E'": { '+': ['+', 'T', "E'"], ')': [], $: [] },
  T: { id: ['F', "T'"], '(': ['F', "T'"] },
  "T'": { '+': [], '*': ['*', 'F', "T'"], ')': [], $: [] },
  F: { id: ['id'], '(': ['(', 'E', ')'] },
};

const TERMINALS = new Set(['id', '+', '*', '(', ')', '$']);

function parseLL1(raw) {
  const tokens = raw
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  tokens.push('$');
  const stack = ['$', 'E'];
  let ip = 0;
  const trace = [];

  for (let guard = 0; guard < 40; guard++) {
    const top = stack[stack.length - 1];
    const look = tokens[ip];
    if (top === '$' && look === '$') {
      trace.push({ stack: stack.join(' '), input: tokens.slice(ip).join(' '), action: 'ACCEPT', ok: true });
      return trace;
    }
    if (TERMINALS.has(top)) {
      if (top === look) {
        trace.push({ stack: stack.join(' '), input: tokens.slice(ip).join(' '), action: `Match ${look}`, ok: true });
        stack.pop();
        ip++;
      } else {
        trace.push({ stack: stack.join(' '), input: tokens.slice(ip).join(' '), action: `Error: expected ${top}, saw ${look}`, ok: false });
        return trace;
      }
    } else {
      const rule = LL1_TABLE[top]?.[look];
      if (!rule) {
        trace.push({ stack: stack.join(' '), input: tokens.slice(ip).join(' '), action: `Error: no M[${top}, ${look}]`, ok: false });
        return trace;
      }
      const rhsStr = rule.length ? rule.join(' ') : 'ε';
      trace.push({ stack: stack.join(' '), input: tokens.slice(ip).join(' '), action: `Apply ${top} → ${rhsStr}`, ok: true });
      stack.pop();
      for (let i = rule.length - 1; i >= 0; i--) stack.push(rule[i]);
    }
  }
  return trace;
}

export default function ParserLab() {
  const [tab, setTab] = useState('ff');
  const [expr, setExpr] = useState('id + id * id');
  const [step, setStep] = useState(0);

  const trace = parseLL1(expr);
  const safeStep = Math.min(step, trace.length - 1);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('ff')}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${tab === 'ff' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
        >
          FIRST &amp; FOLLOW Sets
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('ll1');
            setStep(0);
          }}
          className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold ${tab === 'll1' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
        >
          LL(1) Predictive Parser
        </button>
      </div>

      {tab === 'ff' ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[460px] text-left font-mono text-xs">
            <thead className="bg-slate-50 font-sans text-slate-600">
              <tr>
                <th className="px-4 py-2.5">Non-Terminal</th>
                <th className="px-4 py-2.5">Productions</th>
                <th className="px-4 py-2.5">FIRST</th>
                <th className="px-4 py-2.5">FOLLOW</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FIRST_FOLLOW.map((r) => (
                <tr key={r.nt}>
                  <td className="px-4 py-2.5 font-bold text-indigo-700">{r.nt}</td>
                  <td className="px-4 py-2.5 text-slate-700">{r.nt} → {r.prod}</td>
                  <td className="px-4 py-2.5 font-bold text-emerald-700">{r.first}</td>
                  <td className="px-4 py-2.5 font-bold text-sky-700">{r.follow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="flex items-center gap-2 font-semibold text-slate-700">
              Tokens (space-separated):
              <input
                type="text"
                value={expr}
                onChange={(e) => {
                  setExpr(e.target.value);
                  setStep(0);
                }}
                className="w-48 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
              />
            </label>
            {['id + id * id', '( id + id ) * id', 'id + * id'].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setExpr(ex);
                  setStep(0);
                }}
                className="rounded border border-slate-200 bg-white px-2 py-1 font-mono text-[10px] font-semibold hover:border-indigo-300"
              >
                {ex}
              </button>
            ))}
          </div>

          <div className="max-h-60 overflow-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left font-mono text-xs">
              <thead className="sticky top-0 bg-slate-50 font-sans text-slate-600">
                <tr>
                  <th className="px-3 py-2">Stack</th>
                  <th className="px-3 py-2">Input</th>
                  <th className="px-3 py-2">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {trace.slice(0, safeStep + 1).map((row, idx) => (
                  <tr key={idx} className={!row.ok ? 'bg-rose-50 text-rose-800' : row.action === 'ACCEPT' ? 'bg-emerald-50 font-bold text-emerald-800' : ''}>
                    <td className="px-3 py-2">{row.stack}</td>
                    <td className="px-3 py-2">{row.input}</td>
                    <td className="px-3 py-2 font-sans font-semibold">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={safeStep >= trace.length - 1}
              onClick={() => setStep((s) => Math.min(trace.length - 1, s + 1))}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
            >
              Next Parse Step
            </button>
            <button
              type="button"
              onClick={() => setStep(trace.length - 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Parse All
            </button>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
