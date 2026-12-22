export const minimumSpanningTreesLesson = {
  subjectId: 'algorithms',
  topicId: 'minimum-spanning-trees',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Graph Algorithms', 'Greedy Algorithms', 'Binary Heaps'],
  },
  introduction: {
    paragraphs: [
      'A spanning tree of a connected undirected graph G = (V, E) is an acyclic subgraph connecting all V vertices using exactly V − 1 edges. A Minimum Spanning Tree (MST) minimizes the sum of edge weights—essential for network cabling, clustering, and approximation algorithms.',
    ],
    highlights: [
      { label: 'Edge Count', value: 'Always V − 1 edges' },
      { label: 'Two Greedies', value: 'Prim’s & Kruskal’s' },
      { label: 'Includes Lab', value: 'Interactive MST Visualizer' },
    ],
  },
  objectives: [
    'Apply the Cut Property and Cycle Property to justify safe MST edges.',
    'Trace both Prim’s and Kruskal’s algorithms step by step.',
    'Implement Disjoint Set Union (DSU) with union by rank and path compression.',
    'Choose between Prim’s and Kruskal’s based on graph density.',
  ],
  theory: [
    {
      id: 'prim-kruskal',
      heading: '1. Prim’s vs Kruskal’s Algorithm',
      table: {
        caption: 'Side-by-side comparison of classic MST algorithms',
        headers: ['Feature', 'Kruskal’s Algorithm', 'Prim’s Algorithm'],
        rows: [
          ['Strategy', 'Global edge sort (lowest weight first)', 'Grow single connected tree from source'],
          ['Helper Structure', 'Disjoint Set Union (Union-Find)', 'Min-Heap / Priority Queue'],
          ['Time (standard)', 'O(E log E) = O(E log V)', 'O((V + E) log V) w/ binary heap'],
          ['Best Suited For', 'Sparse graphs (E ≈ V)', 'Dense graphs (E ≈ V², O(V²) array)'],
          ['Intermediate State', 'Forest of components', 'Always a single connected tree'],
        ],
      },
      bullets: [
        'Cut Property: the minimum-weight edge crossing ANY cut (S, V \\ S) belongs to some MST.',
        'Cycle Property: the strictly heaviest edge on any cycle belongs to NO MST.',
        'If all edge weights are distinct, the MST is strictly UNIQUE.',
        'DSU with both union by rank and path compression achieves O(α(V)) amortized time per Find/Union (inverse Ackermann, practically O(1)).',
      ],
    },
  ],
  definitions: [
    { term: 'Spanning Tree', definition: 'A connected, cycle-free subgraph containing all V vertices and exactly V − 1 edges.' },
    { term: 'Cut Property', definition: 'For any partition of V into two non-empty sets, a lightest crossing edge is safe to add to an MST.' },
    { term: 'Disjoint Set Union (DSU)', definition: 'Data structure tracking partitioned sets with near-constant-time Find and Union operations.' },
  ],
  keyConcepts: [
    'Adding a constant +c to every edge weight preserves the MST (unlike shortest paths!), because every spanning tree has exactly V − 1 edges.',
    'Negative edge weights work naturally in both Prim’s and Kruskal’s without modification.',
    'The second-minimum spanning tree differs from an MST by swapping a single edge.',
  ],
  diagrams: [
    {
      id: 'mst-cut-diagram',
      title: 'MST Cut Property Illustration',
      caption:
        'Partitioning vertices into S and V \\ S exposes crossing edges; selecting the minimum-weight crossing edge (weight 2) is always safe.',
      takeaway:
        'Both Prim’s and Kruskal’s maintain greedy safe-edge selection guaranteed by the Cut Property.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Kruskal’s Algorithm Trace',
      problem: 'Find MST weight for edges: (A,B:1), (A,C:4), (B,C:2), (B,D:6), (C,D:3).',
      steps: [
        'Sort edges ascending: (A,B:1), (B,C:2), (C,D:3), (A,C:4), (B,D:6).',
        'Pick (A,B:1) — connects {A,B}.',
        'Pick (B,C:2) — connects {A,B,C}.',
        'Pick (C,D:3) — connects {A,B,C,D}. Reached V − 1 = 3 edges; stop.',
      ],
      answer: 'MST edges: (A,B), (B,C), (C,D); total weight = 6.',
    },
    {
      title: 'Example 2: Prim’s Algorithm from Vertex A',
      problem: 'Using the same graph, trace Prim’s starting at vertex A.',
      steps: [
        'Tree = {A}. Frontier edges: (A,B:1), (A,C:4). Pick (A,B:1).',
        'Tree = {A,B}. Best edges to outside: C via (B,C:2), D via (B,D:6). Pick (B,C:2).',
        'Tree = {A,B,C}. Best edge to D: (C,D:3). Pick (C,D:3).',
      ],
      answer: 'Identical MST with total weight = 6.',
    },
    {
      title: 'Example 3: Edge Weight Shifting Invariance',
      problem: 'Every edge weight in a connected graph is increased by +10. How does the MST change?',
      steps: [
        'Every spanning tree has exactly V − 1 edges.',
        'So every spanning tree’s total weight increases by exactly 10(V − 1).',
        'Relative ordering among all spanning trees stays completely unchanged.',
      ],
      answer: 'The exact same set of MST edges remains optimal; weight grows by 10(V − 1).',
    },
  ],
  simulationId: 'mst-visualizer',
  preAssessment: [
    {
      id: 'mst-pre-1',
      question: 'How many edges does every spanning tree of a connected graph with V vertices contain?',
      options: ['V', 'V − 1', 'V + 1', 'E − V'],
      correctIndex: 1,
      explanation: 'A tree connecting V vertices is always acyclic with exactly V − 1 edges.',
    },
    {
      id: 'mst-pre-2',
      question: 'Which auxiliary data structure allows Kruskal’s algorithm to detect cycles efficiently?',
      options: ['Stack', 'Queue', 'Disjoint Set Union (Union-Find)', 'Hash Table'],
      correctIndex: 2,
      explanation: 'An edge creates a cycle iff both endpoints already share the same DSU root.',
    },
    {
      id: 'mst-pre-3',
      question: 'When is a graph guaranteed to have a UNIQUE Minimum Spanning Tree?',
      options: [
        'When it is complete',
        'When all edge weights are distinct',
        'When it is bipartite',
        'When all edge weights are positive',
      ],
      correctIndex: 1,
      explanation: 'Distinct edge weights ensure a unique minimum edge across every cut.',
    },
  ],
  postAssessment: [
    {
      id: 'mst-post-1',
      question: 'What is the amortized time per Find/Union operation in Disjoint Set Union with path compression AND union by rank?',
      options: ['O(log V)', 'O(α(V))', 'O(√V)', 'O(V)'],
      correctIndex: 1,
      explanation: 'Inverse Ackermann function α(V) is ≤ 4 for all practical values of V.',
    },
    {
      id: 'mst-post-2',
      question: 'According to the Cycle Property, the strictly maximum-weight edge on any cycle:',
      options: [
        'Always belongs to every MST',
        'Never belongs to any MST',
        'Belongs to the MST if weights are negative',
        'Must be chosen first by Kruskal',
      ],
      correctIndex: 1,
      explanation: 'Removing that heaviest edge and keeping another cycle edge yields a strictly cheaper spanning tree.',
    },
    {
      id: 'mst-post-3',
      question: 'If every edge weight in a connected graph increases by +5, what happens to its MST?',
      options: [
        'It may change completely',
        'MST edges stay identical; total weight increases by 5(V − 1)',
        'MST edges stay identical; total weight increases by 5E',
        'Kruskal stops working',
      ],
      correctIndex: 1,
      explanation: 'Every spanning tree has the same edge count V − 1, so shifting all weights preserves optimality.',
    },
    {
      id: 'mst-post-4',
      question: 'For a dense graph (E = Θ(V²)), which MST algorithm achieves O(V²) time?',
      options: [
        'Kruskal’s with merge sort',
        'Prim’s using a simple array (no heap)',
        'BFS',
        'Bellman-Ford',
      ],
      correctIndex: 1,
      explanation: 'Array-based Prim scans V keys across V iterations for O(V²), beating Kruskal’s O(V² log V).',
    },
  ],
};
