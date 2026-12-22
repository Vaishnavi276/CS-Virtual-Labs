export const combinatoricsLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'combinatorics',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Sets, Relations and Functions'],
  },
  introduction: {
    paragraphs: [
      'Combinatorics equips computer scientists to count discrete arrangements, memory states, valid trees, and algorithm inputs precisely without enumerating them one by one.',
      'Core GATE CS tools include permutations and combinations with repetition (stars and bars), the pigeonhole principle, inclusion-exclusion, derangements, generating functions, and solving linear recurrence relations.',
    ],
    highlights: [
      { label: 'Stars & Bars', value: 'C(n + k − 1, k − 1)' },
      { label: 'Guarantee Tool', value: 'Pigeonhole Principle' },
      { label: 'Sequences', value: 'Linear Recurrences & GFs' },
    ],
  },
  objectives: [
    'Distinguish ordered/unordered selections with and without repetition.',
    'Apply the pigeonhole principle and inclusion-exclusion principle to counting proofs.',
    'Compute derangements and non-negative integer solutions using stars and bars.',
    'Solve constant-coefficient linear homogeneous recurrence relations via characteristic roots.',
  ],
  theory: [
    {
      id: 'counting-formulas',
      heading: '1. Core Counting Formulas',
      table: {
        caption: 'Summary of fundamental combinatorial formulas',
        headers: ['Problem', 'Formula'],
        rows: [
          ['Permutations of r from n (no repeat)', 'P(n, r) = n! / (n − r)!'],
          ['Combinations of r from n (no repeat)', 'C(n, r) = n! / (r!(n − r)!)'],
          ['Non-negative solutions: x₁+…+xₖ = n', 'C(n + k − 1, k − 1)'],
          ['Positive solutions: x₁+…+xₖ = n', 'C(n − 1, k − 1)'],
          ['Derangements Dₙ (no fixed points)', 'n! ∑ₖ₌₀ⁿ (−1)ᵏ / k!  (D₂=1, D₃=2, D₄=9)'],
        ],
      },
      bullets: [
        'Generalized Pigeonhole Principle: placing N items into k boxes guarantees at least one box holds ⌈N / k⌉ items.',
        'Inclusion-Exclusion (3 sets): |A∪B∪C| = |A|+|B|+|C| − |A∩B| − |B∩C| − |A∩C| + |A∩B∩C|.',
        'Binomial theorem: (x + y)ⁿ = ∑ₖ₌₀ⁿ C(n, k) xⁿ⁻ᵏ yᵏ.',
      ],
    },
    {
      id: 'recurrences',
      heading: '2. Linear Homogeneous Recurrence Relations',
      paragraphs: [
        'For aₖ = c₁aₖ₋₁ + c₂aₖ₋₂, form the characteristic equation r² − c₁r − c₂ = 0.',
      ],
      bullets: [
        'Distinct real roots r₁, r₂: aₙ = A·r₁ⁿ + B·r₂ⁿ.',
        'Repeated root r (multiplicity 2): aₙ = (A + Bn)·rⁿ.',
        'Use the initial conditions (e.g., a₀, a₁) to solve for constants A and B.',
        'Ordinary generating function (OGF): G(x) = ∑ aₙ xⁿ converts recurrences into algebraic equations.',
      ],
    },
  ],
  definitions: [
    { term: 'Pigeonhole Principle', definition: 'If more than k objects are placed into k containers, at least one container holds two or more objects.' },
    { term: 'Derangement (Dₙ)', definition: 'A permutation of n elements in which no element appears in its original position.' },
    { term: 'Generating Function', definition: 'A formal power series G(x) = ∑ aₙ xⁿ whose coefficients encode the terms of a sequence {aₙ}.' },
    { term: 'Catalan Number (Cₙ)', definition: 'Counts balanced parentheses strings and distinct BSTs on n keys: Cₙ = C(2n, n) / (n + 1).' },
  ],
  keyConcepts: [
    'Number of distinct binary search trees (BSTs) with n distinct keys is the n-th Catalan number (C₃ = 5, C₄ = 14).',
    'Circular permutations of n distinct objects around a round table = (n − 1)! (or (n−1)!/2 if flips match).',
    'Sum of binomial coefficients in row n of Pascal’s triangle is ∑ C(n, k) = 2ⁿ.',
  ],
  diagrams: [],
  examples: [
    {
      title: 'Example 1: Solving a Linear Recurrence',
      problem: 'Solve aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 2 and a₁ = 5.',
      steps: [
        'Characteristic equation: r² − 5r + 6 = 0 → (r − 2)(r − 3) = 0 → roots r₁ = 2, r₂ = 3.',
        'General solution: aₙ = A·2ⁿ + B·3ⁿ.',
        'Substitute n = 0: A + B = 2. Substitute n = 1: 2A + 3B = 5.',
        'Solving gives B = 1 and A = 1.',
      ],
      answer: 'aₙ = 2ⁿ + 3ⁿ (check: a₂ = 4 + 9 = 13 = 5(5) − 6(2)).',
    },
    {
      title: 'Example 2: Stars and Bars',
      problem: 'How many non-negative integer solutions exist for x₁ + x₂ + x₃ = 10?',
      steps: [
        'Here n = 10 (identical stars) and k = 3 (variables, so k − 1 = 2 bars).',
        'Formula: C(n + k − 1, k − 1) = C(10 + 3 − 1, 2) = C(12, 2).',
        'Compute: (12 × 11) / 2 = 66.',
      ],
      answer: '66 solutions',
    },
  ],
  preAssessment: [
    {
      id: 'cb-pre-1',
      question: 'In how many ways can 5 distinct people be seated around a circular table?',
      options: ['120', '24', '60', '25'],
      correctIndex: 1,
      explanation: 'Circular permutations of n distinct items equal (n − 1)! = 4! = 24.',
    },
    {
      id: 'cb-pre-2',
      question: 'What is the value of ∑ₖ₌₀ⁿ C(n, k)?',
      options: ['n!', 'n²', '2ⁿ', '2ⁿ⁻¹'],
      correctIndex: 2,
      explanation: 'Setting x = y = 1 in (x + y)ⁿ gives 2ⁿ.',
    },
    {
      id: 'cb-pre-3',
      question: 'How many derangements D₃ exist for 3 items?',
      options: ['1', '2', '3', '6'],
      correctIndex: 1,
      explanation: 'For {1,2,3}, the derangements are (2,3,1) and (3,1,2) — so D₃ = 2.',
    },
  ],
  postAssessment: [
    {
      id: 'cb-post-1',
      question: 'How many structurally distinct binary search trees can be formed using 4 distinct keys?',
      options: ['5', '12', '14', '24'],
      correctIndex: 2,
      explanation: 'By the 4th Catalan number: C₄ = C(8,4) / 5 = 70 / 5 = 14.',
    },
    {
      id: 'cb-post-2',
      question: 'How many positive integer solutions satisfy x₁ + x₂ + x₃ = 8?',
      options: ['21', '28', '36', '45'],
      correctIndex: 0,
      explanation: 'For positive solutions: C(n − 1, k − 1) = C(7, 2) = 21.',
    },
    {
      id: 'cb-post-3',
      question: 'What is the minimum number of integers needed to guarantee at least two share the same remainder modulo 7?',
      options: ['6', '7', '8', '14'],
      correctIndex: 2,
      explanation: 'There are 7 possible remainders (0..6); by the pigeonhole principle, 7 + 1 = 8 guarantees a collision.',
    },
    {
      id: 'cb-post-4',
      question: 'What is the closed form of aₙ = 4aₙ₋₁ − 4aₙ₋₂ with a₀ = 1, a₁ = 4?',
      options: ['2ⁿ', '(1 + n) · 2ⁿ', '(1 + 2n) · 2ⁿ', '4ⁿ'],
      correctIndex: 1,
      explanation: 'Characteristic root r = 2 (double). aₙ = (A + Bn)2ⁿ. n=0 ⇒ A=1; n=1 ⇒ (1+B)·2=4 ⇒ B=1.',
    },
  ],
};
