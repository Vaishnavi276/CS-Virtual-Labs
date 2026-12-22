import { useState } from 'react';

const KEYWORDS = new Set(['int', 'float', 'if', 'else', 'while', 'for', 'return', 'void', 'char']);
const TOKEN_REGEX = /"[^"]*"|\d+\.\d+|\d+|[a-zA-Z_][a-zA-Z0-9_]*|==|!=|<=|>=|\+\+|--|[+\-*/=<>]|[();,{}]/g;

function tokenize(code) {
  const matches = code.match(TOKEN_REGEX) || [];
  return matches.map((lexeme, idx) => {
    let type = 'DELIMITER';
    if (KEYWORDS.has(lexeme)) type = 'KEYWORD';
    else if (lexeme.startsWith('"')) type = 'STRING';
    else if (/^\d/.test(lexeme)) type = 'NUMBER';
    else if (/^[a-zA-Z_]/.test(lexeme)) type = 'IDENTIFIER';
    else if (/^[+\-*/=<>!]/.test(lexeme)) type = 'OPERATOR';
    return { index: idx + 1, lexeme, type };
  });
}

const BADGE = {
  KEYWORD: 'bg-indigo-100 text-indigo-800',
  IDENTIFIER: 'bg-sky-100 text-sky-800',
  NUMBER: 'bg-emerald-100 text-emerald-800',
  OPERATOR: 'bg-amber-100 text-amber-800',
  DELIMITER: 'bg-slate-200 text-slate-700',
  STRING: 'bg-rose-100 text-rose-800',
};

export default function LexicalAnalyzerLab() {
  const [code, setCode] = useState('int count = a + 10;\nif (count >= 5) return count;');
  const tokens = tokenize(code);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="lex-input" className="text-xs font-bold text-slate-700">
          Enter C-like Source Code:
        </label>
        <textarea
          id="lex-input"
          rows={3}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
        />
        <p className="text-xs font-semibold text-indigo-700">
          Total tokens recognized: {tokens.length}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 font-semibold uppercase text-slate-600">
            <tr>
              <th className="px-4 py-2.5">#</th>
              <th className="px-4 py-2.5">Lexeme</th>
              <th className="px-4 py-2.5">Token Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {tokens.map((t) => (
              <tr key={t.index}>
                <td className="px-4 py-2 text-slate-400">{t.index}</td>
                <td className="px-4 py-2 font-bold text-slate-900">{t.lexeme}</td>
                <td className="px-4 py-2 font-sans">
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${BADGE[t.type]}`}>
                    {t.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
