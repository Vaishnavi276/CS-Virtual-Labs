export function ErModelSvg() {
  return (
    <svg viewBox="0 0 680 220" className="h-auto w-full" role="img" aria-label="ER model showing Student and Course entities linked by Enrolled relationship">
      {/* Weak/Strong Entity: Student */}
      <rect x="35" y="75" width="150" height="62" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
      <text x="110" y="111" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">STUDENT</text>

      {/* Attributes of Student */}
      <line x1="75" y1="75" x2="65" y2="44" stroke="#64748b" strokeWidth="1.8" />
      <ellipse cx="62" cy="30" rx="42" ry="16" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
      <text x="62" y="34" textAnchor="middle" fontSize="11" fontWeight="700" textDecoration="underline" fill="#0f172a">RollNo</text>

      <line x1="145" y1="75" x2="155" y2="44" stroke="#64748b" strokeWidth="1.8" />
      <ellipse cx="158" cy="30" rx="38" ry="16" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
      <text x="158" y="34" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Name</text>

      {/* Derived attribute age */}
      <line x1="110" y1="137" x2="110" y2="168" stroke="#64748b" strokeWidth="1.8" />
      <ellipse cx="110" cy="186" rx="44" ry="17" fill="#fff" stroke="#475569" strokeWidth="1.8" strokeDasharray="5 3" />
      <text x="110" y="190" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Age (derived)</text>

      {/* Double line for Total Participation from Student to Enrolled */}
      <line x1="185" y1="103" x2="275" y2="103" stroke="#0f172a" strokeWidth="1.8" />
      <line x1="185" y1="109" x2="275" y2="109" stroke="#0f172a" strokeWidth="1.8" />
      <text x="228" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f46e5">M</text>
      <text x="228" y="128" textAnchor="middle" fontSize="10" fill="#64748b">total</text>

      {/* Relationship Diamond: Enrolled */}
      <polygon points="340,62 406,106 340,150 274,106" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" />
      <text x="340" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">ENROLLED</text>

      {/* Descriptive attribute Grade */}
      <line x1="340" y1="150" x2="340" y2="174" stroke="#64748b" strokeWidth="1.8" />
      <ellipse cx="340" cy="190" rx="38" ry="15" fill="#fff" stroke="#d97706" strokeWidth="1.8" />
      <text x="340" y="194" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e">Grade</text>

      {/* Single line for Partial Participation from Enrolled to Course */}
      <line x1="406" y1="106" x2="495" y2="106" stroke="#0f172a" strokeWidth="2" />
      <text x="450" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4f46e5">N</text>
      <text x="450" y="125" textAnchor="middle" fontSize="10" fill="#64748b">partial</text>

      {/* Entity: Course */}
      <rect x="495" y="75" width="150" height="62" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2.4" />
      <text x="570" y="111" textAnchor="middle" fontSize="14" fontWeight="700" fill="#065f46">COURSE</text>

      <line x1="535" y1="75" x2="525" y2="44" stroke="#64748b" strokeWidth="1.8" />
      <ellipse cx="520" cy="30" rx="38" ry="16" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
      <text x="520" y="34" textAnchor="middle" fontSize="11" fontWeight="700" textDecoration="underline" fill="#0f172a">CID</text>

      <line x1="605" y1="75" x2="612" y2="44" stroke="#64748b" strokeWidth="1.8" />
      <ellipse cx="614" cy="30" rx="44" ry="16" fill="#f8fafc" stroke="#475569" strokeWidth="1.8" />
      <text x="614" y="34" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Credits</text>
    </svg>
  );
}

