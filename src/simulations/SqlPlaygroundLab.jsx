import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';

const EMPLOYEES = [
  { emp_id: 101, name: 'Ananya', dept: 'CS', salary: 90000 },
  { emp_id: 102, name: 'Vikram', dept: 'CS', salary: 70000 },
  { emp_id: 103, name: 'Priya', dept: 'HR', salary: 60000 },
  { emp_id: 104, name: 'Dev', dept: 'HR', salary: null },
  { emp_id: 105, name: 'Neha', dept: 'EC', salary: 80000 },
  { emp_id: 106, name: 'Arjun', dept: 'CS', salary: 80000 },
];

const PRESETS = [
  {
    label: 'WHERE + ORDER BY',
    sql: 'SELECT name, dept, salary FROM Employees WHERE salary >= 75000 ORDER BY salary DESC',
  },
  {
    label: 'GROUP BY + AVG (NULL safe)',
    sql: 'SELECT dept, COUNT(*) AS cnt, COUNT(salary) AS sal_cnt, AVG(salary) AS avg_sal FROM Employees GROUP BY dept',
  },
  {
    label: 'GROUP BY + HAVING',
    sql: 'SELECT dept, AVG(salary) AS avg_sal, MAX(salary) AS max_sal FROM Employees GROUP BY dept HAVING AVG(salary) >= 75000',
  },
  {
    label: 'IS NULL Check',
    sql: 'SELECT emp_id, name, dept, salary FROM Employees WHERE salary IS NULL',
  },
];

