export function Kmap3VarSvg() {
  return (
    <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="3-variable K-map showing C complement quad and AB complement pair">
      <text x="120" y="32" fontSize="12" fontWeight="700" fill="#334155">BC</text>
      <text x="68" y="88" fontSize="12" fontWeight="700" fill="#334155">A</text>
      <line x1="88" y1="22" x2="148" y2="54" stroke="#94a3b8" strokeWidth="1.5" />

      {['00', '01', '11', '10'].map((label, i) => (
        <text key={label} x={190 + i * 85} y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">
          {label}
        </text>
      ))}
      <text x="125" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">0</text>
      <text x="125" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">1</text>

      {/* Grid */}
      <rect x="148" y="54" width="340" height="110" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <line x1="233" y1="54" x2="233" y2="164" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="318" y1="54" x2="318" y2="164" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="403" y1="54" x2="403" y2="164" stroke="#cbd5e1" strokeWidth="1.5" />
      <line x1="148" y1="109" x2="488" y2="109" stroke="#cbd5e1" strokeWidth="1.5" />

      {/* Wrap quad C' highlight */}
      <rect x="154" y="60" width="73" height="98" rx="8" fill="#eef2ff" fillOpacity="0.85" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5 3" />
      <rect x="409" y="60" width="73" height="98" rx="8" fill="#eef2ff" fillOpacity="0.85" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5 3" />

      {/* Pair AB' highlight */}
      <rect x="158" y="116" width="150" height="38" rx="8" fill="#ecfdf5" fillOpacity="0.7" stroke="#059669" strokeWidth="2" />

      {/* Values row 0 */}
      {[['1', 'm0'], ['0', 'm1'], ['0', 'm3'], ['1', 'm2']].map(([val, m], i) => (
        <g key={m}>
          <text x={190 + i * 85} y="88" textAnchor="middle" fontSize="16" fontWeight="700" fill={val === '1' ? '#0f172a' : '#94a3b8'}>{val}</text>
          <text x={222 + i * 85} y="102" textAnchor="end" fontSize="9" fill="#64748b">{m}</text>
        </g>
      ))}
      {/* Values row 1 */}
      {[['1', 'm4'], ['1', 'm5'], ['0', 'm7'], ['1', 'm6']].map(([val, m], i) => (
        <g key={m}>
          <text x={190 + i * 85} y="142" textAnchor="middle" fontSize="16" fontWeight="700" fill={val === '1' ? '#0f172a' : '#94a3b8'}>{val}</text>
          <text x={222 + i * 85} y="156" textAnchor="end" fontSize="9" fill="#64748b">{m}</text>
        </g>
      ))}

      <text x="148" y="188" fontSize="11" fontWeight="700" fill="#4f46e5">Quad {`{m0, m2, m4, m6}`} = C′</text>
      <text x="336" y="188" fontSize="11" fontWeight="700" fill="#059669">Pair {`{m4, m5}`} = AB′</text>
    </svg>
  );
}

export function Kmap4VarCornersSvg() {
  const rows = ['00', '01', '11', '10'];
  const cells = [
    ['1', '0', '0', '1'],
    ['0', '0', '0', '0'],
    ['0', '0', '0', '0'],
    ['1', '0', '0', '1'],
  ];
  const minterms = [
    ['m0', 'm1', 'm3', 'm2'],
    ['m4', 'm5', 'm7', 'm6'],
    ['m12', 'm13', 'm15', 'm14'],
    ['m8', 'm9', 'm11', 'm10'],
  ];

  return (
    <svg viewBox="0 0 560 245" className="h-auto w-full" role="img" aria-label="4-variable K-map showing corner quad B complement D complement">
      <text x="135" y="28" fontSize="11" fontWeight="700" fill="#334155">CD</text>
      <text x="90" y="64" fontSize="11" fontWeight="700" fill="#334155">AB</text>
      {rows.map((label, i) => (
        <text key={`c-${label}`} x={198 + i * 70} y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">{label}</text>
      ))}
      {rows.map((label, i) => (
        <text key={`r-${label}`} x="142" y={73 + i * 42} textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">{label}</text>
      ))}

      <rect x="163" y="48" width="280" height="168" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      {[1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={163 + i * 70} y1="48" x2={163 + i * 70} y2="216" stroke="#cbd5e1" strokeWidth="1.2" />
          <line x1="163" y1={48 + i * 42} x2="443" y2={48 + i * 42} stroke="#cbd5e1" strokeWidth="1.2" />
        </g>
      ))}

      {[
        [167, 52],
        [377, 52],
        [167, 178],
        [377, 178],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="62" height="34" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" strokeDasharray="4 2" />
      ))}

      {cells.map((row, r) =>
        row.map((val, c) => (
          <g key={`${r}-${c}`}>
            <text x={198 + c * 70} y={73 + r * 42} textAnchor="middle" fontSize="14" fontWeight="700" fill={val === '1' ? '#4f46e5' : '#cbd5e1'}>{val}</text>
            <text x={227 + c * 70} y={85 + r * 42} textAnchor="end" fontSize="8.5" fill="#64748b">{minterms[r][c]}</text>
          </g>
        ))
      )}

      <text x="303" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">
        Corner Quad {`{m0, m2, m8, m10}`} = B′D′
      </text>
    </svg>
  );
}