export function RelationalJoinSvg() {
  return (
    <svg viewBox="0 0 680 215" className="h-auto w-full" role="img" aria-label="Natural Join and Outer Join Venn diagrams">
      {/* Inner / Natural Join */}
      <g transform="translate(30,20)">
        <text x="90" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Natural Join (R ⋈ S)</text>
        <circle cx="68" cy="85" r="46" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <circle cx="112" cy="85" r="46" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <clipPath id="clip-nat-r">
          <circle cx="68" cy="85" r="46" />
        </clipPath>
        <circle cx="112" cy="85" r="46" fill="#818cf8" fillOpacity="0.65" clipPath="url(#clip-nat-r)" />
        <text x="48" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">R</text>
        <text x="132" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">S</text>
        <text x="90" y="156" textAnchor="middle" fontSize="10.5" fill="#475569">Only matched tuples</text>
      </g>

      {/* Left Outer Join */}
      <g transform="translate(245,20)">
        <text x="90" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Left Outer (R ⟕ S)</text>
        <circle cx="68" cy="85" r="46" fill="#6366f1" fillOpacity="0.5" stroke="#4f46e5" strokeWidth="2" />
        <circle cx="112" cy="85" r="46" fill="#f8fafc" fillOpacity="0.3" stroke="#475569" strokeWidth="2" />
        <text x="48" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e1b4b">R</text>
        <text x="132" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">S</text>
        <text x="90" y="156" textAnchor="middle" fontSize="10.5" fill="#475569">All R + NULL for unmatched S</text>
      </g>

      {/* Full Outer Join */}
      <g transform="translate(460,20)">
        <text x="90" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Full Outer (R ⟗ S)</text>
        <circle cx="68" cy="85" r="46" fill="#10b981" fillOpacity="0.45" stroke="#059669" strokeWidth="2" />
        <circle cx="112" cy="85" r="46" fill="#10b981" fillOpacity="0.45" stroke="#059669" strokeWidth="2" />
        <text x="48" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">R</text>
        <text x="132" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e3b">S</text>
        <text x="90" y="156" textAnchor="middle" fontSize="10.5" fill="#475569">All R &amp; S + NULL padding</text>
      </g>
    </svg>
  );
}

export function DbmsThreeSchemaSvg() {
  return (
    <svg viewBox="0 0 680 220" className="h-auto w-full" role="img" aria-label="ANSI/SPARC three-schema DBMS architecture">
      {/* External Level */}
      <rect x="65" y="18" width="145" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="137" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">View 1 (HR)</text>
      <rect x="268" y="18" width="145" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="340" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">View 2 (Payroll)</text>
      <rect x="470" y="18" width="145" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="542" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">View 3 (Public)</text>

      {/* Arrows External <-> Conceptual */}
      <line x1="137" y1="62" x2="255" y2="96" stroke="#64748b" strokeWidth="1.8" />
      <line x1="340" y1="62" x2="340" y2="96" stroke="#64748b" strokeWidth="1.8" />
      <line x1="542" y1="62" x2="425" y2="96" stroke="#64748b" strokeWidth="1.8" />
      <text x="618" y="83" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#4f46e5">Logical Data Independence</text>

      {/* Conceptual Level */}
      <rect x="115" y="96" width="450" height="46" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
      <text x="340" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400e">Conceptual (Logical) Schema — Tables, Keys, Constraints</text>

      {/* Arrow Conceptual <-> Internal */}
      <line x1="340" y1="142" x2="340" y2="168" stroke="#64748b" strokeWidth="2" />
      <text x="618" y="159" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#059669">Physical Data Independence</text>

      {/* Internal Level */}
      <rect x="115" y="168" width="450" height="42" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <text x="340" y="194" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">Internal (Physical) Schema — B+ Trees, Heap Files, Disk Blocks</text>
    </svg>
  );
}

export function NormalizationLevelsSvg() {
  return (
    <svg viewBox="0 0 680 210" className="h-auto w-full" role="img" aria-label="Nested normal forms hierarchy BCNF inside 3NF inside 2NF inside 1NF">
      <rect x="30" y="18" width="620" height="174" rx="18" fill="#f8fafc" stroke="#64748b" strokeWidth="2" />
      <text x="54" y="42" fontSize="13" fontWeight="700" fill="#334155">1NF — Atomic values only (no repeating groups)</text>

      <rect x="78" y="54" width="524" height="124" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="102" y="76" fontSize="12.5" fontWeight="700" fill="#92400e">2NF — No partial dependency (part of CK → non-prime)</text>

      <rect x="128" y="88" width="424" height="78" rx="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="150" y="110" fontSize="12" fontWeight="700" fill="#312e81">3NF — X is superkey OR Y is prime (Lossless + DP)</text>

      <rect x="190" y="120" width="300" height="36" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <text x="340" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">BCNF — Every LHS X is a superkey</text>
    </svg>
  );
}

