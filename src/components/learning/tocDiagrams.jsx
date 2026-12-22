export function DfaEnds01Svg() {
  return (
    <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="Minimal 3-state DFA accepting binary strings ending in 01">
      {/* Start arrow */}
      <line x1="55" y1="88" x2="106" y2="88" stroke="#0f172a" strokeWidth="2.2" />
      <polygon points="106,83 116,88 106,93" fill="#0f172a" />

      {/* q0 self loop 1 */}
      <path d="M128 66 Q142 22 156 66" fill="none" stroke="#475569" strokeWidth="2" />
      <text x="142" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">1</text>

      {/* q1 self loop 0 */}
      <path d="M266 66 Q280 22 294 66" fill="none" stroke="#475569" strokeWidth="2" />
      <text x="280" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">0</text>

      {/* q0 -> q1 on 0 */}
      <line x1="166" y1="88" x2="250" y2="88" stroke="#4f46e5" strokeWidth="2.2" />
      <polygon points="250,83 258,88 250,93" fill="#4f46e5" />
      <text x="210" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">0</text>

      {/* q1 -> q2 on 1 */}
      <line x1="304" y1="88" x2="388" y2="88" stroke="#059669" strokeWidth="2.2" />
      <polygon points="388,83 396,88 388,93" fill="#059669" />
      <text x="348" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">1</text>

      {/* q2 -> q1 on 0 */}
      <path d="M402 106 Q348 142 294 106" fill="none" stroke="#475569" strokeWidth="1.9" />
      <text x="348" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">0</text>

      {/* q2 -> q0 on 1 */}
      <path d="M412 110 Q280 164 148 110" fill="none" stroke="#64748b" strokeWidth="1.7" strokeDasharray="4 3" />
      <text x="280" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#64748b">1</text>

      {/* States */}
      <circle cx="142" cy="88" r="24" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
      <text x="142" y="92" textAnchor="middle" fontSize="12" fontWeight="700">q0</text>

      <circle cx="280" cy="88" r="24" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.2" />
      <text x="280" y="92" textAnchor="middle" fontSize="12" fontWeight="700">q1</text>

      <circle cx="420" cy="88" r="24" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <circle cx="420" cy="88" r="19" fill="none" stroke="#059669" strokeWidth="1.8" />
      <text x="420" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">q2</text>
    </svg>
  );
}

