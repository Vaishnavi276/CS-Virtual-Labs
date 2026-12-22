export const combinationalCircuitsLesson = {
  subjectId: 'digital-logic',
  topicId: 'combinational-circuits',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Logic Gates', 'Boolean Algebra & K-Map Minimization'],
  },
  introduction: {
    paragraphs: [
      'A combinational circuit produces outputs that depend strictly on the current values of its inputs—it contains no memory elements or feedback paths. Core building blocks such as adders, multiplexers, decoders, encoders, and comparators form the datapath of every processor.',
      'GATE CS frequently tests implementing arbitrary Boolean functions using smaller multiplexers (Shannon expansion), comparing ripple-carry vs carry-lookahead adder delays, and cascading decoders or priority encoders.',
    ],
    highlights: [
      { label: 'Arithmetic', value: 'Half/Full Adders & CLA' },
      { label: 'Data Routing', value: 'MUX, DEMUX, Decoders & Encoders' },
      { label: 'Exam Focus', value: 'MUX function synthesis & delay' },
    ],
  },
  objectives: [
    'Derive and implement Boolean equations for half adders, full adders, and ripple-carry adders.',
    'Explain how carry-lookahead logic eliminates sequential carry propagation using generate (G) and propagate (P) signals.',
    'Implement any n-variable Boolean function using either a 2ⁿ:1 MUX or a 2ⁿ⁻¹:1 MUX.',
    'Differentiate decoders, encoders, priority encoders, and magnitude comparators.',
  ],
  theory: [
    {
      id: 'adders',
      heading: '1. Half Adder, Full Adder & Carry-Lookahead Adder',
      paragraphs: [
        'A half adder adds two 1-bit inputs (A, B) without a carry-in. A full adder adds three 1-bit inputs (A, B, C_in) and can be built from two half adders and one OR gate.',
      ],
      table: {
        caption: 'Key equations and gate requirements for binary adders',
        headers: ['Circuit', 'Sum Equation', 'Carry Equation', 'Core Structure'],
        rows: [
          ['Half Adder', 'S = A ⊕ B', 'C = A · B', '1 XOR + 1 AND'],
          ['Full Adder', 'S = A ⊕ B ⊕ C_in', 'C_out = AB + C_in(A ⊕ B)', '2 Half Adders + 1 OR'],
        ],
      },
      bullets: [
        'In an n-bit Ripple-Carry Adder (RCA), carry propagates serially from bit 0 to bit n−1, giving O(n) worst-case delay.',
        'Carry-Lookahead Adder (CLA) defines generate Gᵢ = Aᵢ·Bᵢ and propagate Pᵢ = Aᵢ ⊕ Bᵢ so carries become Cᵢ₊₁ = Gᵢ + Pᵢ·Cᵢ.',
        'Unrolling C₁, C₂, C₃, C₄ expresses every carry directly in terms of C₀, G, and P—achieving constant-level (two-level) carry generation at the cost of extra gate fan-in.',
      ],
    },
    {
      id: 'multiplexers',
      heading: '2. Multiplexers (MUX) as Universal Logic Elements',
      paragraphs: [
        'A 2ⁿ:1 multiplexer routes one of 2ⁿ data inputs to a single output based on n select lines. By Shannon’s expansion theorem, multiplexers are functionally complete without needing extra logic gates.',
      ],
      bullets: [
        'Any n-variable function can be implemented directly by a 2ⁿ:1 MUX by tying data inputs to 0 or 1.',
        'Any n-variable function can also be implemented by a 2ⁿ⁻¹:1 MUX (using n−1 variables as select lines and feeding 0, 1, x, or x′ into the data inputs).',
        'A 2:1 MUX with select S realizes Y = S′I₀ + SI₁.',
        'Larger MUX trees: building a 2ᵐ:1 MUX from 2ᵏ:1 MUXes takes a geometric sum of stages (e.g., 16:1 from 4:1 needs 4 + 1 = 5 MUXes).',
      ],
    },
    {
      id: 'decoders-encoders',
      heading: '3. Decoders, Encoders & Comparators',
      paragraphs: [
        'An n-to-2ⁿ decoder activates exactly one minterm output corresponding to its n-bit input code (when enabled). Pairing a decoder with an OR gate implements any Boolean function in canonical SOP form.',
      ],
      bullets: [
        'An encoder performs the inverse mapping (2ⁿ inputs → n bits), assuming at most one input is active at a time.',
        'A priority encoder resolves multiple simultaneous active inputs by outputting the binary index of the highest-priority line.',
        'A 1-bit magnitude comparator evaluates A > B (AB′), A < B (A′B), and A = B (A ⊙ B).',
      ],
    },
  ],
  definitions: [
    {
      term: 'Combinational Circuit',
      definition:
        'A memoryless digital network whose present output values depend exclusively on the present input combination.',
    },
    {
      term: 'Carry Generate (Gᵢ) & Propagate (Pᵢ)',
      definition:
        'Signals in a CLA adder where Gᵢ = AᵢBᵢ forces a carry out regardless of Cᵢ, and Pᵢ = Aᵢ ⊕ Bᵢ passes Cᵢ through to Cᵢ₊₁.',
    },
    {
      term: 'Multiplexer (Data Selector)',
      definition:
        'A circuit that selects one of 2ⁿ input lines using n select bits and forwards it to a single output line.',
    },
    {
      term: 'Decoder',
      definition:
        'A combinational block that converts an n-bit binary input into 2ⁿ mutually exclusive minterm output lines.',
    },
    {
      term: 'Priority Encoder',
      definition:
        'An encoder that outputs the binary code of the highest-priority asserted input when two or more inputs are active simultaneously.',
    },
    {
      term: 'Static-1 Hazard',
      definition:
        'A momentary unwanted 0 glitch in an output that should remain steadily 1 when a single input variable changes.',
    },
  ],
  keyConcepts: [
    'A full adder behaves identically to a 3-input odd-parity generator (Sum) and a 3-input majority gate (Carry).',
    'To implement an n-variable function with a 2ⁿ⁻¹:1 MUX, partition minterms by the residual variable into pairs (0,1) for each select line.',
    'An n-bit active-HIGH decoder with an external OR gate realizes SOP; an active-LOW decoder with an external NAND gate also realizes SOP.',
    'A 16:1 MUX constructed purely from 2:1 MUXes requires 15 two-to-one MUXes (8 + 4 + 2 + 1 = 2ⁿ − 1).',
  ],
  diagrams: [
    {
      id: 'full-adder-diagram',
      title: 'Full Adder Built from Two Half Adders',
      caption:
        'Cascading two half adders with an OR gate yields Sum = A ⊕ B ⊕ C_in and C_out = AB + C_in(A ⊕ B).',
      takeaway:
        'Note the critical path for C_out runs through 1 XOR, 1 AND, and 1 OR gate in this two-half-adder realization.',
    },
    {
      id: 'mux-4x1-diagram',
      title: '4×1 MUX Implementing F(A, B, C) = Σm(1, 2, 5, 7)',
      caption:
        'Select lines (A, B) choose one of four inputs derived from the remaining variable C: I₀ = C, I₁ = C′, I₂ = C, I₃ = C.',
      takeaway:
        'Reducing the MUX size by half requires only the residual variable and its complement as data inputs.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Implementing a 3-Variable Function with a 4×1 MUX',
      problem:
        'Find the data inputs I₀, I₁, I₂, I₃ of a 4×1 MUX (select lines S₁=A, S₀=B) implementing F(A, B, C) = Σm(1, 2, 5, 7).',
      steps: [
        'List the minterms grouped by (A, B):',
        'AB = 00 → {m0, m1}. Only m1 (C=1) is in F → I₀ = C.',
        'AB = 01 → {m2, m3}. Only m2 (C=0) is in F → I₁ = C′.',
        'AB = 10 → {m4, m5}. Only m5 (C=1) is in F → I₂ = C.',
        'AB = 11 → {m6, m7}. Only m7 (C=1) is in F → I₃ = C.',
      ],
      answer: 'I₀ = C, I₁ = C′, I₂ = C, I₃ = C',
    },
    {
      title: 'Example 2: Counting 2:1 MUXes for a 16:1 MUX',
      problem:
        'How many 2:1 multiplexers are required to construct a single 16:1 multiplexer?',
      steps: [
        'Stage 1: 16 inputs ÷ 2 = 8 MUXes (producing 8 outputs).',
        'Stage 2: 8 ÷ 2 = 4 MUXes.',
        'Stage 3: 4 ÷ 2 = 2 MUXes.',
        'Stage 4: 2 ÷ 2 = 1 MUX.',
        'Sum all stages: 8 + 4 + 2 + 1 = 15 (in general, k − 1 two-to-one MUXes for a k:1 MUX).',
      ],
      answer: '15 two-to-one multiplexers',
    },
    {
      title: 'Example 3: Full Adder Carry-Out in Carry-Lookahead Form',
      problem:
        'Given A = 1, B = 1, C₀ = 0 for bit position 0, compute G₀, P₀, and C₁.',
      steps: [
        'Generate signal: G₀ = A₀ · B₀ = 1 · 1 = 1.',
        'Propagate signal: P₀ = A₀ ⊕ B₀ = 1 ⊕ 1 = 0.',
        'Carry-out: C₁ = G₀ + P₀ · C₀ = 1 + (0 · 0) = 1.',
      ],
      answer: 'G₀ = 1, P₀ = 0, C₁ = 1 (carry is generated internally).',
    },
  ],
  preAssessment: [
    {
      id: 'cc-pre-1',
      question: 'Which gate computes the Sum output of a 1-bit half adder?',
      options: ['AND', 'OR', 'XOR', 'XNOR'],
      correctIndex: 2,
      explanation: 'A half adder produces Sum = A ⊕ B and Carry = A · B.',
    },
    {
      id: 'cc-pre-2',
      question: 'How many select lines does an 8:1 multiplexer require?',
      options: ['2', '3', '4', '8'],
      correctIndex: 1,
      explanation: 'Since 2ⁿ = 8, n = 3 select lines are needed.',
    },
    {
      id: 'cc-pre-3',
      question:
        'A combinational circuit differs from a sequential circuit because it has:',
      options: [
        'No memory elements',
        'A global clock signal',
        'Flip-flop feedback paths',
        'Higher propagation delay',
      ],
      correctIndex: 0,
      explanation:
        'Combinational outputs depend strictly on present inputs with no stored state.',
    },
  ],
  postAssessment: [
    {
      id: 'cc-post-1',
      question:
        'What is the minimum number of 4:1 multiplexers required to implement a 16:1 multiplexer?',
      options: ['4', '5', '6', '8'],
      correctIndex: 1,
      explanation:
        'The first stage uses four 4:1 MUXes (handling 16 inputs), and a fifth 4:1 MUX selects among their 4 outputs: 4 + 1 = 5.',
    },
    {
      id: 'cc-post-2',
      question:
        'In a carry-lookahead adder, which expression represents the carry generate signal Gᵢ?',
      options: ['Aᵢ ⊕ Bᵢ', 'Aᵢ + Bᵢ', 'Aᵢ · Bᵢ', 'Aᵢ′ · Bᵢ′'],
      correctIndex: 2,
      explanation:
        'A bit position generates a carry regardless of Cᵢ precisely when both Aᵢ and Bᵢ are 1: Gᵢ = Aᵢ · Bᵢ.',
    },
    {
      id: 'cc-post-3',
      question:
        'Which circuit outputs the binary index of the highest-priority active input when multiple inputs are asserted?',
      options: [
        'Demultiplexer',
        'Decoder',
        'Priority encoder',
        'Magnitude comparator',
      ],
      correctIndex: 2,
      explanation:
        'A priority encoder resolves simultaneous assertions by encoding the highest-priority active line.',
    },
    {
      id: 'cc-post-4',
      question:
        'Any arbitrary Boolean function of 4 variables can be realized directly (with no external gates, allowing input complements) using a:',
      options: ['4:1 MUX', '8:1 MUX', '2:1 MUX', '3-to-8 decoder alone'],
      correctIndex: 1,
      explanation:
        'An n-variable function fits on a 2ⁿ⁻¹:1 MUX by putting 3 variables on select lines and feeding 0, 1, x, or x′ to the 8 inputs.',
    },
  ],
};
