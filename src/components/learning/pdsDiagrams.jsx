export function RecursionStackSvg() {
  const frames = [
    ['fact(1) → returns 1 (base case)', '#ecfdf5', '#059669', '#065f46'],
    ['fact(2) → waits for 2 × fact(1)', '#eef2ff', '#4f46e5', '#312e81'],
    ['fact(3) → waits for 3 × fact(2)', '#eef2ff', '#4f46e5', '#312e81'],
    ['fact(4) → waits for 4 × fact(3)', '#f8fafc', '#334155', '#0f172a'],
  ];
  return (
    <svg viewBox="0 0 560 205" className="h-auto w-full" role="img" aria-label="Call stack frames for fact(4)">
      {frames.map(([label, fill, stroke, text], idx) => (
        <g key={label} transform={`translate(110, ${20 + idx * 42})`}>
          <rect width="340" height="34" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
          <text x="170" y="21" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="monospace" fill={text}>
            {label}
          </text>
        </g>
      ))}
      <text x="58" y="42" fontSize="10.5" fontWeight="700" fill="#059669">TOP</text>
      <text x="48" y="168" fontSize="10.5" fontWeight="700" fill="#475569">BASE</text>
      <text x="280" y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
        Unwinds: 1 → 2×1=2 → 3×2=6 → 4×6=24
      </text>
    </svg>
  );
}

export function LinkedListSvg() {
  const vals = [10, 20, 30];
  return (
    <svg viewBox="0 0 560 115" className="h-auto w-full" role="img" aria-label="Singly linked list diagram">
      <rect x="24" y="40" width="60" height="32" rx="6" fill="#0f172a" />
      <text x="54" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">HEAD</text>
      <line x1="84" y1="56" x2="118" y2="56" stroke="#4f46e5" strokeWidth="2.4" />
      <polygon points="118,51 128,56 118,61" fill="#4f46e5" />

      {vals.map((val, i) => {
        const x = 130 + i * 124;
        return (
          <g key={val}>
            <rect x={x} y="34" width="88" height="44" rx="8" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
            <line x1={x + 52} y1="34" x2={x + 52} y2="78" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x={x + 26} y="60" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#0f172a">{val}</text>
            <text x={x + 70} y="60" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#4f46e5">next</text>
            <line x1={x + 88} y1="56" x2={x + 118} y2="56" stroke="#4f46e5" strokeWidth="2.2" />
            <polygon points={`${x + 118},51 ${x + 126},56 ${x + 118},61`} fill="#4f46e5" />
          </g>
        );
      })}
      <rect x="502" y="42" width="44" height="28" rx="5" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="524" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#475569">NULL</text>
    </svg>
  );
}

export function BstExampleSvg() {
  const nodes = [
    [50, 280, 32], [30, 175, 92], [70, 385, 92],
    [20, 120, 152], [40, 230, 152], [60, 330, 152], [80, 440, 152],
  ];
  const edges = [
    [280, 32, 175, 92], [280, 32, 385, 92],
    [175, 92, 120, 152], [175, 92, 230, 152],
    [385, 92, 330, 152], [385, 92, 440, 152],
  ];
  return (
    <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="Binary Search Tree diagram">
      {edges.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="2.2" />
      ))}
      {nodes.map(([v, cx, cy]) => (
        <g key={v}>
          <circle cx={cx} cy={cy} r="17" fill={v === 50 ? '#eef2ff' : '#ffffff'} stroke={v === 50 ? '#4f46e5' : '#0f172a'} strokeWidth="2.2" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="monospace" fill="#0f172a">{v}</text>
        </g>
      ))}
      <text x="280" y="182" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#4f46e5">
        Inorder: 20 &lt; 30 &lt; 40 &lt; 50 &lt; 60 &lt; 70 &lt; 80
      </text>
    </svg>
  );
}

export function HeapArraySvg() {
  const heap = [90, 70, 80, 40, 50, 60];
  const coords = [
    [280, 30], [185, 84], [375, 84], [135, 136], [235, 136], [325, 136],
  ];
  const edges = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5],
  ];
  return (
    <svg viewBox="0 0 560 225" className="h-auto w-full" role="img" aria-label="Max-heap tree and 0-based array representation">
      {edges.map(([p, c]) => (
        <line key={`${p}-${c}`} x1={coords[p][0]} y1={coords[p][1]} x2={coords[c][0]} y2={coords[c][1]} stroke="#94a3b8" strokeWidth="2" />
      ))}
      {heap.map((val, i) => (
        <g key={i}>
          <circle cx={coords[i][0]} cy={coords[i][1]} r="16" fill={i === 0 ? '#eef2ff' : '#ffffff'} stroke={i === 0 ? '#4f46e5' : '#0f172a'} strokeWidth="2" />
          <text x={coords[i][0]} y={coords[i][1] + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#0f172a">{val}</text>
        </g>
      ))}
      {/* Array slots below */}
      {heap.map((val, i) => {
        const x = 130 + i * 52;
        return (
          <g key={`arr-${i}`}>
            <rect x={x} y="170" width="46" height="32" rx="5" fill={i === 0 ? '#4f46e5' : '#f8fafc'} stroke={i === 0 ? '#312e81' : '#cbd5e1'} strokeWidth="1.5" />
            <text x={x + 23} y="190" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="monospace" fill={i === 0 ? '#ffffff' : '#0f172a'}>{val}</text>
            <text x={x + 23} y="216" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#64748b">[{i}]</text>
          </g>
        );
      })}
    </svg>
  );
}
