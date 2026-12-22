export const computationalComplexityLesson = {
  subjectId: 'algorithms',
  topicId: 'computational-complexity',
  meta: {
    level: 'Advanced',
    estimatedTime: '45 min',
    prerequisites: ['Algorithm Analysis', 'Graph Algorithms', 'Theory of Computation basics'],
  },
  introduction: {
    paragraphs: [
      'Computational complexity classifies decision problems by the intrinsic difficulty of solving or verifying them—rather than analyzing a single algorithm. The central open question of theoretical computer science asks whether P = NP.',
      'In GATE CS, focus on exact definitions of P, NP, NP-Hard, and NP-Complete, the direction of polynomial-time reductions (A ≤ₚ B), closure properties, and memorizing classic NP-Complete problems.',
    ],
    highlights: [
      { label: 'Classes', value: 'P ⊆ NP, NP-Complete, NP-Hard' },
      { label: 'Proof Tool', value: 'Polynomial Reduction A ≤ₚ B' },
      { label: 'First NPC', value: 'SAT (Cook-Levin Theorem)' },
    ],
  },
  objectives: [
    'Distinguish polynomial-time solvability (P) from polynomial-time verifiability (NP).',
    'Define NP-Hard and NP-Complete precisely and explain how they relate.',
    'Prove NP-hardness using the correct direction of polynomial-time reduction.',
    'Classify classic problems such as 2-SAT, 3-SAT, Clique, Vertex Cover, TSP, and Halting Problem.',
  ],
  theory: [
    {
      id: 'complexity-classes',
      heading: '1. Complexity Classes & Reduction Direction',
      table: {
        caption: 'Core decision-problem complexity classes',
        headers: ['Class', 'Definition', 'Classic Examples'],
        rows: [
          ['P', 'Solvable in deterministic polynomial time', 'Sorting, MST, Dijkstra, 2-SAT, Max-Flow'],
          ['NP', 'YES-certificates verifiable in polynomial time', 'All of P + Graph Isomorphism, Integer Factoring'],
          ['NP-Hard', 'Every L ∈ NP reduces to it in poly time (need NOT be in NP)', 'Halting Problem, Optimization TSP'],
          ['NP-Complete', 'Both IN NP AND NP-Hard', 'SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum'],
        ],
      },
      bullets: [
        'Reduction rule A ≤ₚ B (“A reduces to B in polynomial time”): B is AT LEAST as hard as A.',
        'If B ∈ P and A ≤ₚ B, then A ∈ P.',
        'If A is NP-Hard (or NP-Complete) and A ≤ₚ B, then B is NP-Hard (if also B ∈ NP, then B is NP-Complete!).',
        'To prove a new problem X is NP-Complete: (1) show X ∈ NP, and (2) reduce a KNOWN NP-Complete problem K ≤ₚ X (NOT X ≤ₚ K!).',
        'If ANY single NP-Complete problem is solved in polynomial time, then P = NP.',
      ],
    },
  ],
  definitions: [
    { term: 'Polynomial-Time Reduction (A ≤ₚ B)', definition: 'A poly-time computable mapping f such that x ∈ A ⇔ f(x) ∈ B.' },
    { term: 'Cook-Levin Theorem', definition: 'Proved that Boolean Satisfiability (SAT) is NP-Complete, establishing the anchor for all subsequent reductions.' },
    { term: 'Certificate (Witness)', definition: 'A short proof verifying a YES instance of an NP problem in deterministic polynomial time.' },
    { term: 'Intractable Problem', definition: 'A problem with no known polynomial-time algorithm (typically requiring super-polynomial/exponential time).' },
  ],
  keyConcepts: [
    '2-SAT is in P (linear time via strongly connected components), whereas 3-SAT is NP-Complete!',
    'Decision TSP (“tour of length ≤ k?”) is NP-Complete; Optimization TSP (“find shortest tour”) is NP-Hard.',
    'The Halting Problem is undecidable and NP-Hard, yet NOT NP-Complete because it is not in NP.',
    'Finding a polynomial algorithm for an NP-Complete problem implies P = NP; failing to find one does NOT prove P ≠ NP.',
  ],
  diagrams: [
    {
      id: 'complexity-classes-diagram',
      title: 'Relationship Between P, NP, NP-Complete, and NP-Hard',
      caption:
        'Standard diagram assuming P ≠ NP: NP-Complete sits at the exact intersection of NP and NP-Hard, while P lies inside NP.',
      takeaway:
        'Problems like the Halting Problem sit strictly outside NP inside NP-Hard.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Applying Reduction Direction',
      problem: 'Suppose known NP-Complete problem 3-SAT reduces in polynomial time to problem X (3-SAT ≤ₚ X), and X has a polynomial-time verifier. Classify X.',
      steps: [
        'Since 3-SAT is NP-Complete and 3-SAT ≤ₚ X, X is NP-Hard.',
        'Since X has a polynomial-time verifier, X ∈ NP.',
        'Being both in NP and NP-Hard means X is NP-Complete.',
      ],
      answer: 'X is NP-Complete.',
    },
    {
      title: 'Example 2: Polynomial vs Exponential Scaling',
      problem: 'Compare operations for n = 40 between an O(n²) algorithm and an O(2ⁿ) algorithm.',
      steps: [
        'Polynomial: 40² = 1,600 operations (microseconds).',
        'Exponential: 2⁴⁰ ≈ 1.1 × 10¹² operations (over a trillion!).',
      ],
      answer: 'Exponential algorithms become practically intractable even for modest n.',
    },
    {
      title: 'Example 3: Verifying a Certificate for Hamiltonian Cycle',
      problem: 'Why is Hamiltonian Cycle in NP even though finding one takes exponential time?',
      steps: [
        'Given a candidate vertex permutation (v₁, v₂, …, vₙ) as certificate:',
        'Check all vertices are distinct (O(n)) and every consecutive edge (vᵢ, vᵢ₊₁) and (vₙ, v₁) exists (O(n) or O(n²)).',
        'Verification succeeds in polynomial time.',
      ],
      answer: 'Polynomial-time verification places Hamiltonian Cycle in NP.',
    },
  ],
  preAssessment: [
    {
      id: 'ccx-pre-1',
      question: 'Which problem was the FIRST proven NP-Complete (by Cook-Levin theorem)?',
      options: ['TSP', 'Halting Problem', 'Boolean SAT', 'Sorting'],
      correctIndex: 2,
      explanation: 'Cook and Levin independently proved SAT is NP-Complete in 1971.',
    },
    {
      id: 'ccx-pre-2',
      question: 'Which relationship holds unconditionally between P and NP?',
      options: ['P = NP', 'P ⊆ NP', 'P ∩ NP = ∅', 'NP ⊆ P'],
      correctIndex: 1,
      explanation: 'Any problem solvable in polynomial time can trivially be verified in polynomial time.',
    },
    {
      id: 'ccx-pre-3',
      question: 'Which of the following problems belongs to class P?',
      options: ['3-SAT', '2-SAT', 'Clique', 'Hamiltonian Cycle'],
      correctIndex: 1,
      explanation: '2-SAT is solvable in linear O(V + E) time using implication graphs and SCCs.',
    },
  ],
  postAssessment: [
    {
      id: 'ccx-post-1',
      question: 'To prove that a problem X ∈ NP is NP-Complete, which polynomial-time reduction must you establish?',
      options: [
        'X ≤ₚ K for some known NP-Complete problem K',
        'K ≤ₚ X for some known NP-Complete problem K',
        'X ≤ₚ Sorting',
        'P ≤ₚ X',
      ],
      correctIndex: 1,
      explanation: 'Reducing a known NP-Complete problem K TO X proves X is at least as hard as K (hence NP-Hard).',
    },
    {
      id: 'ccx-post-2',
      question: 'If problem A ≤ₚ B and B ∈ P, what can you conclude?',
      options: ['B is NP-Complete', 'A ∈ P', 'A is undecidable', 'P = NP'],
      correctIndex: 1,
      explanation: 'Compose the polynomial reduction f with the polynomial solver for B to solve A in polynomial time.',
    },
    {
      id: 'ccx-post-3',
      question: 'Why is the Halting Problem classified as NP-Hard but NOT NP-Complete?',
      options: [
        'It belongs to P',
        'It is not in NP (it is undecidable)',
        'SAT cannot reduce to it',
        'It runs in O(n³)',
      ],
      correctIndex: 1,
      explanation: 'Every NP problem reduces to Halting, making it NP-Hard, yet it lacks polynomial-time verification (not in NP).',
    },
    {
      id: 'ccx-post-4',
      question: 'Suppose someone discovers an O(n⁵) algorithm for 3-SAT. What follows immediately?',
      options: [
        'P = NP',
        'P ≠ NP',
        'Halting Problem becomes decidable',
        'Nothing changes for other NP problems',
      ],
      correctIndex: 0,
      explanation: 'Since every problem in NP reduces in polynomial time to 3-SAT, solving 3-SAT in P collapses all of NP into P.',
    },
  ],
};