export function Ieee754SingleSvg() {
  return (
    <svg viewBox="0 0 640 165" className="h-auto w-full" role="img" aria-label="IEEE-754 32-bit floating-point layout for minus 13.25">
      <text x="320" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        −13.25 = −1.10101₂ × 2³  →  0xC1540000
      </text>

      {/* Sign */}
      <rect x="28" y="46" width="60" height="58" rx="6" fill="#fee2e2" stroke="#e11d48" strokeWidth="2" />
      <text x="58" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9f1239">Sign (1b)</text>
      <text x="58" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="#881337" fontFamily="monospace">1</text>
      <text x="58" y="122" textAnchor="middle" fontSize="10" fill="#64748b">bit 31</text>

      {/* Exponent */}
      <rect x="96" y="46" width="180" height="58" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="186" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730a3">Exponent (8b, bias 127)</text>
      <text x="186" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="#312e81" fontFamily="monospace">10000010</text>
      <text x="186" y="122" textAnchor="middle" fontSize="10" fill="#64748b">bits 30–23 (E = 130)</text>

      {/* Mantissa */}
      <rect x="284" y="46" width="328" height="58" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="448" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">Fraction / Mantissa (23b, hidden 1.)</text>
      <text x="448" y="92" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064e3b" fontFamily="monospace">10101000000000000000000</text>
      <text x="448" y="122" textAnchor="middle" fontSize="10" fill="#64748b">bits 22–0</text>

      <text x="320" y="148" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
        Value = (−1)¹ × (1 + 0.65625) × 2^(130 − 127) = −1.65625 × 8 = −13.25
      </text>
    </svg>
  );
}

export function TwosComplementWheelSvg() {
  const entries = [
    ['0000', '0'], ['0001', '+1'], ['0010', '+2'], ['0011', '+3'],
    ['0100', '+4'], ['0101', '+5'], ['0110', '+6'], ['0111', '+7'],
    ['1000', '−8'], ['1001', '−7'], ['1010', '−6'], ['1011', '−5'],
    ['1100', '−4'], ['1101', '−3'], ['1110', '−2'], ['1111', '−1'],
  ];
  return (
    <svg viewBox="0 0 600 135" className="h-auto w-full" role="img" aria-label="4-bit two's complement range from minus 8 to plus 7 showing overflow boundary">
      <line x1="25" y1="68" x2="575" y2="68" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="296" y="34" width="8" height="68" rx="3" fill="#e11d48" />
      <text x="300" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be123c">Overflow Boundary (+7 ↔ −8)</text>

      {entries.map(([bin, dec], idx) => {
        const x = 35 + idx * 35;
        const isPos = idx < 8;
        const isBoundary = idx === 7 || idx === 8;
        return (
          <g key={bin}>
            <circle cx={x} cy="68" r={isBoundary ? 6 : 4} fill={isPos ? '#4f46e5' : '#0f172a'} />
            <text x={x} y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isBoundary ? '#be123c' : '#0f172a'}>{dec}</text>
            <text x={x} y="88" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#64748b">{bin}</text>
          </g>
        );
      })}

      <text x="160" y="118" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#4f46e5">0 to +7 (MSB = 0)</text>
      <text x="440" y="118" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">−8 to −1 (MSB = 1)</text>
    </svg>
  );
}

