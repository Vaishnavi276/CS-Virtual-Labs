export function OsArchitectureSvg() {
  return (
    <svg viewBox="0 0 560 170" className="h-auto w-full" role="img" aria-label="User mode and kernel mode system call boundary">
      <rect x="60" y="16" width="440" height="44" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="280" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">User Mode (mode bit = 1) · Applications &amp; Libraries</text>
      <line x1="220" y1="60" x2="220" y2="96" stroke="#e11d48" strokeWidth="2.4" />
      <line x1="340" y1="96" x2="340" y2="60" stroke="#059669" strokeWidth="2.4" />
      <text x="155" y="82" fontSize="10" fontWeight="700" fill="#be123c">Trap / Syscall</text>
      <text x="352" y="82" fontSize="10" fontWeight="700" fill="#059669">Return (1)</text>
      <rect x="60" y="96" width="440" height="54" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="280" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">Kernel Mode (mode bit = 0) · Scheduler · VM · File System</text>
      <text x="280" y="138" textAnchor="middle" fontSize="10" fill="#475569">Direct privileged access to CPU, Memory, and I/O Hardware</text>
    </svg>
  );
}

export function ProcessStatesSvg() {
  const nodes = [
    ['New', 70, 80, '#f8fafc', '#475569'],
    ['Ready', 200, 80, '#eef2ff', '#4f46e5'],
    ['Running', 350, 80, '#ecfdf5', '#059669'],
    ['Exit', 490, 80, '#f1f5f9', '#334155'],
    ['Waiting', 275, 152, '#fef3c7', '#d97706'],
  ];
  return (
    <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label="5-state process lifecycle transition diagram">
      <line x1="112" y1="80" x2="158" y2="80" stroke="#475569" strokeWidth="2" />
      <line x1="242" y1="74" x2="308" y2="74" stroke="#4f46e5" strokeWidth="2" />
      <line x1="308" y1="86" x2="242" y2="86" stroke="#d97706" strokeWidth="2" />
      <line x1="392" y1="80" x2="448" y2="80" stroke="#334155" strokeWidth="2" />
      <line x1="335" y1="100" x2="305" y2="136" stroke="#d97706" strokeWidth="2" />
      <line x1="245" y1="136" x2="215" y2="100" stroke="#059669" strokeWidth="2" />
      {nodes.map(([lbl, cx, cy, fill, stroke]) => (
        <g key={lbl}>
          <rect x={cx - 42} y={cy - 20} width="84" height="40" rx="10" fill={fill} stroke={stroke} strokeWidth="2" />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{lbl}</text>
        </g>
      ))}
      <text x="275" y="64" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#4f46e5">dispatch</text>
      <text x="275" y="102" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#d97706">preempt</text>
      <text x="348" y="128" fontSize="9.5" fill="#b45309">I/O wait</text>
      <text x="180" y="128" fontSize="9.5" fill="#059669">I/O done</text>
    </svg>
  );
}

export function GanttSchedulingSvg() {
  return (
    <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="Gantt chart comparing FCFS and SJF">
      <text x="30" y="34" fontSize="11" fontWeight="700" fill="#334155">FCFS (Avg WT = 6.67)</text>
      <rect x="30" y="42" width="280" height="30" fill="#4f46e5" stroke="#fff" strokeWidth="1.5" />
      <rect x="310" y="42" width="140" height="30" fill="#059669" stroke="#fff" strokeWidth="1.5" />
      <rect x="450" y="42" width="70" height="30" fill="#d97706" stroke="#fff" strokeWidth="1.5" />
      <text x="170" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">P1 (0–8)</text>
      <text x="380" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">P2 (8–12)</text>
      <text x="485" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">P3 (12–14)</text>

      <text x="30" y="102" fontSize="11" fontWeight="700" fill="#334155">SJF (Avg WT = 2.67)</text>
      <rect x="30" y="110" width="70" height="30" fill="#d97706" stroke="#fff" strokeWidth="1.5" />
      <rect x="100" y="110" width="140" height="30" fill="#059669" stroke="#fff" strokeWidth="1.5" />
      <rect x="240" y="110" width="280" height="30" fill="#4f46e5" stroke="#fff" strokeWidth="1.5" />
      <text x="65" y="129" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">P3 (0–2)</text>
      <text x="170" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">P2 (2–6)</text>
      <text x="380" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">P1 (6–14)</text>
    </svg>
  );
}