export function PrecedenceGraphSvg() {
  return (
    <svg viewBox="0 0 680 205" className="h-auto w-full" role="img" aria-label="Comparison of acyclic and cyclic transaction precedence graphs">
      <defs>
        <marker id="pgArrowIndigo" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#4f46e5" />
        </marker>
        <marker id="pgArrowRose" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#e11d48" />
        </marker>
      </defs>

      {/* Left: Acyclic (Serializable) */}
      <g transform="translate(20,16)">
        <rect x="0" y="0" width="300" height="170" rx="12" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1.8" />
        <text x="150" y="26" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">Acyclic ⇒ Conflict Serializable</text>

        <circle cx="72" cy="92" r="24" fill="#fff" stroke="#4f46e5" strokeWidth="2.2" />
        <text x="72" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">T1</text>
        <circle cx="155" cy="58" r="24" fill="#fff" stroke="#4f46e5" strokeWidth="2.2" />
        <text x="155" y="63" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">T2</text>
        <circle cx="236" cy="98" r="24" fill="#fff" stroke="#4f46e5" strokeWidth="2.2" />
        <text x="236" y="103" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">T3</text>

        <line x1="94" y1="82" x2="132" y2="66" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#pgArrowIndigo)" />
        <line x1="178" y1="68" x2="213" y2="87" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#pgArrowIndigo)" />
        <line x1="96" y1="95" x2="210" y2="98" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#pgArrowIndigo)" />

        <text x="150" y="148" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857">Serial order: T1 → T2 → T3</text>
      </g>

      {/* Right: Cyclic (NOT Serializable) */}
      <g transform="translate(360,16)">
        <rect x="0" y="0" width="300" height="170" rx="12" fill="#fff1f2" stroke="#fecdd3" strokeWidth="1.8" />
        <text x="150" y="26" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#be123c">Cycle ⇒ NOT Conflict Serializable</text>

        <circle cx="88" cy="92" r="24" fill="#fff" stroke="#e11d48" strokeWidth="2.2" />
        <text x="88" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">T1</text>
        <circle cx="212" cy="92" r="24" fill="#fff" stroke="#e11d48" strokeWidth="2.2" />
        <text x="212" y="97" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">T2</text>

        <path d="M108 77 Q150 48 192 77" fill="none" stroke="#e11d48" strokeWidth="2.2" markerEnd="url(#pgArrowRose)" />
        <path d="M192 107 Q150 136 108 107" fill="none" stroke="#e11d48" strokeWidth="2.2" markerEnd="url(#pgArrowRose)" />
        <text x="150" y="54" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#be123c">R1(A) → W2(A)</text>
        <text x="150" y="131" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#be123c">R2(B) → W1(B)</text>
        <text x="150" y="154" textAnchor="middle" fontSize="11" fontWeight="600" fill="#9f1239">Cycle T1 ↔ T2 detected</text>
      </g>
    </svg>
  );
}

