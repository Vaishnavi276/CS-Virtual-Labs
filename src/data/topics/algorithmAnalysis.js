export const algorithmAnalysisLesson = {
  subjectId: 'algorithms',
  topicId: 'algorithm-analysis',
  meta: {
    level: 'Foundational',
    estimatedTime: '45 min',
    prerequisites: ['Programming in C', 'Recursion', 'Basic logarithms'],
  },
  introduction: {
    paragraphs: [
      'Algorithm analysis measures how an algorithm’s running time and memory usage grow with input size n, independent of hardware speed or compiler optimizations. Asymptotic notations capture these growth rates cleanly for large n.',
      'GATE CS regularly tests ordering functions by growth rate, evaluating Big-O / Big-Ω / Big-Θ definitions, distinguishing best/average/worst cases, and solving recurrences via substitution, recursion trees, and the Master Theorem.',
    ],
    highlights: [
      { label: 'Bounds', value: 'O (upper), Ω (lower), Θ (tight)' },
      { label: 'Cases', value: 'Best, Average & Worst Case' },
      { label: 'Includes Lab', value: 'Complexity Growth Comparator' },
    ],
  },
  objectives: [
    'Differentiate best-case, average-case, and worst-case running times.',
    'Apply formal definitions of Big-O, Big-Ω, Big-Θ, o, and ω notations.',
    'Order common growth functions accurately from O(1) to O(n!).',
    'Solve standard divide-and-conquer recurrences with the Master Theorem.',
  ],
  theory: [
    {
      id: 'asymptotic-notations',
      heading: '1. Asymptotic Notations & Growth Order',
      table: {
        caption: 'Formal asymptotic bounds for positive functions f(n) and g(n)',
        headers: ['Notation', 'Meaning', 'Formal Condition (∃ c, n₀ > 0, ∀ n ≥ n₀)', 'Analogy'],
        rows: [
          ['f(n) = O(g(n))', 'Asymptotic upper bound', 'f(n) ≤ c · g(n)', '≤'],
          ['f(n) = Ω(g(n))', 'Asymptotic lower bound', 'f(n) ≥ c · g(n)', '≥'],
          ['f(n) = Θ(g(n))', 'Asymptotically tight bound', 'c₁g(n) ≤ f(n) ≤ c₂g(n)', '='],
          ['f(n) = o(g(n))', 'Strictly slower growth', 'lim f(n)/g(n) = 0', '<'],
          ['f(n) = ω(g(n))', 'Strictly faster growth', 'lim f(n)/g(n) = ∞', '>'],
        ],
      },
      bullets: [
        'Canonical growth order: 1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ.',
        'Best case = minimum work over all inputs of size n; Worst case = maximum work (guaranteed upper bound); Average case = expected work over an input distribution.',
        'Space complexity includes both input space and auxiliary space (extra arrays + recursion stack).',
      ],
    },
    {
      id: 'master-theorem',
      heading: '2. Master Theorem for T(n) = aT(n/b) + f(n) (a ≥ 1, b > 1)',
      paragraphs: [
        'Compare the driving cost f(n) against the leaf-work baseline n^(log_b a).',
      ],
      table: {
        caption: 'Three cases of the Master Theorem',
        headers: ['Case', 'Condition', 'Result T(n)'],
        rows: [
          ['Case 1 (Leaf heavy)', 'f(n) = O(n^(log_b a − ε)) for some ε > 0', 'Θ(n^(log_b a))'],
          ['Case 2 (Balanced)', 'f(n) = Θ(n^(log_b a) · logᵏ n), k ≥ 0', 'Θ(n^(log_b a) · log^(k+1) n)'],
          ['Case 3 (Root heavy)', 'f(n) = Ω(n^(log_b a + ε)) & a·f(n/b) ≤ c·f(n)', 'Θ(f(n))'],
        ],
      },
      bullets: [
        'Taking logarithms helps compare tricky pairs like 2^(√(log n)) vs logⁿ n.',
        'Master Theorem does NOT apply when a < 1, when b ≤ 1, when f(n) is negative, or when a polynomial gap is missing (e.g., T(n) = 2T(n/2) + n / log n).',
      ],
    },
  ],
  definitions: [
    { term: 'Time Complexity', definition: 'Asymptotic count of elementary operations performed as a function of input size n.' },
    { term: 'Auxiliary Space', definition: 'Extra working memory (excluding input storage) allocated during execution, including call-stack frames.' },
    { term: 'Amortized Analysis', definition: 'Bounding the average cost per operation over a worst-case sequence of operations (e.g., dynamic array doubling is O(1) amortized).' },
    { term: 'Regularity Condition', definition: 'Case 3 requirement a·f(n/b) ≤ c·f(n) for some constant c < 1 and sufficiently large n.' },
  ],
  keyConcepts: [
    'f(n) = Θ(g(n)) iff f(n) = O(g(n)) AND f(n) = Ω(g(n)).',
    'log(n!) = Θ(n log n) by Stirling’s approximation.',
    'Doubling-loop pattern (for i = 1; i < n; i *= 2) executes Θ(log n) iterations.',
    'Note that 2^(n+1) = O(2ⁿ), whereas 2^(2n) ≠ O(2ⁿ).',
  ],
  diagrams: [
    {
      id: 'asymptotic-growth-diagram',
      title: 'Asymptotic Growth Curves Comparison',
      caption:
        'Contrasting O(1), O(log n), O(n), O(n log n), O(n²), and O(2ⁿ) as input size n grows.',
      takeaway:
        'Even small increases in n cause exponential and quadratic algorithms to dwarf logarithmic and linearithmic ones.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Master Theorem Case 1',
      problem: 'Solve T(n) = 4T(n/2) + n.',
      steps: [
        'Identify a = 4, b = 2, f(n) = n.',
        'Compute baseline: n^(log₂ 4) = n².',
        'Compare f(n) = n with n²: f(n) = O(n^(2 − 1)) (ε = 1 > 0) → Case 1.',
      ],
      answer: 'T(n) = Θ(n²).',
    },
    {
      title: 'Example 2: Master Theorem Case 2 (Extended)',
      problem: 'Solve T(n) = 2T(n/2) + n log n.',
      steps: [
        'Identify a = 2, b = 2, f(n) = n log n.',
        'Compute baseline: n^(log₂ 2) = n.',
        'Here f(n) = Θ(n · log¹ n), which matches Case 2 with k = 1.',
      ],
      answer: 'T(n) = Θ(n log² n).',
    },
    {
      title: 'Example 3: Nested Loop Complexity',
      problem: 'Find Θ-complexity of: for (i = 1; i <= n; i *= 2) for (j = 0; j < i; j++) sum++;',
      steps: [
        'Outer loop sets i = 1, 2, 4, 8, …, 2ᵏ where 2ᵏ ≤ n.',
        'Inner loop work sums as 1 + 2 + 4 + … + 2ᵏ = 2^(k+1) − 1.',
        'Since 2ᵏ ≈ n, total work is bounded by 2n − 1.',
      ],
      answer: 'Θ(n) (NOT O(n log n)!).',
    },
  ],
  simulationId: 'complexity-comparison',
  preAssessment: [
    {
      id: 'aa-pre-1',
      question: 'Which notation expresses a tight asymptotic bound (both upper and lower)?',
      options: ['Big-O', 'Big-Omega (Ω)', 'Big-Theta (Θ)', 'Little-o'],
      correctIndex: 2,
      explanation: 'f(n) = Θ(g(n)) holds iff both f(n) = O(g(n)) and f(n) = Ω(g(n)).',
    },
    {
      id: 'aa-pre-2',
      question: 'Which of the following functions grows the FASTEST as n → ∞?',
      options: ['n log n', 'n²', '2ⁿ', 'n^(1.5)'],
      correctIndex: 2,
      explanation: 'Exponential growth (2ⁿ) eventually dominates every polynomial function.',
    },
    {
      id: 'aa-pre-3',
      question: 'What is the time complexity of a loop that halves n on every iteration until n ≤ 1?',
      options: ['O(1)', 'O(log n)', 'O(√n)', 'O(n)'],
      correctIndex: 1,
      explanation: 'Dividing by 2 k times reaches 1 when 2ᵏ = n, so k = log₂ n.',
    },
  ],
  postAssessment: [
    {
      id: 'aa-post-1',
      question: 'Solve the recurrence T(n) = 2T(n/2) + n log n.',
      options: ['Θ(n log n)', 'Θ(n log² n)', 'Θ(n²)', 'Θ(n² log n)'],
      correctIndex: 1,
      explanation: 'By extended Master Theorem Case 2 (k = 1), n^(log₂ 2) · log^(1+1) n = Θ(n log² n).',
    },
    {
      id: 'aa-post-2',
      question: 'Which asymptotic claim is TRUE?',
      options: ['2^(2n) = O(2ⁿ)', 'log(n!) = Θ(n log n)', 'n² = O(n log n)', '√n = Ω(n)'],
      correctIndex: 1,
      explanation: 'By Stirling’s approximation, log(n!) = n log n − n + O(log n) = Θ(n log n).',
    },
    {
      id: 'aa-post-3',
      question: 'Solve T(n) = 8T(n/2) + n².',
      options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n³)', 'Θ(n⁴)'],
      correctIndex: 2,
      explanation: 'n^(log₂ 8) = n³, and f(n) = n² = O(n^(3−1)), so Case 1 yields Θ(n³).',
    },
    {
      id: 'aa-post-4',
      question: 'For T(n) = T(n − 1) + n, what is the tight asymptotic bound?',
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(2ⁿ)'],
      correctIndex: 2,
      explanation: 'Expanding gives 1 + 2 + … + n = n(n + 1)/2 = Θ(n²).',
    },
  ],
};
