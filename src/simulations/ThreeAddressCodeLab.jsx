import { useState } from 'react';

const PREC = { '+': 1, '-': 1, '*': 2, '/': 2 };

function generateTac(expr) {
  const tokens = expr.match(/[a-zA-Z0-9_]+|[+\-*/()]/g) || [];
  const out = [];
  const ops = [];
  for (const tok of tokens) {
    if (/^[a-zA-Z0-9_]/.test(tok)) out.push(tok);
    else if (tok === '(') ops.push(tok);
    else if (tok === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop());
      ops.pop();
    } else if (PREC[tok]) {
      while (ops.length && PREC[ops[ops.length - 1]] >= PREC[tok]) out.push(ops.pop());
      ops.push(tok);
    }
  }
  while (ops.length) out.push(ops.pop());

  const st = [];
  const quads = [];
  const triples = [];
  let tCount = 1;
  for (const tok of out) {
    if (!PREC[tok]) {
      st.push({ tac: tok, ref: tok });
    } else if (st.length >= 2) {
      const b = st.pop();
      const a = st.pop();
      const res = `t${tCount++}`;
      const rowIdx = triples.length;
      quads.push({ op: tok, arg1: a.tac, arg2: b.tac, res });
      triples.push({ idx: rowIdx, op: tok, arg1: a.ref, arg2: b.ref });
      st.push({ tac: res, ref: `(${rowIdx})` });
    }
  }
  return { quads, triples };
}

export default function ThreeAddressCodeLab() {
  const [expr, setExpr] = useState('a + b * c - d');
  const { quads, triples } = generateTac(expr);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <label className="flex items-center gap-2 font-semibold text-slate-700">
          Arithmetic Expression:
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className="w-52 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono"
          />
        </label>
        {['a + b * c', '(a + b) * (c - d)'].map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setExpr(ex)}
            className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold hover:border-indigo-300"
          >
            {ex}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-xs font-bold text-slate-800">Three-Address Code &amp; Quadruples</p>
          <table className="w-full text-center font-mono text-xs">
            <thead className="bg-slate-50 font-sans text-slate-600">
              <tr>
                <th className="px-2 py-2">TAC</th>
                <th className="px-2 py-2">op</th>
                <th className="px-2 py-2">arg1</th>
                <th className="px-2 py-2">arg2</th>
                <th className="px-2 py-2">result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {quads.map((q) => (
                <tr key={q.res}>
                  <td className="px-2 py-2 font-bold text-indigo-700">{q.res}={q.arg1}{q.op}{q.arg2}</td>
                  <td className="px-2 py-2">{q.op}</td>
                  <td className="px-2 py-2">{q.arg1}</td>
                  <td className="px-2 py-2">{q.arg2}</td>
                  <td className="px-2 py-2 font-bold">{q.res}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4">
          <p className="mb-2 text-xs font-bold text-slate-800">Triples (No Temp Names)</p>
          <table className="w-full text-center font-mono text-xs">
            <thead className="bg-slate-50 font-sans text-slate-600">
              <tr>
                <th className="px-2 py-2">Index</th>
                <th className="px-2 py-2">op</th>
                <th className="px-2 py-2">arg1</th>
                <th className="px-2 py-2">arg2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {triples.map((t) => (
                <tr key={t.idx}>
                  <td className="px-2 py-2 font-bold text-emerald-700">({t.idx})</td>
                  <td className="px-2 py-2">{t.op}</td>
                  <td className="px-2 py-2">{t.arg1}</td>
                  <td className="px-2 py-2">{t.arg2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
