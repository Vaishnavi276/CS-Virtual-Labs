export const macLanSwitchingLesson = {
  subjectId: 'computer-networks',
  topicId: 'mac-lan-switching',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Data Link Layer and Error Control'],
  },
  introduction: {
    paragraphs: [
      'On a shared broadcast medium such as classic Ethernet or Wi-Fi, multiple stations compete to transmit simultaneously. Medium Access Control (MAC) protocols coordinate channel access to minimize collisions and maximize throughput.',
      'This topic covers ALOHA, CSMA/CD and the classic GATE minimum frame-size constraint, IEEE 802.3 Ethernet framing, bridges/switches, VLANs, and the crucial distinction between collision domains and broadcast domains.',
    ],
    highlights: [
      { label: 'ALOHA Peaks', value: 'Pure: 18.4% | Slotted: 36.8% (1/e)' },
      { label: 'CSMA/CD Rule', value: 'd_trans ≥ 2·d_prop  ⇒  L_min = 2·B·d/v' },
      { label: 'Ethernet Min', value: '64 bytes (46 B payload + 18 B header/FCS)' },
    ],
  },
  objectives: [
    'Compute throughput for Pure ALOHA (G·e^(−2G)) and Slotted ALOHA (G·e^(−G)) and identify vulnerable times.',
    'Derive CSMA/CD minimum frame size L ≥ 2·B·d_prop and explain binary exponential backoff.',
    'Label every field and size of an IEEE 802.3 Ethernet frame and distinguish unicast, multicast, and broadcast MAC addresses.',
    'Count collision domains and broadcast domains accurately across hubs, repeaters, bridges, switches, VLANs, and routers.',
  ],
  theory: [
    {
      id: 'aloha-csma',
      heading: '1. Multiple Access Protocols: ALOHA & CSMA/CD',
      table: {
        caption: 'Random-access protocol throughput and collision behavior',
        headers: ['Protocol', 'Vulnerable Time', 'Throughput Formula', 'Peak Efficiency (G)'],
        rows: [
          ['Pure ALOHA', '2 × T_fr', 'S = G · e^(−2G)', '1 / (2e) ≈ 18.4% at G = 0.5'],
          ['Slotted ALOHA', '1 × T_fr', 'S = G · e^(−G)', '1 / e ≈ 36.8% at G = 1.0'],
          ['CSMA/CD (Ethernet)', '≈ 2 × d_prop', 'η ≈ 1 / (1 + 6.44a)', 'High when a = d_prop/T_fr ≪ 1'],
        ],
      },
      bullets: [
        'CSMA/CD (Carrier Sense Multiple Access with Collision Detection): listen before talk, transmit while listening for collision. If a collision occurs, send a 48-bit jam signal and run Binary Exponential Backoff (BEB): after c collisions, pick k ∈ [0, 2^(min(c,10)) − 1] and wait k × slot_time (max 16 attempts before aborting).',
        'Why CSMA/CD requires d_trans ≥ 2·d_prop: a sender must still be transmitting when the worst-case collision signal returns from the farthest station so it detects the collision and knows to retransmit.',
        'Hence minimum frame length: L_min = 2 × B × d_prop = 2 × B × (d / v). For 10 Mbps Ethernet over 2.5 km max span, L_min = 512 bits = 64 bytes.',
        'CSMA/CA (Collision Avoidance, IEEE 802.11 Wi-Fi) is used on wireless links where collision detection is impractical due to hidden/exposed terminal problems and self-interference; uses RTS/CTS and ACKs.',
      ],
    },
    {
      id: 'ethernet-switching',
      heading: '2. IEEE 802.3 Ethernet, MAC Addressing & Domains',
      table: {
        caption: 'Network device layer & domain isolation matrix',
        headers: ['Device', 'OSI Layer', 'Collision Domains', 'Broadcast Domains'],
        rows: [
          ['Repeater / Hub', 'Layer 1 (Physical)', 'Does NOT break (1 shared domain)', 'Does NOT break (1 domain)'],
          ['Bridge / L2 Switch', 'Layer 2 (Data Link)', 'Breaks (1 per switch port!)', 'Does NOT break (1 domain unless VLAN)'],
          ['Switch + VLANs', 'Layer 2 (802.1Q tag)', '1 per switch port', '1 per VLAN!'],
          ['Router', 'Layer 3 (Network)', 'Breaks (1 per interface)', 'Breaks (1 per interface)'],
        ],
      },
      bullets: [
        'MAC Address is 48 bits (6 bytes, e.g., 00:1A:2B:3C:4D:5E). First 24 bits = OUI (manufacturer); Broadcast MAC = FF:FF:FF:FF:FF:FF. LSB of first byte: 0 = unicast, 1 = multicast.',
        'Ethernet Frame (64–1518 bytes excl. Preamble 7B + SFD 1B): Dest MAC (6B), Src MAC (6B), EtherType/Length (2B), Data + Pad (46–1500B), CRC/FCS (4B).',
        'A transparent learning switch builds a MAC-address-to-port table using the SOURCE MAC of incoming frames; floods unknown unicasts and broadcasts out all other ports; drops frames whose src & dst live on the same port.',
        'VLANs (IEEE 802.1Q adds a 4-byte tag) logically segment a single physical switch into multiple isolated broadcast domains for security and traffic reduction.',
      ],
    },
  ],
  definitions: [
    { term: 'Vulnerable Time', definition: 'Time window during which another station’s transmission will overlap with and collide with a given frame.' },
    { term: 'Collision Domain', definition: 'Set of network devices whose transmitted frames can physically collide with one another on a shared medium.' },
    { term: 'Broadcast Domain', definition: 'Set of devices that receive a Layer-2 broadcast frame (FF:FF:FF:FF:FF:FF) sent by any member.' },
    { term: 'Backoff Slot Time', definition: 'Unit wait interval in CSMA/CD binary exponential backoff, equal to 2·d_prop (512 bit-times on 10 Mbps Ethernet).' },
  ],
  keyConcepts: [
    'Minimum frame size in CSMA/CD: L_min ≥ 2·B·(d / v). Doubling bandwidth OR distance doubles minimum frame size.',
    'Pure ALOHA peaks at 18.4% (vulnerable time 2T_fr); Slotted ALOHA doubles throughput to 36.8% (vulnerable time T_fr).',
    'A 24-port Layer-2 switch with no VLANs creates 24 collision domains and 1 broadcast domain.',
    'Switches learn from SOURCE MAC addresses and forward using DESTINATION MAC addresses.',
  ],
  diagrams: [
    {
      id: 'ethernet-frame-diagram',
      title: 'IEEE 802.3 Ethernet Frame Structure',
      caption: 'Minimum 64-byte frame size (excluding Preamble & SFD) ensures collision detection across 10 Mbps Ethernet segments.',
      takeaway: 'Payloads smaller than 46 bytes must be padded so total frame length reaches 64 bytes.',
    },
  ],
  examples: [
    {
      title: 'Example 1: CSMA/CD Minimum Frame Size Calculation',
      problem: 'A 100 Mbps CSMA/CD LAN spans 1 km with signal speed 2×10⁸ m/s. Find the minimum frame size in bytes.',
      steps: [
        'One-way propagation delay d_prop = d / v = 1000 / (2 × 10⁸) = 5 µs.',
        'Condition: d_trans ≥ 2 × d_prop = 10 µs.',
        'L_min = B × 2·d_prop = (100 × 10⁶ bps) × (10 × 10⁻⁶ s) = 1000 bits.',
        'Convert to bytes: 1000 / 8 = 125 bytes.',
      ],
      answer: 'Minimum frame size = 1000 bits = 125 bytes.',
    },
    {
      title: 'Example 2: Counting Collision & Broadcast Domains',
      problem: 'Two 8-port hubs connect into two separate ports of a 4-port Layer-2 switch. A third switch port connects to a router interface leading to another switch with 5 PCs (no VLANs). Count total collision domains and broadcast domains.',
      steps: [
        'Left side of router (switch + 2 hubs + 1 router port): each switch port is its own collision domain → 2 hub ports + 1 router-facing port = 3 collision domains (all 16 PCs behind the hubs share their hub’s domain).',
        'Right side of router (second switch with 5 PCs + router port): 5 PC ports + 1 router port = 6 collision domains (or 1 link domain between router & switch). Total = 3 + 6 = 9 collision domains.',
        'Broadcast domains: switches and hubs never break broadcast domains; the single router separates left and right sides → 2 broadcast domains.',
      ],
      answer: '9 collision domains; 2 broadcast domains.',
    },
    {
      title: 'Example 3: Slotted ALOHA Throughput & Maximum Stations',
      problem: 'In a Slotted ALOHA channel running at 1 Mbps with 1000-bit frames, each station generates 10 frames/second on average. What is the maximum number of stations supported at peak throughput?',
      steps: [
        'Frame transmission time T_fr = 1000 / 10⁶ = 1 ms → channel capacity = 1000 frames/sec.',
        'Peak Slotted ALOHA efficiency = 1/e ≈ 0.368 → max successful frames/sec = 368 frames/sec.',
        'Each station needs 10 frames/sec → N = ⌊368 / 10⌋ = 36 stations.',
      ],
      answer: 'Maximum ≈ 36 stations (at peak offered load G = 1).',
    },
  ],
  preAssessment: [
    {
      id: 'mac-pre-1',
      question: 'What is the maximum theoretical throughput efficiency of Pure ALOHA?',
      options: ['12.5%', '18.4% (1/2e)', '36.8% (1/e)', '50.0%'],
      correctIndex: 1,
      explanation: 'Pure ALOHA has S = G·e^(−2G), maximized at G = 0.5 giving S_max = 1/(2e) ≈ 18.4%.',
    },
    {
      id: 'mac-pre-2',
      question: 'Which device breaks BOTH collision domains and broadcast domains?',
      options: ['Repeater', 'Hub', 'Unmanaged L2 Switch', 'Router'],
      correctIndex: 3,
      explanation: 'Routers operate at Layer 3 and isolate both collisions and Layer-2 broadcasts per interface.',
    },
    {
      id: 'mac-pre-3',
      question: 'How long is an IEEE 802.3 MAC address?',
      options: ['16 bits', '32 bits', '48 bits', '128 bits'],
      correctIndex: 2,
      explanation: 'Standard MAC addresses are 48 bits (6 bytes), typically written as 12 hexadecimal digits.',
    },
  ],
  postAssessment: [
    {
      id: 'mac-post-1',
      question: 'If link bandwidth in a CSMA/CD network is doubled while cable length stays fixed, what happens to the minimum required frame size?',
      options: ['Halves', 'Stays the same', 'Doubles', 'Quadruples'],
      correctIndex: 2,
      explanation: 'L_min = 2·B·d/v is directly proportional to both bandwidth B and distance d.',
    },
    {
      id: 'mac-post-2',
      question: 'In CSMA/CD binary exponential backoff, after the 3rd consecutive collision (c = 3), from what integer range is k chosen?',
      options: ['{0, 1, 2, 3}', '{0, 1, ..., 7}', '{0, 1, ..., 8}', '{0, 1, ..., 15}'],
      correctIndex: 1,
      explanation: 'k is chosen uniformly from [0, 2^c − 1] = [0, 2³ − 1] = {0, 1, ..., 7}.',
    },
    {
      id: 'mac-post-3',
      question: 'What minimum payload size (in bytes) is required inside an Ethernet frame before adding the 18-byte header/FCS so the frame reaches 64 bytes?',
      options: ['32 bytes', '46 bytes', '50 bytes', '64 bytes'],
      correctIndex: 1,
      explanation: '64 − (6 Dest MAC + 6 Src MAC + 2 Type + 4 FCS) = 64 − 18 = 46 bytes.',
    },
    {
      id: 'mac-post-4',
      question: 'A 16-port Layer-2 switch is partitioned into 3 VLANs with no router attached. How many collision domains and broadcast domains exist?',
      options: [
        '1 collision domain, 3 broadcast domains',
        '16 collision domains, 1 broadcast domain',
        '16 collision domains, 3 broadcast domains',
        '3 collision domains, 16 broadcast domains',
      ],
      correctIndex: 2,
      explanation: 'Every switch port is a separate collision domain (16), and each VLAN creates a separate broadcast domain (3).',
    },
  ],
};
