import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';

function parseAttrs(text) {
  return text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 5);
}

export default function ErDiagramBuilderLab() {
  const [entityA, setEntityA] = useState('Student');
  const [attrsA, setAttrsA] = useState('RollNo, Name, Email');
  const [entityB, setEntityB] = useState('Course');
  const [attrsB, setAttrsB] = useState('CID, Title, Credits');
  const [relName, setRelName] = useState('Enrolled');
  const [cardinality, setCardinality] = useState('M:N');
  const [partA, setPartA] = useState('partial');
  const [partB, setPartB] = useState('partial');

  const listA = useMemo(() => parseAttrs(attrsA), [attrsA]);
  const listB = useMemo(() => parseAttrs(attrsB), [attrsB]);
  const pkA = listA[0] || 'ID_A';
  const pkB = listB[0] || 'ID_B';
  const nameA = entityA.trim() || 'EntityA';
  const nameB = entityB.trim() || 'EntityB';
  const rel = relName.trim() || 'Relates';

  const schemaOutput = useMemo(() => {
    if (cardinality === 'M:N') {
      return {
        minTables: 3,
        note: 'M:N relationships always require a separate bridge table containing both primary keys.',
        tables: [
          `${nameA}(${[pkA, ...listA.slice(1)].join(', ')})  [PK: ${pkA}]`,
          `${nameB}(${[pkB, ...listB.slice(1)].join(', ')})  [PK: ${pkB}]`,
          `${rel}(${pkA} FK, ${pkB} FK)  [PK: (${pkA}, ${pkB})]`,
        ],
      };
    }

    if (cardinality === '1:N') {
      return {
        minTables: 2,
        note: `Merge the relationship into the N-side (${nameB}) by adding ${pkA} as a Foreign Key.`,
        tables: [
          `${nameA}(${[pkA, ...listA.slice(1)].join(', ')})  [PK: ${pkA}]`,
          `${nameB}(${[pkB, ...listB.slice(1), `${pkA} FK`].join(', ')})  [PK: ${pkB}]`,
        ],
      };
    }

    // 1:1
    if (partA === 'total' && partB === 'total') {
      return {
        minTables: 1,
        note: '1:1 with total participation on both sides can be merged into a single table.',
        tables: [
          `${nameA}_${nameB}(${[pkA, ...listA.slice(1), pkB, ...listB.slice(1)].join(', ')})  [PK: ${pkA}]`,
        ],
      };
    }
    const targetSide = partB === 'total' ? nameB : nameA;
    const fkFrom = targetSide === nameB ? pkA : pkB;
    const otherName = targetSide === nameB ? nameA : nameB;
    const otherAttrs = targetSide === nameB ? listA : listB;
    const targetAttrs = targetSide === nameB ? listB : listA;
    return {
      minTables: 2,
      note: `1:1 merges the FK into ${targetSide}${targetSide === nameB && partB === 'total' ? ' (total participation side)' : targetSide === nameA && partA === 'total' ? ' (total participation side)' : ''}.`,
      tables: [
        `${otherName}(${otherAttrs.join(', ') || fkFrom})  [PK: ${fkFrom}]`,
        `${targetSide}(${[...targetAttrs, `${fkFrom} FK UNIQUE`].join(', ')})  [PK: ${targetAttrs[0] || 'ID'}]`,
      ],
    };
  }, [cardinality, listA, listB, nameA, nameB, partA, partB, pkA, pkB, rel]);

  const reset = () => {
    setEntityA('Student');
    setAttrsA('RollNo, Name, Email');
    setEntityB('Course');
    setAttrsB('CID, Title, Credits');
    setRelName('Enrolled');
    setCardinality('M:N');
    setPartA('partial');
    setPartB('partial');
  };

  const leftLabel = cardinality === 'M:N' ? 'M' : '1';
  const rightLabel = cardinality === '1:1' ? '1' : 'N';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600">
          Customize entities, attributes (first attribute is Primary Key), cardinality, and participation to inspect the live ER diagram and minimum relational schema.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2 rounded-xl border border-indigo-200 bg-indigo-50/40 p-3">
          <label className="block text-xs font-bold uppercase tracking-wide text-indigo-700">Entity A</label>
          <input
            value={entityA}
            onChange={(e) => setEntityA(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
            placeholder="Student"
          />
          <input
            value={attrsA}
            onChange={(e) => setAttrsA(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            placeholder="PK, attr1, attr2"
          />
          <select
            value={partA}
            onChange={(e) => setPartA(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
          >
            <option value="partial">Partial Participation (single line)</option>
            <option value="total">Total Participation (double line)</option>
          </select>
        </div>

        <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50/40 p-3">
          <label className="block text-xs font-bold uppercase tracking-wide text-amber-700">Relationship</label>
          <input
            value={relName}
            onChange={(e) => setRelName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
            placeholder="Enrolled"
          />
          <div className="flex gap-1.5">
            {['1:1', '1:N', 'M:N'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCardinality(c)}
                className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-bold ${
                  cardinality === c
                    ? 'bg-amber-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-amber-800">First attribute of each entity is treated as the Primary Key (underlined).</p>
        </div>

        <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3 sm:col-span-2 lg:col-span-1">
          <label className="block text-xs font-bold uppercase tracking-wide text-emerald-700">Entity B</label>
          <input
            value={entityB}
            onChange={(e) => setEntityB(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
            placeholder="Course"
          />
          <input
            value={attrsB}
            onChange={(e) => setAttrsB(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
            placeholder="PK, attr1, attr2"
          />
          <select
            value={partB}
            onChange={(e) => setPartB(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
          >
            <option value="partial">Partial Participation (single line)</option>
            <option value="total">Total Participation (double line)</option>
          </select>
        </div>
      </div>

      {/* Live SVG ER Diagram */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4">
        <svg viewBox="0 0 680 205" role="img" aria-label={`Live ER diagram linking ${nameA} and ${nameB} via ${rel} (${cardinality})`} className="mx-auto h-auto w-full min-w-[500px] max-w-2xl">
          {/* Entity A Attributes */}
          {listA.slice(0, 3).map((attr, idx) => {
            const cx = 48 + idx * 78;
            return (
              <g key={`a-${attr}-${idx}`}>
                <line x1={115} y1={85} x2={cx} y2={38} stroke="#64748b" strokeWidth="1.5" />
                <ellipse cx={cx} cy={30} rx="36" ry="15" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
                <text
                  x={cx}
                  y={34}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={idx === 0 ? '700' : '500'}
                  textDecoration={idx === 0 ? 'underline' : undefined}
                  fill="#0f172a"
                >
                  {attr.slice(0, 10)}
                </text>
              </g>
            );
          })}

          {/* Entity A Box */}
          <rect x="45" y="85" width="140" height="58" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
          <text x="115" y="119" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">
            {nameA.slice(0, 14)}
          </text>

          {/* Line A -> Rel */}
          {partA === 'total' ? (
            <>
              <line x1="185" y1="111" x2="275" y2="111" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="185" y1="117" x2="275" y2="117" stroke="#0f172a" strokeWidth="1.8" />
            </>
          ) : (
            <line x1="185" y1="114" x2="275" y2="114" stroke="#0f172a" strokeWidth="2" />
          )}
          <text x="230" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f46e5">
            {leftLabel}
          </text>
          <text x="230" y="133" textAnchor="middle" fontSize="10" fill="#64748b">
            {partA}
          </text>

          {/* Relationship Diamond */}
          <polygon points="340,74 405,114 340,154 275,114" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
          <text x="340" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">
            {rel.slice(0, 11)}
          </text>

          {/* Line Rel -> B */}
          {partB === 'total' ? (
            <>
              <line x1="405" y1="111" x2="495" y2="111" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="405" y1="117" x2="495" y2="117" stroke="#0f172a" strokeWidth="1.8" />
            </>
          ) : (
            <line x1="405" y1="114" x2="495" y2="114" stroke="#0f172a" strokeWidth="2" />
          )}
          <text x="450" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
            {rightLabel}
          </text>
          <text x="450" y="133" textAnchor="middle" fontSize="10" fill="#64748b">
            {partB}
          </text>

          {/* Entity B Attributes */}
          {listB.slice(0, 3).map((attr, idx) => {
            const cx = 478 + idx * 78;
            return (
              <g key={`b-${attr}-${idx}`}>
                <line x1={565} y1={85} x2={cx} y2={38} stroke="#64748b" strokeWidth="1.5" />
                <ellipse cx={cx} cy={30} rx="36" ry="15" fill="#f8fafc" stroke="#475569" strokeWidth="1.5" />
                <text
                  x={cx}
                  y={34}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight={idx === 0 ? '700' : '500'}
                  textDecoration={idx === 0 ? 'underline' : undefined}
                  fill="#0f172a"
                >
                  {attr.slice(0, 10)}
                </text>
              </g>
            );
          })}

          {/* Entity B Box */}
          <rect x="495" y="85" width="140" height="58" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" />
          <text x="565" y="119" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">
            {nameB.slice(0, 14)}
          </text>

          <text x="340" y="188" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
            Cardinality: {cardinality} | Minimum Relational Tables: {schemaOutput.minTables}
          </text>
        </svg>
      </div>

      {/* Generated Relational Schema */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900">Equivalent Minimum Relational Schema</h4>
          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
            {schemaOutput.minTables} {schemaOutput.minTables === 1 ? 'Table' : 'Tables'}
          </span>
        </div>
        <p className="mb-3 text-xs text-slate-600">{schemaOutput.note}</p>
        <div className="space-y-1.5 font-mono text-xs text-slate-800">
          {schemaOutput.tables.map((t, i) => (
            <div key={i} className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
