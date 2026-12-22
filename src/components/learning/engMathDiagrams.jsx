export function SetVennSvg() {
  return (
    <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="Two-set Venn diagram showing disjoint regions">
      <rect x="30" y="14" width="500" height="162" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="48" y="36" fontSize="12" fontWeight="700" fill="#475569">Universal Set U</text>
      <circle cx="235" cy="98" r="62" fill="#eef2ff" fillOpacity="0.85" stroke="#4f46e5" strokeWidth="2.2" />
      <circle cx="325" cy="98" r="62" fill="#ecfdf5" fillOpacity="0.7" stroke="#059669" strokeWidth="2.2" />
      <text x="200" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">A − B</text>
      <text x="280" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">A ∩ B</text>
      <text x="360" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">B − A</text>
      <text x="172" y="54" fontSize="13" fontWeight="700" fill="#4f46e5">A</text>
      <text x="380" y="54" fontSize="13" fontWeight="700" fill="#059669">B</text>
      <text x="280" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
        |A ∪ B| = |A| + |B| − |A ∩ B|   ·   A ⊕ B = (A − B) ∪ (B − A)
      </text>
    </svg>
  );
}

export function HasseDivisibilitySvg() {
  const nodes = [
    ['12', 280, 34],
    ['4', 200, 92],
    ['6', 360, 92],
    ['2', 200, 150],
    ['3', 360, 150],
    ['1', 280, 206],
  ];
  const edges = [
    [280, 34, 200, 92],
    [280, 34, 360, 92],
    [200, 92, 200, 150],
    [360, 92, 200, 150],
    [360, 92, 360, 150],
    [200, 150, 280, 206],
    [360, 150, 280, 206],
  ];
  return (
    <svg viewBox="0 0 560 236" className="h-auto w-full" role="img" aria-label="Hasse diagram of divisors of 12">
      {edges.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="2.2" />
      ))}
      {nodes.map(([label, cx, cy]) => (
        <g key={label}>
          <circle cx={cx} cy={cy} r="17" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.4" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{label}</text>
        </g>
      ))}
      <text x="415" y="38" fontSize="10.5" fontWeight="600" fill="#4f46e5">Greatest (1)</text>
      <text x="415" y="210" fontSize="10.5" fontWeight="600" fill="#4f46e5">Least (0)</text>
      <text x="90" y="96" fontSize="10.5" fill="#475569">LUB(4,6) = 12</text>
      <text x="90" y="154" fontSize="10.5" fill="#475569">GLB(4,6) = 2</text>
    </svg>
  );
}

export function LatticeNonLatticeSvg() {
  return (
    <svg viewBox="0 0 600 185" className="h-auto w-full" role="img" aria-label="M3 diamond and N5 pentagon non-distributive lattices">
      {/* M3 */}
      <g transform="translate(50,14)">
        <text x="100" y="12" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">M₃ (Diamond)</text>
        {[
          [100, 34, 40, 84], [100, 34, 100, 84], [100, 34, 160, 84],
          [40, 84, 100, 134], [100, 84, 100, 134], [160, 84, 100, 134],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4f46e5" strokeWidth="2" />
        ))}
        {[['1', 100, 34], ['a', 40, 84], ['b', 100, 84], ['c', 160, 84], ['0', 100, 134]].map(([lbl, cx, cy]) => (
          <g key={lbl}>
            <circle cx={cx} cy={cy} r="12" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
            <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#312e81">{lbl}</text>
          </g>
        ))}
        <text x="100" y="160" textAnchor="middle" fontSize="10" fill="#475569">Modular, NOT distributive</text>
      </g>

      {/* N5 */}
      <g transform="translate(340,14)">
        <text x="100" y="12" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">N₅ (Pentagon)</text>
        {[
          [100, 34, 40, 68], [40, 68, 40, 104], [40, 104, 100, 134],
          [100, 34, 160, 86], [160, 86, 100, 134],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e11d48" strokeWidth="2" />
        ))}
        {[['1', 100, 34], ['b', 40, 68], ['a', 40, 104], ['c', 160, 86], ['0', 100, 134]].map(([lbl, cx, cy]) => (
          <g key={lbl}>
            <circle cx={cx} cy={cy} r="12" fill="#fff1f2" stroke="#e11d48" strokeWidth="2" />
            <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#9f1239">{lbl}</text>
          </g>
        ))}
        <text x="100" y="160" textAnchor="middle" fontSize="10" fill="#475569">NOT modular, NOT distributive</text>
      </g>
    </svg>
  );
}

export function GraphK4PlanarSvg() {
  return (
    <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Planar drawing of K4 showing 4 vertices, 6 edges, and 4 faces">
      <polygon points="280,28 165,168 395,168" fill="#eef2ff" fillOpacity="0.65" stroke="#0f172a" strokeWidth="2.4" />
      <line x1="280" y1="28" x2="280" y2="122" stroke="#4f46e5" strokeWidth="2.4" />
      <line x1="165" y1="168" x2="280" y2="122" stroke="#4f46e5" strokeWidth="2.4" />
      <line x1="395" y1="168" x2="280" y2="122" stroke="#4f46e5" strokeWidth="2.4" />
      {[
        ['v1', 280, 28],
        ['v2', 165, 168],
        ['v3', 395, 168],
        ['v4', 280, 122],
      ].map(([lbl, cx, cy]) => (
        <g key={lbl}>
          <circle cx={cx} cy={cy} r="12" fill="#ffffff" stroke="#0f172a" strokeWidth="2.4" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">{lbl}</text>
        </g>
      ))}
      <text x="242" y="108" fontSize="10.5" fontWeight="700" fill="#4f46e5">F₁</text>
      <text x="310" y="108" fontSize="10.5" fontWeight="700" fill="#4f46e5">F₂</text>
      <text x="280" y="154" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f46e5">F₃</text>
      <text x="430" y="88" fontSize="10.5" fontWeight="700" fill="#475569">F₄ (outer)</text>
      <text x="280" y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
        V = 4, E = 6, F = 4  →  V − E + F = 4 − 6 + 4 = 2
      </text>
    </svg>
  );
}

