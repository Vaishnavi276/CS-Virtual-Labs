export const booleanAlgebraKmapsLesson = {
  subjectId: 'digital-logic',
  topicId: 'boolean-algebra-kmaps',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Logic Gates', 'Basic set theory notation'],
  },
  introduction: {
    paragraphs: [
      'Boolean algebra provides the formal rules for manipulating binary expressions, while Karnaugh maps (K-maps) offer a systematic visual method to minimize them into the smallest two-level Sum of Products (SOP) or Product of Sums (POS) circuits.',
      'Simpler expressions directly reduce gate count, chip area, power consumption, and propagation delay. In GATE CS, minimization, prime implicant identification, self-dual function counting, and don’t care handling appear regularly.',
    ],
    highlights: [
      { label: 'Canonical Forms', value: 'SOP (Σm) and POS (ΠM)' },
      { label: 'Visual Tool', value: 'Gray-Code K-Maps (2–4 vars)' },
      { label: 'Exam Focus', value: 'EPIs, Consensus & Self-Duality' },
    ],
  },
  objectives: [
    'Apply Boolean laws—including absorption, consensus, and De Morgan’s laws—to simplify expressions algebraically.',
    'Convert between truth tables, canonical SOP (minterms), and canonical POS (maxterms).',
    'Construct and group 3- and 4-variable K-maps using Gray-code adjacency and wrap-around rules.',
    'Distinguish prime implicants (PIs), essential prime implicants (EPIs), and redundant implicants.',
    'Leverage don’t care conditions (d) to obtain minimal SOP and POS realizations.',
  ],
  theory: [
    {
      id: 'boolean-laws',
      heading: '1. Essential Boolean Laws & Duality',
      paragraphs: [
        'Every Boolean identity has a valid dual obtained by swapping AND (·) with OR (+), and 0 with 1, while keeping variables and complements unchanged.',
      ],
      table: {
        caption: 'Frequently tested Boolean algebra identities and their duals',
        headers: ['Law', 'Primal Form', 'Dual Form'],
        rows: [
          ['Identity', 'A + 0 = A', 'A · 1 = A'],
          ['Domination', 'A + 1 = 1', 'A · 0 = 0'],
          ['Idempotent', 'A + A = A', 'A · A = A'],
          ['Complement', 'A + A′ = 1', 'A · A′ = 0'],
          ['Absorption', 'A + AB = A', 'A(A + B) = A'],
          ['Distributive (2nd)', 'A + BC = (A+B)(A+C)', 'A(B+C) = AB + AC'],
          ['Consensus', 'AB + A′C + BC = AB + A′C', '(A+B)(A′+C)(B+C) = (A+B)(A′+C)'],
          ['De Morgan', '(AB)′ = A′ + B′', '(A + B)′ = A′B′'],
        ],
      },
    },
    {
      id: 'canonical-forms',
      heading: '2. Canonical SOP, POS & Function Counting',
      paragraphs: [
        'For n Boolean variables there are 2ⁿ input combinations (rows). Each row corresponds to a minterm mᵢ (product term evaluating to 1 only on row i) and a maxterm Mᵢ = mᵢ′ (sum term evaluating to 0 only on row i).',
      ],
      bullets: [
        'Canonical SOP: F = Σm(rows where F = 1); Canonical POS: F = ΠM(rows where F = 0).',
        'Total distinct Boolean functions of n variables = 2^(2ⁿ) (16 for n=2, 256 for n=3, 65,536 for n=4).',
        'A function is self-dual when F = Fᴰ (its dual equals itself). Number of self-dual functions = 2^(2ⁿ⁻¹).',
        'A function is neutral if it outputs 1 on exactly half (2ⁿ⁻¹) of its input rows. Every self-dual function is neutral, but not vice versa.',
      ],
    },
    {
      id: 'kmap-rules',
      heading: '3. Karnaugh Map Grouping Rules',
      paragraphs: [
        'K-maps arrange minterms in Gray-code order (00, 01, 11, 10) so that physically adjacent cells—and cells wrapping across opposite edges or all four corners—differ in exactly one literal.',
      ],
      bullets: [
        'Only group powers of two: 1, 2, 4, 8, or 16 adjacent cells.',
        'Always form the largest possible groups first; each group of 2ᵏ cells eliminates k variables.',
        'Overlapping groups are allowed and often necessary to reach minimum literal count.',
        'Include don’t care (X / d) cells only when they enlarge a group of 1s (for SOP) or 0s (for POS); never create a group consisting solely of Xs.',
        'Every essential prime implicant (EPI) must appear in the final minimal expression because it covers at least one 1 covered by no other prime implicant.',
      ],
    },
  ],
  definitions: [
    {
      term: 'Minterm (mᵢ)',
      definition:
        'A product term containing all n variables (each true or complemented) that evaluates to 1 for exactly one input combination.',
    },
    {
      term: 'Maxterm (Mᵢ)',
      definition:
        'A sum term containing all n variables that evaluates to 0 for exactly one input combination; Mᵢ = mᵢ′.',
    },
    {
      term: 'Prime Implicant (PI)',
      definition:
        'A product term formed by grouping the largest possible power-of-two rectangle of 1s (and optional don’t cares) that cannot be absorbed into any larger group.',
    },
    {
      term: 'Essential Prime Implicant (EPI)',
      definition:
        'A prime implicant that covers at least one minterm not covered by any other prime implicant, making it mandatory in every minimal SOP cover.',
    },
    {
      term: 'Don’t Care Condition (d / X)',
      definition:
        'An input combination that either never occurs or whose output does not matter; treated flexibly as 0 or 1 to achieve smaller groups.',
    },
    {
      term: 'Self-Dual Function',
      definition:
        'A Boolean function unchanged when AND/OR and 0/1 are swapped. For n variables, there are 2^(2ⁿ⁻¹) self-dual functions.',
    },
  ],
  keyConcepts: [
    'Complement of Σm(S) is ΠM(S) = Σm(U \\ S), where U is all 0..2ⁿ−1.',
    'In a 4-variable K-map, the four corners m0, m2, m8, m10 form a valid quad yielding B′D′.',
    'A minimal SOP expression is not always unique—cyclic K-maps may have two equally minimal covers.',
    'Consensus term BC in AB + A′C + BC is redundant algebraically, yet useful in hardware to prevent static-1 hazards.',
    'To verify whether two functions are equal quickly, compare their minterm sets.',
  ],
  diagrams: [
    {
      id: 'kmap-3var-diagram',
      title: '3-Variable K-Map: F(A, B, C) = Σm(0, 2, 4, 5, 6)',
      caption:
        'Gray-code ordering (00, 01, 11, 10) wraps column 00 to column 10, forming a quad (m0, m2, m4, m6) = C′ and a pair (m4, m5) = AB′.',
      takeaway:
        'Wrap-around adjacency reduces 5 minterms down to just two product terms: F = C′ + AB′.',
    },
    {
      id: 'kmap-4var-corners-diagram',
      title: '4-Variable K-Map Corner & Edge Adjacency',
      caption:
        'Cells m0, m2, m8, and m10 sit at the four corners of a 4-variable K-map yet share B′D′ because opposite edges are logically adjacent.',
      takeaway:
        'Always check corner quads and wrap-around rows/columns before finalizing prime implicants.',
    },
  ],
  examples: [
    {
      title: 'Example 1: 3-Variable K-Map Minimization',
      problem:
        'Minimize F(A, B, C) = Σm(0, 2, 4, 5, 6) into minimal SOP form.',
      steps: [
        'Place 1s in cells m0 (000), m2 (010), m4 (100), m5 (101), and m6 (110).',
        'Columns BC = 00 and BC = 10 wrap around across both rows (A=0, A=1), forming a quad covering {0, 2, 4, 6}. Across those cells, C = 0 always → term C′.',
        'The remaining uncovered minterm is m5 (101). Combine it with adjacent m4 (100) to form a pair {4, 5} → A = 1, B = 0 → term AB′.',
        'Both C′ (uniquely covers m0, m2, m6) and AB′ (uniquely covers m5) are essential prime implicants.',
      ],
      answer: 'F(A, B, C) = C′ + AB′',
    },
    {
      title: 'Example 2: 4-Variable K-Map with Corner Quad',
      problem:
        'Simplify F(A, B, C, D) = Σm(0, 1, 2, 5, 8, 9, 10) to minimal SOP.',
      steps: [
        'Identify all prime implicants: corner quad {0, 2, 8, 10} = B′D′; left-edge quad {0, 1, 8, 9} = B′C′; pair {1, 5} = A′C′D.',
        'Check essentiality: m2 and m10 are covered only by B′D′ (EPI); m9 is covered only by B′C′ (EPI); m5 is covered only by A′C′D (EPI).',
        'Together these three EPIs cover all seven minterms.',
      ],
      answer: 'F = B′D′ + B′C′ + A′C′D',
    },
    {
      title: 'Example 3: Algebraic Reduction Using Consensus Theorem',
      problem:
        'Simplify Y = XY + X′Z + YZ + XYZ′.',
      steps: [
        'Apply absorption to XY + XYZ′: since XYZ′ is contained in XY, XY + XYZ′ = XY.',
        'Now Y = XY + X′Z + YZ.',
        'By the consensus theorem, YZ is the consensus of XY and X′Z, so it is redundant.',
      ],
      answer: 'Y = XY + X′Z',
    },
  ],
  preAssessment: [
    {
      id: 'bk-pre-1',
      question: 'How many distinct Boolean functions exist on 3 variables?',
      options: ['8', '64', '256', '512'],
      correctIndex: 2,
      explanation:
        'With n variables there are 2ⁿ rows and 2^(2ⁿ) possible truth tables. For n = 3: 2^(2³) = 2⁸ = 256.',
    },
    {
      id: 'bk-pre-2',
      question: 'In a K-map, adjacent rows or columns follow which coding sequence?',
      options: ['Natural binary', 'BCD', 'Gray code', 'Excess-3'],
      correctIndex: 2,
      explanation:
        'Gray code ensures adjacent labels differ in exactly 1 bit, allowing pairs to eliminate one variable.',
    },
    {
      id: 'bk-pre-3',
      question: 'By the absorption law, A + AB simplifies to:',
      options: ['B', 'A', 'AB', 'A + B'],
      correctIndex: 1,
      explanation:
        'Factoring gives A(1 + B) = A · 1 = A.',
    },
  ],
  postAssessment: [
    {
      id: 'bk-post-1',
      question:
        'What is the minimal SOP form of F(A, B, C) = Σm(0, 2, 4, 5, 6)?',
      options: ['C′ + AB′', 'B′ + AC′', 'A′C′ + AB′', 'C + A′B'],
      correctIndex: 0,
      explanation:
        'Quad {0, 2, 4, 6} yields C′ and pair {4, 5} yields AB′, giving minimal SOP C′ + AB′.',
    },
    {
      id: 'bk-post-2',
      question:
        'How many self-dual Boolean functions can be formed using 3 variables?',
      options: ['8', '16', '32', '64'],
      correctIndex: 1,
      explanation:
        'The count of self-dual functions of n variables is 2^(2ⁿ⁻¹). For n = 3: 2⁴ = 16.',
    },
    {
      id: 'bk-post-3',
      question:
        'Which term is redundant in the expression AB + A′C + BC?',
      options: ['AB', 'A′C', 'BC', 'None of them'],
      correctIndex: 2,
      explanation:
        'By the consensus theorem, BC is covered by AB when A=1 and by A′C when A=0, so BC is redundant.',
    },
    {
      id: 'bk-post-4',
      question:
        'In a 4-variable K-map F(A, B, C, D), what term does the corner quad {m0, m2, m8, m10} represent?',
      options: ['A′C′', 'B′D′', 'BD', 'A′D′'],
      correctIndex: 1,
      explanation:
        'Across 0000, 0010, 1000, and 1010, A and C vary while B = 0 and D = 0 stay constant, yielding B′D′.',
    },
  ],
};
