export const networkFundamentalsLesson = {
  subjectId: 'computer-networks',
  topicId: 'network-fundamentals',
  meta: {
    level: 'Foundational',
    estimatedTime: '45 min',
    prerequisites: ['Basic Computer Organization'],
  },
  introduction: {
    paragraphs: [
      'Computer networks interconnect autonomous devices to share data reliably across rooms, campuses, and continents. Layered protocol architectures like OSI and TCP/IP break this complex communication problem into clean, independently replaceable abstractions.',
      'This topic covers network types and topologies, OSI vs TCP/IP layer mapping, encapsulation/decapsulation, switching paradigms (circuit, packet, virtual circuit), and the core GATE CS performance metrics: bandwidth, throughput, delay, and jitter.',
    ],
    highlights: [
      { label: 'Models', value: 'OSI (7 layers) vs TCP/IP (4 layers)' },
      { label: 'Core Formula', value: 'Total Delay = d_trans + d_prop + d_queue + d_proc' },
      { label: 'Includes Lab', value: 'OSI/TCP-IP Encapsulation Lab' },
    ],
  },
  objectives: [
    'Classify networks by scale (PAN, LAN, MAN, WAN) and compare mesh, star, bus, ring, and hybrid topologies.',
    'Map every OSI layer to its TCP/IP counterpart, Protocol Data Unit (PDU), and representative protocols.',
    'Trace encapsulation and decapsulation headers down and up the protocol stack.',
    'Compare circuit switching, datagram packet switching, and virtual-circuit switching, and calculate transmission and propagation delays.',
  ],
  theory: [
    {
      id: 'osi-tcpip',
      heading: '1. OSI & TCP/IP Layered Architectures',
      table: {
        caption: 'OSI 7-layer reference model vs TCP/IP 4-layer stack',
        headers: ['OSI Layer', 'TCP/IP Layer', 'PDU', 'Key Responsibility & Protocols'],
        rows: [
          ['7. Application', 'Application', 'Data / Message', 'User interfaces & services (HTTP, DNS, SMTP, FTP)'],
          ['6. Presentation', 'Application', 'Data', 'Encoding, compression, encryption (TLS/SSL, JPEG)'],
          ['5. Session', 'Application', 'Data', 'Dialog control, synchronization, checkpoints'],
          ['4. Transport', 'Transport', 'Segment / Datagram', 'Process-to-process delivery, reliability, ports (TCP, UDP)'],
          ['3. Network', 'Internet', 'Packet', 'Logical addressing & routing across networks (IP, ICMP, ARP)'],
          ['2. Data Link', 'Network Access', 'Frame', 'Framing, MAC addressing, hop error/flow control (Ethernet, Wi-Fi)'],
          ['1. Physical', 'Network Access', 'Bits', 'Voltage/light signaling, bit rate, connectors, topology'],
        ],
      },
      bullets: [
        'Network types by geographic span: PAN (meters), LAN (building/campus), MAN (city), WAN (countries/Internet).',
        'Topologies: Full Mesh needs n(n−1)/2 links (highest fault tolerance); Star relies on a central switch/hub (n links); Bus shares one backbone; Ring passes frames sequentially.',
        'Encapsulation adds a header (and trailer FCS at Data Link) moving DOWN the sender stack; decapsulation strips matching headers moving UP at the receiver. Intermediate routers inspect only up to Layer 3 (Network); switches up to Layer 2 (Data Link).',
      ],
    },
    {
      id: 'switching-paradigms',
      heading: '2. Switching Techniques',
      table: {
        caption: 'Comparison of Circuit, Datagram Packet, and Virtual-Circuit Switching',
        headers: ['Property', 'Circuit Switching', 'Packet (Datagram)', 'Virtual Circuit'],
        rows: [
          ['Connection Setup?', 'Yes (dedicated path)', 'No (connectionless)', 'Yes (signaling setup)'],
          ['Dedicated Resources?', 'Yes (reserved bandwidth)', 'No (shared statistically)', 'Optional / label state only'],
          ['Packet Ordering', 'Always in order', 'May arrive out of order', 'Always in order (same path)'],
          ['Header Overhead', 'None after setup', 'Full src/dest IP per packet', 'Short VC identifier per hop'],
          ['Ideal For', 'Legacy voice (PSTN)', 'Internet (IP datagrams)', 'ATM, MPLS, Frame Relay'],
        ],
      },
    },
    {
      id: 'performance-metrics',
      heading: '3. Bandwidth, Throughput, Delay & Jitter',
      bullets: [
        'Transmission Delay (d_trans) = L / B (packet length in bits divided by link bandwidth in bps).',
        'Propagation Delay (d_prop) = d / v (distance in meters divided by signal speed in m/s; typically 2×10⁸ m/s in copper/fiber, 3×10⁸ m/s in vacuum).',
        'Total nodal delay = d_proc + d_queue + d_trans + d_prop. Note Round-Trip Time (RTT) = 2 × d_prop (plus return transmission if non-negligible).',
        'Bandwidth-Delay Product (BDP) = B × d_prop represents the maximum number of bits currently "in flight" inside a one-way link pipe.',
        'Throughput is the actual effective rate of successful bit delivery (≤ link bandwidth); Jitter is variation in packet arrival delays (critical for real-time audio/video).',
      ],
    },
  ],
  definitions: [
    { term: 'Protocol Data Unit (PDU)', definition: 'Layer-specific formatted unit of data exchanged between peer entities: Data, Segment, Packet, Frame, or Bits.' },
    { term: 'Encapsulation', definition: 'Wrapping a higher-layer PDU with the current layer’s header (and optional trailer) before passing it downward.' },
    { term: 'Bandwidth-Delay Product (BDP)', definition: 'Product of link bandwidth and propagation delay (B × d_prop), measuring bits that fill the physical channel.' },
    { term: 'Jitter', definition: 'Variability in end-to-end packet arrival latency caused by fluctuating queuing delays across routers.' },
  ],
  keyConcepts: [
    'Transmission delay (L/B) depends on packet size and link speed; Propagation delay (d/v) depends strictly on distance and medium speed.',
    'Full mesh with n nodes requires n(n−1)/2 point-to-point links and (n−1) ports per node.',
    'End-to-end store-and-forward delay for P equal packets over k identical links (ignoring queuing): (k + P − 1) × d_trans + k × d_prop.',
    'A switch processes Layers 1–2; a router processes Layers 1–3; end hosts process all layers 1–7.',
  ],
  diagrams: [
    {
      id: 'osi-tcpip-diagram',
      title: 'OSI 7-Layer vs TCP/IP 4-Layer Architecture & PDUs',
      caption: 'Mapping between ISO OSI layers, TCP/IP layers, and the corresponding Protocol Data Unit names.',
      takeaway: 'TCP/IP merges OSI’s top three layers (Application, Presentation, Session) into a single Application layer.',
    },
    {
      id: 'encapsulation-diagram',
      title: 'Encapsulation Down the Protocol Stack',
      caption: 'Each layer prepends its own header (and Data Link appends an FCS trailer) before physical bit transmission.',
      takeaway: 'Routers unwrap up to IP only; switches unwrap up to MAC only.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Transmission Delay, Propagation Delay & BDP',
      problem: 'A 1500-byte packet traverses a 200 km fiber link at 100 Mbps with signal speed 2×10⁸ m/s. Find d_trans, d_prop, and one-way BDP.',
      steps: [
        'Packet length L = 1500 × 8 = 12,000 bits.',
        'd_trans = L / B = 12,000 / (100 × 10⁶) = 0.00012 s = 0.12 ms = 120 µs.',
        'd_prop = d / v = (200 × 10³) / (2 × 10⁸) = 0.001 s = 1 ms = 1000 µs.',
        'BDP = B × d_prop = (100 × 10⁶) × 0.001 = 100,000 bits = 12.5 KB.',
      ],
      answer: 'd_trans = 0.12 ms, d_prop = 1.0 ms, BDP = 100,000 bits (12.5 KB).',
    },
    {
      title: 'Example 2: Store-and-Forward Packet Switching Delay',
      problem: 'Send a 4000-byte message over 3 identical 1 Mbps links (each with d_prop = 2 ms) split into 4 equal packets of 1000 bytes (ignoring headers & queuing). Find total delay.',
      steps: [
        'Each packet L = 1000 × 8 = 8000 bits → d_trans = 8000 / 10⁶ = 8 ms.',
        'With k = 3 hops and P = 4 pipelined packets: total transmission slots = k + P − 1 = 3 + 4 − 1 = 6.',
        'Total delay = 6 × 8 ms + 3 × 2 ms = 48 + 6 = 54 ms.',
        '(Compare single 4000B unsplit message: 3 × 32 ms + 6 ms = 102 ms — pipelining cuts delay nearly in half!)',
      ],
      answer: 'Total end-to-end delay = 54 ms.',
    },
    {
      title: 'Example 3: Full Mesh Topology Link Count',
      problem: 'How many bidirectional cables and ports per device are needed to connect 12 routers in a full mesh topology?',
      steps: [
        'Links = n(n − 1) / 2 = 12 × 11 / 2 = 66 links.',
        'Ports per router = n − 1 = 12 − 1 = 11 ports.',
      ],
      answer: '66 cables total; 11 ports per router.',
    },
  ],
  simulationId: 'network-layer-lab',
  preAssessment: [
    {
      id: 'nf-cn-pre-1',
      question: 'Which PDU corresponds to the Network Layer (Layer 3) of the OSI model?',
      options: ['Frame', 'Segment', 'Packet', 'Bit'],
      correctIndex: 2,
      explanation: 'Transport uses Segments/Datagrams, Network uses Packets, Data Link uses Frames, and Physical uses Bits.',
    },
    {
      id: 'nf-cn-pre-2',
      question: 'Which delay component depends strictly on physical distance and propagation speed of the medium?',
      options: ['Transmission delay', 'Propagation delay', 'Queuing delay', 'Processing delay'],
      correctIndex: 1,
      explanation: 'Propagation delay equals d / v (distance divided by wave velocity), independent of packet size or bandwidth.',
    },
    {
      id: 'nf-cn-pre-3',
      question: 'A full mesh network with 8 nodes requires how many point-to-point links?',
      options: ['7', '16', '28', '56'],
      correctIndex: 2,
      explanation: 'n(n − 1) / 2 = 8 × 7 / 2 = 28 bidirectional links.',
    },
  ],
  postAssessment: [
    {
      id: 'nf-cn-post-1',
      question: 'Which three OSI layers are merged into the single Application layer in the TCP/IP model?',
      options: [
        'Physical, Data Link, Network',
        'Network, Transport, Session',
        'Session, Presentation, Application',
        'Transport, Session, Presentation',
      ],
      correctIndex: 2,
      explanation: 'TCP/IP handles session management, formatting/encryption, and application logic within its Application layer.',
    },
    {
      id: 'nf-cn-post-2',
      question: 'What is the Bandwidth-Delay Product (BDP) of a 50 Mbps link with a one-way propagation delay of 4 ms?',
      options: ['20,000 bits', '200,000 bits', '12.5 Mbits', '200 bytes'],
      correctIndex: 1,
      explanation: 'BDP = 50 × 10⁶ bps × 4 × 10⁻³ s = 200,000 bits (25 KB).',
    },
    {
      id: 'nf-cn-post-3',
      question: 'During packet forwarding, which OSI layer is the HIGHEST layer normally inspected by a traditional Layer-3 IP router?',
      options: ['Data Link (Layer 2)', 'Network (Layer 3)', 'Transport (Layer 4)', 'Session (Layer 5)'],
      correctIndex: 1,
      explanation: 'Routers decapsulate up to the IP header (Layer 3) to inspect destination IP and choose the next hop.',
    },
    {
      id: 'nf-cn-post-4',
      question: 'Which switching technique guarantees constant in-order arrival without per-packet routing table lookups inside intermediate switches, while still sharing links statistically?',
      options: ['Circuit switching', 'Connectionless datagram switching', 'Virtual-circuit switching', 'Flooding'],
      correctIndex: 2,
      explanation: 'Virtual-circuit switching sets up a fixed logical path labeled by a short VC ID before sending packets.',
    },
  ],
};
