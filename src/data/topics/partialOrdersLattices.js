export const partialOrdersLatticesLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'partial-orders-lattices',
  meta: {
    level: 'Core',
    estimatedTime: '35 min',
    prerequisites: ['Sets, Relations and Functions'],
  },
  introduction: {
    paragraphs: [
      'A partially ordered set (poset) models hierarchy and precedence—such as task dependencies, subset inclusion, or integer divisibility. Hasse diagrams strip away redundant self-loops and transitive edges so structure stands out immediately.',
      'Lattices are posets in which every pair of elements has a unique least upper bound (join) and greatest lower bound (meet). In GATE CS, identifying maximal/minimal vs greatest/least elements, checking whether a Hasse diagram is a lattice, and testing distributivity via M₃ and N₅ are classic topics.',
    ],
    highlights: [
      { label: 'Poset Axioms', value: 'Reflexive, Antisymmetric, Transitive' },
      { label: 'Lattice', value: 'Unique LUB (∨) & GLB (∧) for all pairs' },
      { label: 'Non-Distributive', value: 'Contains M₃ or N₅ sublattice' },
    ],
  },
  objectives: [
    'Construct and interpret Hasse diagrams for divisibility and subset posets.',
    'Distinguish minimal/maximal elements from unique least/greatest elements.',
    'Verify whether a poset forms a lattice, and compute joins (LUB) and meets (GLB).',
    'Classify bounded, complemented, modular, and distributive lattices.',
  ],
  theory: [
    {
      id: 'posets',
      heading: '1. Posets & Hasse Diagrams',
      paragraphs: [
        'A pair (S, ≼) is a poset if ≼ is reflexive, antisymmetric, and transitive. If every two elements are comparable (a ≼ b or b ≼ a), it is a total order (chain).',
      ],
      bullets: [
        'Hasse diagram construction: omit self-loops (reflexivity), remove shortcut edges implied by transitivity, and draw edges upward so arrows are unnecessary.',
        'Minimal element: no element strictly below it. Maximal element: no element strictly above it. A finite poset can have multiple minimal/maximal elements.',
        'Least (bottom, 0) element: below every element (unique if it exists). Greatest (top, 1) element: above every element (unique if it exists).',
      ],
    },
    {
      id: 'lattices',
      heading: '2. Lattices & Special Classes',
      paragraphs: [
        'In a lattice (L, ≼), every pair (a, b) has a unique least upper bound a ∨ b (join) and greatest lower bound a ∧ b (meet). For divisibility poset (Dₙ, |), join is lcm(a, b) and meet is gcd(a, b).',
      ],
      table: {
        caption: 'Key properties distinguishing lattice families',
        headers: ['Lattice Class', 'Condition', 'Notable Example'],
        rows: [
          ['Bounded', 'Has both least (0) and greatest (1) elements', 'Every finite lattice'],
          ['Complemented', 'Bounded & every x has y with x∨y=1, x∧y=0', 'D₆ = {1, 2, 3, 6}'],
          ['Distributive', 'a∧(b∨c) = (a∧b)∨(a∧c) for all a,b,c', 'Power set (P(S), ⊆)'],
          ['Boolean Algebra', 'Both complemented and distributive', 'D₃₀ = {1,2,3,5,6,10,15,30}'],
        ],
      },
      bullets: [
        'A lattice is distributive iff it contains no sublattice isomorphic to M₃ (diamond) or N₅ (pentagon).',
        'In a distributive lattice, every element has at most one complement.',
        'A divisibility lattice (Dₙ, |) is a Boolean algebra iff n is square-free (product of distinct primes).',
      ],
    },
  ],
  definitions: [
    { term: 'Upper Bound / LUB (Join, ∨)', definition: 'u is an upper bound of {a, b} if a ≼ u and b ≼ u. The least such u is the join a ∨ b.' },
    { term: 'Lower Bound / GLB (Meet, ∧)', definition: 'l is a lower bound of {a, b} if l ≼ a and l ≼ b. The greatest such l is the meet a ∧ b.' },
    { term: 'Complement in a Lattice', definition: 'In a bounded lattice, b is a complement of a if a ∨ b = 1 and a ∧ b = 0.' },
    { term: 'Chain / Antichain', definition: 'A chain is a totally ordered subset; an antichain is a subset where no two distinct elements are comparable.' },
  ],
  keyConcepts: [
    'Every finite chain is a distributive lattice, though it is not complemented when it has 3+ elements.',
    'If a poset has two maximal elements, it cannot have a greatest element and cannot be a lattice.',
    'In a Boolean algebra, the number of elements must always be a power of 2 (2ᵏ).',
  ],
  diagrams: [
    {
      id: 'hasse-divisibility-diagram',
      title: 'Hasse Diagram of Divisibility Lattice (D₁₂, |)',
      caption:
        'Divisors of 12 ordered by divisibility: 1 is the least element, 12 is the greatest element, GLB(4, 6) = 2, and LUB(4, 6) = 12.',
      takeaway:
        'Because 12 = 2² × 3 is not square-free, D₁₂ is distributive but NOT complemented (element 2 has no complement).',
    },
    {
      id: 'lattice-nonlattice-diagram',
      title: 'Non-Distributive Test Lattices: M₃ (Diamond) and N₅ (Pentagon)',
      caption:
        'In both M₃ and N₅, elements can have multiple complements (in M₃) or violate the distributive law.',
      takeaway:
        'A lattice is distributive iff it avoids both M₃ and N₅ as sublattices.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Checking Whether D₁₂ Is Complemented',
      problem: 'Does element 2 have a complement in the lattice (D₁₂, |)?',
      steps: [
        'In D₁₂ = {1, 2, 3, 4, 6, 12}, least element is 1 and greatest element is 12.',
        'A complement x of 2 must satisfy gcd(2, x) = 1 AND lcm(2, x) = 12.',
        'Since gcd(2, x) = 1, x must be odd, leaving x ∈ {1, 3}.',
        'Check lcm(2, 1) = 2 ≠ 12 and lcm(2, 3) = 6 ≠ 12.',
      ],
      answer: 'No, 2 has no complement; therefore D₁₂ is not a complemented lattice.',
    },
    {
      title: 'Example 2: Meet and Join in (D₁₈, |)',
      problem: 'Compute 6 ∨ 9 and 6 ∧ 9 in the divisibility lattice (D₁₈, |).',
      steps: [
        'Join (LUB) = lcm(6, 9) = 18.',
        'Meet (GLB) = gcd(6, 9) = 3.',
      ],
      answer: '6 ∨ 9 = 18 and 6 ∧ 9 = 3.',
    },
  ],
  preAssessment: [
    {
      id: 'po-pre-1',
      question: 'Which property replaces symmetry in the definition of a partial order?',
      options: ['Irreflexivity', 'Antisymmetry', 'Totality', 'Complementarity'],
      correctIndex: 1,
      explanation: 'A partial order is reflexive, antisymmetric, and transitive.',
    },
    {
      id: 'po-pre-2',
      question: 'In a Hasse diagram, which edges are omitted?',
      options: [
        'Edges to the top element',
        'Self-loops and transitive edges',
        'Edges from minimal elements',
        'All vertical edges',
      ],
      correctIndex: 1,
      explanation: 'Reflexive self-loops and edges implied by transitivity are dropped for readability.',
    },
    {
      id: 'po-pre-3',
      question: 'In the divisibility lattice (Dₙ, |), the meet (GLB) of a and b equals:',
      options: ['lcm(a, b)', 'gcd(a, b)', 'a · b', 'a + b'],
      correctIndex: 1,
      explanation: 'The greatest element dividing both a and b is their greatest common divisor, gcd(a, b).',
    },
  ],
  postAssessment: [
    {
      id: 'po-post-1',
      question: 'Which of the following divisibility lattices is a Boolean algebra?',
      options: ['D₈', 'D₁₂', 'D₁₈', 'D₃₀'],
      correctIndex: 3,
      explanation: '30 = 2 × 3 × 5 is square-free, making D₃₀ both complemented and distributive (a 2³ = 8-element Boolean algebra).',
    },
    {
      id: 'po-post-2',
      question: 'In a distributive lattice, how many complements can any element have?',
      options: ['Exactly 1', 'At most 1', 'At least 2', 'Any finite number'],
      correctIndex: 1,
      explanation: 'Complements, when they exist in a distributive lattice, are unique (at most 1).',
    },
    {
      id: 'po-post-3',
      question: 'A lattice is distributive if and only if it contains no sublattice isomorphic to:',
      options: ['K₃ or K₄', 'M₃ or N₅', 'D₄ or D₆', 'C₃ or C₄'],
      correctIndex: 1,
      explanation: 'Birkhoff’s theorem characterizes distributive lattices as those omitting the diamond (M₃) and pentagon (N₅) sublattices.',
    },
    {
      id: 'po-post-4',
      question: 'How many elements can a finite Boolean algebra NEVER have?',
      options: ['2', '4', '6', '8'],
      correctIndex: 2,
      explanation: 'Every finite Boolean algebra has cardinality 2ᵏ for some integer k ≥ 1; 6 is not a power of 2.',
    },
  ],
};