export function FullAdderSvg() {
  return (
    <svg viewBox="0 0 640 190" className="h-auto w-full" role="img" aria-label="Full adder built from two half adders and an OR gate">
      {/* Inputs */}
      <text x="18" y="54" fontSize="12" fontWeight="700" fill="#0f172a">A</text>
      <text x="18" y="88" fontSize="12" fontWeight="700" fill="#0f172a">B</text>
      <text x="18" y="148" fontSize="12" fontWeight="700" fill="#0f172a">C_in</text>

      <line x1="36" y1="50" x2="90" y2="50" stroke="#475569" strokeWidth="2" />
      <line x1="36" y1="84" x2="90" y2="84" stroke="#475569" strokeWidth="2" />
      <line x1="52" y1="144" x2="225" y2="144" stroke="#475569" strokeWidth="2" />

      {/* HA1 */}
      <rect x="90" y="34" width="110" height="72" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="145" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">Half Adder 1</text>
      <text x="145" y="82" textAnchor="middle" fontSize="10" fill="#4f46e5">S₁ = A⊕B, C₁ = AB</text>

      {/* HA1 to HA2 */}
      <path d="M200 54 H260" fill="none" stroke="#475569" strokeWidth="2" />
      <text x="230" y="46" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">A⊕B</text>

      {/* C_in into HA2 */}
      <path d="M225 144 V88 H260" fill="none" stroke="#475569" strokeWidth="2" />

      {/* HA2 */}
      <rect x="260" y="34" width="115" height="72" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="317" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">Half Adder 2</text>
      <text x="317" y="82" textAnchor="middle" fontSize="10" fill="#4f46e5">S = S₁⊕C_in</text>

      {/* Sum output */}
      <line x1="375" y1="54" x2="535" y2="54" stroke="#059669" strokeWidth="2.4" />
      <text x="544" y="58" fontSize="12" fontWeight="700" fill="#059669">Sum</text>

      {/* Carries to OR gate */}
      <path d="M200 92 H214 V156 H430" fill="none" stroke="#475569" strokeWidth="2" />
      <path d="M375 90 H396 V132 H430" fill="none" stroke="#475569" strokeWidth="2" />
      <text x="412" y="124" fontSize="9.5" fill="#475569">C₂</text>
      <text x="315" y="168" fontSize="9.5" fill="#475569">C₁ = A·B</text>

      {/* OR gate */}
      <path d="M424 118 Q438 144 424 170 H454 Q482 170 496 144 Q482 118 454 118 Z" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
      <text x="458" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">OR</text>

      <line x1="496" y1="144" x2="535" y2="144" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="544" y="148" fontSize="12" fontWeight="700" fill="#4f46e5">C_out</text>
    </svg>
  );
}

export function Mux4x1Svg() {
  return (
    <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="4 to 1 MUX implementing F(A,B,C) = sum m(1,2,5,7)">
      {[
        ['I₀ = C', 56],
        ['I₁ = C′', 92],
        ['I₂ = C', 128],
        ['I₃ = C', 164],
      ].map(([label, y]) => (
        <g key={y}>
          <line x1="125" y1={y} x2="225" y2={y} stroke="#475569" strokeWidth="2.2" />
          <text x="115" y={y + 4} textAnchor="end" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#0f172a">{label}</text>
        </g>
      ))}

      {/* MUX trapezoid */}
      <polygon points="225,30 335,62 335,158 225,190" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.5" />
      <text x="280" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="#312e81">4 × 1</text>
      <text x="280" y="124" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f46e5">MUX</text>

      {/* Select lines */}
      <line x1="262" y1="179" x2="262" y2="200" stroke="#0f172a" strokeWidth="2" />
      <line x1="298" y1="169" x2="298" y2="200" stroke="#0f172a" strokeWidth="2" />
      <text x="262" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">S₁=A</text>
      <text x="298" y="212" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">S₀=B</text>

      {/* Output */}
      <line x1="335" y1="110" x2="405" y2="110" stroke="#4f46e5" strokeWidth="2.5" />
      <text x="415" y="114" fontSize="12" fontWeight="700" fill="#4f46e5">F(A,B,C)</text>
      <text x="415" y="130" fontSize="10.5" fill="#64748b">Σm(1, 2, 5, 7)</text>
    </svg>
  );
}

