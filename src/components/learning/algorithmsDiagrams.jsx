export function AsymptoticGrowthSvg() {
  return (
    <svg viewBox="0 0 560 210" className="h-auto w-full" role="img" aria-label="Asymptotic growth curves">
      <line x1="55" y1="175" x2="515" y2="175" stroke="#334155" strokeWidth="1.8" />
      <line x1="55" y1="175" x2="55" y2="20" stroke="#334155" strokeWidth="1.8" />
      <path d="M55 168 L500 168" fill="none" stroke="#10b981" strokeWidth="2.4" />
      <path d="M55 168 Q180 150 500 140" fill="none" stroke="#0ea5e9" strokeWidth="2.4" />
      <path d="M55 168 L500 92" fill="none" stroke="#4f46e5" strokeWidth="2.4" />
      <path d="M55 168 Q260 120 430 28" fill="none" stroke="#d97706" strokeWidth="2.4" />
      <path d="M55 168 Q180 152 245 24" fill="none" stroke="#e11d48" strokeWidth="2.4" />
      <text x="506" y="171" fontSize="10.5" fontWeight="700" fill="#059669">O(1)</text>
      <text x="506" y="143" fontSize="10.5" fontWeight="700" fill="#0284c7">O(log n)</text>
      <text x="506" y="95" fontSize="10.5" fontWeight="700" fill="#4f46e5">O(n)</text>
      <text x="435" y="34" fontSize="10.5" fontWeight="700" fill="#b45309">O(n²)</text>
      <text x="252" y="30" fontSize="10.5" fontWeight="700" fill="#be123c">O(2ⁿ)</text>
      <text x="285" y="198" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Input size n →</text>
    </svg>
  );
}

export function SortingPartitionSvg() {
  const arr = [
    ['12', '#eef2ff', '#4f46e5'], ['7', '#eef2ff', '#4f46e5'], ['19', '#eef2ff', '#4f46e5'],
    ['29', '#4f46e5', '#312e81'], ['45', '#fff1f2', '#e11d48'], ['38', '#fff1f2', '#e11d48'],
  ];
  return (
    <svg viewBox="0 0 560 125" className="h-auto w-full" role="img" aria-label="Quick Sort partition around pivot 29">
      {arr.map(([v, fill, stroke], i) => {
        const x = 110 + i * 58;
        const isPivot = v === '29';
        return (
          <g key={v}>
            <rect x={x} y="34" width="50" height="44" rx="8" fill={fill} stroke={stroke} strokeWidth="2.2" />
            <text x={x + 25} y="60" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill={isPivot ? '#fff' : '#0f172a'}>{v}</text>
          </g>
        );
      })}
      <text x="195" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">≤ Pivot</text>
      <text x="310" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">Pivot (final slot)</text>
      <text x="405" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">&gt; Pivot</text>
    </svg>
  );
}

export function RecursionTreeSvg() {
  return (
    <svg viewBox="0 0 580 185" className="h-auto w-full" role="img" aria-label="Merge Sort recursion tree summing to cn per level">
      {/* Edges */}
      {[[220, 32, 130, 82], [220, 32, 310, 82], [130, 82, 85, 132], [130, 82, 175, 132], [310, 82, 265, 132], [310, 82, 355, 132]].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2" />
      ))}
      {[['cn', 220, 32], ['cn/2', 130, 82], ['cn/2', 310, 82], ['cn/4', 85, 132], ['cn/4', 175, 132], ['cn/4', 265, 132], ['cn/4', 355, 132]].map(([lbl, cx, cy], i) => (
        <g key={i}>
          <rect x={cx - 26} y={cy - 14} width="52" height="28" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.8" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#312e81">{lbl}</text>
        </g>
      ))}
      <text x="455" y="36" fontSize="11" fontWeight="700" fill="#475569">Level 0 → cn</text>
      <text x="455" y="86" fontSize="11" fontWeight="700" fill="#475569">Level 1 → cn</text>
      <text x="455" y="136" fontSize="11" fontWeight="700" fill="#475569">Level 2 → cn</text>
      <text x="290" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">log₂ n levels × cn per level = Θ(n log n)</text>
    </svg>
  );
}

export function HuffmanTreeSvg() {
  return (
    <svg viewBox="0 0 560 215" className="h-auto w-full" role="img" aria-label="Huffman coding tree for frequencies A45 B13 C12 D16 E9 F5">
      {[
        [280, 28, 175, 76, '0'], [280, 28, 365, 76, '1'],
        [365, 76, 305, 124, '0'], [365, 76, 425, 124, '1'],
        [305, 124, 265, 168, '0'], [305, 124, 345, 168, '1'],
        [425, 124, 395, 168, '0'], [425, 124, 465, 168, '1'],
      ].map(([x1, y1, x2, y2, bit], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2" />
          <text x={(x1 + x2) / 2 + (bit === '0' ? -8 : 8)} y={(y1 + y2) / 2 - 2} fontSize="10" fontWeight="700" fill="#4f46e5">{bit}</text>
        </g>
      ))}
      {[['100', 280, 28, false], ['A:45', 175, 76, true], ['55', 365, 76, false], ['25', 305, 124, false], ['30', 425, 124, false], ['C:12', 265, 168, true], ['B:13', 345, 168, true], ['14', 395, 168, false], ['D:16', 465, 168, true]].map(([lbl, cx, cy, leaf]) => (
        <g key={lbl}>
          <rect x={cx - 21} y={cy - 13} width="42" height="26" rx="6" fill={leaf ? '#ecfdf5' : '#eef2ff'} stroke={leaf ? '#059669' : '#4f46e5'} strokeWidth="1.8" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill={leaf ? '#065f46' : '#312e81'}>{lbl}</text>
        </g>
      ))}
      <text x="395" y="198" textAnchor="middle" fontSize="9.5" fill="#64748b">14 merges F:5 + E:9 (4-bit codes)</text>
    </svg>
  );
}

