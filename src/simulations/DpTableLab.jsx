import { useState } from 'react';

function buildLcsTable(x, y) {
  const m = x.length;
  const n = y.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (x[i - 1] === y[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  // Backtrack LCS string
  let i = m;
  let j = n;
  const path = new Set();
  const chars = [];
  while (i > 0 && j > 0) {
    if (x[i - 1] === y[j - 1]) {
      path.add(`${i}-${j}`);
      chars.unshift(x[i - 1]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  return { dp, lcs: chars.join(''), path };
}

export default function DpTableLab() {
  const [strA, setStrA] = useState('AGGTAB');
  const [strB, setStrB] = useState('GXTXAYB');

  const x = strA.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'A';
  const y = strB.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'A';
  const { dp, lcs, path } = buildLcsTable(x, y);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          String X:
          <input
            type="text"
            value={strA}
            maxLength={8}
            onChange={(e) => setStrA(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs uppercase"
          />
        </label>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          String Y:
          <input
            type="text"
            value={strB}
            maxLength={8}
            onChange={(e) => setStrB(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs uppercase"
          />
        </label>
        <span className="rounded-full bg-indigo-50 px-3 py-1 font-mono text-xs font-bold text-indigo-700 ring-1 ring-indigo-100">
          LCS = &quot;{lcs}&quot; (length {lcs.length})
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4">
        <table className="mx-auto border-collapse text-center font-mono text-xs">
          <thead>
            <tr>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-slate-400">dp</th>
              <th className="border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">∅</th>
              {y.split('').map((ch, idx) => (
                <th key={idx} className="border border-slate-200 bg-slate-50 px-3 py-2 font-bold text-slate-900">
                  {ch}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dp.map((row, i) => (
              <tr key={i}>
                <th className="border border-slate-200 bg-slate-50 px-3 py-2 font-bold text-slate-900">
                  {i === 0 ? '∅' : x[i - 1]}
                </th>
                {row.map((val, j) => {
                  const isMatchCell = path.has(`${i}-${j}`);
                  return (
                    <td
                      key={j}
                      className={`border border-slate-200 px-3 py-2 ${
                        isMatchCell
                          ? 'bg-emerald-100 font-bold text-emerald-900'
                          : i === x.length && j === y.length
                            ? 'bg-indigo-100 font-bold text-indigo-900'
                            : 'text-slate-700'
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500">
        Green cells highlight matched characters traced along the optimal LCS diagonal path.
      </p>
    </div>
  );
}
