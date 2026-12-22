export function CompilerPhasesSvg() {
  const phases = [
    ['Lexical', '#eef2ff', '#4f46e5'],
    ['Syntax', '#e0f2fe', '#0284c7'],
    ['Semantic', '#ede9fe', '#7c3aed'],
    ['IR Gen', '#fef3c7', '#d97706'],
    ['Optimize', '#ecfdf5', '#059669'],
    ['Code Gen', '#f1f5f9', '#334155'],
  ];
  return (
    <svg viewBox="0 0 600 135" className="h-auto w-full" role="img" aria-label="Six phases of a compiler">
      {phases.map(([lbl, fill, stroke], i) => {
        const x = 18 + i * 96;
        return (
          <g key={lbl}>
            <rect x={x} y="32" width="80" height="44" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
            <text x={x + 40} y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{lbl}</text>
            {i < phases.length - 1 && (
              <line x1={x + 80} y1="54" x2={x + 96} y2="54" stroke="#475569" strokeWidth="2" />
            )}
          </g>
        );
      })}
      <rect x="65" y="92" width="470" height="28" rx="6" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="300" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
        Shared Symbol Table &amp; Error Handler (all phases)
      </text>
    </svg>
  );
}

export function LrHierarchySvg() {
  return (
    <svg viewBox="0 0 560 185" className="h-auto w-full" role="img" aria-label="Deterministic LR parser class hierarchy">
      <ellipse cx="280" cy="94" rx="235" ry="74" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
      <ellipse cx="280" cy="96" rx="185" ry="56" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <ellipse cx="280" cy="98" rx="135" ry="40" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
      <ellipse cx="280" cy="100" rx="85" ry="26" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="280" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">CLR(1) — Largest Table</text>
      <text x="280" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">LALR(1) (Yacc / Bison)</text>
      <text x="280" y="80" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">SLR(1)</text>
      <text x="280" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">LR(0)</text>
    </svg>
  );
}

export function TacRepresentationsSvg() {
  return (
    <svg viewBox="0 0 580 140" className="h-auto w-full" role="img" aria-label="Comparison of quadruple and triple representations">
      <g transform="translate(20,18)">
        <rect width="250" height="104" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <text x="125" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">Quadruple (Explicit Temp)</text>
        <text x="24" y="48" fontSize="10.5" fontFamily="monospace" fill="#0f172a">(0)  *   b   c   t1</text>
        <text x="24" y="70" fontSize="10.5" fontFamily="monospace" fill="#0f172a">(1)  +   a   t1  t2</text>
        <text x="24" y="92" fontSize="9.5" fill="#4f46e5">Easy to reorder during optimization</text>
      </g>
      <g transform="translate(310,18)">
        <rect width="250" height="104" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <text x="125" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">Triple (Row Reference)</text>
        <text x="24" y="48" fontSize="10.5" fontFamily="monospace" fill="#0f172a">(0)  *   b   c</text>
        <text x="24" y="70" fontSize="10.5" fontFamily="monospace" fill="#0f172a">(1)  +   a  (0)</text>
        <text x="24" y="92" fontSize="9.5" fill="#059669">Saves temp names; indirect aids move</text>
      </g>
    </svg>
  );
}

export function BasicBlockCfgSvg() {
  return (
    <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="Basic blocks connected in a control flow graph">
      <rect x="215" y="14" width="130" height="36" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="280" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">B1: if i &lt; n</text>

      <line x1="250" y1="50" x2="155" y2="82" stroke="#059669" strokeWidth="2" />
      <line x1="310" y1="50" x2="405" y2="82" stroke="#e11d48" strokeWidth="2" />
      <text x="188" y="64" fontSize="9.5" fontWeight="700" fill="#059669">True</text>
      <text x="372" y="64" fontSize="9.5" fontWeight="700" fill="#be123c">False</text>

      <rect x="90" y="82" width="130" height="36" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="155" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">B2: Loop Body</text>

      <rect x="340" y="82" width="130" height="36" rx="8" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
      <text x="405" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9f1239">B3: Exit Block</text>

      <path d="M90 100 H46 V32 H215" fill="none" stroke="#4f46e5" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="280" y="154" textAnchor="middle" fontSize="10.5" fill="#475569">
        Back edge B2 → B1 forms a loop in the Control Flow Graph
      </text>
    </svg>
  );
}

export function ActivationRecordSvg() {
  const fields = [
    ['Actual Parameters', '#eef2ff', '#4f46e5'],
    ['Return Address', '#e0f2fe', '#0284c7'],
    ['Control Link (Dynamic) & Access Link (Static)', '#fef3c7', '#d97706'],
    ['Saved Registers', '#f8fafc', '#64748b'],
    ['Local Variables & Temporaries', '#ecfdf5', '#059669'],
  ];
  return (
    <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Activation record stack frame layout">
      {fields.map(([lbl, fill, stroke], i) => (
        <g key={lbl} transform={`translate(115, ${18 + i * 35})`}>
          <rect width="330" height="31" rx="6" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <text x="165" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{lbl}</text>
        </g>
      ))}
      <text x="465" y="38" fontSize="10" fontWeight="700" fill="#475569">Higher Addr</text>
      <text x="465" y="178" fontSize="10" fontWeight="700" fill="#059669">Stack Top ↓</text>
    </svg>
  );
}