export function DpLcsDependencySvg() {
  return (
    <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="DP cell dependency diagram for LCS">
      <rect x="170" y="32" width="100" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <text x="220" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#475569">dp[i−1][j−1]</text>
      <rect x="290" y="32" width="100" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <text x="340" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#475569">dp[i−1][j]</text>
      <rect x="170" y="102" width="100" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <text x="220" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#475569">dp[i][j−1]</text>
      <rect x="290" y="102" width="100" height="52" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="340" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#312e81">dp[i][j]</text>
      <line x1="255" y1="84" x2="296" y2="105" stroke="#059669" strokeWidth="2.4" />
      <line x1="340" y1="84" x2="340" y2="102" stroke="#4f46e5" strokeWidth="2.4" />
      <line x1="270" y1="128" x2="290" y2="128" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="410" y="118" fontSize="10.5" fontWeight="700" fill="#059669">Match: 1 + diag</text>
      <text x="410" y="136" fontSize="10.5" fontWeight="700" fill="#4f46e5">Else: max(top, left)</text>
    </svg>
  );
}

export function DijkstraRelaxSvg() {
  return (
    <svg viewBox="0 0 560 125" className="h-auto w-full" role="img" aria-label="Edge relaxation in Dijkstra algorithm">
      <circle cx="155" cy="64" r="26" fill="#4f46e5" stroke="#312e81" strokeWidth="2.4" />
      <text x="155" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">u</text>
      <text x="155" y="76" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#e0e7ff">d=3</text>

      <line x1="181" y1="64" x2="365" y2="64" stroke="#4f46e5" strokeWidth="2.8" />
      <polygon points="365,58 377,64 365,70" fill="#4f46e5" />
      <rect x="242" y="34" width="76" height="22" rx="6" fill="#eef2ff" stroke="#4f46e5" />
      <text x="280" y="49" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">w(u,v) = 2</text>

      <circle cx="404" cy="64" r="26" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" />
      <text x="404" y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">v</text>
      <text x="404" y="76" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#059669">8 → 5</text>

      <text x="280" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
        Since dist[u] + w(u, v) = 3 + 2 = 5 &lt; 8, update dist[v] = 5
      </text>
    </svg>
  );
}

export function MstCutSvg() {
  return (
    <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="MST cut property showing lightest crossing edge">
      <rect x="65" y="24" width="160" height="122" rx="18" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.8" strokeDasharray="5 3" />
      <rect x="335" y="24" width="160" height="122" rx="18" fill="#f8fafc" stroke="#64748b" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="145" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">Cut Set S</text>
      <text x="415" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">V \ S</text>

      <line x1="175" y1="68" x2="385" y2="68" stroke="#cbd5e1" strokeWidth="2.2" />
      <text x="280" y="61" textAnchor="middle" fontSize="10.5" fill="#64748b">w = 6</text>

      <line x1="175" y1="108" x2="385" y2="108" stroke="#059669" strokeWidth="3.5" />
      <text x="280" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">w = 2 (Safe MST edge)</text>

      {[['A', 175, 68], ['B', 175, 108], ['C', 385, 68], ['D', 385, 108]].map(([l, x, y]) => (
        <g key={l}>
          <circle cx={x} cy={y} r="14" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700">{l}</text>
        </g>
      ))}
      <line x1="280" y1="14" x2="280" y2="160" stroke="#e11d48" strokeWidth="1.6" strokeDasharray="4 4" />
    </svg>
  );
}

export function ComplexityClassesSvg() {
  return (
    <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Euler diagram of P, NP, NP-Complete, and NP-Hard assuming P not equal NP">
      <ellipse cx="280" cy="120" rx="190" ry="70" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <ellipse cx="280" cy="70" rx="145" ry="52" fill="#fff1f2" fillOpacity="0.72" stroke="#e11d48" strokeWidth="2" />
      <ellipse cx="235" cy="142" rx="78" ry="30" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="280" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9f1239">NP-Hard (e.g., Halting Problem)</text>
      <text x="280" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">NP-Complete (SAT, 3-SAT, Clique)</text>
      <text x="385" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">NP</text>
      <text x="235" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">P (2-SAT, MST)</text>
    </svg>
  );
}
