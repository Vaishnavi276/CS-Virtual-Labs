export const networkLayerRoutingLesson = {
  subjectId: 'computer-networks',
  topicId: 'network-layer-routing',
  meta: {
    level: 'Core',
    estimatedTime: '75 min',
    prerequisites: ['Network Fundamentals and Layered Architecture', 'MAC Layer, LAN Technologies and Switching'],
  },
  introduction: {
    paragraphs: [
      'The Network Layer delivers packets end-to-end across heterogeneous networks using logical IP addressing and routing algorithms. It is the single highest-weight topic in GATE CS Computer Networks.',
      'This topic covers IPv4 & IPv6, CIDR subnetting and supernetting, longest-prefix match, IPv4 fragmentation rules, ARP/ICMP/DHCP helpers, Distance Vector (Bellman-Ford / RIP), Link State (Dijkstra / OSPF), and Path Vector (BGP).',
    ],
    highlights: [
      { label: 'CIDR Rule', value: 'Total IPs = 2^(32−prefix); Usable = 2^(32−prefix) − 2' },
      { label: 'Fragment Offset', value: 'Offset = byte_pos / 8 (data mult. of 8!)' },
      { label: 'Includes 2 Labs', value: 'IPv4 Subnetting & Dijkstra Routing' },
    ],
  },
  objectives: [
    'Compute network address, broadcast address, subnet mask, and usable host range for any IPv4 CIDR block.',
    'Aggregate contiguous CIDR blocks (supernetting) and apply longest-prefix match in router forwarding tables.',
    'Fragment oversized IPv4 packets accurately using MTU, header size, MF flag, and 8-byte fragment offset units.',
    'Compare Distance Vector (Bellman-Ford / RIP), Link State (Dijkstra / OSPF), and BGP, and trace shortest-path tables.',
  ],
  theory: [
    {
      id: 'ipv4-cidr',
      heading: '1. IPv4, IPv6, CIDR Subnetting & Helper Protocols',
      bullets: [
        'IPv4 uses 32-bit addresses (4 octets, ~4.3 billion). Private ranges (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Loopback: 127.0.0.0/8. IPv6 expands addresses to 128 bits (hex colon notation, fixed 40-byte header, no router fragmentation).',
        'CIDR (/p): first p bits = network prefix; remaining h = 32 − p bits = host ID. Total addresses = 2^h; usable hosts = 2^h − 2 (excluding network all-0s and broadcast all-1s).',
        'Supernetting (route aggregation) merges k contiguous equal-sized /p blocks (k = 2^m, aligned on a boundary divisible by total size) into one /(p − m) prefix.',
        'Longest Prefix Match (LPM): when multiple forwarding table entries match a destination IP, the router picks the entry with the LONGEST matching subnet mask (highest /p).',
        'Helper protocols: ARP maps known IP → MAC (Layer-2 broadcast request, unicast reply); ICMP reports errors/diagnostics (ping, TTL exceeded, destination unreachable); DHCP dynamically leases IP, mask, gateway & DNS using DORA (Discover, Offer, Request, Acknowledge over UDP 67/68).',
      ],
    },
    {
      id: 'fragmentation',
      heading: '2. IPv4 Packet Header & Fragmentation',
      bullets: [
        'Fixed IPv4 header = 20 bytes (IHL = 5; max 60 bytes when IHL = 15 because IHL counts 4-byte words). TTL decrements by 1 at each router to kill routing loops (discard at 0 → ICMP Time Exceeded).',
        'When packet size > next-hop MTU (and DF flag = 0), router splits payload into fragments. Every NON-LAST fragment payload MUST be a multiple of 8 bytes: MaxFragData = ⌊(MTU − Header) / 8⌋ × 8.',
        'Fragment Offset field is 13 bits and measured in units of 8 bytes! MF (More Fragments) flag = 1 for all fragments except the last (MF = 0). All fragments copy the same Identification field.',
      ],
    },
    {
      id: 'routing-algorithms',
      heading: '3. Routing Protocols: Distance Vector, Link State & BGP',
      table: {
        caption: 'Core intra-domain and inter-domain routing protocols',
        headers: ['Protocol', 'Algorithm', 'Metric', 'Scope / Transport', 'Notable Behavior'],
        rows: [
          ['RIP', 'Distance Vector (Bellman-Ford)', 'Hop count (max 15)', 'Intra-AS / UDP 520', 'Count-to-infinity; split horizon / poison reverse'],
          ['OSPF', 'Link State (Dijkstra)', 'Link cost (bandwidth)', 'Intra-AS / IP proto 89', 'Fast convergence; floods LSAs; supports areas'],
          ['BGP', 'Path Vector', 'AS-PATH & policy', 'Inter-AS / TCP 179', 'Loop-free via AS path inspection; Internet backbone'],
        ],
      },
      bullets: [
        'Flooding: simplest static routing technique where a router forwards every incoming packet out of all links EXCEPT the arrival link. Guarantees finding the shortest-hop path and resists link failures, but causes duplicate packets (controlled using TTL/hop counters or sequence-number suppression).',
        'Distance Vector: routers share their full distance vector ONLY with direct neighbors. Susceptible to the count-to-infinity problem on link failure (mitigated by split horizon, route poisoning, and hold-down timers).',
        'Link State: routers flood small Link State Advertisements (LSAs) to ALL routers in the area so every router builds the identical topology graph and runs Dijkstra’s shortest-path algorithm locally.',
      ],
    },
  ],
  definitions: [
    { term: 'CIDR (Classless Inter-Domain Routing)', definition: 'Variable-length prefix notation (ip/p) eliminating rigid Class A/B/C boundaries for efficient IP allocation and aggregation.' },
    { term: 'Longest Prefix Match (LPM)', definition: 'Forwarding rule selecting the matching routing table entry with the most specific (longest) subnet prefix.' },
    { term: 'Fragment Offset', definition: '13-bit IPv4 header field specifying the starting payload byte position divided by 8.' },
    { term: 'Count-to-Infinity', definition: 'Slow-convergence loop bug in Distance Vector routing when routers repeatedly bounce incremented metrics toward an unreachable subnet.' },
  ],
  keyConcepts: [
    'Subnet mask = p leading 1s followed by (32 − p) trailing 0s; Block size in the interesting octet = 256 − mask_octet.',
    'Non-last IPv4 fragment payload size = ⌊(MTU − H) / 8⌋ × 8 bytes.',
    'ARP is resolved hop-by-hop (for the next-hop gateway if destination is remote); IP addresses stay end-to-end (without NAT).',
    'Dijkstra requires non-negative link costs; Bellman-Ford handles negative weights and detects negative cycles.',
  ],
  diagrams: [
    {
      id: 'ipv4-packet-diagram',
      title: 'IPv4 20-Byte Base Header Structure',
      caption: 'Key fields tested in GATE: IHL (×4 B), Total Length, Flags (DF/MF), Fragment Offset (×8 B), TTL, Protocol, and Header Checksum.',
      takeaway: 'Header Checksum covers the header only and must be recomputed at every router because TTL changes.',
    },
    {
      id: 'subnetting-diagram',
      title: 'CIDR Subnetting Example (192.168.10.0/24 → Four /26 Subnets)',
      caption: 'Borrowing 2 host bits creates 2² = 4 subnets, each holding 2⁶ = 64 addresses (62 usable hosts).',
      takeaway: 'Each subnet increases the block start by 64 (.0, .64, .128, .192).',
    },
    {
      id: 'routing-shortest-path-diagram',
      title: 'Dijkstra Shortest-Path Tree Example',
      caption: 'Selecting minimum tentative distance greedily discovers A → B → C → D with total cost 5 (beating A→C→D cost 7 and A→B→D cost 8).',
      takeaway: 'Every router running Link-State routing computes this tree locally from flooded LSAs.',
    },
  ],
  examples: [
    {
      title: 'Example 1: IPv4 Subnetting Analysis',
      problem: 'Given host IP 192.168.45.130/26, find the subnet mask, network address, broadcast address, and usable host range.',
      steps: [
        'Prefix /26 → 26 ones, 6 zeros → mask 255.255.255.192.',
        'Block size in 4th octet = 256 − 192 = 64 (subnets start at 0, 64, 128, 192).',
        '130 falls inside [128, 191] → Network = 192.168.45.128, Broadcast = 192.168.45.191.',
        'Usable hosts = .129 through .190 (62 hosts total).',
      ],
      answer: 'Mask 255.255.255.192 | Net 192.168.45.128 | BC 192.168.45.191 | Usable 192.168.45.129–190.',
    },
    {
      title: 'Example 2: IPv4 Fragmentation Calculation',
      problem: 'An IPv4 packet of Total Length 3000 bytes (20-byte header) enters a link with MTU = 1000 bytes. Compute fragment count, payload size, MF flag, and offset for each fragment.',
      steps: [
        'Original payload = 3000 − 20 = 2980 bytes.',
        'Max data per fragment = ⌊(1000 − 20) / 8⌋ × 8 = ⌊980 / 8⌋ × 8 = 122 × 8 = 976 bytes.',
        'Frag 1: bytes 0..975 (976 B data, 996 B total), MF = 1, Offset = 0 / 8 = 0.',
        'Frag 2: bytes 976..1951 (976 B data, 996 B total), MF = 1, Offset = 976 / 8 = 122.',
        'Frag 3: bytes 1952..2927 (976 B data, 996 B total), MF = 1, Offset = 1952 / 8 = 244.',
        'Frag 4: bytes 2928..2979 (52 B data, 72 B total), MF = 0, Offset = 2928 / 8 = 366.',
      ],
      answer: '4 fragments: Offsets 0, 122, 244, 366; MF = 1, 1, 1, 0; Payloads = 976, 976, 976, 52 B.',
    },
    {
      title: 'Example 3: CIDR Supernetting (Aggregation)',
      problem: 'Aggregate 200.10.4.0/24, 200.10.5.0/24, 200.10.6.0/24, and 200.10.7.0/24 into a single CIDR route.',
      steps: [
        'Convert 3rd octets to binary: 4=00000100, 5=00000101, 6=00000110, 7=00000111.',
        'First 6 bits (000001) match across all four blocks; last 2 bits cover 00..11.',
        'Total matching prefix bits = 8 + 8 + 6 = 22.',
      ],
      answer: 'Aggregated supernet: 200.10.4.0/22.',
    },
  ],
  simulationIds: ['subnetting-lab', 'routing-algorithm-lab'],
  preAssessment: [
    {
      id: 'nl-pre-1',
      question: 'How many usable host IP addresses are available in a /27 IPv4 subnet?',
      options: ['14', '30', '32', '62'],
      correctIndex: 1,
      explanation: '32 − 27 = 5 host bits → 2⁵ − 2 = 30 usable hosts (excluding network and broadcast addresses).',
    },
    {
      id: 'nl-pre-2',
      question: 'In the IPv4 header, the Fragment Offset field measures payload position in units of:',
      options: ['1 byte', '4 bytes', '8 bytes', '16 bytes'],
      correctIndex: 2,
      explanation: 'Fragment Offset is 13 bits and scales by 8 bytes, so non-final fragments carry payloads divisible by 8.',
    },
    {
      id: 'nl-pre-3',
      question: 'Which routing protocol uses Link State (Dijkstra’s algorithm) within an autonomous system?',
      options: ['RIP', 'OSPF', 'BGP', 'ARP'],
      correctIndex: 1,
      explanation: 'OSPF floods LSAs and runs Dijkstra; RIP uses Bellman-Ford; BGP uses Path Vector.',
    },
  ],
  postAssessment: [
    {
      id: 'nl-post-1',
      question: 'A packet arrives for destination 10.1.5.12. Matching forwarding entries are 10.0.0.0/8, 10.1.0.0/16, and 10.1.4.0/22. Which route is chosen?',
      options: ['10.0.0.0/8', '10.1.0.0/16', '10.1.4.0/22', 'Default route 0.0.0.0/0'],
      correctIndex: 2,
      explanation: 'Longest Prefix Match selects /22 because 10.1.4.0/22 covers 10.1.4.0–10.1.7.255 with the longest matching mask.',
    },
    {
      id: 'nl-post-2',
      question: 'Which protocol maps a known IPv4 address to its corresponding Layer-2 MAC address on a local LAN?',
      options: ['DNS', 'ICMP', 'ARP', 'DHCP'],
      correctIndex: 2,
      explanation: 'Address Resolution Protocol (ARP) broadcasts an IP query to discover the owner’s 48-bit MAC address.',
    },
    {
      id: 'nl-post-3',
      question: 'In an IPv4 packet with header length IHL = 5 and MTU = 500 bytes, what is the maximum payload size of a non-last fragment?',
      options: ['472 bytes', '480 bytes', '488 bytes', '500 bytes'],
      correctIndex: 1,
      explanation: 'Header = 5×4 = 20 B; remaining = 480 B, which is already divisible by 8 (480 = 60 × 8).',
    },
    {
      id: 'nl-post-4',
      question: 'What is the maximum valid hop count representing a reachable destination in RIP?',
      options: ['8', '15', '16', '255'],
      correctIndex: 1,
      explanation: 'RIP defines hop count 16 as infinity (unreachable), limiting networks to 15 hops.',
    },
  ],
};
