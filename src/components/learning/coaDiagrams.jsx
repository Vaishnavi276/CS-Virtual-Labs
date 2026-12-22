export function CpuArchitectureSvg() {
  return (
    <svg viewBox="0 0 600 185" className="h-auto w-full" role="img" aria-label="CPU functional units and system bus organization">
      <rect x="24" y="20" width="275" height="118" rx="12" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.2" />
      <text x="161" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">CPU</text>
      <rect x="42" y="50" width="76" height="34" rx="6" fill="#fff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="80" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700">ALU</text>
      <rect x="128" y="50" width="76" height="34" rx="6" fill="#fff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="166" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700">Control Unit</text>
      <rect x="214" y="50" width="68" height="34" rx="6" fill="#fff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="248" y="71" textAnchor="middle" fontSize="10" fontWeight="700">PC / IR</text>
      <rect x="42" y="94" width="114" height="30" rx="6" fill="#fff" stroke="#0f172a" strokeWidth="1.5" />
      <text x="99" y="113" textAnchor="middle" fontSize="10" fontWeight="700">MAR (Addr)</text>
      <rect x="168" y="94" width="114" height="30" rx="6" fill="#fff" stroke="#0f172a" strokeWidth="1.5" />
      <text x="225" y="113" textAnchor="middle" fontSize="10" fontWeight="700">MDR (Data)</text>

      {/* Memory & I/O */}
      <rect x="385" y="26" width="185" height="48" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="477" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">Main Memory (RAM)</text>
      <rect x="385" y="88" width="185" height="48" rx="10" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
      <text x="477" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">I/O Subsystem</text>

      {/* System buses */}
      {[['Address Bus →', 46, '#4f46e5'], ['↔ Data Bus ↔', 80, '#059669'], ['↔ Control Bus ↔', 114, '#d97706']].map(([lbl, y, col]) => (
        <g key={lbl}>
          <line x1="299" y1={y} x2="385" y2={y} stroke={col} strokeWidth="2.6" />
          <text x="342" y={y - 6} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={col}>{lbl}</text>
        </g>
      ))}
      <text x="300" y="166" textAnchor="middle" fontSize="10.5" fill="#475569">
        Shared bus connects CPU registers (MAR/MDR) with memory and peripheral controllers
      </text>
    </svg>
  );
}

export function InstructionFormatSvg() {
  return (
    <svg viewBox="0 0 600 155" className="h-auto w-full" role="img" aria-label="32-bit R-type and I-type instruction formats">
      <text x="30" y="26" fontSize="11" fontWeight="700" fill="#334155">R-Type (Register-Register)</text>
      {[
        ['Opcode (6b)', 30, 96, '#eef2ff', '#4f46e5'],
        ['rs (5b)', 126, 80, '#f8fafc', '#475569'],
        ['rt (5b)', 206, 80, '#f8fafc', '#475569'],
        ['rd (5b)', 286, 80, '#ecfdf5', '#059669'],
        ['shamt (5b)', 366, 90, '#f8fafc', '#64748b'],
        ['funct (6b)', 456, 110, '#fef3c7', '#d97706'],
      ].map(([lbl, x, w, fill, stroke]) => (
        <g key={`r-${lbl}`}>
          <rect x={x} y="34" width={w} height="34" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <text x={x + w / 2} y="55" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#0f172a">{lbl}</text>
        </g>
      ))}

      <text x="30" y="100" fontSize="11" fontWeight="700" fill="#334155">I-Type (Immediate / Load / Store / Branch)</text>
      {[
        ['Opcode (6b)', 30, 96, '#eef2ff', '#4f46e5'],
        ['rs (5b)', 126, 80, '#f8fafc', '#475569'],
        ['rt (5b)', 206, 80, '#ecfdf5', '#059669'],
        ['Immediate / Offset (16b)', 286, 280, '#fff1f2', '#e11d48'],
      ].map(([lbl, x, w, fill, stroke]) => (
        <g key={`i-${lbl}`}>
          <rect x={x} y="108" width={w} height="34" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <text x={x + w / 2} y="129" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#0f172a">{lbl}</text>
        </g>
      ))}
    </svg>
  );
}

export function BoothFlowchartSvg() {
  return (
    <svg viewBox="0 0 600 130" className="h-auto w-full" role="img" aria-label="Booth multiplication cycle diagram">
      {[
        ['Inspect (Q₀, Q₋₁)', 30, 125, '#eef2ff', '#4f46e5'],
        ['10: AC−M | 01: AC+M', 185, 165, '#fef3c7', '#d97706'],
        ['ASR [AC, Q, Q₋₁]', 380, 145, '#ecfdf5', '#059669'],
      ].map(([lbl, x, w, fill, stroke]) => (
        <g key={lbl}>
          <rect x={x} y="34" width={w} height="48" rx="10" fill={fill} stroke={stroke} strokeWidth="2.2" />
          <text x={x + w / 2} y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{lbl}</text>
        </g>
      ))}
      <line x1="155" y1="58" x2="185" y2="58" stroke="#475569" strokeWidth="2.2" />
      <line x1="350" y1="58" x2="380" y2="58" stroke="#475569" strokeWidth="2.2" />
      <path d="M452 82 V106 H92 V82" fill="none" stroke="#4f46e5" strokeWidth="2" strokeDasharray="5 3" />
      <text x="275" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f46e5">
        Repeat for n cycles (00 and 11 skip add/subtract)
      </text>
    </svg>
  );
}

