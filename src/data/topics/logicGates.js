export const logicGatesLesson = {
  subjectId: 'digital-logic',
  topicId: 'logic-gates',
  meta: {
    level: 'Foundational',
    estimatedTime: '35 min',
    prerequisites: ['Binary values (0 and 1)', 'Basic Boolean expressions'],
  },
  introduction: {
    paragraphs: [
      'Logic gates are the elementary building blocks of every digital system—from arithmetic logic units (ALUs) and memory decoders to modern multicore processors. Each gate takes one or more binary inputs (0 or 1) and produces a single binary output determined by a well-defined Boolean function.',
      'For GATE Computer Science, mastering logic gates goes beyond memorizing truth tables. You are expected to reason about functional completeness, De Morgan bubble-pushing equivalences, minimum NAND/NOR gate implementations, and multi-input XOR/XNOR parity chains.',
    ],
    highlights: [
      { label: 'Core Families', value: 'Basic, Universal, Derived' },
      { label: 'Exam Focus', value: 'Minimum gate counts & equivalences' },
      { label: 'Includes Lab', value: 'Interactive Gate Simulator' },
    ],
  },
  objectives: [
    'Identify the symbol, Boolean expression, and truth table for AND, OR, NOT, NAND, NOR, XOR, and XNOR gates.',
    'Explain why NAND and NOR are universal gates and synthesize basic gates using only NAND or only NOR.',
    'Apply De Morgan’s laws to convert between active-HIGH and bubbled gate representations.',
    'Analyze multi-input XOR and XNOR networks for odd/even parity and equivalence behavior.',
    'Solve GATE-style problems involving minimum gate realization and cascaded logic evaluation.',
  ],
  theory: [
    {
      id: 'basic-gates',
      heading: '1. Basic Logic Gates (AND, OR, NOT)',
      paragraphs: [
        'Basic gates implement the three fundamental operations of Boolean algebra: conjunction (AND), disjunction (OR), and complementation (NOT). Any combinational Boolean function can be constructed by combining these three primitives.',
      ],
      table: {
        caption: 'Truth table and algebraic behavior of basic gates',
        headers: ['Gate', 'Expression', 'Output = 1 Condition', 'A=0, B=0', 'A=0, B=1', 'A=1, B=0', 'A=1, B=1'],
        rows: [
          ['AND', 'Y = A · B', 'All inputs are 1', '0', '0', '0', '1'],
          ['OR', 'Y = A + B', 'At least one input is 1', '0', '1', '1', '1'],
          ['NOT', 'Y = A′', 'Input A is 0 (unary)', '1 (A=0)', '—', '0 (A=1)', '—'],
        ],
      },
    },
    {
      id: 'universal-gates',
      heading: '2. Universal Gates (NAND and NOR)',
      paragraphs: [
        'A gate is called universal if it alone can implement every possible Boolean function without requiring any other gate type. Both NAND (NOT-AND) and NOR (NOT-OR) are functionally complete.',
        'In CMOS hardware fabrication, NAND and NOR gates require fewer transistors than AND and OR gates, making them the preferred physical primitives in integrated circuits.',
      ],
      bullets: [
        'NAND outputs 0 only when all inputs are 1: Y = (A · B)′ = A′ + B′.',
        'NOR outputs 1 only when all inputs are 0: Y = (A + B)′ = A′ · B′.',
        'Neither NAND nor NOR is associative for 3+ inputs: (A NAND B) NAND C ≠ A NAND (B NAND C).',
        'A NAND gate with tied inputs (A, A) acts as a NOT gate; the same holds for NOR.',
      ],
      table: {
        caption: 'Minimum number of 2-input universal gates needed to realize standard gates',
        headers: ['Target Gate', 'Using 2-input NAND', 'Using 2-input NOR'],
        rows: [
          ['NOT', '1', '1'],
          ['AND', '2', '3'],
          ['OR', '3', '2'],
          ['NOR', '4', '1'],
          ['NAND', '1', '4'],
          ['XOR', '4', '5'],
          ['XNOR', '5', '4'],
        ],
      },
    },
    {
      id: 'derived-gates',
      heading: '3. Derived Gates (XOR and XNOR)',
      paragraphs: [
        'Exclusive-OR (XOR, ⊕) and Exclusive-NOR (XNOR, ⊙) are widely used in binary adders, comparators, error-detection parity generators, and cryptographic circuits.',
      ],
      bullets: [
        'For 2 inputs: A ⊕ B = A′B + AB′ (outputs 1 when inputs differ).',
        'For 2 inputs: A ⊙ B = AB + A′B′ = (A ⊕ B)′ (outputs 1 when inputs are equal).',
        'For n inputs: XOR outputs 1 when an odd number of inputs are 1 (odd-parity detector).',
        'For n inputs: XNOR equals the complement of n-input XOR only for even n; for odd n, n-input XNOR equals n-input XOR.',
      ],
    },
    {
      id: 'de-morgan',
      heading: '4. De Morgan’s Equivalences & Bubble Pushing',
      paragraphs: [
        'De Morgan’s laws let you replace inverted-output gates with inverted-input dual gates. Visually, this technique is known as bubble pushing and drastically speeds up multi-level circuit analysis.',
      ],
      bullets: [
        '(A · B)′ = A′ + B′  →  A NAND gate is equivalent to a bubbled-input OR gate.',
        '(A + B)′ = A′ · B′  →  A NOR gate is equivalent to a bubbled-input AND gate.',
        'Two consecutive inversion bubbles on the same wire cancel each other out.',
      ],
    },
  ],
  definitions: [
    {
      term: 'Truth Table',
      definition:
        'A tabular specification listing the output value of a logic gate or Boolean circuit for every possible combination of input values.',
    },
    {
      term: 'Functional Completeness',
      definition:
        'A property of a set of logic operators allowing every possible Boolean function of any number of variables to be constructed using only operators from that set.',
    },
    {
      term: 'Universal Gate',
      definition:
        'A single gate type—specifically NAND or NOR—that forms a functionally complete set on its own.',
    },
    {
      term: 'De Morgan’s Laws',
      definition:
        'Algebraic identities stating (A · B)′ = A′ + B′ and (A + B)′ = A′ · B′, linking AND/OR operations through complementation.',
    },
    {
      term: 'Associativity',
      definition:
        'A property where grouping does not affect output. AND, OR, XOR, and XNOR are associative; NAND and NOR are not.',
    },
    {
      term: 'Propagation Delay (tpd)',
      definition:
        'The time interval between a change at a gate’s input and the resulting stable change at its output.',
    },
  ],
  keyConcepts: [
    'AND, OR, XOR, and XNOR are both commutative and associative.',
    'NAND and NOR are commutative, but NOT associative.',
    'A gate with an odd number of identical inverted variables chained via XOR evaluates to the variable itself; an even count evaluates to 0.',
    'In a 2-level NAND-NAND network, the circuit implements a Sum of Products (SOP) expression directly.',
    'In a 2-level NOR-NOR network, the circuit implements a Product of Sums (POS) expression directly.',
    'To realize XOR with 4 NAND gates, share the intermediate term (A · B)′ between the two middle stages.',
  ],
  diagrams: [
    {
      id: 'basic-gates-diagram',
      title: 'Basic Logic Gate Symbols',
      caption:
        'Standard IEEE/ANSI distinctive-shape symbols for AND, OR, and NOT gates alongside their Boolean expressions.',
      takeaway:
        'The flat-backed D-shape denotes AND, the curved shield denotes OR, and the triangle with an inversion bubble denotes NOT.',
    },
    {
      id: 'universal-gates-diagram',
      title: 'Universal Gates & De Morgan Bubble Equivalence',
      caption:
        'Visual equivalence between NAND and a bubbled-input OR gate, and between NOR and a bubbled-input AND gate.',
      takeaway:
        'Bubble pushing lets you cancel back-to-back inversions directly on schematic wires to read SOP/POS logic faster.',
    },
    {
      id: 'xor-nand-diagram',
      title: '4-NAND Implementation of XOR',
      caption:
        'Optimal realization of Y = A ⊕ B using exactly four 2-input NAND gates by sharing the intermediate node (A · B)′.',
      takeaway:
        'A direct SOP expansion would take 5 NAND gates; sharing (A · B)′ saves one gate and is a classic GATE exam pattern.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Minimum 2-Input NAND Gates for XOR',
      problem:
        'Show algebraically how Y = A ⊕ B = A′B + AB′ can be implemented using only four 2-input NAND gates.',
      steps: [
        'Recall that for a NAND gate, NAND(x, y) = (x · y)′.',
        'Stage 1: Compute T1 = NAND(A, B) = (A · B)′.',
        'Stage 2: Compute T2 = NAND(A, T1) = (A · (A′ + B′))′ = (A · B′)′ = A′ + B.',
        'Stage 3: Compute T3 = NAND(B, T1) = (B · (A′ + B′))′ = (A′B)′.',
        'Stage 4: Compute Y = NAND(T2, T3) = ((AB′)′ · (A′B)′)′ = AB′ + A′B = A ⊕ B.',
      ],
      answer: 'Exactly 4 two-input NAND gates are required.',
    },
    {
      title: 'Example 2: Evaluating a Multi-Level NAND-NOR Expression',
      problem:
        'Find the simplified Boolean expression for Y = ((A + B)′ · (A′ + C)′)′.',
      steps: [
        'Apply De Morgan’s law to the outer complement: Y = ((A + B)′)′ + ((A′ + C)′)′.',
        'Apply involution (double complement cancels): (X′)′ = X.',
        'Therefore, Y = (A + B) + (A′ + C).',
        'Group complementary terms: Y = (A + A′) + B + C = 1 + B + C.',
        'Apply domination law (1 + X = 1): Y = 1.',
      ],
      answer: 'Y = 1 (tautology, independent of A, B, and C).',
    },
    {
      title: 'Example 3: Cascaded 3-Input XNOR vs XOR',
      problem:
        'Compare Y1 = A ⊕ B ⊕ C and Y2 = A ⊙ B ⊙ C for inputs A = 1, B = 0, C = 0.',
      steps: [
        'Evaluate Y1 = (1 ⊕ 0) ⊕ 0 = 1 ⊕ 0 = 1 (odd number of 1s: count = 1).',
        'Evaluate Y2 = (1 ⊙ 0) ⊙ 0. Since 1 ⊙ 0 = 0 (inputs differ), we get 0 ⊙ 0 = 1 (inputs match).',
        'In general, for any odd number of inputs n, n-input XNOR produces the exact same output as n-input XOR.',
      ],
      answer: 'Both Y1 = 1 and Y2 = 1. For odd n, XNOR and XOR are identical.',
    },
  ],
  simulationId: 'logic-gates',
  preAssessment: [
    {
      id: 'pre-1',
      question: 'Which logic gate outputs 1 only when all of its inputs are 1?',
      options: ['OR gate', 'AND gate', 'XOR gate', 'NOR gate'],
      correctIndex: 1,
      explanation:
        'An AND gate implements Boolean multiplication (Y = A · B), so the output is 1 exclusively when every input is 1.',
    },
    {
      id: 'pre-2',
      question: 'What is the output of a 2-input XOR gate when both inputs are 1?',
      options: ['0', '1', 'Undefined', 'Depends on clock edge'],
      correctIndex: 0,
      explanation:
        'XOR outputs 1 when the two inputs differ and 0 when they are identical. For A = 1, B = 1, the output is 0.',
    },
    {
      id: 'pre-3',
      question: 'By De Morgan’s law, (A + B)′ is logically equivalent to:',
      options: ['A′ + B′', 'A · B', 'A′ · B′', '(A · B)′'],
      correctIndex: 2,
      explanation:
        'De Morgan’s second law states that the complement of a sum equals the product of the complements: (A + B)′ = A′ · B′.',
    },
    {
      id: 'pre-4',
      question: 'Which pair consists solely of universal gates?',
      options: ['AND and OR', 'XOR and XNOR', 'NAND and NOR', 'NOT and AND'],
      correctIndex: 2,
      explanation:
        'Both NAND and NOR are individually functionally complete, meaning any Boolean function can be built using only one of them.',
    },
  ],
  postAssessment: [
    {
      id: 'post-1',
      question:
        'What is the minimum number of 2-input NAND gates required to implement a 2-input XOR gate?',
      options: ['3', '4', '5', '6'],
      correctIndex: 1,
      explanation:
        'Sharing the intermediate node T1 = (A · B)′ yields Y = NAND(NAND(A, T1), NAND(B, T1)), requiring exactly 4 two-input NAND gates.',
    },
    {
      id: 'post-2',
      question:
        'Which of the following 2-input Boolean operations is NOT associative?',
      options: ['AND', 'OR', 'XOR', 'NAND'],
      correctIndex: 3,
      explanation:
        'Check A=0, B=0, C=1: (0 NAND 0) NAND 1 = 1 NAND 1 = 0, whereas 0 NAND (0 NAND 1) = 0 NAND 1 = 1. Thus NAND is not associative.',
    },
    {
      id: 'post-3',
      question:
        'A 2-input OR gate with inverted inputs (bubbled OR) is equivalent to a:',
      options: ['NOR gate', 'NAND gate', 'XNOR gate', 'AND gate'],
      correctIndex: 1,
      explanation:
        'A bubbled OR gate computes A′ + B′, which by De Morgan’s law equals (A · B)′—the definition of a NAND gate.',
    },
    {
      id: 'post-4',
      question:
        'For 3 binary inputs A, B, and C, when does A ⊙ B ⊙ C (3-input XNOR) output 1?',
      options: [
        'When an even number of inputs are 1',
        'When an odd number of inputs are 1',
        'Only when all three inputs are equal',
        'Only when all three inputs are 0',
      ],
      correctIndex: 1,
      explanation:
        'For an odd number of inputs n, n-input XNOR equals n-input XOR, which outputs 1 whenever the count of 1s is odd.',
    },
    {
      id: 'post-5',
      question:
        'What is the minimum number of 2-input NOR gates needed to realize a 2-input AND gate?',
      options: ['2', '3', '4', '5'],
      correctIndex: 1,
      explanation:
        'Invert A with 1 NOR gate (A′), invert B with 1 NOR gate (B′), and feed both into a 3rd NOR gate: (A′ + B′)′ = A · B.',
    },
  ],
};
