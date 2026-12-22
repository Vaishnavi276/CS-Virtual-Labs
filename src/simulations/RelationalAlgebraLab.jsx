import { useMemo, useState } from 'react';

const STUDENT = [
  { RollNo: 1, Name: 'Asha', Dept: 'CS', CGPA: 9.1 },
  { RollNo: 2, Name: 'Rohan', Dept: 'CS', CGPA: 7.8 },
  { RollNo: 3, Name: 'Meera', Dept: 'EC', CGPA: 8.6 },
  { RollNo: 4, Name: 'Kabir', Dept: 'CS', CGPA: 8.4 },
];

const ENROLLED = [
  { RollNo: 1, CID: 'DBMS' },
  { RollNo: 1, CID: 'OS' },
  { RollNo: 2, CID: 'DBMS' },
  { RollNo: 3, CID: 'OS' },
  { RollNo: 4, CID: 'DBMS' },
  { RollNo: 4, CID: 'OS' },
];

const REQUIRED_COURSES = [
  { CID: 'DBMS' },
  { CID: 'OS' },
];

const OPERATIONS = [
  { id: 'select', label: 'Selection (σ)', expr: 'σ Dept="CS" ∧ CGPA ≥ 8.0 (Student)' },
  { id: 'project', label: 'Projection (π)', expr: 'π Dept (Student)' },
  { id: 'join', label: 'Natural Join (⋈)', expr: 'Student ⋈ Enrolled' },
  { id: 'union', label: 'Union (∪)', expr: 'π RollNo (σ CGPA ≥ 9 (Student)) ∪ π RollNo (σ CID="OS" (Enrolled))' },
  { id: 'division', label: 'Division (÷)', expr: 'Enrolled ÷ RequiredCourses' },
];

function dedupe(rows, cols) {
  const seen = new Set();
  const out = [];
  for (const r of rows) {
    const key = cols.map((c) => r[c]).join('|');
    if (!seen.has(key)) {
      seen.add(key);
      out.push(r);
    }
  }
  return out;
}

