export const dynamicProgrammingLesson = {
  subjectId: 'algorithms',
  topicId: 'dynamic-programming',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Recursion', 'Divide and Conquer', 'Greedy Algorithms'],
  },
  introduction: {
    paragraphs: [
      'Dynamic Programming (DP) solves optimization and counting problems that exhibit two properties: overlapping subproblems and optimal substructure. Instead of recomputing identical recursive calls exponentially many times, DP caches each subproblem result once—either top-down (memoization) or bottom-up (tabulation).',
      'Mastering Fibonacci, 0/1 Knapsack, Longest Common Subsequence (LCS), and Matrix Chain Multiplication (MCM) covers the core DP patterns tested in GATE CS.',
    ],
    highlights: [
      { label: 'Two Pillars', value: 'Overlapping + Optimal Substructure' },
      { label: 'Approaches', value: 'Memoization vs Tabulation' },
      { label: 'Includes Lab', value: 'Interactive LCS DP Table Lab' },
    ],
  },
  objectives: [
    'Identify overlapping subproblems and optimal substructure in recursive problems.',
    'Compare top-down memoization against bottom-up tabulation.',
    'Write state transitions and complexities for Fibonacci, 0/1 Knapsack, LCS, and Matrix Chain Multiplication.',
    'Reconstruct an optimal solution path directly from a filled DP table.',
  ],
  theory: [
    {
      id: 'dp-classics',
      heading: '1. Classic Dynamic Programming Recurrences',
      table: {
        caption: 'State equations, time, and space complexity of GATE-core DP problems',
        headers: ['Problem', 'Transition / Recurrence', 'Time', 'Space'],
        rows: [
          ['Fibonacci', 'F(n) = F(n−1) + F(n−2)', 'O(n)', 'O(n) / O(1)'],
          ['0/1 Knapsack', 'dp[i][w] = max(dp[i−1][w], vᵢ + dp[i−1][w−wᵢ])', 'O(n · W)', 'O(n · W) / O(W)'],
          ['LCS (lengths m, n)', 'match: 1 + dp[i−1][j−1]; else max(up, left)', 'O(m · n)', 'O(m · n)'],
          ['Matrix Chain (MCM)', 'm[i,j] = minₖ (m[i,k] + m[k+1,j] + pᵢ₋₁pₖpⱼ)', 'O(n³)', 'O(n²)'],
        ],
      },
      bullets: [
        'Memoization (top-down): keeps natural recursive structure and computes only reachable states; uses call-stack memory.',
        'Tabulation (bottom-up): fills a DP table iteratively in topological order with zero recursion overhead.',
        '0/1 Knapsack complexity O(n·W) is pseudo-polynomial because W is a numeric magnitude, not bit length log W.',
        'Number of ways to parenthesize n matrices equals the (n − 1)-th Catalan number Cₙ₋₁.',
      ],
    },
  ],
  definitions: [
    { term: 'Overlapping Subproblems', definition: 'A recursive problem repeatedly invokes the exact same subproblem inputs (e.g., naive Fibonacci computes fib(2) many times).' },
    { term: 'Optimal Substructure', definition: 'An optimal solution to the overall problem incorporates optimal solutions to its subproblems.' },
    { term: 'Memoization', definition: 'Top-down DP caching return values of recursive calls in a table or map.' },
    { term: 'Pseudo-Polynomial Time', definition: 'Runtime polynomial in the numeric value of an input parameter (like capacity W) rather than its bit length.' },
  ],
  keyConcepts: [
    'Longest Common Subsequence (LCS) allows skipping characters (non-contiguous); Longest Common Substring requires contiguous matches.',
    'Space optimization for 0/1 Knapsack uses a 1D array of size W+1 updated strictly right-to-left (W down to wᵢ) so no item is reused.',
    'In MCM, always fill diagonals in increasing chain length L = 2, 3, …, n.',
  ],
  diagrams: [
    {
      id: 'dp-lcs-diagram',
      title: 'LCS Bottom-Up DP Table Example',
      caption:
        'Each cell dp[i][j] depends only on its top, left, and top-left neighbors—illustrating DAG dependency order in bottom-up tabulation.',
      takeaway:
        'Backtracking diagonally on matches extracts the actual LCS string in O(m + n) time.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Matrix Chain Multiplication Optimal Split',
      problem: 'Given three matrices A₁(10×30), A₂(30×5), A₃(5×60), find the minimum scalar multiplications.',
      steps: [
        'Option 1: (A₁A₂)A₃ → cost(A₁A₂) = 10×30×5 = 1500 (result 10×5); multiply by A₃: 10×5×60 = 3000. Total = 4500.',
        'Option 2: A₁(A₂A₃) → cost(A₂A₃) = 30×5×60 = 9000 (result 30×60); multiply by A₁: 10×30×60 = 18000. Total = 27000.',
      ],
      answer: '4500 scalar multiplications via (A₁A₂)A₃.',
    },
    {
      title: 'Example 2: Longest Common Subsequence Length',
      problem: 'Find the LCS of X = "AGGTAB" and Y = "GXTXAYB".',
      steps: [
        'Compare characters using dp[i][j]: match G→1, T→2, A→3, B→4.',
        'Verify subsequence "GTAB" appears in order in both AGGTAB (positions 2,4,5,6) and GXTXAYB (positions 1,3,5,7).',
        'No common subsequence of length 5 exists.',
      ],
      answer: 'LCS = "GTAB" (length 4).',
    },
    {
      title: 'Example 3: 0/1 Knapsack Decision',
      problem: 'W = 50; items (value, weight): A(60,10), B(100,20), C(120,30). Find optimal 0/1 value.',
      steps: [
        'Greedy picks A+B (w=30, v=160) leaving capacity 20 unused.',
        'DP evaluates subset B+C: weight 20+30 = 50 ≤ W, value 100+120 = 220.',
        'Check other subsets: A+C = 180, A+B = 160.',
      ],
      answer: 'Optimal 0/1 value = 220 (picking B and C).',
    },
  ],
  simulationId: 'dp-table',
  preAssessment: [
    {
      id: 'dp-pre-1',
      question: 'Which two properties justify applying Dynamic Programming?',
      options: [
        'Greedy choice and disjoint subproblems',
        'Overlapping subproblems and optimal substructure',
        'Sorting and hashing',
        'Linearity and commutativity',
      ],
      correctIndex: 1,
      explanation: 'DP caches repeated subproblems (overlapping) and builds global optima from sub-optima (optimal substructure).',
    },
    {
      id: 'dp-pre-2',
      question: 'What is the time complexity of computing the n-th Fibonacci number using DP tabulation?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(2ⁿ)'],
      correctIndex: 2,
      explanation: 'Each state F(2)..F(n) is computed exactly once in O(1) time.',
    },
    {
      id: 'dp-pre-3',
      question: 'Top-down Dynamic Programming storing recursive results in a lookup table is called:',
      options: ['Tabulation', 'Memoization', 'Pruning', 'Greedy caching'],
      correctIndex: 1,
      explanation: 'Memoization records computed subproblem answers during recursion.',
    },
  ],
  postAssessment: [
    {
      id: 'dp-post-1',
      question: 'What is the standard DP time complexity of Matrix Chain Multiplication for n matrices?',
      options: ['O(n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'],
      correctIndex: 2,
      explanation: 'O(n²) subproblems m[i,j] each test up to O(n) split points k, yielding O(n³).',
    },
    {
      id: 'dp-post-2',
      question: 'The O(n · W) runtime of 0/1 Knapsack DP is classified as:',
      options: ['Strictly polynomial', 'Pseudo-polynomial', 'Logarithmic', 'Exponential in n'],
      correctIndex: 1,
      explanation: 'It is polynomial in the numerical value W, yet exponential in the bit-length log₂ W of W.',
    },
    {
      id: 'dp-post-3',
      question: 'What is the LCS length of strings "ABCBDAB" and "BDCABA"?',
      options: ['3', '4', '5', '6'],
      correctIndex: 1,
      explanation: 'One valid LCS is "BCBA" (or "BDAB"), both of length 4.',
    },
    {
      id: 'dp-post-4',
      question: 'In a space-optimized 1D 0/1 Knapsack array dp[0..W], why must w iterate downward from W to wᵢ?',
      options: [
        'To sort items by weight',
        'To avoid reusing the same item multiple times in one iteration',
        'To minimize cache misses',
        'To handle negative weights',
      ],
      correctIndex: 1,
      explanation: 'Iterating left-to-right overwrites dp[w − wᵢ] with the current item already included (unbounded knapsack).',
    },
  ],
};