export function PipelineStagesSvg() {
  const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
  const colors = ['#e0f2fe', '#e0e7ff', '#ede9fe', '#fef3c7', '#d1fae5'];
  return (
    <svg viewBox="0 0 600 175" className="h-auto w-full" role="img" aria-label="5-stage pipeline space-time diagram">
      {Array.from({ length: 8 }, (_, c) => (
        <text key={c} x={115 + c * 58} y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">C{c + 1}</text>
      ))}
      {[0, 1, 2, 3].map((inst) => (
        <g key={inst}>
          <text x="64" y={56 + inst * 30} textAnchor="end" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#0f172a">I{inst + 1}</text>
          {stages.map((st, s) => (
            <g key={st}>
              <rect x={88 + (inst + s) * 58} y={38 + inst * 30} width="52" height="24" rx="5" fill={colors[s]} stroke="#475569" strokeWidth="1.2" />
              <text x={114 + (inst + s) * 58} y={54 + inst * 30} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">{st}</text>
            </g>
          ))}
        </g>
      ))}
      <text x="300" y="164" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#4f46e5">
        k = 5 stages, n = 4 instructions → finishes in k + n − 1 = 8 cycles
      </text>
    </svg>
  );
}

export function MemoryHierarchySvg() {
  const levels = [
    ['Registers (~1 ns)', 220, 160, '#4f46e5', '#ffffff'],
    ['L1 / L2 / L3 SRAM Cache (1–15 ns)', 170, 260, '#6366f1', '#ffffff'],
    ['Main Memory DRAM (50–100 ns)', 115, 370, '#e0e7ff', '#312e81'],
    ['SSD / Magnetic Disk (μs – ms)', 60, 480, '#f1f5f9', '#0f172a'],
  ];
  return (
    <svg viewBox="0 0 600 185" className="h-auto w-full" role="img" aria-label="Memory hierarchy pyramid">
      {levels.map(([lbl, x, w, fill, text], i) => (
        <g key={lbl}>
          <rect x={x} y={18 + i * 38} width={w} height="32" rx="7" fill={fill} stroke="#334155" strokeWidth="1.4" />
          <text x="300" y={38 + i * 38} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={text}>{lbl}</text>
        </g>
      ))}
      <text x="300" y="176" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
        ↑ Faster &amp; costlier per bit   ·   ↓ Larger capacity &amp; cheaper per bit
      </text>
    </svg>
  );
}

export function DmaArchitectureSvg() {
  return (
    <svg viewBox="0 0 600 165" className="h-auto w-full" role="img" aria-label="DMA controller connecting peripheral directly to RAM">
      <rect x="30" y="42" width="110" height="58" rx="10" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
      <text x="85" y="75" textAnchor="middle" fontSize="12" fontWeight="700">CPU</text>
      <rect x="200" y="42" width="135" height="58" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.2" />
      <text x="267" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">DMA Controller</text>
      <text x="267" y="84" textAnchor="middle" fontSize="9.5" fill="#4f46e5">Addr / Count / Ctrl</text>
      <rect x="415" y="20" width="145" height="44" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="487" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">Main Memory</text>
      <rect x="415" y="78" width="145" height="44" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="487" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">Disk / NIC</text>

      <line x1="140" y1="62" x2="200" y2="62" stroke="#4f46e5" strokeWidth="2" />
      <line x1="140" y1="82" x2="200" y2="82" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 2" />
      <text x="170" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#4f46e5">HRQ/HLDA</text>
      <text x="170" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#e11d48">Done IRQ</text>
      <path d="M335 55 H375 V42 H415" fill="none" stroke="#059669" strokeWidth="2.4" />
      <path d="M335 84 H375 V100 H415" fill="none" stroke="#d97706" strokeWidth="2.4" />
      <text x="300" y="148" textAnchor="middle" fontSize="10.5" fill="#475569">
        DMA bypasses CPU to copy bulk blocks directly between I/O and RAM
      </text>
    </svg>
  );
}

export function FlynnTaxonomySvg() {
  return (
    <svg viewBox="0 0 600 170" className="h-auto w-full" role="img" aria-label="Shared memory UMA versus distributed memory multiprocessors">
      <g transform="translate(20,18)">
        <rect width="260" height="130" rx="12" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <text x="130" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312e81">Shared Memory (UMA / SMP)</text>
        {[35, 110, 185].map((x) => (
          <g key={x}>
            <rect x={x} y="34" width="46" height="28" rx="5" fill="#fff" stroke="#4f46e5" strokeWidth="1.6" />
            <text x={x + 23} y="52" textAnchor="middle" fontSize="9.5" fontWeight="700">Core</text>
            <line x1={x + 23} y1="62" x2={x + 23} y2="82" stroke="#475569" strokeWidth="2" />
          </g>
        ))}
        <line x1="35" y1="82" x2="230" y2="82" stroke="#4f46e5" strokeWidth="2.5" />
        <rect x="65" y="92" width="130" height="28" rx="6" fill="#fff" stroke="#059669" strokeWidth="1.8" />
        <text x="130" y="110" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065f46">Global Shared RAM</text>
      </g>

      <g transform="translate(320,18)">
        <rect width="260" height="130" rx="12" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <text x="130" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">Distributed Memory (Cluster)</text>
        {[24, 106, 188].map((x) => (
          <g key={x}>
            <rect x={x} y="36" width="52" height="44" rx="6" fill="#fff" stroke="#334155" strokeWidth="1.6" />
            <text x={x + 26} y="55" textAnchor="middle" fontSize="9" fontWeight="700">Node</text>
            <text x={x + 26} y="70" textAnchor="middle" fontSize="8" fill="#64748b">+ RAM</text>
            <line x1={x + 26} y1="80" x2={x + 26} y2="98" stroke="#d97706" strokeWidth="2" />
          </g>
        ))}
        <rect x="30" y="98" width="200" height="22" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
        <text x="130" y="113" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400e">Interconnect / Message Passing</text>
      </g>
    </svg>
  );
}
