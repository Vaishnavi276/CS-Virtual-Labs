export const divideAndConquerLesson = {
  subjectId: 'algorithms',
  topicId: 'divide-and-conquer',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Algorithm Analysis', 'Recursion'],
  },
  introduction: {
    paragraphs: [
      'Divide and Conquer solves a problem in three phases: Divide into smaller independent subproblems, Conquer each recursively, and Combine their solutions into the final answer.',
      'Unlike Dynamic Programming, Divide and Conquer subproblems are disjoint (non-overlapping). Mastering recursion trees and Master Theorem evaluation lets you analyze Binary Search, Merge Sort, Quick Sort, Strassen’s matrix multiplication, and Karatsuba multiplication quickly.',
    ],
    highlights: [
      { label: 'Three Steps', value: 'Divide → Conquer → Combine' },
      { label: 'Analysis Tools', value: 'Recursion Tree & Master Theorem' },
      { label: 'Includes Lab', value: 'Interactive Binary Search Lab' },
    ],
  },
  objectives: [
    'Formulate recurrences for divide-and-conquer algorithms.',
    'Expand recursion trees to sum cost per level and determine total complexity.',
    'Compare Merge Sort vs Quick Sort divide and combine costs.',
    'Apply Binary Search beyond lookup (first/last occurrence, peak finding, rotated arrays).',
  ],
  theory: [
    {
      id: 'dc-recurrences',
      heading: '1. Classic Divide-and-Conquer Recurrences',
      table: {
        caption: 'Subproblem split, combine cost, and tight complexity',
        headers: ['Algorithm', 'Recurrence', 'Time Complexity'],
        rows: [
          ['Binary Search', 'T(n) = T(n/2) + O(1)', 'Θ(log n)'],
          ['Merge Sort', 'T(n) = 2T(n/2) + Θ(n)', 'Θ(n log n)'],
          ['Quick Sort (avg)', 'T(n) = 2T(n/2) + Θ(n)', 'Θ(n log n)'],
          ['Quick Sort (worst)', 'T(n) = T(n − 1) + Θ(n)', 'Θ(n²)'],
          ['Strassen’s MatMul', 'T(n) = 7T(n/2) + Θ(n²)', 'Θ(n^(log₂ 7)) ≈ Θ(n^(2.81))'],
          ['Karatsuba Mult.', 'T(n) = 3T(n/2) + Θ(n)', 'Θ(n^(log₂ 3)) ≈ Θ(n^(1.58))'],
        ],
      },
      bullets: [
        'In Merge Sort, Divide is O(1) and Combine (merging two sorted halves) does the heavy Θ(n) work.',
        'In Quick Sort, Divide (partitioning) does the heavy Θ(n) work and Combine is O(1).',
        'Even an asymmetric constant-ratio split like T(n) = T(n/10) + T(9n/10) + n still resolves to Θ(n log n)!',
      ],
    },
  ],
  definitions: [
    { term: 'Recursion Tree', definition: 'Visual tree depicting the non-recursive work performed at each recursive call level.' },
    { term: 'Balanced Split', definition: 'Dividing input of size n into nearly equal subproblems, minimizing recursion depth to O(log n).' },
    { term: 'Binary Search on Answer', definition: 'Searching over a monotonic feasibility space (not just an array) in O(log(range) · checkCost).' },
  ],
  keyConcepts: [
    'Divide-and-Conquer subproblems are disjoint; if subproblems overlap heavily, switch to Dynamic Programming.',
    'Strassen’s algorithm reduces recursive matrix multiplications from 8 to 7, cutting complexity below O(n³).',
    'Finding max and min simultaneously via D&C takes ⌈3n/2⌉ − 2 comparisons (better than 2n − 2 naive).',
  ],
  diagrams: [
    {
      id: 'recursion-tree-diagram',
      title: 'Merge Sort Recursion Tree: T(n) = 2T(n/2) + cn',
      caption:
        'Each level sums to exactly cn total work across log₂ n levels, giving total work cn · log₂ n = Θ(n log n).',
      takeaway:
        'When every level contributes equal cost, multiply cost-per-level by tree height.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Recursion Tree with Unequal Split',
      problem: 'Determine tight complexity of T(n) = T(n/3) + T(2n/3) + n.',
      steps: [
        'Work at root = n. Level 1 = n/3 + 2n/3 = n. Every full level totals n.',
        'Shortest root-to-leaf path has length log₃ n; longest has length log_{3/2} n.',
        'Both depths are Θ(log n).',
      ],
      answer: 'T(n) = Θ(n log n).',
    },
    {
      title: 'Example 2: Binary Search for First Occurrence',
      problem: 'Find the first index of target 4 in sorted array [1, 2, 4, 4, 4, 7, 9].',
      steps: [
        'low=0, high=6, mid=3 (value 4). Record ans=3, move high=2 to search left half.',
        'low=0, high=2, mid=1 (value 2 < 4). Move low=2.',
        'low=2, high=2, mid=2 (value 4). Record ans=2, move high=1. Loop ends.',
      ],
      answer: 'First occurrence is at index 2.',
    },
    {
      title: 'Example 3: Simultaneous Min and Max',
      problem: 'How many comparisons does D&C need to find both min and max of n = 8 elements?',
      steps: [
        'Formula for power-of-two n: (3n / 2) − 2.',
        'Substitute n = 8: 12 − 2 = 10 comparisons (vs 14 naively).',
      ],
      answer: '10 comparisons.',
    },
  ],
  simulationId: 'binary-search',
  preAssessment: [
    {
      id: 'dc-pre-1',
      question: 'Which three phases define the Divide and Conquer paradigm?',
      options: [
        'Sort, Scan, Return',
        'Divide, Conquer, Combine',
        'Hash, Probe, Store',
        'Memoize, Tabulate, Reconstruct',
      ],
      correctIndex: 1,
      explanation: 'Subproblems are split (Divide), solved recursively (Conquer), and merged (Combine).',
    },
    {
      id: 'dc-pre-2',
      question: 'In Merge Sort, where does the Θ(n) work happen?',
      options: ['Divide phase', 'Base case', 'Combine (merge) phase', 'Pivot selection'],
      correctIndex: 2,
      explanation: 'Splitting at mid takes O(1); merging two sorted halves takes Θ(n).',
    },
    {
      id: 'dc-pre-3',
      question: 'What is the recurrence relation of Binary Search?',
      options: ['T(n) = 2T(n/2) + O(1)', 'T(n) = T(n/2) + O(1)', 'T(n) = T(n/2) + O(n)', 'T(n) = T(n−1) + O(1)'],
      correctIndex: 1,
      explanation: 'Binary search recurses on only one half after O(1) comparison.',
    },
  ],
  postAssessment: [
    {
      id: 'dc-post-1',
      question: 'What is the asymptotic time complexity of Strassen’s matrix multiplication?',
      options: ['Θ(n²)', 'Θ(n^(log₂ 7))', 'Θ(n³)', 'Θ(n² log n)'],
      correctIndex: 1,
      explanation: 'Solving T(n) = 7T(n/2) + Θ(n²) via Master Theorem Case 1 gives Θ(n^(log₂ 7)) ≈ Θ(n^(2.81)).',
    },
    {
      id: 'dc-post-2',
      question: 'Solve T(n) = T(n/4) + T(3n/4) + n.',
      options: ['Θ(n)', 'Θ(n log n)', 'Θ(n^(1.5))', 'Θ(n²)'],
      correctIndex: 1,
      explanation: 'Every level does O(n) work and the maximum depth log_{4/3} n is Θ(log n), giving Θ(n log n).',
    },
    {
      id: 'dc-post-3',
      question: 'Which statement accurately contrasts Divide and Conquer with Dynamic Programming?',
      options: [
        'D&C solves overlapping subproblems; DP solves disjoint ones',
        'D&C solves disjoint subproblems; DP reuses solutions to overlapping subproblems',
        'D&C never uses recursion',
        'DP always runs in O(n log n)',
      ],
      correctIndex: 1,
      explanation: 'Memoization/tabulation pays off specifically when subproblems overlap repeatedly.',
    },
    {
      id: 'dc-post-4',
      question: 'In Quick Sort, which phase performs the partitioning work?',
      options: ['Divide phase', 'Combine phase', 'Base case', 'Output copy'],
      correctIndex: 0,
      explanation: 'Partitioning rearranges elements around the pivot before recursing; Combine is trivial O(1).',
    },
  ],
};