export function ReToNfaSvg() {
  return (
    <svg viewBox="0 0 580 140" className="h-auto w-full" role="img" aria-label="Thompson epsilon-NFA gadgets for union and concatenation">
      <g transform="translate(20,18)">
        <text x="120" y="12" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">Concatenation: R · S</text>
        <circle cx="30" cy="58" r="13" fill="#fff" stroke="#0f172a" strokeWidth="2" />
        <rect x="65" y="40" width="46" height="36" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <text x="88" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">R</text>
        <line x1="111" y1="58" x2="145" y2="58" stroke="#4f46e5" strokeWidth="2" />
        <text x="128" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">ε</text>
        <rect x="145" y="40" width="46" height="36" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <text x="168" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">S</text>
        <circle cx="226" cy="58" r="13" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <circle cx="226" cy="58" r="9.5" fill="none" stroke="#059669" strokeWidth="1.4" />
        <line x1="43" y1="58" x2="65" y2="58" stroke="#475569" strokeWidth="2" />
        <line x1="191" y1="58" x2="213" y2="58" stroke="#475569" strokeWidth="2" />
      </g>

      <g transform="translate(305,18)">
        <text x="125" y="12" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">Union: R + S</text>
        <circle cx="24" cy="60" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2" />
        <line x1="36" y1="54" x2="86" y2="34" stroke="#4f46e5" strokeWidth="1.8" />
        <line x1="36" y1="66" x2="86" y2="86" stroke="#4f46e5" strokeWidth="1.8" />
        <text x="58" y="38" fontSize="10" fontWeight="700" fill="#4f46e5">ε</text>
        <text x="58" y="88" fontSize="10" fontWeight="700" fill="#4f46e5">ε</text>
        <rect x="86" y="20" width="66" height="28" rx="7" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.8" />
        <text x="119" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">R</text>
        <rect x="86" y="72" width="66" height="28" rx="7" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
        <text x="119" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">S</text>
        <line x1="152" y1="34" x2="202" y2="54" stroke="#4f46e5" strokeWidth="1.8" />
        <line x1="152" y1="86" x2="202" y2="66" stroke="#4f46e5" strokeWidth="1.8" />
        <circle cx="215" cy="60" r="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <circle cx="215" cy="60" r="8.5" fill="none" stroke="#059669" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

export function PumpingLemmaSvg() {
  return (
    <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="Pumping lemma xyz cycle decomposition">
      <line x1="50" y1="100" x2="180" y2="100" stroke="#475569" strokeWidth="2.4" />
      <text x="115" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">x</text>
      <circle cx="205" cy="100" r="20" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="205" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">q_k</text>
      <path d="M192 82 Q205 16 218 82" fill="none" stroke="#e11d48" strokeWidth="2.6" />
      <text x="205" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">yⁱ (i = 0,1,2…)</text>
      <line x1="225" y1="100" x2="430" y2="100" stroke="#059669" strokeWidth="2.4" />
      <text x="328" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">z</text>
      <circle cx="456" cy="100" r="20" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" />
      <circle cx="456" cy="100" r="15" fill="none" stroke="#059669" strokeWidth="1.6" />
      <text x="456" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">q_f</text>
      <text x="280" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
        Repeated state q_k guarantees |xy| ≤ p, |y| ≥ 1, and xyⁱz ∈ L for all i ≥ 0
      </text>
    </svg>
  );
}

export function CfgParseTreeSvg() {
  return (
    <svg viewBox="0 0 560 195" className="h-auto w-full" role="img" aria-label="Parse tree for id + id * id">
      {[
        [280, 28, 175, 76], [280, 28, 280, 76], [280, 28, 385, 76],
        [175, 76, 175, 132],
        [385, 76, 315, 132], [385, 76, 385, 132], [385, 76, 455, 132],
        [315, 132, 315, 172], [455, 132, 455, 172],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2" />
      ))}
      {[['E', 280, 28, false], ['E', 175, 76, false], ['+', 280, 76, true], ['E', 385, 76, false], ['id', 175, 132, true], ['E', 315, 132, false], ['*', 385, 132, true], ['E', 455, 132, false], ['id', 315, 172, true], ['id', 455, 172, true]].map(([lbl, cx, cy, leaf], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="15" fill={leaf ? '#ecfdf5' : '#eef2ff'} stroke={leaf ? '#059669' : '#4f46e5'} strokeWidth="2" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill={leaf ? '#065f46' : '#312e81'}>{lbl}</text>
        </g>
      ))}
    </svg>
  );
}

export function PdaArchitectureSvg() {
  return (
    <svg viewBox="0 0 560 165" className="h-auto w-full" role="img" aria-label="Pushdown Automaton architecture diagram">
      <rect x="40" y="22" width="170" height="36" rx="6" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
      <text x="125" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace">0 | 0 | 1 | 1 | ⊔</text>
      <text x="220" y="45" fontSize="10.5" fill="#64748b">Input Tape</text>
      <line x1="125" y1="58" x2="125" y2="86" stroke="#4f46e5" strokeWidth="2.4" />
      <rect x="65" y="86" width="120" height="52" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.2" />
      <text x="125" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">Finite Control</text>
      <text x="125" y="126" textAnchor="middle" fontSize="9.5" fill="#4f46e5">State q ∈ Q</text>
      <line x1="185" y1="112" x2="320" y2="112" stroke="#059669" strokeWidth="2.4" />
      <text x="252" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">PUSH / POP</text>
      <rect x="320" y="34" width="90" height="108" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <text x="365" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#065f46">0 (top)</text>
      <line x1="320" y1="68" x2="410" y2="68" stroke="#059669" strokeWidth="1.4" />
      <text x="365" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#065f46">0</text>
      <line x1="320" y1="104" x2="410" y2="104" stroke="#059669" strokeWidth="1.4" />
      <text x="365" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#475569">Z₀</text>
      <text x="455" y="92" fontSize="11" fontWeight="700" fill="#065f46">LIFO Stack</text>
    </svg>
  );
}

export function TmArchitectureSvg() {
  return (
    <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="Single-tape Turing Machine architecture diagram">
      {['⊔', '1', '0', '1', '1', '⊔', '⊔'].map((ch, i) => {
        const x = 105 + i * 50;
        const active = i === 4;
        return (
          <g key={i}>
            <rect x={x} y="24" width="46" height="42" rx="5" fill={active ? '#eef2ff' : '#fff'} stroke={active ? '#4f46e5' : '#334155'} strokeWidth={active ? 2.6 : 1.6} />
            <text x={x + 23} y="50" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill={active ? '#312e81' : '#0f172a'}>{ch}</text>
          </g>
        );
      })}
      <line x1="328" y1="66" x2="328" y2="96" stroke="#4f46e5" strokeWidth="2.4" />
      <rect x="200" y="96" width="256" height="44" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.2" />
      <text x="328" y="122" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">Finite Control · Read / Write · Move L / R</text>
    </svg>
  );
}
