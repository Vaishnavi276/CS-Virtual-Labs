export const computerArithmeticLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'computer-arithmetic',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Number Systems & Computer Arithmetic', 'Combinational Circuits'],
  },
  introduction: {
    paragraphs: [
      'The ALU executes integer addition, subtraction, multiplication, division, and IEEE-754 floating-point operations directly in binary hardware. Algorithms such as Booth’s multiplication and non-restoring division reduce cycle counts and simplify signed arithmetic.',
    ],
    highlights: [
      { label: 'Signed Mult', value: 'Booth’s Algorithm (runs of 1s)' },
      { label: 'Division', value: 'Restoring vs Non-Restoring' },
      { label: 'Includes Lab', value: 'Booth Multiplication Simulator' },
    ],
  },
  objectives: [
    'Perform signed 2’s complement addition/subtraction and detect overflow reliably.',
    'Trace Booth’s signed multiplication algorithm using (Q₀, Q₋₁) bit pairs.',
    'Contrast restoring and non-restoring binary division steps.',
    'Execute IEEE-754 floating-point addition and multiplication (align, compute, normalize, round).',
  ],
  theory: [
    {
      id: 'booth-algorithm',
      heading: '1. Booth’s Signed Multiplication Algorithm',
      paragraphs: [
        'Booth’s algorithm multiplies two signed n-bit 2’s complement integers (M = multiplicand, Q = multiplier) directly without converting signs. It inspects the bit pair (Q₀, Q₋₁) each cycle for n cycles.',
      ],
      table: {
        caption: 'Booth’s action rules for each (Q₀, Q₋₁) transition',
        headers: ['Q₀, Q₋₁', 'Meaning', 'Operation Before ASR'],
        rows: [
          ['0, 0', 'Middle of string of 0s', 'No add/sub (shift only)'],
          ['1, 1', 'Middle of string of 1s', 'No add/sub (shift only)'],
          ['1, 0', 'Start of string of 1s', 'AC ← AC − M'],
          ['0, 1', 'End of string of 1s', 'AC ← AC + M'],
        ],
      },
      bullets: [
        'After the conditional add/subtract, perform Arithmetic Shift Right (ASR) on [AC, Q, Q₋₁] (preserving sign bit of AC).',
        'Worst-case additions occur for alternating patterns like 010101…; long runs of 1s save additions.',
      ],
    },
    {
      id: 'division-fp',
      heading: '2. Division Algorithms & Floating-Point Arithmetic',
      bullets: [
        'Restoring division: shift [A, Q] left, compute A = A − M; if A < 0, set Q₀ = 0 and RESTORE A = A + M; else set Q₀ = 1.',
        'Non-restoring division: avoids restoring within the same cycle—if A < 0 next cycle performs A = (A << 1) + M instead of subtract; restore once at end only if final remainder < 0.',
        'IEEE-754 Addition: (1) compare exponents and right-shift smaller significand, (2) add/sub significands, (3) normalize, (4) round.',
        'IEEE-754 Multiplication: add exponents and subtract bias once (E_res = E₁ + E₂ − bias), multiply significands, XOR sign bits.',
      ],
    },
  ],
  definitions: [
    { term: 'Arithmetic Shift Right (ASR)', definition: 'Right-shifting bits while replicating the MSB (sign bit) to preserve 2’s complement sign (divides by 2).' },
    { term: 'Booth Recoding', definition: 'Rewriting runs of consecutive 1s as a single subtraction and addition (+2ᵏ − 2ʲ).' },
    { term: 'Guard, Round & Sticky Bits', definition: 'Extra bits kept during floating-point operations to ensure accurate IEEE-754 rounding.' },
  ],
  keyConcepts: [
    'In Booth’s multiplication, the product of two n-bit signed numbers fits in 2n bits.',
    '0111₂ (+7) in Booth recoding becomes (+1, 0, 0, −1) = 8 − 1 = 7 (only 2 arithmetic ops!).',
    'When multiplying IEEE-754 floats, subtract the bias once because E₁ + E₂ = (e₁+bias) + (e₂+bias) = e₁+e₂+2·bias.',
  ],
  diagrams: [
    {
      id: 'booth-flowchart-diagram',
      title: 'Booth’s Algorithm Cycle Structure',
      caption:
        'Each of the n iterations inspects (Q₀, Q₋₁), performs at most one AC ± M update, and executes an Arithmetic Shift Right on (AC, Q, Q₋₁).',
      takeaway:
        'Long runs of 1s (11) or 0s (00) skip ALU addition/subtraction completely.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Booth Recoding of 001110 (+14)',
      problem: 'Recode M = +14 (001110) using Booth’s rule (appending implicit Q₋₁ = 0).',
      steps: [
        'Pairs right-to-left: (0,0)→0, (1,0)→−1, (1,1)→0, (1,1)→0, (0,1)→+1, (0,0)→0.',
        'Recoded digits: 0, +1, 0, 0, −1, 0 → (+1)·2⁴ + (−1)·2¹ = 16 − 2 = 14.',
      ],
      answer: '16 − 2 = +14 (only 2 non-zero operations instead of 3).',
    },
    {
      title: 'Example 2: IEEE-754 Exponent Combination',
      problem: 'Two single-precision floats have biased exponents E₁ = 130 and E₂ = 129. Find the biased exponent of their product (no post-normalization shift).',
      steps: [
        'Formula: E_prod = E₁ + E₂ − bias = 130 + 129 − 127.',
        'Compute: 259 − 127 = 132 (true exponent +5 = 3 + 2).',
      ],
      answer: 'E_prod = 132.',
    },
    {
      title: 'Example 3: Non-Restoring Division Step',
      problem: 'In non-restoring division, if accumulator A is negative after iteration k, what operation is performed in iteration k + 1?',
      steps: [
        'Instead of restoring A + M first and then shifting left and subtracting M: 2(A + M) − M = 2A + M.',
        'So simply shift [A, Q] left and ADD M.',
      ],
      answer: 'Shift left [A, Q] and compute A ← A + M.',
    },
  ],
  simulationId: 'booth-multiplier',
  preAssessment: [
    {
      id: 'ca2-pre-1',
      question: 'When adding two n-bit 2’s complement numbers, signed overflow occurs when:',
      options: ['C_out = 1', 'C_in(MSB) ⊕ C_out(MSB) = 1', 'Result MSB = 1', 'Both operands are negative regardless of result'],
      correctIndex: 1,
      explanation: 'Signed overflow happens iff carry into MSB differs from carry out of MSB.',
    },
    {
      id: 'ca2-pre-2',
      question: 'Which shift preserves the sign of a 2’s complement negative integer?',
      options: ['Logical shift left', 'Logical shift right', 'Arithmetic shift right', 'Rotate left'],
      correctIndex: 2,
      explanation: 'ASR fills the vacated MSB with the existing sign bit.',
    },
    {
      id: 'ca2-pre-3',
      question: 'In IEEE-754 multiplication, how is the biased product exponent computed (before renormalization)?',
      options: ['E₁ + E₂', 'E₁ + E₂ − bias', 'E₁ + E₂ + bias', 'E₁ × E₂'],
      correctIndex: 1,
      explanation: 'Adding two biased exponents double-counts the bias, so subtract bias once.',
    },
  ],
  postAssessment: [
    {
      id: 'ca2-post-1',
      question: 'In Booth’s algorithm, when (Q₀, Q₋₁) = (1, 0), what ALU action is performed before shifting right?',
      options: ['AC ← AC + M', 'AC ← AC − M', 'No ALU operation', 'AC ← 0'],
      correctIndex: 1,
      explanation: '(1, 0) marks the beginning of a run of 1s, triggering subtraction AC ← AC − M.',
    },
    {
      id: 'ca2-post-2',
      question: 'Which 8-bit multiplier pattern produces the WORST-case number of add/subtract operations in Booth’s algorithm?',
      options: ['11111111', '00000000', '01010101', '11110000'],
      correctIndex: 2,
      explanation: 'Alternating bits trigger a transition on every bit pair, requiring 8 operations.',
    },
    {
      id: 'ca2-post-3',
      question: 'How does non-restoring division improve on restoring division?',
      options: [
        'It eliminates the need to restore within each negative cycle',
        'It doubles the register width',
        'It only works for powers of 2',
        'It uses no shifts',
      ],
      correctIndex: 0,
      explanation: 'Replacing restore+shift+subtract with shift+add saves one full ALU cycle per negative step.',
    },
    {
      id: 'ca2-post-4',
      question: 'Multiplying two 5-bit signed 2’s complement numbers produces a result guaranteed to fit in how many bits?',
      options: ['5 bits', '8 bits', '10 bits', '16 bits'],
      correctIndex: 2,
      explanation: 'Product of two n-bit numbers requires 2n bits = 10 bits.',
    },
  ],
};
