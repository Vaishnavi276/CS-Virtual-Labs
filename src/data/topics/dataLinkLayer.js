export const dataLinkLayerLesson = {
  subjectId: 'computer-networks',
  topicId: 'data-link-layer',
  meta: {
    level: 'Core',
    estimatedTime: '65 min',
    prerequisites: ['Network Fundamentals and Layered Architecture'],
  },
  introduction: {
    paragraphs: [
      'The Data Link Layer converts a raw, error-prone physical bit stream into reliable, framed hop-to-hop delivery. It solves three classic problems: framing boundaries, detecting/correcting transmission bit errors, and regulating frame rates via flow control and ARQ.',
      'This topic covers framing methods, parity/checksum/CRC error detection, Hamming distance rules, and the GATE CS favorites Stop-and-Wait, Go-Back-N, and Selective Repeat ARQ efficiency and sequence-number calculations.',
    ],
    highlights: [
      { label: 'Hamming Rule', value: 'Detect: d_min ≥ s+1 | Correct: d_min ≥ 2t+1' },
      { label: 'ARQ Efficiency', value: 'η = min(1, W / (1 + 2a)),  a = d_prop / d_trans' },
      { label: 'Includes 2 Labs', value: 'CRC Calculator & Sliding Window ARQ' },
    ],
  },
  objectives: [
    'Apply character count, byte stuffing, and bit stuffing (HDLC 01111110 flag) framing methods.',
    'Compute CRC remainders using modulo-2 division and determine detectable error patterns from generator polynomials.',
    'Use Hamming distance bounds to determine error detection/correction capacity and required parity bits.',
    'Calculate sequence number bits, window sizes, and link utilization for Stop-and-Wait, Go-Back-N, and Selective Repeat ARQ.',
  ],
  theory: [
    {
      id: 'framing-error-control',
      heading: '1. Framing, Error Detection & Hamming Distance',
      bullets: [
        'Framing methods: Character Count (fragile if count corrupts), Byte Stuffing (prepend ESC before FLAG/ESC inside payload), Bit Stuffing (in HDLC flag 01111110, insert a 0 after every five consecutive 1s; receiver removes a 0 after five 1s).',
        'Hamming Distance d(x, y) = number of bit positions where codewords x and y differ. For a code with minimum distance d_min: detects up to (d_min − 1) errors and corrects up to ⌊(d_min − 1)/2⌋ errors.',
        'Hamming Code redundancy bits r for m data bits satisfy: 2^r ≥ m + r + 1. (Check parity bits placed at positions 1, 2, 4, 8, ...)',
        'Internet Checksum sums 16-bit words using 1’s-complement arithmetic (wrap carry around) and complements the final sum; receiver verifies all 1s.',
        'CRC appends r = deg(G) zero bits to data M, performs modulo-2 (XOR) division by generator G(x), and transmits T = M || R. Receiver divides T′ by G(x): remainder 0 ⇒ accept; non-zero ⇒ error detected.',
        'CRC detection guarantees: all single-bit errors (≥ 2 nonzero terms), all double-bit errors (if G doesn’t divide x^k+1), all odd-number errors (if (x+1) divides G), and all burst errors of length ≤ r.',
      ],
    },
    {
      id: 'arq-protocols',
      heading: '2. Flow Control & ARQ Protocols (Stop-and-Wait, GBN, SR)',
      table: {
        caption: 'Sliding window ARQ comparison (propagation-to-transmission ratio a = d_prop / d_trans, k-bit sequence numbers)',
        headers: ['Protocol', 'Sender Win (Ws)', 'Receiver Win (Wr)', 'Max Ws for 2^k Seqs', 'Efficiency η (error-free)', 'ACK Type'],
        rows: [
          ['Stop-and-Wait', '1', '1', '1 (k = 1 bit)', '1 / (1 + 2a)', 'Individual'],
          ['Go-Back-N (GBN)', 'N', '1', '2^k − 1', 'min(1, N / (1 + 2a))', 'Cumulative'],
          ['Selective Repeat (SR)', 'N', 'N', '2^(k−1)', 'min(1, N / (1 + 2a))', 'Independent (per frame)'],
        ],
      },
      bullets: [
        'For 100% link utilization (no idle waiting), choose window size W ≥ 1 + 2a (where a = d_prop / d_trans), so sequence bits k must satisfy: GBN: 2^k − 1 ≥ 1 + 2a; SR: 2^(k−1) ≥ 1 + 2a (i.e., 2^k ≥ 2(1 + 2a)).',
        'Why GBN needs Ws ≤ 2^k − 1: if Ws = 2^k and all ACKs are lost, the receiver cannot tell retransmitted old frame 0 from new frame 0.',
        'Why SR needs Ws + Wr ≤ 2^k (so Ws = Wr ≤ 2^(k−1)): prevents overlap between the sender’s old window and the receiver’s advanced window.',
        'Effective throughput = η × Bandwidth. With frame error probability p in Stop-and-Wait: η = (1 − p) / (1 + 2a).',
      ],
    },
  ],
  definitions: [
    { term: 'Bit Stuffing', definition: 'Inserting a 0 after five consecutive 1s in the payload so the HDLC flag pattern 01111110 never appears prematurely.' },
    { term: 'Cyclic Redundancy Check (CRC)', definition: 'Modulo-2 polynomial division check appending an r-bit remainder R to detect single, odd, and burst errors up to length r.' },
    { term: 'Hamming Distance (d_min)', definition: 'Minimum number of differing bits between any two valid codewords; determines exact detection and correction capacity.' },
    { term: 'Ratio a (= d_prop / d_trans)', definition: 'Dimensionless ratio capturing how many frames can fit in one direction of a physical link.' },
  ],
  keyConcepts: [
    'CRC uses XOR (no borrows/carries); generator G(x) of degree r has (r + 1) bits and produces an r-bit FCS remainder.',
    'If a channel requires Ws + Wr ≤ 2^k: GBN uses Wr = 1 (Ws ≤ 2^k − 1); SR uses Ws = Wr (Ws ≤ 2^(k−1)).',
    'To fully utilize a link, minimum window size W = ⌈1 + 2a⌉ = ⌈1 + 2·d_prop / d_trans⌉.',
    'With errors, GBN retransmits all frames from the lost frame onward; SR retransmits ONLY the lost/damaged frame.',
  ],
  diagrams: [
    {
      id: 'crc-error-detection-diagram',
      title: 'CRC Modulo-2 Encoding & Receiver Verification Flow',
      caption: 'Sender appends r zeros, computes modulo-2 remainder R by G(x), and transmits M||R. Receiver checks if syndrome equals zero.',
      takeaway: 'Any burst error of length ≤ degree(G) is 100% guaranteed to produce a non-zero remainder.',
    },
    {
      id: 'sliding-window-diagram',
      title: 'Sender Sliding Window Buffer State',
      caption: 'Tracks ACKed frames, in-flight frames awaiting ACKs, usable buffer slots, and blocked future frames.',
      takeaway: 'When an ACK arrives for Base, the active window slides forward seamlessly.',
    },
  ],
  examples: [
    {
      title: 'Example 1: CRC Remainder Calculation',
      problem: 'Data M = 1101011011, Generator G = 10011 (x⁴ + x + 1, degree r = 4). Find the transmitted frame T.',
      steps: [
        'Append r = 4 zeros to M: 11010110110000.',
        'Pos 0: 11010 ⊕ 10011 = 01001 → shift in bit 5 (1) → 10011.',
        'Pos 1: 10011 ⊕ 10011 = 00000 → shift in bits 6..9 (0110) until leading 1 at Pos 6 → 10110.',
        'Pos 6: 10110 ⊕ 10011 = 00101 → shift in bits 11..12 (00) → 10100.',
        'Pos 8: 10100 ⊕ 10011 = 00111 → shift in final bit (0) → remainder 1110.',
        'Verify: 11010110111110 ÷ 10011 yields exact remainder 0000.',
      ],
      answer: 'CRC remainder R = 1110; Transmitted frame T = 11010110111110.',
    },
    {
      title: 'Example 2: Link Utilization & Sequence Bits (GBN vs SR)',
      problem: 'A 1 Mbps satellite link has RTT = 40 ms and frame size L = 1000 bytes. Find (a) Stop-and-Wait efficiency, (b) minimum window size for 100% utilization, and (c) minimum sequence bits for GBN and SR.',
      steps: [
        'd_trans = (1000 × 8) / 10⁶ = 8 ms. Given 2·d_prop = RTT = 40 ms → 2a = RTT / d_trans = 40 / 8 = 5.',
        'Stop-and-Wait η = 1 / (1 + 2a) = 1 / (1 + 5) = 1/6 ≈ 16.67%.',
        'For 100% utilization: W ≥ 1 + 2a = 6 frames.',
        'GBN: 2^k − 1 ≥ 6 → 2^k ≥ 7 → k = 3 bits (max window 7).',
        'SR: 2^(k−1) ≥ 6 → 2^(k−1) ≥ 8 → k − 1 = 3 → k = 4 bits (max window 8).',
      ],
      answer: 'Stop-and-Wait η = 16.67%; Min window = 6; Sequence bits: GBN = 3 bits, SR = 4 bits.',
    },
    {
      title: 'Example 3: Hamming Distance & Parity Bits',
      problem: 'How many minimum Hamming distance d_min bits are required to (a) detect up to 4-bit errors and (b) correct up to 2-bit errors? Also find parity bits r for m = 8 data bits.',
      steps: [
        'Detection: d_min ≥ s + 1 = 4 + 1 = 5.',
        'Correction: d_min ≥ 2t + 1 = 2(2) + 1 = 5.',
        'Hamming code parity bits for m = 8: test 2^r ≥ 8 + r + 1 = 9 + r.',
        '  r = 3: 8 ≥ 12 (false). r = 4: 16 ≥ 13 (true!).',
      ],
      answer: 'd_min = 5 for both cases; r = 4 parity bits needed for 8-bit Hamming code.',
    },
  ],
  simulationIds: ['crc-calculator-lab', 'sliding-window-lab'],
  preAssessment: [
    {
      id: 'dll-pre-1',
      question: 'In HDLC bit stuffing with flag 01111110, what does the sender do after transmitting five consecutive 1s inside the payload?',
      options: ['Insert a 1', 'Insert a 0', 'Delete the fifth 1', 'Append a full flag'],
      correctIndex: 1,
      explanation: 'A stuffed 0 breaks up six consecutive 1s so payload data can never mimic the frame delimiter 01111110.',
    },
    {
      id: 'dll-pre-2',
      question: 'With a 3-bit sequence number field, what is the MAXIMUM sender window size in Selective Repeat ARQ?',
      options: ['3', '4', '7', '8'],
      correctIndex: 1,
      explanation: 'Selective Repeat requires Ws ≤ 2^(k−1) = 2^(3−1) = 4 (whereas Go-Back-N allows 2³ − 1 = 7).',
    },
    {
      id: 'dll-pre-3',
      question: 'A code with minimum Hamming distance d_min = 5 can detect up to how many bit errors?',
      options: ['2', '3', '4', '5'],
      correctIndex: 2,
      explanation: 'Maximum detectable errors s = d_min − 1 = 5 − 1 = 4.',
    },
  ],
  postAssessment: [
    {
      id: 'dll-post-1',
      question: 'If generator polynomial G(x) = x⁴ + x³ + 1 (degree 4), how many bits are in the CRC remainder appended to the data?',
      options: ['3', '4', '5', '8'],
      correctIndex: 1,
      explanation: 'The CRC checksum length always equals the degree r of G(x), here r = 4 bits (G itself is 5 bits: 11001).',
    },
    {
      id: 'dll-post-2',
      question: 'A link has transmission delay 2 ms and one-way propagation delay 5 ms. What is the Stop-and-Wait link efficiency (ignoring ACK transmission time)?',
      options: ['1/3.5 (28.6%)', '1/6 (16.7%)', '1/5 (20.0%)', '2/7 (28.6%)'],
      correctIndex: 1,
      explanation: 'a = d_prop / d_trans = 5 / 2 = 2.5. η = 1 / (1 + 2a) = 1 / (1 + 5) = 1/6 ≈ 16.67%.',
    },
    {
      id: 'dll-post-3',
      question: 'How many Hamming parity bits are required to protect an 11-bit data word for single-bit error correction?',
      options: ['3', '4', '5', '6'],
      correctIndex: 1,
      explanation: '2^r ≥ m + r + 1 ⇒ for m = 11, r = 4 gives 16 ≥ 11 + 4 + 1 = 16 (exact fit!).',
    },
    {
      id: 'dll-post-4',
      question: 'Which error pattern is ALWAYS detected by any CRC generator polynomial containing (x + 1) as a factor?',
      options: [
        'All even-number bit errors',
        'All odd-number bit errors',
        'Burst errors of length 2r',
        'Only single-bit errors',
      ],
      correctIndex: 1,
      explanation: 'Evaluating an odd-weight polynomial E(x) at x = 1 yields 1 (mod 2) ≠ 0, so (x + 1) can never divide E(x).',
    },
  ],
};
