export const graphAlgorithmsLesson = {
  subjectId: 'algorithms',
  topicId: 'graph-algorithms',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Graphs', 'Binary Heaps', 'Dynamic Programming'],
  },
  introduction: {
    paragraphs: [
      'Graph algorithms solve routing, dependency scheduling, network flow, and reachability problems across computer science. Selecting between BFS, DFS, Dijkstra, Bellman-Ford, and Floyd-Warshall depends on edge weights (unweighted, non-negative, or negative) and whether you need single-source or all-pairs shortest paths.',
    ],
    highlights: [
      { label: 'Single-Source', value: 'Dijkstra & Bellman-Ford' },
      { label: 'All-Pairs', value: 'Floyd-Warshall O(V³)' },
      { label: 'Includes Lab', value: 'Dijkstra Shortest-Path Lab' },
    ],
  },
  objectives: [
    'Select the right graph representation and shortest-path algorithm for given edge constraints.',
    'Perform edge relaxation in Dijkstra’s and Bellman-Ford algorithms.',
    'Detect negative-weight cycles using Bellman-Ford or Floyd-Warshall.',
    'Compute topological orderings on DAGs using Kahn’s algorithm or DFS finish times.',
  ],
  theory: [
    {
      id: 'shortest-path-comparison',
      heading: '1. Shortest-Path & Traversal Algorithm Comparison',
      table: {
        caption: 'Complexity and applicability of core graph algorithms',
        headers: ['Algorithm', 'Problem Type', 'Negative Edges?', 'Time Complexity'],
        rows: [
          ['BFS', 'Single-source (unweighted)', 'No (all = 1)', 'O(V + E)'],
          ['DFS / Topological Sort', 'Traversal / DAG order', '—', 'O(V + E)'],
          ['Dijkstra (Min-Heap)', 'Single-source weighted', 'NO (fails!)', 'O((V + E) log V)'],
          ['Bellman-Ford', 'Single-source weighted', 'YES (+ detects neg cycle)', 'O(V · E)'],
          ['Floyd-Warshall', 'All-pairs weighted', 'YES (+ detects neg cycle)', 'O(V³)'],
        ],
      },
      bullets: [
        'Edge relaxation: if dist[u] + w(u, v) < dist[v], update dist[v] = dist[u] + w(u, v).',
        'Dijkstra greedily finalizes the closest unsettled vertex—sound ONLY when all edge weights are ≥ 0.',
        'Bellman-Ford relaxes every edge V − 1 times; a V-th pass that still decreases any dist proves a reachable negative-weight cycle.',
        'Floyd-Warshall iterates intermediate vertex k = 1..V: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]). Negative cycle exists iff any dist[i][i] < 0.',
      ],
    },
  ],
  definitions: [
    { term: 'Edge Relaxation', definition: 'Testing whether traveling through vertex u improves the shortest known path distance to neighbor v.' },
    { term: 'Negative-Weight Cycle', definition: 'A directed cycle whose edge weights sum to less than 0, making shortest paths undefined (−∞).' },
    { term: 'Topological Sort', definition: 'Linear ordering of a DAG’s vertices such that every directed edge u → v places u before v.' },
  ],
  keyConcepts: [
    'Shortest paths in a DAG (even with negative weights!) can be found in O(V + E) by relaxing edges in topological order.',
    'Adding a constant +c to every edge weight does NOT preserve shortest paths because paths with more edges get penalized more.',
    'Using Fibonacci heap improves Dijkstra to O(E + V log V); simple array takes O(V²).',
  ],
  diagrams: [
    {
      id: 'dijkstra-relax-diagram',
      title: 'Edge Relaxation Step in Dijkstra’s Algorithm',
      caption:
        'When vertex u is settled with dist[u] = 3, edge (u, v) of weight 2 relaxes dist[v] from 8 down to 3 + 2 = 5.',
      takeaway:
        'Repeated greedy relaxation settles vertices in strictly non-decreasing distance order when weights are ≥ 0.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Dijkstra Single-Source Trace',
      problem: 'Source S; directed edges S→A(4), S→B(2), B→A(1), B→C(5), A→C(2). Find shortest distances from S.',
      steps: [
        'Init: S=0, A=∞, B=∞, C=∞. Settle S (0): relax A=4, B=2.',
        'Settle min B (2): relax A = min(4, 2+1) = 3; relax C = 2+5 = 7.',
        'Settle min A (3): relax C = min(7, 3+2) = 5.',
        'Settle C (5). All nodes finalized.',
      ],
      answer: 'dist = {S: 0, B: 2, A: 3, C: 5}.',
    },
    {
      title: 'Example 2: Why Dijkstra Fails on Negative Edges',
      problem: 'Edges S→A(5), S→B(2), A→B(−10). Show why Dijkstra gives the wrong distance to B.',
      steps: [
        'Settle S(0): A=5, B=2.',
        'Dijkstra greedily settles B permanently at distance 2 (smallest unsettled).',
        'Later A(5) relaxes B to 5 + (−10) = −5, which is strictly better than 2!',
      ],
      answer: 'True dist(S, B) = −5; Bellman-Ford is required instead.',
    },
    {
      title: 'Example 3: Floyd-Warshall Update Step',
      problem: 'Given dist[1][3] = 9, dist[1][2] = 3, dist[2][3] = 4, update dist[1][3] for k = 2.',
      steps: [
        'Evaluate detour through k = 2: dist[1][2] + dist[2][3] = 3 + 4 = 7.',
        'Take min(9, 7) = 7.',
      ],
      answer: 'dist[1][3] updated from 9 to 7.',
    },
  ],
  simulationId: 'shortest-path',
  preAssessment: [
    {
      id: 'galg-pre-1',
      question: 'Which shortest-path algorithm fails when edges can have negative weights?',
      options: ['Bellman-Ford', 'Floyd-Warshall', 'Dijkstra’s algorithm', 'DAG shortest path'],
      correctIndex: 2,
      explanation: 'Dijkstra assumes settling the minimum-distance vertex is final, which breaks with negative weights.',
    },
    {
      id: 'galg-pre-2',
      question: 'What is the time complexity of Floyd-Warshall for all-pairs shortest paths?',
      options: ['O(V + E)', 'O(V²)', 'O(V³)', 'O(V² log V)'],
      correctIndex: 2,
      explanation: 'Three nested loops over k, i, j ∈ [1..V] yield Θ(V³) time.',
    },
    {
      id: 'galg-pre-3',
      question: 'Which graph algorithm runs in O(V · E) time and detects negative-weight cycles?',
      options: ['BFS', 'Dijkstra', 'Bellman-Ford', 'Prim'],
      correctIndex: 2,
      explanation: 'Bellman-Ford performs V − 1 full edge-relaxation passes plus 1 cycle-detection check.',
    },
  ],
  postAssessment: [
    {
      id: 'galg-post-1',
      question: 'In Floyd-Warshall, how do you detect a negative-weight cycle after all V iterations finish?',
      options: [
        'Any dist[i][j] equals ∞',
        'Any diagonal entry dist[i][i] < 0',
        'All entries are negative',
        'dist[1][V] decreases on iteration 1',
      ],
      correctIndex: 1,
      explanation: 'A negative path from vertex i back to itself directly indicates a negative cycle.',
    },
    {
      id: 'galg-post-2',
      question: 'What is the time complexity of Dijkstra’s algorithm using a binary min-heap and adjacency lists?',
      options: ['O(V + E)', 'O((V + E) log V)', 'O(V · E)', 'O(V³)'],
      correctIndex: 1,
      explanation: 'Each extract-min and decrease-key costs O(log V), totaling O((V + E) log V).',
    },
    {
      id: 'galg-post-3',
      question: 'Shortest paths from a single source in a DAG with negative edge weights can be computed in:',
      options: ['O(V + E)', 'O(E log V)', 'O(V · E)', 'O(V³)'],
      correctIndex: 0,
      explanation: 'Topological sorting followed by one relaxation pass over edges runs in linear O(V + E) time.',
    },
    {
      id: 'galg-post-4',
      question: 'If you add a positive constant +5 to every edge weight in a graph, do shortest paths remain identical?',
      options: [
        'Yes, always',
        'No, paths with more edges increase by a larger multiple of 5',
        'Yes, only in directed graphs',
        'Yes, only for Dijkstra',
      ],
      correctIndex: 1,
      explanation: 'A 3-edge path gains +15 whereas a 1-edge path gains +5, which can swap which path is shortest.',
    },
  ],
};
