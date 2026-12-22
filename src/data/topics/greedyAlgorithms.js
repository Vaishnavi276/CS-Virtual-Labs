export const greedyAlgorithmsLesson = {
  subjectId: 'algorithms',
  topicId: 'greedy-algorithms',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Algorithm Analysis', 'Binary Heaps', 'Searching and Sorting'],
  },
  introduction: {
    paragraphs: [
      'A greedy algorithm constructs a solution piece by piece, always committing to the locally optimal choice in hopes of reaching a globally optimal solution. Unlike Dynamic Programming, greedy algorithms never reconsider earlier decisions.',
      'Greedy methods yield provably optimal results only when a problem satisfies both the greedy-choice property and optimal substructure—as in Activity Selection, Fractional Knapsack, Job Sequencing, Huffman Coding, Prim, Kruskal, and Dijkstra.',
    ],
    highlights: [
      { label: 'Classic Suite', value: 'Activity, Fractional Knap, Huffman' },
      { label: 'Proof Method', value: 'Greedy Exchange Argument' },
      { label: 'Includes Lab', value: 'Fractional Knapsack Lab' },
    ],
  },
  objectives: [
    'Verify greedy-choice property and optimal substructure before applying a greedy strategy.',
    'Solve Activity Selection, Fractional Knapsack, Job Sequencing, and Huffman Coding problems.',
    'Compare Huffman average code length and prefix-free optimality.',
    'Explain clearly why greedy works for Fractional Knapsack yet fails for 0/1 Knapsack.',
  ],
  theory: [
    {
      id: 'greedy-problems',
      heading: '1. Core Greedy Algorithms & Selection Rules',
      table: {
        caption: 'Greedy selection rule and time complexity',
        headers: ['Problem', 'Optimal Greedy Rule', 'Time Complexity'],
        rows: [
          ['Activity Selection', 'Earliest finish time first', 'O(n log n) (sort)'],
          ['Fractional Knapsack', 'Highest profit/weight ratio (pᵢ / wᵢ)', 'O(n log n)'],
          ['Job Sequencing (Deadlines)', 'Highest profit first; latest free slot ≤ deadline', 'O(n log n) w/ DSU'],
          ['Huffman Coding', 'Repeatedly merge two lowest-frequency symbols', 'O(n log n) w/ Min-Heap'],
        ],
      },
      bullets: [
        'Greedy vs DP: Greedy makes ONE irrevocable choice per step (faster, smaller space); DP evaluates ALL choices and remembers subproblem optima.',
        'Huffman codes are optimal variable-length prefix-free codes—no codeword is a prefix of another, enabling unambiguous decoding.',
        'Total encoded bits for a Huffman tree equals ∑ (frequencyᵢ × depthᵢ) = sum of all internal node weights.',
      ],
    },
  ],
  definitions: [
    { term: 'Greedy Choice Property', definition: 'A globally optimal solution can be reached by making a locally optimal choice without solving subproblems first.' },
    { term: 'Prefix-Free Code', definition: 'An encoding where no codeword forms the prefix of any other codeword; corresponds to leaves of a binary tree.' },
    { term: 'Fractional Knapsack', definition: 'Knapsack variant allowing items to be broken into fractions, solvable optimally by sorting by value-to-weight ratio.' },
    { term: 'Exchange Argument', definition: 'Standard proof showing any optimal solution can be transformed into the greedy solution without hurting its objective value.' },
  ],
  keyConcepts: [
    'Sorting Activity Selection by earliest start time or shortest duration does NOT guarantee optimality.',
    'Huffman tree with n symbols always has exactly n leaves and n − 1 internal nodes (2n − 1 total nodes).',
    'Greedy fails on 0/1 Knapsack because taking the highest-ratio item can leave unusable capacity.',
  ],
  diagrams: [
    {
      id: 'huffman-tree-diagram',
      title: 'Huffman Prefix-Free Coding Tree',
      caption:
        'Symbols {A:45, B:13, C:12, D:16, E:9, F:5} merged bottom-up by lowest frequency produce a minimum weighted-path-length tree.',
      takeaway:
        'Most frequent symbol A gets a 1-bit code (0), while rarest symbols E and F get 4-bit codes.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Activity Selection',
      problem: 'Select maximum non-overlapping activities from (1,4), (3,5), (0,6), (5,7), (5,9), (8,9).',
      steps: [
        'Activities are already sorted by finish time: (1,4), (3,5), (0,6), (5,7), (5,9), (8,9).',
        'Pick (1,4). Skip (3,5) and (0,6) since start < 4.',
        'Pick (5,7) since 5 ≥ 4. Skip (5,9) since 5 < 7.',
        'Pick (8,9) since 8 ≥ 7.',
      ],
      answer: '3 activities: {(1,4), (5,7), (8,9)}.',
    },
    {
      title: 'Example 2: Fractional Knapsack',
      problem: 'Capacity W = 50; items (value, weight): A=(60,10), B=(100,20), C=(120,30). Find max value.',
      steps: [
        'Value/weight ratios: A=6, B=5, C=4.',
        'Take all of A (w=10, val=60). Remaining W=40.',
        'Take all of B (w=20, val=100). Remaining W=20.',
        'Take 20/30 = 2/3 of C (val = 80). Remaining W=0.',
      ],
      answer: 'Maximum value = 60 + 100 + 80 = 240.',
    },
    {
      title: 'Example 3: Job Sequencing with Deadlines',
      problem: 'Jobs (profit, deadline): J1(100,2), J2(19,1), J3(27,2), J4(25,1), J5(15,3). Maximize profit.',
      steps: [
        'Sort by profit desc: J1(100,2), J3(27,2), J4(25,1), J2(19,1), J5(15,3).',
        'Slots [1, 2, 3]: put J1 in slot 2; J3 in slot 1; J4 & J2 have no free slot ≤ 1 (skip); put J5 in slot 3.',
      ],
      answer: 'Jobs {J3, J1, J5} with total profit = 142.',
    },
  ],
  simulationId: 'greedy-knapsack',
  preAssessment: [
    {
      id: 'ga-pre-1',
      question: 'Which criterion gives an optimal Activity Selection schedule?',
      options: ['Earliest start time', 'Earliest finish time', 'Shortest duration', 'Latest start time'],
      correctIndex: 1,
      explanation: 'Picking the activity that finishes earliest frees the resource as early as possible for remaining activities.',
    },
    {
      id: 'ga-pre-2',
      question: 'Fractional Knapsack sorts items in decreasing order of:',
      options: ['Weight', 'Value', 'Value / Weight ratio', 'Weight / Value ratio'],
      correctIndex: 2,
      explanation: 'Maximizing profit earned per unit of knapsack weight guarantees optimality when fractions are allowed.',
    },
    {
      id: 'ga-pre-3',
      question: 'Which data structure efficiently constructs a Huffman tree?',
      options: ['Stack', 'Queue', 'Min-Heap', 'Hash Table'],
      correctIndex: 2,
      explanation: 'A Min-Heap repeatedly extracts the two smallest frequencies and inserts their sum in O(log n).',
    },
  ],
  postAssessment: [
    {
      id: 'ga-post-1',
      question: 'A Huffman coding tree built for n distinct characters contains how many total nodes (internal + leaves)?',
      options: ['n', '2n − 1', '2n', '2n + 1'],
      correctIndex: 1,
      explanation: 'It is a full binary tree with n leaves and n − 1 internal merge nodes: total 2n − 1.',
    },
    {
      id: 'ga-post-2',
      question: 'For which problem does the greedy value/weight ratio strategy FAIL to guarantee an optimal solution?',
      options: ['Fractional Knapsack', '0/1 Knapsack', 'Huffman Coding', 'Activity Selection'],
      correctIndex: 1,
      explanation: 'In 0/1 Knapsack items cannot be split, so greedy may leave wasted space; DP is required.',
    },
    {
      id: 'ga-post-3',
      question: 'What is the time complexity of Huffman Coding on an alphabet of size n using a binary min-heap?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      correctIndex: 1,
      explanation: 'n − 1 merges perform O(log n) heap operations each, totaling O(n log n).',
    },
    {
      id: 'ga-post-4',
      question: 'Why are Huffman codes guaranteed to be unambiguously decodable?',
      options: [
        'All codes have fixed length',
        'No codeword is a prefix of any other codeword',
        'They use parity bits',
        'They are sorted alphabetically',
      ],
      correctIndex: 1,
      explanation: 'All symbols reside strictly at leaf nodes, enforcing the prefix-free property.',
    },
  ],
};
