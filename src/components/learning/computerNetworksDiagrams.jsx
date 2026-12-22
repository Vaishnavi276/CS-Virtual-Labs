export function OsiTcpIpSvg() {
  const osi = [
    { num: '7', name: 'Application', pdu: 'Data', fill: '#eef2ff', stroke: '#4f46e5' },
    { num: '6', name: 'Presentation', pdu: 'Data', fill: '#eef2ff', stroke: '#4f46e5' },
    { num: '5', name: 'Session', pdu: 'Data', fill: '#eef2ff', stroke: '#4f46e5' },
    { num: '4', name: 'Transport', pdu: 'Segment / Datagram', fill: '#fef3c7', stroke: '#d97706' },
    { num: '3', name: 'Network', pdu: 'Packet', fill: '#dbeafe', stroke: '#2563eb' },
    { num: '2', name: 'Data Link', pdu: 'Frame', fill: '#ecfdf5', stroke: '#059669' },
    { num: '1', name: 'Physical', pdu: 'Bits', fill: '#f1f5f9', stroke: '#475569' },
  ];
  const tcp = [
    { name: 'Application (HTTP, DNS, SMTP)', y: 38, h: 90, fill: '#eef2ff', stroke: '#4f46e5' },
    { name: 'Transport (TCP / UDP)', y: 134, h: 26, fill: '#fef3c7', stroke: '#d97706' },
    { name: 'Internet (IP, ICMP, ARP)', y: 166, h: 26, fill: '#dbeafe', stroke: '#2563eb' },
    { name: 'Network Access (Ethernet, Wi-Fi)', y: 198, h: 58, fill: '#ecfdf5', stroke: '#059669' },
  ];

  return (
    <svg viewBox="0 0 680 272" className="h-auto w-full" role="img" aria-label="OSI 7-layer model mapped to TCP/IP 4-layer model and PDUs">
      <text x="155" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">OSI Model (7 Layers)</text>
      <text x="340" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">PDU</text>
      <text x="530" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">TCP/IP Model (4 Layers)</text>

      {osi.map((layer, idx) => {
        const y = 38 + idx * 32;
        return (
          <g key={layer.num}>
            <rect x="40" y={y} width="230" height="26" rx="5" fill={layer.fill} stroke={layer.stroke} strokeWidth="1.8" />
            <text x="56" y={y + 17} fontSize="11.5" fontWeight="700" fill="#0f172a">L{layer.num}</text>
            <text x="162" y={y + 17} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1e293b">{layer.name}</text>
            <text x="340" y={y + 17} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">{layer.pdu}</text>
            <line x1="270" y1={y + 13} x2="288" y2={y + 13} stroke="#94a3b8" strokeWidth="1.4" />
            <line x1="392" y1={y + 13} x2="412" y2={y + 13} stroke="#94a3b8" strokeWidth="1.4" />
          </g>
        );
      })}

      {tcp.map((layer) => (
        <g key={layer.name}>
          <rect x="412" y={layer.y} width="236" height={layer.h} rx="6" fill={layer.fill} stroke={layer.stroke} strokeWidth="2" />
          <text x="530" y={layer.y + layer.h / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
            {layer.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function EncapsulationSvg() {
  return (
    <svg viewBox="0 0 680 210" className="h-auto w-full" role="img" aria-label="Encapsulation wrapping headers and trailer down the protocol stack">
      {/* Application */}
      <text x="24" y="42" fontSize="11.5" fontWeight="700" fill="#312e81">App (Data)</text>
      <rect x="240" y="24" width="210" height="28" rx="4" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.8" />
      <text x="345" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">Application Data (Payload)</text>

      {/* Transport */}
      <text x="24" y="82" fontSize="11.5" fontWeight="700" fill="#92400e">Transport</text>
      <rect x="190" y="64" width="50" height="28" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
      <text x="215" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">TCP H</text>
      <rect x="240" y="64" width="210" height="28" rx="4" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.5" />
      <text x="345" y="82" textAnchor="middle" fontSize="11" fill="#312e81">Data</text>
      <text x="530" y="82" fontSize="10.5" fontWeight="600" fill="#64748b">→ Segment</text>

      {/* Network */}
      <text x="24" y="122" fontSize="11.5" fontWeight="700" fill="#1d4ed8">Network</text>
      <rect x="142" y="104" width="48" height="28" rx="4" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.8" />
      <text x="166" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">IP H</text>
      <rect x="190" y="104" width="260" height="28" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="320" y="122" textAnchor="middle" fontSize="11" fill="#334155">TCP Header + Data</text>
      <text x="530" y="122" fontSize="10.5" fontWeight="600" fill="#64748b">→ Packet</text>

      {/* Data Link */}
      <text x="24" y="162" fontSize="11.5" fontWeight="700" fill="#065f46">Data Link</text>
      <rect x="96" y="144" width="46" height="28" rx="4" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
      <text x="119" y="162" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">MAC H</text>
      <rect x="142" y="144" width="308" height="28" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="296" y="162" textAnchor="middle" fontSize="11" fill="#334155">IP Header + TCP Header + Data</text>
      <rect x="450" y="144" width="52" height="28" rx="4" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
      <text x="476" y="162" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">FCS</text>
      <text x="530" y="162" fontSize="10.5" fontWeight="600" fill="#64748b">→ Frame</text>

      {/* Physical */}
      <text x="24" y="198" fontSize="11.5" fontWeight="700" fill="#334155">Physical</text>
      <rect x="96" y="182" width="406" height="22" rx="4" fill="#0f172a" />
      <text x="299" y="197" textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill="#6ee7b7">
        1 0 1 1 0 0 1 0 1 1 1 0 0 1 0 1 0 1 1 0 1 0 ...
      </text>
      <text x="530" y="197" fontSize="10.5" fontWeight="600" fill="#64748b">→ Bits on Wire</text>
    </svg>
  );
}

export function CrcErrorDetectionSvg() {
  return (
    <svg viewBox="0 0 680 185" className="h-auto w-full" role="img" aria-label="CRC sender encoding and receiver syndrome check pipeline">
      <defs>
        <marker id="cnArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#4f46e5" />
        </marker>
      </defs>

      {/* Sender */}
      <rect x="18" y="22" width="290" height="142" rx="10" fill="#eef2ff" stroke="#818cf8" strokeWidth="1.8" />
      <text x="163" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">SENDER (CRC Generation)</text>

      <rect x="34" y="56" width="110" height="38" rx="6" fill="#fff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="89" y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Data M(x)</text>
      <text x="89" y="87" textAnchor="middle" fontSize="10" fill="#475569">+ r zeros (deg G)</text>

      <line x1="144" y1="75" x2="174" y2="75" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#cnArr)" />

      <rect x="176" y="56" width="116" height="38" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      <text x="234" y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">Modulo-2 ÷ G(x)</text>
      <text x="234" y="87" textAnchor="middle" fontSize="10" fill="#92400e">Remainder R (r bits)</text>

      <rect x="64" y="114" width="198" height="32" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
      <text x="163" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">Transmitted Frame: T = M || R</text>
      <line x1="234" y1="94" x2="215" y2="112" stroke="#059669" strokeWidth="1.8" />

      {/* Link */}
      <line x1="308" y1="94" x2="370" y2="94" stroke="#4f46e5" strokeWidth="2.4" markerEnd="url(#cnArr)" />
      <text x="339" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f46e5">Channel</text>
      <text x="339" y="111" textAnchor="middle" fontSize="9.5" fill="#e11d48">± noise</text>

      {/* Receiver */}
      <rect x="372" y="22" width="290" height="142" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.8" />
      <text x="517" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">RECEIVER (Verification)</text>

      <rect x="415" y="56" width="204" height="38" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      <text x="517" y="73" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">Divide Received T′ by G(x)</text>
      <text x="517" y="87" textAnchor="middle" fontSize="10" fill="#92400e">Compute r-bit Syndrome</text>

      <rect x="390" y="114" width="120" height="32" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
      <text x="450" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">Rem = 0 → Accept</text>

      <rect x="524" y="114" width="120" height="32" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.8" />
      <text x="584" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be123c">Rem ≠ 0 → Drop</text>

      <line x1="485" y1="94" x2="458" y2="112" stroke="#059669" strokeWidth="1.6" />
      <line x1="548" y1="94" x2="576" y2="112" stroke="#e11d48" strokeWidth="1.6" />
    </svg>
  );
}

export function SlidingWindowSvg() {
  const frames = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <svg viewBox="0 0 680 185" className="h-auto w-full" role="img" aria-label="Sliding window sender buffer showing ACKed, in-flight, and future frames">
      <text x="340" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        Sender Sliding Window (Window Size Ws = 4)
      </text>

      {frames.map((f, i) => {
        const x = 60 + i * 56;
        const isAcked = f <= 1;
        const isSent = f === 2 || f === 3;
        const isUsable = f === 4 || f === 5;
        const fill = isAcked ? '#d1fae5' : isSent ? '#fef3c7' : isUsable ? '#dbeafe' : '#f1f5f9';
        const stroke = isAcked ? '#059669' : isSent ? '#d97706' : isUsable ? '#2563eb' : '#94a3b8';
        return (
          <g key={f}>
            <rect x={x} y="56" width="50" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="2" />
            <text x={x + 25} y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">{f}</text>
          </g>
        );
      })}

      {/* Active Window bracket around frames 2..5 */}
      <rect x="168" y="48" width="230" height="60" rx="10" fill="none" stroke="#4f46e5" strokeWidth="2.8" strokeDasharray="6 3" />
      <text x="283" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">
        Active Window (Ws = 4): Base = 2, NextSeq = 4
      </text>

      {/* Legend */}
      <g transform="translate(86,144)">
        <rect x="0" y="0" width="14" height="14" rx="3" fill="#d1fae5" stroke="#059669" />
        <text x="20" y="11" fontSize="10.5" fill="#334155">ACKed</text>
        <rect x="85" y="0" width="14" height="14" rx="3" fill="#fef3c7" stroke="#d97706" />
        <text x="105" y="11" fontSize="10.5" fill="#334155">Sent, awaiting ACK</text>
        <rect x="235" y="0" width="14" height="14" rx="3" fill="#dbeafe" stroke="#2563eb" />
        <text x="255" y="11" fontSize="10.5" fill="#334155">Ready inside window</text>
        <rect x="392" y="0" width="14" height="14" rx="3" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="412" y="11" fontSize="10.5" fill="#334155">Blocked until ACK slides window</text>
      </g>
    </svg>
  );
}

export function EthernetFrameSvg() {
  const fields = [
    { label: 'Preamble', sub: '7 B', w: 72, fill: '#f1f5f9', stroke: '#475569' },
    { label: 'SFD', sub: '1 B', w: 46, fill: '#e2e8f0', stroke: '#475569' },
    { label: 'Dest MAC', sub: '6 B', w: 86, fill: '#eef2ff', stroke: '#4f46e5' },
    { label: 'Src MAC', sub: '6 B', w: 86, fill: '#eef2ff', stroke: '#4f46e5' },
    { label: 'Type', sub: '2 B', w: 56, fill: '#fef3c7', stroke: '#d97706' },
    { label: 'Payload (Data + Pad)', sub: '46 – 1500 B', w: 210, fill: '#ecfdf5', stroke: '#059669' },
    { label: 'CRC / FCS', sub: '4 B', w: 72, fill: '#ffe4e6', stroke: '#e11d48' },
  ];
  let cursor = 26;
  return (
    <svg viewBox="0 0 680 155" className="h-auto w-full" role="img" aria-label="IEEE 802.3 Ethernet frame fields and byte sizes">
      <text x="340" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        IEEE 802.3 Ethernet Frame Format
      </text>
      {fields.map((f) => {
        const x = cursor;
        cursor += f.w;
        return (
          <g key={f.label}>
            <rect x={x} y="48" width={f.w} height="52" fill={f.fill} stroke={f.stroke} strokeWidth="2" />
            <text x={x + f.w / 2} y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">{f.label}</text>
            <text x={x + f.w / 2} y="88" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">{f.sub}</text>
          </g>
        );
      })}
      {/* Bracket covering Dest MAC..FCS */}
      <path d="M144 108 V118 H654 V108" fill="none" stroke="#4f46e5" strokeWidth="1.8" />
      <text x="399" y="136" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">
        Frame Size (excl. Preamble &amp; SFD): Min 64 Bytes (18B Hdr/FCS + 46B Data) — Max 1518 Bytes
      </text>
    </svg>
  );
}

export function Ipv4PacketSvg() {
  return (
    <svg viewBox="0 0 680 225" className="h-auto w-full" role="img" aria-label="IPv4 20-byte base header structure">
      <text x="340" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">IPv4 Header Structure (20 Bytes Fixed + Optional)</text>
      {/* Bit ruler */}
      <text x="80" y="38" fontSize="9.5" fill="#64748b">0</text>
      <text x="230" y="38" fontSize="9.5" fill="#64748b">8</text>
      <text x="380" y="38" fontSize="9.5" fill="#64748b">16</text>
      <text x="592" y="38" fontSize="9.5" fill="#64748b">31</text>

      {/* Row 1 */}
      <rect x="80" y="44" width="65" height="32" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="112" y="64" textAnchor="middle" fontSize="10" fontWeight="700">Ver (4)</text>
      <rect x="145" y="44" width="65" height="32" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="177" y="64" textAnchor="middle" fontSize="10" fontWeight="700">IHL (4)</text>
      <rect x="210" y="44" width="130" height="32" fill="#f1f5f9" stroke="#475569" strokeWidth="1.6" />
      <text x="275" y="64" textAnchor="middle" fontSize="10" fontWeight="700">DSCP / ToS (8)</text>
      <rect x="340" y="44" width="260" height="32" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
      <text x="470" y="64" textAnchor="middle" fontSize="10" fontWeight="700">Total Length (16 bits)</text>

      {/* Row 2 */}
      <rect x="80" y="76" width="260" height="32" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      <text x="210" y="96" textAnchor="middle" fontSize="10" fontWeight="700">Identification (16 bits)</text>
      <rect x="340" y="76" width="65" height="32" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      <text x="372" y="96" textAnchor="middle" fontSize="10" fontWeight="700">Flags (3)</text>
      <rect x="405" y="76" width="195" height="32" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
      <text x="502" y="96" textAnchor="middle" fontSize="10" fontWeight="700">Fragment Offset (13 bits, ×8 B)</text>

      {/* Row 3 */}
      <rect x="80" y="108" width="130" height="32" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
      <text x="145" y="128" textAnchor="middle" fontSize="10" fontWeight="700">TTL (8 bits)</text>
      <rect x="210" y="108" width="130" height="32" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
      <text x="275" y="128" textAnchor="middle" fontSize="10" fontWeight="700">Protocol (8)</text>
      <rect x="340" y="108" width="260" height="32" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
      <text x="470" y="128" textAnchor="middle" fontSize="10" fontWeight="700">Header Checksum (16 bits)</text>

      {/* Row 4 & 5 */}
      <rect x="80" y="140" width="520" height="30" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="340" y="159" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">Source IPv4 Address (32 bits)</text>
      <rect x="80" y="170" width="520" height="30" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.6" />
      <text x="340" y="189" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312e81">Destination IPv4 Address (32 bits)</text>

      <text x="340" y="216" textAnchor="middle" fontSize="10.5" fill="#475569">Minimum Header = 20 B (IHL = 5); Maximum Header = 60 B (IHL = 15, scaling factor = 4 bytes)</text>
    </svg>
  );
}

export function SubnettingSvg() {
  return (
    <svg viewBox="0 0 680 175" className="h-auto w-full" role="img" aria-label="CIDR IPv4 address split showing network prefix, subnet bits, and host bits">
      <text x="340" y="26" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
        Example: Splitting 192.168.10.0/24 into 4 Subnets (/26)
      </text>

      {/* 32-bit bar */}
      <rect x="44" y="48" width="380" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
      <text x="234" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">Network Prefix (24 bits)</text>

      <rect x="424" y="48" width="76" height="44" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="462" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400e">Subnet</text>
      <text x="462" y="82" textAnchor="middle" fontSize="10" fill="#92400e">2 bits</text>

      <rect x="500" y="48" width="136" height="44" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="568" y="68" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#065f46">Host ID</text>
      <text x="568" y="82" textAnchor="middle" fontSize="10" fill="#065f46">6 bits (62 usable)</text>

      {/* 4 subnet blocks */}
      {[
        { label: '.0/26', range: '.1 – .62', b: '.63' },
        { label: '.64/26', range: '.65 – .126', b: '.127' },
        { label: '.128/26', range: '.129 – .190', b: '.191' },
        { label: '.192/26', range: '.193 – .254', b: '.255' },
      ].map((s, idx) => {
        const x = 44 + idx * 150;
        return (
          <g key={s.label}>
            <rect x={x} y="112" width="142" height="48" rx="6" fill="#f8fafc" stroke="#64748b" strokeWidth="1.6" />
            <text x={x + 71} y="131" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4f46e5">{s.label}</text>
            <text x={x + 71} y="148" textAnchor="middle" fontSize="9.5" fill="#334155">Hosts {s.range} | BC {s.b}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function RoutingShortestPathSvg() {
  return (
    <svg viewBox="0 0 680 195" className="h-auto w-full" role="img" aria-label="Weighted router topology highlighting Dijkstra shortest path from A to D">
      {/* Non-selected edges */}
      <line x1="120" y1="98" x2="310" y2="152" stroke="#94a3b8" strokeWidth="2" />
      <line x1="310" y1="42" x2="540" y2="98" stroke="#94a3b8" strokeWidth="2" />
      <line x1="310" y1="42" x2="310" y2="152" stroke="#94a3b8" strokeWidth="2" />

      {/* Shortest Path Highlight: A -> B -> C -> D (cost 2 + 1 + 2 = 5) */}
      <line x1="120" y1="98" x2="310" y2="42" stroke="#4f46e5" strokeWidth="3.6" />
      <line x1="310" y1="42" x2="310" y2="152" stroke="#4f46e5" strokeWidth="3.6" />
      <line x1="310" y1="152" x2="540" y2="98" stroke="#4f46e5" strokeWidth="3.6" />

      {/* Edge weights */}
      <text x="204" y="60" fontSize="12" fontWeight="700" fill="#4f46e5">2</text>
      <text x="206" y="140" fontSize="11.5" fontWeight="600" fill="#64748b">5</text>
      <text x="322" y="102" fontSize="12" fontWeight="700" fill="#4f46e5">1</text>
      <text x="434" y="60" fontSize="11.5" fontWeight="600" fill="#64748b">6</text>
      <text x="434" y="140" fontSize="12" fontWeight="700" fill="#4f46e5">2</text>

      {/* Nodes */}
      {[
        { id: 'A', x: 120, y: 98, d: 'd=0' },
        { id: 'B', x: 310, y: 42, d: 'd=2' },
        { id: 'C', x: 310, y: 152, d: 'd=3' },
        { id: 'D', x: 540, y: 98, d: 'd=5' },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="24" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2.4" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">{n.id}</text>
          <text x={n.x} y={n.y + 39} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#059669">{n.d}</text>
        </g>
      ))}
    </svg>
  );
}

export function TcpHandshakeSvg() {
  return (
    <svg viewBox="0 0 680 215" className="h-auto w-full" role="img" aria-label="TCP three-way handshake sequence diagram">
      <defs>
        <marker id="tcpArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#4f46e5" />
        </marker>
        <marker id="tcpArrGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#059669" />
        </marker>
      </defs>

      {/* Lifelines */}
      <rect x="105" y="14" width="110" height="30" rx="6" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
      <text x="160" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#312e81">Client</text>
      <line x1="160" y1="44" x2="160" y2="195" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />

      <rect x="465" y="14" width="110" height="30" rx="6" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      <text x="520" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">Server</text>
      <line x1="520" y1="44" x2="520" y2="195" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />

      {/* 1. SYN */}
      <line x1="160" y1="68" x2="516" y2="96" stroke="#4f46e5" strokeWidth="2.4" markerEnd="url(#tcpArr)" />
      <text x="340" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4f46e5">1. SYN (seq = x)</text>
      <text x="90" y="72" textAnchor="end" fontSize="10" fontWeight="600" fill="#475569">SYN_SENT</text>

      {/* 2. SYN-ACK */}
      <line x1="520" y1="112" x2="164" y2="140" stroke="#059669" strokeWidth="2.4" markerEnd="url(#tcpArrGreen)" />
      <text x="340" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">2. SYN + ACK (seq = y, ack = x + 1)</text>
      <text x="590" y="116" fontSize="10" fontWeight="600" fill="#475569">SYN_RCVD</text>

      {/* 3. ACK */}
      <line x1="160" y1="156" x2="516" y2="184" stroke="#4f46e5" strokeWidth="2.4" markerEnd="url(#tcpArr)" />
      <text x="340" y="162" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4f46e5">3. ACK (seq = x + 1, ack = y + 1)</text>
      <text x="90" y="160" textAnchor="end" fontSize="10" fontWeight="700" fill="#059669">ESTABLISHED</text>
      <text x="590" y="188" fontSize="10" fontWeight="700" fill="#059669">ESTABLISHED</text>
    </svg>
  );
}

export function DnsHttpFlowSvg() {
  return (
    <svg viewBox="0 0 680 185" className="h-auto w-full" role="img" aria-label="DNS recursive resolution followed by HTTP GET request">
      <defs>
        <marker id="dhArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#2563eb" />
        </marker>
      </defs>

      {[
        { x: 24, label: 'Browser', sub: 'Client', fill: '#eef2ff', stroke: '#4f46e5' },
        { x: 185, label: 'Local DNS', sub: 'Resolver', fill: '#fef3c7', stroke: '#d97706' },
        { x: 355, label: 'Root / TLD', sub: 'Hierarchy', fill: '#f1f5f9', stroke: '#475569' },
        { x: 525, label: 'Web Server', sub: 'Auth / HTTP', fill: '#ecfdf5', stroke: '#059669' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="30" width="126" height="44" rx="8" fill={b.fill} stroke={b.stroke} strokeWidth="2" />
          <text x={b.x + 63} y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">{b.label}</text>
          <text x={b.x + 63} y="65" textAnchor="middle" fontSize="10" fill="#475569">{b.sub}</text>
        </g>
      ))}

      {/* Step 1: DNS query */}
      <line x1="150" y1="45" x2="181" y2="45" stroke="#2563eb" strokeWidth="2" markerEnd="url(#dhArr)" />
      <line x1="311" y1="45" x2="351" y2="45" stroke="#2563eb" strokeWidth="2" markerEnd="url(#dhArr)" />
      <line x1="481" y1="45" x2="521" y2="45" stroke="#2563eb" strokeWidth="2" markerEnd="url(#dhArr)" />
      <text x="340" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2563eb">
        1. DNS Resolution (UDP Port 53): example.com → 93.184.216.34
      </text>

      {/* Step 2: Direct HTTP */}
      <path d="M87 78 V138 H588 V78" fill="none" stroke="#059669" strokeWidth="2.4" />
      <text x="340" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065f46">
        2. TCP 3-Way Handshake + HTTP GET /index.html (Port 80 / HTTPS 443) → 200 OK
      </text>
      <text x="340" y="162" textAnchor="middle" fontSize="10.5" fill="#475569">
        Non-persistent HTTP: 2 RTT per object (1 RTT TCP + 1 RTT GET); Persistent HTTP reuses the same TCP connection
      </text>
    </svg>
  );
}