function evalCondition(row, cond) {
  const trimmed = cond.trim();
  const nullMatch = trimmed.match(/^(\w+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (nullMatch) {
    const col = nullMatch[1].toLowerCase();
    const isNot = Boolean(nullMatch[2]);
    return isNot ? row[col] !== null : row[col] === null;
  }
  const cmpMatch = trimmed.match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!cmpMatch) {
    throw new Error(`Unsupported predicate: "${trimmed}"`);
  }
  const col = cmpMatch[1].toLowerCase();
  const op = cmpMatch[2];
  const rawVal = cmpMatch[3].trim();
  if (!(col in row)) {
    throw new Error(`Unknown column: "${col}"`);
  }
  const lhs = row[col];
  if (lhs === null) return false;
  const isStr = /^['"].*['"]$/.test(rawVal);
  const rhs = isStr ? rawVal.slice(1, -1) : Number(rawVal);
  if (op === '=') return lhs === rhs;
  if (op === '!=' || op === '<>') return lhs !== rhs;
  if (op === '>') return lhs > rhs;
  if (op === '<') return lhs < rhs;
  if (op === '>=') return lhs >= rhs;
  if (op === '<=') return lhs <= rhs;
  return false;
}

function computeAgg(expr, groupRows) {
  const m = expr.trim().match(/^(COUNT|SUM|AVG|MAX|MIN)\s*\(\s*(\*|\w+)\s*\)(?:\s+AS\s+(\w+))?$/i);
  if (!m) return null;
  const fn = m[1].toUpperCase();
  const arg = m[2].toLowerCase();
  const alias = m[3] || `${fn}(${arg})`;

  if (fn === 'COUNT') {
    const val = arg === '*' ? groupRows.length : groupRows.filter((r) => r[arg] !== null && r[arg] !== undefined).length;
    return { alias, value: val };
  }
  const nums = groupRows.map((r) => r[arg]).filter((v) => typeof v === 'number');
  if (nums.length === 0) return { alias, value: null };
  if (fn === 'SUM') return { alias, value: nums.reduce((a, b) => a + b, 0) };
  if (fn === 'AVG') return { alias, value: Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100 };
  if (fn === 'MAX') return { alias, value: Math.max(...nums) };
  if (fn === 'MIN') return { alias, value: Math.min(...nums) };
  return null;
}

function runSqlQuery(query, dataset) {
  const cleaned = query.trim().replace(/;$/, '').replace(/\s+/g, ' ');
  const m = cleaned.match(
    /^SELECT\s+(.+?)\s+FROM\s+Employees(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+HAVING\s+(.+?))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?$/i,
  );
  if (!m) {
    throw new Error('Use: SELECT <cols|aggs> FROM Employees [WHERE ...] [GROUP BY col] [HAVING ...] [ORDER BY col [ASC|DESC]]');
  }
  const [, selectPart, wherePart, groupColRaw, havingPart, orderColRaw, orderDirRaw] = m;

  // 1. FROM + WHERE
  let rows = [...dataset];
  if (wherePart) {
    const preds = wherePart.split(/\s+AND\s+/i);
    rows = rows.filter((r) => preds.every((p) => evalCondition(r, p)));
  }

  const selectItems = selectPart.split(',').map((s) => s.trim()).filter(Boolean);
  const hasAgg = selectItems.some((item) => /^(COUNT|SUM|AVG|MAX|MIN)\s*\(/i.test(item));

  // 2. GROUP BY / aggregates
  let resultRows = [];
  let cols = [];
  if (groupColRaw || hasAgg) {
    const gCol = groupColRaw ? groupColRaw.toLowerCase() : null;
    const groups = new Map();
    if (gCol) {
      for (const r of rows) {
        const key = r[gCol] ?? 'NULL';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(r);
      }
    } else {
      groups.set('ALL', rows);
    }

    for (const [, gRows] of groups.entries()) {
      // Check HAVING
      if (havingPart) {
        const hm = havingPart.match(/^(COUNT|SUM|AVG|MAX|MIN)\s*\(\s*(\*|\w+)\s*\)\s*(=|!=|>=|<=|>|<)\s*(-?\d+(?:\.\d+)?)$/i);
        if (!hm) throw new Error(`Unsupported HAVING clause: "${havingPart}"`);
        const aggCheck = computeAgg(`${hm[1]}(${hm[2]})`, gRows);
        const val = aggCheck?.value;
        const rhs = Number(hm[4]);
        const op = hm[3];
        if (val === null) continue;
        const pass =
          (op === '=' && val === rhs) ||
          (op === '!=' && val !== rhs) ||
          (op === '>' && val > rhs) ||
          (op === '<' && val < rhs) ||
          (op === '>=' && val >= rhs) ||
          (op === '<=' && val <= rhs);
        if (!pass) continue;
      }

      const out = {};
      for (const item of selectItems) {
        const agg = computeAgg(item, gRows);
        if (agg) {
          out[agg.alias] = agg.value;
        } else {
          const colAlias = item.match(/^(\w+)(?:\s+AS\s+(\w+))?$/i);
          if (!colAlias) throw new Error(`Invalid SELECT expression: "${item}"`);
          const c = colAlias[1].toLowerCase();
          out[colAlias[2] || c] = gRows[0]?.[c] ?? null;
        }
      }
      resultRows.push(out);
    }
    cols = resultRows.length > 0 ? Object.keys(resultRows[0]) : selectItems;
  } else {
    if (selectPart === '*') {
      cols = ['emp_id', 'name', 'dept', 'salary'];
      resultRows = rows.map((r) => ({ ...r }));
    } else {
      cols = selectItems.map((item) => item.split(/\s+AS\s+/i)[1] || item.toLowerCase());
      resultRows = rows.map((r) => {
        const out = {};
        for (const item of selectItems) {
          const [rawCol, alias] = item.split(/\s+AS\s+/i).map((x) => x.trim());
          const c = rawCol.toLowerCase();
          if (!(c in r)) throw new Error(`Unknown column: "${c}"`);
          out[alias || c] = r[c];
        }
        return out;
      });
    }
  }

  // 3. ORDER BY
  if (orderColRaw) {
    const oCol = orderColRaw.toLowerCase();
    const dir = (orderDirRaw || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
    resultRows.sort((a, b) => {
      const av = a[oCol];
      const bv = b[oCol];
      if (av === null) return 1;
      if (bv === null) return -1;
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }

  return { cols, rows: resultRows, filteredCount: rows.length };
}

export default function SqlPlaygroundLab() {
  const [sql, setSql] = useState(PRESETS[1].sql);
  const [activeSql, setActiveSql] = useState(PRESETS[1].sql);

  const execution = useMemo(() => {
    try {
      return { error: null, ...runSqlQuery(activeSql, EMPLOYEES) };
    } catch (err) {
      return { error: err.message, cols: [], rows: [], filteredCount: 0 };
    }
  }, [activeSql]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700">
          Sample Table: Employees (note Dev has <span className="font-mono text-rose-600">NULL</span> salary)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/60 text-slate-600">
              <tr>
                {['emp_id', 'name', 'dept', 'salary'].map((c) => (
                  <th key={c} className="px-3 py-1.5 font-semibold">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {EMPLOYEES.map((e) => (
                <tr key={e.emp_id}>
                  <td className="px-3 py-1.5">{e.emp_id}</td>
                  <td className="px-3 py-1.5">{e.name}</td>
                  <td className="px-3 py-1.5">{e.dept}</td>
                  <td className={`px-3 py-1.5 ${e.salary === null ? 'font-bold text-rose-600' : ''}`}>
                    {e.salary === null ? 'NULL' : e.salary}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setSql(p.sql);
              setActiveSql(p.sql);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:border-indigo-300"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <textarea
          rows={2}
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          className="flex-1 rounded-xl border border-slate-300 bg-slate-900 p-3 font-mono text-xs text-emerald-300 focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setActiveSql(sql)}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 sm:self-stretch"
        >
          <Play className="h-3.5 w-3.5" /> Run Query
        </button>
      </div>

      <p className="text-[11px] text-slate-500">
        Safe in-browser evaluator only (no real DB/backend). Supports <code className="font-mono">SELECT, WHERE (AND, IS NULL), GROUP BY, HAVING, ORDER BY, COUNT/SUM/AVG/MAX/MIN</code> on <code className="font-mono">Employees</code>.
      </p>

      {execution.error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          Syntax notice: {execution.error}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white">
          <div className="flex items-center justify-between border-b border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900">
            <span>Query Result ({execution.rows.length} rows)</span>
            <span className="font-normal text-emerald-700">Rows after WHERE: {execution.filteredCount}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  {execution.cols.map((c) => (
                    <th key={c} className="px-3 py-2 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {execution.rows.length === 0 ? (
                  <tr>
                    <td colSpan={Math.max(1, execution.cols.length)} className="px-3 py-3 text-center text-slate-500">
                      Empty result set
                    </td>
                  </tr>
                ) : (
                  execution.rows.map((r, i) => (
                    <tr key={i}>
                      {execution.cols.map((c) => (
                        <td key={c} className={`px-3 py-1.5 ${r[c] === null ? 'text-rose-600 font-bold' : 'text-slate-800'}`}>
                          {r[c] === null ? 'NULL' : r[c]}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