export function RecoveryLogSvg() {
  return (
    <svg viewBox="0 0 680 215" className="h-auto w-full" role="img" aria-label="Database recovery timeline showing checkpoint, crash, ignore, redo, and undo transactions">
      {/* Main timeline */}
      <line x1="40" y1="168" x2="640" y2="168" stroke="#0f172a" strokeWidth="2.5" />
      <text x="646" y="172" fontSize="11" fontWeight="700" fill="#0f172a">Time</text>

      {/* Checkpoint vertical dashed line */}
      <line x1="270" y1="22" x2="270" y2="178" stroke="#4f46e5" strokeWidth="2" strokeDasharray="6 4" />
      <text x="270" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">Checkpoint</text>

      {/* Crash vertical dashed line */}
      <line x1="560" y1="22" x2="560" y2="178" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="6 3" />
      <text x="560" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">SYSTEM CRASH</text>

      {/* T1: committed before checkpoint -> Ignore */}
      <rect x="65" y="34" width="160" height="22" rx="6" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.6" />
      <text x="145" y="49" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">T1 (committed) → IGNORE</text>

      {/* T2: spans checkpoint, commits before crash -> Redo */}
      <rect x="180" y="68" width="275" height="22" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
      <text x="317" y="83" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">T2 (committed) → REDO</text>

      {/* T3: starts after checkpoint, commits before crash -> Redo */}
      <rect x="315" y="102" width="195" height="22" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
      <text x="412" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">T3 (committed) → REDO</text>

      {/* T4: active at crash -> Undo */}
      <rect x="365" y="136" width="195" height="22" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
      <text x="462" y="151" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be123c">T4 (uncommitted) → UNDO</text>
    </svg>
  );
}

export function BPlusTreeSvg() {
  return (
    <svg viewBox="0 0 680 215" className="h-auto w-full" role="img" aria-label="B+ tree with internal routing node and linked leaf nodes">
      <defs>
        <marker id="bptArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#4f46e5" />
        </marker>
        <marker id="bptLeafArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#059669" />
        </marker>
      </defs>

      {/* Root internal node */}
      <rect x="255" y="24" width="170" height="38" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.2" />
      <line x1="312" y1="24" x2="312" y2="62" stroke="#4f46e5" strokeWidth="1.6" />
      <line x1="368" y1="24" x2="368" y2="62" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="283" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">20</text>
      <text x="340" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e293b">40</text>
      <text x="396" y="48" textAnchor="middle" fontSize="10" fill="#64748b">ptr</text>
      <text x="340" y="16" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#4f46e5">Root (keys + block pointers only)</text>

      {/* Arrows root -> leaves */}
      <line x1="270" y1="62" x2="120" y2="122" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#bptArrow)" />
      <line x1="340" y1="62" x2="340" y2="122" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#bptArrow)" />
      <line x1="410" y1="62" x2="555" y2="122" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#bptArrow)" />

      {/* Leaf 1 */}
      <rect x="42" y="124" width="156" height="40" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <line x1="94" y1="124" x2="94" y2="164" stroke="#059669" strokeWidth="1.5" />
      <line x1="146" y1="124" x2="146" y2="164" stroke="#059669" strokeWidth="1.5" />
      <text x="68" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">5*</text>
      <text x="120" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">12*</text>
      <text x="172" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">18*</text>

      {/* Leaf 2 */}
      <rect x="262" y="124" width="156" height="40" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <line x1="314" y1="124" x2="314" y2="164" stroke="#059669" strokeWidth="1.5" />
      <line x1="366" y1="124" x2="366" y2="164" stroke="#059669" strokeWidth="1.5" />
      <text x="288" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">20*</text>
      <text x="340" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">28*</text>
      <text x="392" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">35*</text>

      {/* Leaf 3 */}
      <rect x="482" y="124" width="156" height="40" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2.2" />
      <line x1="534" y1="124" x2="534" y2="164" stroke="#059669" strokeWidth="1.5" />
      <line x1="586" y1="124" x2="586" y2="164" stroke="#059669" strokeWidth="1.5" />
      <text x="508" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">40*</text>
      <text x="560" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">55*</text>
      <text x="612" y="149" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065f46">70*</text>

      {/* Leaf linked list arrows */}
      <line x1="198" y1="144" x2="260" y2="144" stroke="#059669" strokeWidth="2.2" markerEnd="url(#bptLeafArrow)" />
      <line x1="418" y1="144" x2="480" y2="144" stroke="#059669" strokeWidth="2.2" markerEnd="url(#bptLeafArrow)" />

      <text x="340" y="192" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857">All keys + record pointers (*) live in linked leaves for O(1) sequential range scans</text>
    </svg>
  );
}
