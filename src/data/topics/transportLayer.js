export const transportLayerLesson = {
  subjectId: 'computer-networks',
  topicId: 'transport-layer',
  meta: {
    level: 'Core',
    estimatedTime: '65 min',
    prerequisites: ['Network Layer, IP Addressing and Routing', 'Data Link Layer and Error Control'],
  },
  introduction: {
    paragraphs: [
      'While the Network Layer moves packets between hosts, the Transport Layer provides logical process-to-process communication using 16-bit port numbers (multiplexing and demultiplexing). Applications choose between lightweight UDP and reliable, congestion-controlled TCP.',
      'This topic covers UDP vs TCP headers, the TCP 3-way handshake and 4-way teardown, byte-stream sequence/ACK numbers, flow control (rwnd), congestion control (cwnd, Slow Start, AIMD, Tahoe vs Reno), and RTT/RTO estimation.',
    ],
    highlights: [
      { label: 'TCP Flow/Cong', value: 'Effective Win = min(cwnd, rwnd)' },
      { label: 'AIMD Rule', value: 'Slow Start: ×2/RTT | CA: +1 MSS/RTT' },
      { label: 'Includes Lab', value: 'TCP 3-Way Handshake & Teardown' },
    ],
  },
  objectives: [
    'Contrast UDP (8-byte header, connectionless) with TCP (20-byte header, byte-stream reliable) and explain port multiplexing.',
    'Trace TCP sequence and acknowledgment numbers across 3-way handshake, data transfer, and 4-way FIN teardown.',
    'Predict cwnd and ssthresh round-by-round under Slow Start, Congestion Avoidance, 3-dup-ACK fast recovery (Reno vs Tahoe), and timeouts.',
    'Calculate EstimatedRTT, DevRTT, and TimeoutInterval (RTO) using Jacobson/Karels EWMA equations.',
  ],
  theory: [
    {
      id: 'udp-vs-tcp',
      heading: '1. UDP vs TCP & Multiplexing',
      table: {
        caption: 'Key Transport Layer differences',
        headers: ['Feature', 'UDP', 'TCP'],
        rows: [
          ['Connection Setup', 'Connectionless (0 RTT)', 'Connection-oriented (3-way handshake)'],
          ['Header Size', '8 bytes fixed', '20 bytes fixed (up to 60 B w/ options)'],
          ['Reliability / Ordering', 'Best-effort, unordered', 'Reliable, ordered byte stream (cumulative ACK)'],
          ['Flow & Congestion Ctrl', 'None', 'Sliding window (rwnd) + cwnd (Slow Start / AIMD)'],
          ['Ideal Use Cases', 'DNS, DHCP, VoIP, streaming', 'HTTP/HTTPS, SSH, FTP, SMTP'],
        ],
      },
      bullets: [
        'Port ranges (16 bits: 0–65535): Well-known (0–1023), Registered (1024–49151), Ephemeral/Dynamic (49152–65535).',
        'A TCP socket is uniquely demultiplexed by the 4-tuple: (Src IP, Src Port, Dest IP, Dest Port). A UDP socket uses only (Dest IP, Dest Port).',
      ],
    },
    {
      id: 'tcp-handshake-reliability',
      heading: '2. TCP Connection Lifecycle & Byte-Stream Numbers',
      bullets: [
        '3-Way Handshake: Client sends SYN (seq = x) → Server replies SYN+ACK (seq = y, ack = x + 1) → Client sends ACK (seq = x + 1, ack = y + 1). Both enter ESTABLISHED. (SYN and FIN flags each consume 1 sequence number!)',
        '4-Way Teardown: Active closer sends FIN → Peer sends ACK (half-closed) → Peer sends FIN → Active closer replies ACK and waits in TIME_WAIT (2 × MSL, Maximum Segment Lifetime) to guard against delayed duplicate packets and lost final ACK.',
        'Cumulative ACK = next expected byte sequence number. If sender sends 500 bytes starting at seq 1001, bytes are 1001..1500, and receiver returns ack = 1501.',
        'Wraparound time at high speeds: TCP sequence space is 2³² bytes (~4.29 GB); e.g., at 1 Gbps it wraps in ~34.4 s (solved by PAWS timestamp option).',
      ],
    },
    {
      id: 'congestion-rtt',
      heading: '3. TCP Congestion Control (Slow Start, AIMD) & RTT Estimation',
      bullets: [
        'Effective sending window = min(rwnd, cwnd), where rwnd is receiver advertised window (flow control) and cwnd is congestion window.',
        'Slow Start (cwnd < ssthresh): cwnd grows exponentially — +1 MSS per ACK, doubling every RTT (1 → 2 → 4 → 8 ... MSS).',
        'Congestion Avoidance (cwnd ≥ ssthresh): Additive Increase — +1 MSS per RTT (linear growth).',
        'Timeout event (both TCP Tahoe & Reno): set ssthresh = cwnd / 2, reset cwnd = 1 MSS, re-enter Slow Start.',
        '3 Duplicate ACKs: TCP Tahoe drops cwnd to 1 MSS; TCP Reno performs Fast Retransmit & Fast Recovery: sets ssthresh = cwnd / 2 and cwnd = ssthresh (+3 MSS optionally during inflation), staying in Congestion Avoidance.',
        'Jacobson/Karels RTT formulas (typically α = 0.125, β = 0.25): EstimatedRTT = (1−α)·EstimatedRTT + α·SampleRTT; DevRTT = (1−β)·DevRTT + β·|SampleRTT − EstimatedRTT|; RTO = EstimatedRTT + 4·DevRTT.',
      ],
    },
  ],
  definitions: [
    { term: 'MSS (Maximum Segment Size)', definition: 'Maximum TCP payload bytes inside one segment (excluding TCP & IP headers; typically 1460 B on 1500 B Ethernet).' },
    { term: 'AIMD', definition: 'Additive Increase (+1 MSS/RTT), Multiplicative Decrease (halve cwnd on congestion) — converges to fair bandwidth sharing.' },
    { term: 'TIME_WAIT State', definition: '2×MSL hold period after the active closer sends the final ACK to absorb delayed old packets and re-ACK a retransmitted FIN.' },
    { term: 'Fast Retransmit', definition: 'Retransmitting a suspected lost segment immediately upon receiving 3 duplicate ACKs without waiting for a timeout.' },
  ],
  keyConcepts: [
    'SYN and FIN each consume exactly 1 sequence number; pure ACK segments with no payload consume 0.',
    'TCP Reno halves cwnd on 3 duplicate ACKs (Fast Recovery) and resets cwnd = 1 MSS on timeout; Tahoe resets cwnd = 1 MSS on both.',
    'TCP Throughput ≈ (0.75 × W_max × MSS) / RTT (for steady-state sawtooth AIMD).',
    'Receiver flow control advertises rwnd so sender never overflows receiver buffers.',
  ],
  diagrams: [
    {
      id: 'tcp-handshake-diagram',
      title: 'TCP Three-Way Handshake Sequence Diagram',
      caption: 'SYN consumes seq x (acked by x+1); server SYN consumes seq y (acked by y+1). Both endpoints synchronize ISNs before sending data.',
      takeaway: 'Because SYN consumes 1 sequence number, the third ACK carries seq = x+1 and ack = y+1.',
    },
  ],
  examples: [
    {
      title: 'Example 1: TCP Congestion Window Trace (Tahoe vs Reno)',
      problem: 'MSS = 1 KB, initial cwnd = 1 KB, ssthresh = 8 KB. Trace cwnd after each RTT: no loss through RTT 4, then 3 duplicate ACKs occur at cwnd = 9 KB. Compare Reno vs Tahoe for the next RTT.',
      steps: [
        'RTT 0: cwnd = 1 KB → RTT 1: 2 KB → RTT 2: 4 KB → RTT 3: 8 KB (hits ssthresh!).',
        'RTT 4 (Congestion Avoidance, linear +1): cwnd = 9 KB.',
        '3 Duplicate ACKs detected at cwnd = 9 KB → ssthresh = ⌊9 / 2⌋ = 4 KB (4.5 KB if continuous).',
        'TCP Tahoe: resets cwnd = 1 KB (Slow Start). Next RTT: 2 KB.',
        'TCP Reno: Fast Recovery sets cwnd = ssthresh = 4 KB (linear growth). Next RTT: 5 KB.',
      ],
      answer: 'At next RTT after 3 dup ACKs: Tahoe cwnd = 2 KB; Reno cwnd = 5 KB.',
    },
    {
      title: 'Example 2: TCP Sequence & ACK Numbers',
      problem: 'Client starts with ISN x = 500 and Server with y = 2000. After handshake, Client sends 400 bytes of payload. What are seq and ack in the server’s ACK?',
      steps: [
        'Handshake: Client SYN(seq=500), Server SYN+ACK(seq=2000, ack=501), Client ACK(seq=501, ack=2001).',
        'Client sends 400 bytes starting at seq = 501 (bytes 501..900).',
        'Server expects next byte = 501 + 400 = 901.',
      ],
      answer: 'Server sends seq = 2001, ack = 901.',
    },
    {
      title: 'Example 3: EstimatedRTT & RTO Calculation',
      problem: 'Given EstimatedRTT = 100 ms, DevRTT = 10 ms, α = 0.125, β = 0.25, and a new SampleRTT = 140 ms. Compute updated EstimatedRTT, DevRTT, and TimeoutInterval (RTO).',
      steps: [
        'New EstimatedRTT = 0.875 × 100 + 0.125 × 140 = 87.5 + 17.5 = 105 ms.',
        '|SampleRTT − old EstimatedRTT| = |140 − 100| = 40 ms.',
        'New DevRTT = 0.75 × 10 + 0.25 × 40 = 7.5 + 10 = 17.5 ms.',
        'RTO = EstimatedRTT + 4 × DevRTT = 105 + 4 × 17.5 = 175 ms.',
      ],
      answer: 'EstimatedRTT = 105 ms, DevRTT = 17.5 ms, RTO = 175 ms.',
    },
  ],
  simulationId: 'tcp-handshake-lab',
  preAssessment: [
    {
      id: 'tl-pre-1',
      question: 'What is the fixed header size of a UDP datagram?',
      options: ['4 bytes', '8 bytes', '16 bytes', '20 bytes'],
      correctIndex: 1,
      explanation: 'UDP has an 8-byte header: Source Port (2B), Dest Port (2B), Length (2B), and Checksum (2B).',
    },
    {
      id: 'tl-pre-2',
      question: 'In TCP, if a client sends SYN with seq = 1000, what acknowledgment number does the server return in SYN+ACK?',
      options: ['999', '1000', '1001', '1002'],
      correctIndex: 2,
      explanation: 'A SYN flag consumes 1 sequence number, so the server replies with ack = 1001.',
    },
    {
      id: 'tl-pre-3',
      question: 'During TCP Slow Start (cwnd < ssthresh), how does cwnd grow per RTT?',
      options: ['Increases by 1 byte', 'Increases by 1 MSS', 'Doubles (exponentially)', 'Stays constant'],
      correctIndex: 2,
      explanation: 'Every acknowledged segment increments cwnd by 1 MSS, doubling cwnd once per RTT.',
    },
  ],
  postAssessment: [
    {
      id: 'tl-post-1',
      question: 'How does TCP Reno differ from TCP Tahoe when 3 duplicate ACKs arrive (before timeout)?',
      options: [
        'Reno closes the connection; Tahoe retransmits',
        'Reno halves cwnd and enters Fast Recovery; Tahoe drops cwnd to 1 MSS',
        'Reno ignores duplicate ACKs; Tahoe doubles ssthresh',
        'Both drop cwnd to 1 MSS identically',
      ],
      correctIndex: 1,
      explanation: 'Fast Recovery in Reno avoids dropping all the way to 1 MSS on mild congestion signaled by 3 duplicate ACKs.',
    },
    {
      id: 'tl-post-2',
      question: 'Why does the TCP active closer wait in the TIME_WAIT state for 2 × MSL after sending the final ACK?',
      options: [
        'To finish computing DNS queries',
        'To allow reliable re-ACK if the final ACK is lost and let stale duplicate packets expire',
        'To negotiate IPv6 addresses',
        'To flush ARP cache entries',
      ],
      correctIndex: 1,
      explanation: '2×MSL ensures any retransmitted FIN can be re-ACKed and old segments vanish from the network before port reuse.',
    },
    {
      id: 'tl-post-3',
      question: 'If cwnd = 12 KB and receiver advertised window rwnd = 8 KB, what is the maximum amount of unacknowledged data the TCP sender may have in flight?',
      options: ['4 KB', '8 KB', '12 KB', '20 KB'],
      correctIndex: 1,
      explanation: 'Effective window = min(cwnd, rwnd) = min(12, 8) = 8 KB.',
    },
    {
      id: 'tl-post-4',
      question: 'Which 4-tuple uniquely identifies an established TCP socket connection at the receiver?',
      options: [
        '(Src MAC, Dest MAC, Src Port, Dest Port)',
        '(Src IP, Src Port, Dest IP, Dest Port)',
        '(Dest IP, Dest Port, TTL, Checksum)',
        '(Src IP, Protocol, Seq, Ack)',
      ],
      correctIndex: 1,
      explanation: 'TCP demultiplexing matches all four values: source IP, source port, destination IP, and destination port.',
    },
  ],
};