function DataTable({ title, cols, rows }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700">
        {title} <span className="font-normal text-slate-500">({rows.length} rows)</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50/60 text-slate-600">
            <tr>
              {cols.map((c) => (
                <th key={c} className="px-3 py-1.5 font-semibold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r, i) => (
              <tr key={i} className="text-slate-800">
                {cols.map((c) => (
                  <td key={c} className="px-3 py-1.5 font-mono">{r[c]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function RelationalAlgebraLab() {
  const [op, setOp] = useState('select');
  const [deptFilter, setDeptFilter] = useState('CS');
  const [minCgpa, setMinCgpa] = useState(8.0);

  const result = useMemo(() => {
    if (op === 'select') {
      const rows = STUDENT.filter(
        (s) => (deptFilter === 'ALL' || s.Dept === deptFilter) && s.CGPA >= minCgpa,
      );
      return {
        formula: `σ ${deptFilter === 'ALL' ? '' : `Dept="${deptFilter}" ∧ `}CGPA ≥ ${minCgpa.toFixed(1)} (Student)`,
        cols: ['RollNo', 'Name', 'Dept', 'CGPA'],
        rows,
        steps: [
          'Scan each tuple in Student (4 tuples).',
          `Retain tuples satisfying Dept=${deptFilter} and CGPA ≥ ${minCgpa.toFixed(1)}.`,
          `Result contains ${rows.length} tuple(s) with identical degree (4 attributes).`,
        ],
      };
    }

    if (op === 'project') {
      const projected = STUDENT.map((s) => ({ Dept: s.Dept }));
      const unique = dedupe(projected, ['Dept']);
      return {
        formula: 'π Dept (Student)',
        cols: ['Dept'],
        rows: unique,
        steps: [
          `Extract column Dept from all 4 rows: [${projected.map((p) => p.Dept).join(', ')}].`,
          'Relational algebra uses SET semantics — automatically eliminate duplicate values.',
          `Unique tuples remaining: ${unique.length} (${unique.map((u) => u.Dept).join(', ')}).`,
        ],
      };
    }

    if (op === 'join') {
      const rows = [];
      for (const s of STUDENT) {
        for (const e of ENROLLED) {
          if (s.RollNo === e.RollNo) {
            rows.push({ RollNo: s.RollNo, Name: s.Name, Dept: s.Dept, CGPA: s.CGPA, CID: e.CID });
          }
        }
      }
      return {
        formula: 'Student ⋈ Enrolled (common attribute: RollNo)',
        cols: ['RollNo', 'Name', 'Dept', 'CGPA', 'CID'],
        rows,
        steps: [
          'Identify common attribute: RollNo.',
          'Match pairs where Student.RollNo = Enrolled.RollNo.',
          'Merge matched tuples keeping RollNo only once (degree = 4 + 2 − 1 = 5).',
        ],
      };
    }

    if (op === 'union') {
      const left = STUDENT.filter((s) => s.CGPA >= 9.0).map((s) => ({ RollNo: s.RollNo }));
      const right = ENROLLED.filter((e) => e.CID === 'OS').map((e) => ({ RollNo: e.RollNo }));
      const rows = dedupe([...left, ...right], ['RollNo']).sort((a, b) => a.RollNo - b.RollNo);
      return {
        formula: 'π RollNo (σ CGPA ≥ 9 (Student)) ∪ π RollNo (σ CID="OS" (Enrolled))',
        cols: ['RollNo'],
        rows,
        steps: [
          `Left set (CGPA ≥ 9.0): {${left.map((x) => x.RollNo).join(', ')}}`,
          `Right set (enrolled in OS): {${right.map((x) => x.RollNo).join(', ')}}`,
          `Both inputs are union-compatible (degree 1, domain RollNo). Union deduplicates RollNo=1 → {${rows.map((x) => x.RollNo).join(', ')}}.`,
        ],
      };
    }

    // Division: Enrolled ÷ RequiredCourses
    const reqSet = REQUIRED_COURSES.map((r) => r.CID);
    const candidates = dedupe(ENROLLED.map((e) => ({ RollNo: e.RollNo })), ['RollNo']);
    const rows = candidates.filter((c) => {
      const taken = new Set(ENROLLED.filter((e) => e.RollNo === c.RollNo).map((e) => e.CID));
      return reqSet.every((cid) => taken.has(cid));
    });
    return {
      formula: 'Enrolled ÷ RequiredCourses  ("students enrolled in ALL required courses")',
      cols: ['RollNo'],
      rows,
      steps: [
        `RequiredCourses = {${reqSet.join(', ')}}.`,
        'Check each RollNo in Enrolled: RollNo 1 has {DBMS, OS} ✓, RollNo 2 has {DBMS} ✗, RollNo 3 has {OS} ✗, RollNo 4 has {DBMS, OS} ✓.',
        `Output tuples that match EVERY tuple in RequiredCourses: {${rows.map((r) => r.RollNo).join(', ')}}.`,
      ],
    };
  }, [op, deptFilter, minCgpa]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {OPERATIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOp(item.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              op === item.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {op === 'select' && (
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-2.5 text-xs">
          <label className="flex items-center gap-2 font-semibold text-slate-700">
            Dept:
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="rounded border border-slate-300 bg-white px-2 py-1"
            >
              <option value="CS">CS</option>
              <option value="EC">EC</option>
              <option value="ALL">ALL</option>
            </select>
          </label>
          <label className="flex items-center gap-2 font-semibold text-slate-700">
            Min CGPA: {minCgpa.toFixed(1)}
            <input
              type="range"
              min="7.0"
              max="9.5"
              step="0.1"
              value={minCgpa}
              onChange={(e) => setMinCgpa(Number(e.target.value))}
            />
          </label>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-3">
        <DataTable title="Student" cols={['RollNo', 'Name', 'Dept', 'CGPA']} rows={STUDENT} />
        <DataTable title="Enrolled" cols={['RollNo', 'CID']} rows={ENROLLED} />
        <DataTable title="RequiredCourses" cols={['CID']} rows={REQUIRED_COURSES} />
      </div>

      <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
        <div className="font-mono text-sm font-bold text-emerald-900">{result.formula}</div>
        <ol className="list-decimal space-y-1 pl-5 text-xs text-slate-700">
          {result.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <DataTable title="Output Relation" cols={result.cols} rows={result.rows} />
      </div>
    </div>
  );
}