export function EigenTransformSvg() {
  return (
    <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="Eigenvector scaling along the same direction versus general vector rotation">
      <line x1="70" y1="150" x2="500" y2="150" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="120" y1="175" x2="120" y2="20" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Eigenvector span */}
      <line x1="95" y1="162" x2="450" y2="20" stroke="#e0e7ff" strokeWidth="8" />
      <line x1="120" y1="150" x2="230" y2="106" stroke="#4f46e5" strokeWidth="3" />
      <line x1="120" y1="150" x2="360" y2="54" stroke="#4f46e5" strokeWidth="2.5" strokeDasharray="6 4" />
      <circle cx="230" cy="106" r="4.5" fill="#4f46e5" />
      <circle cx="360" cy="54" r="4.5" fill="#4f46e5" />
      <text x="236" y="122" fontSize="11" fontWeight="700" fill="#4f46e5">v (eigenvector)</text>
      <text x="366" y="56" fontSize="11" fontWeight="700" fill="#312e81">Av = λv (same span)</text>

      {/* Non-eigenvector */}
      <line x1="120" y1="150" x2="170" y2="50" stroke="#e11d48" strokeWidth="2.5" />
      <line x1="120" y1="150" x2="285" y2="132" stroke="#9f1239" strokeWidth="2.5" strokeDasharray="5 3" />
      <circle cx="170" cy="50" r="4" fill="#e11d48" />
      <circle cx="285" cy="132" r="4" fill="#9f1239" />
      <text x="150" y="38" fontSize="10.5" fontWeight="700" fill="#e11d48">x</text>
      <text x="292" y="138" fontSize="10.5" fontWeight="700" fill="#9f1239">Ax (rotated)</text>
    </svg>
  );
}

export function CalculusMvtSvg() {
  return (
    <svg viewBox="0 0 560 195" className="h-auto w-full" role="img" aria-label="Lagrange Mean Value Theorem showing tangent parallel to secant">
      <line x1="55" y1="160" x2="505" y2="160" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="75" y1="175" x2="75" y2="18" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Smooth curve */}
      <path d="M120 132 Q250 10 430 78" fill="none" stroke="#0f172a" strokeWidth="2.8" />
      {/* Secant line */}
      <line x1="120" y1="132" x2="430" y2="78" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
      {/* Parallel tangent at c */}
      <line x1="185" y1="73" x2="355" y2="43" stroke="#4f46e5" strokeWidth="2.5" />
      <circle cx="120" cy="132" r="4.5" fill="#0f172a" />
      <circle cx="430" cy="78" r="4.5" fill="#0f172a" />
      <circle cx="270" cy="58" r="5" fill="#4f46e5" />
      <line x1="120" y1="132" x2="120" y2="160" stroke="#cbd5e1" strokeDasharray="3 3" />
      <line x1="270" y1="58" x2="270" y2="160" stroke="#c7d2fe" strokeDasharray="3 3" />
      <line x1="430" y1="78" x2="430" y2="160" stroke="#cbd5e1" strokeDasharray="3 3" />
      <text x="120" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">a</text>
      <text x="270" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">c</text>
      <text x="430" y="176" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">b</text>
      <text x="275" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f46e5">Tangent slope = f′(c)</text>
      <text x="330" y="114" fontSize="10" fontWeight="600" fill="#475569">Secant slope = (f(b)−f(a))/(b−a)</text>
    </svg>
  );
}

export function NormalDistributionSvg() {
  return (
    <svg viewBox="0 0 580 190" className="h-auto w-full" role="img" aria-label="Normal distribution bell curve showing 68-95-99.7 empirical rule">
      {/* Shaded 3 sigma, 2 sigma, 1 sigma bands */}
      <path d="M50 148 Q125 148 165 118 Q225 46 290 36 Q355 46 415 118 Q455 148 530 148 Z" fill="#f1f5f9" />
      <path d="M135 148 L135 135 Q160 120 195 86 Q245 40 290 36 Q335 40 385 86 Q420 120 445 135 L445 148 Z" fill="#e0e7ff" />
      <path d="M212 148 L212 72 Q250 40 290 36 Q330 40 368 72 L368 148 Z" fill="#c7d2fe" />
      {/* Bell curve outline */}
      <path d="M50 148 Q125 148 165 118 Q225 46 290 36 Q355 46 415 118 Q455 148 530 148" fill="none" stroke="#4f46e5" strokeWidth="2.6" />
      <line x1="35" y1="148" x2="545" y2="148" stroke="#334155" strokeWidth="1.6" />
      <line x1="290" y1="36" x2="290" y2="148" stroke="#312e81" strokeWidth="1.4" strokeDasharray="4 3" />

      {[
        ['μ−3σ', 75], ['μ−2σ', 135], ['μ−σ', 212], ['μ', 290],
        ['μ+σ', 368], ['μ+2σ', 445], ['μ+3σ', 505],
      ].map(([lbl, x]) => (
        <text key={lbl} x={x} y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{lbl}</text>
      ))}
      <text x="290" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">68.3%</text>
      <text x="290" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3730a3">← 95.4% (±2σ) →</text>
      <text x="290" y="140" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">99.7% (±3σ)</text>
    </svg>
  );
}