export function DeadlockRagSvg() {
  return (
    <svg viewBox="0 0 560 175" className="h-auto w-full" role="img" aria-label="Resource allocation graph showing circular wait deadlock">
      <circle cx="170" cy="86" r="24" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="170" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">P1</text>
      <circle cx="390" cy="86" r="24" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="390" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">P2</text>
      <rect x="256" y="18" width="48" height="36" rx="6" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.2" />
      <text x="280" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9f1239">R1</text>
      <rect x="256" y="118" width="48" height="36" rx="6" fill="#fff1f2" stroke="#e11d48" strokeWidth="2.2" />
      <text x="280" y="140" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9f1239">R2</text>
      <line x1="256" y1="36" x2="188" y2="68" stroke="#059669" strokeWidth="2.2" />
      <line x1="188" y1="104" x2="256" y2="136" stroke="#e11d48" strokeWidth="2.2" />
      <line x1="304" y1="136" x2="372" y2="104" stroke="#059669" strokeWidth="2.2" />
      <line x1="372" y1="68" x2="304" y2="36" stroke="#e11d48" strokeWidth="2.2" />
      <text x="280" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be123c">DEADLOCK CYCLE</text>
    </svg>
  );
}

export function PagingTlbSvg() {
  return (
    <svg viewBox="0 0 600 155" className="h-auto w-full" role="img" aria-label="Virtual address translation using TLB and page table">
      <rect x="24" y="46" width="110" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="79" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace">VA: (p | d)</text>
      <line x1="134" y1="68" x2="180" y2="68" stroke="#4f46e5" strokeWidth="2" />
      <rect x="180" y="20" width="120" height="42" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="240" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">TLB (Fast)</text>
      <rect x="180" y="84" width="120" height="42" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="240" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">Page Table</text>
      <line x1="300" y1="41" x2="370" y2="62" stroke="#059669" strokeWidth="2" />
      <line x1="300" y1="105" x2="370" y2="74" stroke="#d97706" strokeWidth="2" />
      <text x="332" y="42" fontSize="9.5" fontWeight="700" fill="#059669">Hit</text>
      <text x="332" y="110" fontSize="9.5" fontWeight="700" fill="#b45309">Miss</text>
      <rect x="370" y="46" width="110" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="425" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace">PA: (f | d)</text>
      <rect x="500" y="46" width="76" height="44" rx="8" fill="#f1f5f9" stroke="#334155" strokeWidth="2" />
      <text x="538" y="72" textAnchor="middle" fontSize="11" fontWeight="700">RAM</text>
      <line x1="480" y1="68" x2="500" y2="68" stroke="#334155" strokeWidth="2" />
    </svg>
  );
}

export function InodeAllocationSvg() {
  return (
    <svg viewBox="0 0 560 155" className="h-auto w-full" role="img" aria-label="Unix inode direct and indirect pointers">
      <rect x="40" y="20" width="145" height="114" rx="10" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="112" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">Inode</text>
      <text x="112" y="62" textAnchor="middle" fontSize="10" fontFamily="monospace">12 Direct Ptrs</text>
      <text x="112" y="84" textAnchor="middle" fontSize="10" fontFamily="monospace">Single Indirect</text>
      <text x="112" y="104" textAnchor="middle" fontSize="10" fontFamily="monospace">Double Indirect</text>
      <text x="112" y="122" textAnchor="middle" fontSize="10" fontFamily="monospace">Triple Indirect</text>
      <line x1="185" y1="58" x2="290" y2="38" stroke="#059669" strokeWidth="2" />
      <line x1="185" y1="82" x2="290" y2="82" stroke="#4f46e5" strokeWidth="2" />
      <line x1="185" y1="102" x2="290" y2="122" stroke="#d97706" strokeWidth="2" />
      <rect x="290" y="22" width="190" height="32" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
      <text x="385" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">Data Blocks (0 extra hops)</text>
      <rect x="290" y="66" width="190" height="32" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.8" />
      <text x="385" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#312e81">Index Block (k ptrs → Data)</text>
      <rect x="290" y="108" width="190" height="32" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <text x="385" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">2-Level Index (k² Data Blocks)</text>
    </svg>
  );
}

export function DiskStructureSvg() {
  return (
    <svg viewBox="0 0 560 165" className="h-auto w-full" role="img" aria-label="Hard disk platter tracks, sectors, and spindle">
      <circle cx="210" cy="82" r="66" fill="#f1f5f9" stroke="#334155" strokeWidth="2.2" />
      <circle cx="210" cy="82" r="48" fill="none" stroke="#4f46e5" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="210" cy="82" r="30" fill="none" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="210" cy="82" r="10" fill="#0f172a" />
      <line x1="210" y1="82" x2="276" y2="82" stroke="#e11d48" strokeWidth="2" />
      <line x1="210" y1="82" x2="258" y2="38" stroke="#e11d48" strokeWidth="2" />
      <text x="315" y="54" fontSize="11" fontWeight="700" fill="#4f46e5">Track / Cylinder (same radius)</text>
      <text x="315" y="84" fontSize="11" fontWeight="700" fill="#be123c">Sector (arc slice)</text>
      <text x="315" y="114" fontSize="11" fontWeight="700" fill="#065f46">Avg Rotation = 0.5 / RPS</text>
    </svg>
  );
}