export function Mod4RippleSvg() {
  return (
    <svg viewBox="0 0 640 175" className="h-auto w-full" role="img" aria-label="2-bit Mod-4 ripple counter using two T flip-flops">
      {/* Logic 1 rail */}
      <text x="22" y="64" fontSize="11" fontWeight="700" fill="#059669">Logic 1</text>
      <line x1="70" y1="60" x2="365" y2="60" stroke="#059669" strokeWidth="2" />
      <circle cx="145" cy="60" r="3.5" fill="#059669" />
      <path d="M145 60 V82 H180" fill="none" stroke="#059669" strokeWidth="2" />
      <path d="M365 60 V82 H385" fill="none" stroke="#059669" strokeWidth="2" />

      {/* CLK */}
      <text x="22" y="128" fontSize="12" fontWeight="700" fill="#4f46e5">CLK</text>
      <line x1="56" y1="124" x2="173" y2="124" stroke="#4f46e5" strokeWidth="2.2" />
      <circle cx="176" cy="124" r="4" fill="#fff" stroke="#4f46e5" strokeWidth="2" />

      {/* FF0 */}
      <rect x="180" y="66" width="110" height="82" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
      <text x="235" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">FF0 (T)</text>
      <text x="193" y="88" fontSize="10" fontWeight="700" fill="#059669">T</text>
      <text x="278" y="88" textAnchor="end" fontSize="10" fontWeight="700" fill="#334155">Q₀</text>

      {/* Q0 to FF1 clock */}
      <line x1="290" y1="84" x2="345" y2="84" stroke="#4f46e5" strokeWidth="2.2" />
      <circle cx="345" cy="84" r="3.5" fill="#4f46e5" />
      <line x1="345" y1="84" x2="345" y2="28" stroke="#4f46e5" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="345" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f46e5">Q₀ (f/2)</text>
      <path d="M345 84 V124 H378" fill="none" stroke="#4f46e5" strokeWidth="2.2" />
      <circle cx="381" cy="124" r="4" fill="#fff" stroke="#4f46e5" strokeWidth="2" />

      {/* FF1 */}
      <rect x="385" y="66" width="110" height="82" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
      <text x="440" y="103" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">FF1 (T)</text>
      <text x="398" y="88" fontSize="10" fontWeight="700" fill="#059669">T</text>
      <text x="483" y="88" textAnchor="end" fontSize="10" fontWeight="700" fill="#334155">Q₁</text>

      <line x1="495" y1="84" x2="545" y2="84" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="554" y="88" fontSize="11.5" fontWeight="700" fill="#4f46e5">Q₁ (f/4)</text>

      <text x="320" y="166" textAnchor="middle" fontSize="10.5" fill="#64748b">
        Count sequence (Q₁Q₀): 00 → 01 → 10 → 11 → 00 (negative-edge triggered)
      </text>
    </svg>
  );
}

export function FsmComparisonSvg() {
  return (
    <svg viewBox="0 0 640 165" className="h-auto w-full" role="img" aria-label="Block diagram comparing Moore and Mealy finite state machines">
      {/* Moore */}
      <g transform="translate(15,18)">
        <text x="140" y="12" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Moore Machine</text>
        <rect x="16" y="42" width="76" height="44" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" />
        <text x="54" y="68" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Next State</text>
        <rect x="112" y="42" width="66" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <text x="145" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="#312e81">State FF</text>
        <rect x="198" y="42" width="74" height="44" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
        <text x="235" y="68" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065f46">Output</text>
        <line x1="0" y1="64" x2="16" y2="64" stroke="#475569" strokeWidth="1.8" />
        <line x1="92" y1="64" x2="112" y2="64" stroke="#475569" strokeWidth="1.8" />
        <line x1="178" y1="64" x2="198" y2="64" stroke="#475569" strokeWidth="1.8" />
        <line x1="272" y1="64" x2="290" y2="64" stroke="#059669" strokeWidth="2" />
        <path d="M188 64 V104 H54 V86" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="140" y="128" textAnchor="middle" fontSize="10" fill="#475569">Output = f(Present State)</text>
      </g>

      {/* Mealy */}
      <g transform="translate(335,18)">
        <text x="140" y="12" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Mealy Machine</text>
        <rect x="16" y="42" width="76" height="44" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" />
        <text x="54" y="68" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">Next State</text>
        <rect x="112" y="42" width="66" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <text x="145" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="#312e81">State FF</text>
        <rect x="198" y="42" width="74" height="44" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <text x="235" y="68" textAnchor="middle" fontSize="10" fontWeight="600" fill="#92400e">Output</text>
        <line x1="0" y1="64" x2="16" y2="64" stroke="#475569" strokeWidth="1.8" />
        <line x1="92" y1="64" x2="112" y2="64" stroke="#475569" strokeWidth="1.8" />
        <line x1="178" y1="64" x2="198" y2="64" stroke="#475569" strokeWidth="1.8" />
        <line x1="272" y1="64" x2="290" y2="64" stroke="#d97706" strokeWidth="2" />
        <path d="M188 64 V104 H54 V86" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Direct input to output path */}
        <path d="M6 64 V28 H235 V42" fill="none" stroke="#d97706" strokeWidth="1.8" />
        <text x="140" y="128" textAnchor="middle" fontSize="10" fill="#92400e">Output = f(Present State, Input)</text>
      </g>
    </svg>
  );
}
