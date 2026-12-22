export const graphsLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'graphs',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Arrays, Stacks and Queues', 'Recursion'],
  },
  introduction: {
    paragraphs: [
      'Graphs represent arbitrary networks of vertices and edges. Choosing the right storage representation (adjacency matrix vs adjacency list) and traversal strategy (BFS vs DFS) governs performance across shortest paths, cycle detection, topological sorting, and connectivity.',
    ],
    highlights: [
      { label: 'BFS (Queue)', value: 'O(V + E), Unweighted Shortest Path' },
      { label: 'DFS (Stack)', value: 'O(V + E), Cycles & Topological Sort' },
      { label: 'Includes Lab', value: 'Interactive BFS / DFS Lab' },
    ],
  },
  objectives: [
    'Compare adjacency matrix and adjacency list representations by space and edge-lookup cost.',
    'Trace Breadth-First Search (BFS) using a FIFO queue and compute unweighted distances.',
    'Trace Depth-First Search (DFS) using a stack/recursion and classify edges.',
    'Use BFS/DFS to detect cycles, connected components, and topological ordering in DAGs.',
  ],
  theory: [
    {
      id: 'representations',
      heading: '1. Adjacency Matrix vs Adjacency List',
      table: {
        caption: 'Complexity comparison (V vertices, E edges)',
        headers: ['Metric', 'Adjacency Matrix', 'Adjacency List'],
        rows: [
          ['Space', 'O(V²)', 'O(V + E)'],
          ['Check edge (u, v)', 'O(1)', 'O(deg(u))'],
          ['Iterate neighbors of u', 'O(V)', 'O(deg(u))'],
          ['BFS / DFS time', 'O(V²)', 'O(V + E)'],
        ],
      },
      bullets: [
        'Use adjacency lists for sparse graphs (E ≪ V²) and matrices for dense graphs or constant-time edge queries.',
        'BFS discovers vertices in non-decreasing order of edge distance from the source (finds shortest paths in unweighted graphs).',
        'DFS edge classification on directed graphs: Tree, Back (indicates cycle!), Forward, and Cross edges. Undirected graphs have ONLY Tree and Back edges.',
      ],
    },
  ],
  definitions: [
    { term: 'Directed Acyclic Graph (DAG)', definition: 'A directed graph containing no directed cycles; admits at least one topological ordering.' },
    { term: 'Topological Sort', definition: 'A linear ordering of DAG vertices such that for every directed edge u → v, u precedes v.' },
    { term: 'Back Edge', definition: 'An edge leading to an ancestor currently on the active DFS recursion stack; proves the existence of a cycle.' },
  ],
  keyConcepts: [
    'A graph is acyclic iff DFS finds NO back edges.',
    'Topological sort runs in O(V + E) using reverse DFS finish times or Kahn’s in-degree queue algorithm.',
    'BFS naturally tests bipartiteness by alternating 2 colors across queue levels.',
  ],
  diagrams: [],
  examples: [
    {
      title: 'Example 1: BFS Level Distances',
      problem: 'In an undirected graph with edges (A,B), (A,C), (B,D), (C,D), (D,E), trace BFS starting from A (alphabetical neighbor order).',
      steps: [
        'Enqueue A (dist 0). Pop A → enqueue B (1), C (1).',
        'Pop B → enqueue D (2).',
        'Pop C → D already visited.',
        'Pop D → enqueue E (3).',
        'Pop E → done.',
      ],
      answer: 'BFS order: A, B, C, D, E (distances: A=0, B=1, C=1, D=2, E=3).',
    },
  ],
  simulationId: 'graph-traversal',
  preAssessment: [
    {
      id: 'gr-pre-1',
      question: 'Which data structure powers standard Breadth-First Search (BFS)?',
      options: ['Stack', 'Queue', 'Min-Heap', 'Disjoint Set'],
      correctIndex: 1,
      explanation: 'BFS explores vertices level by level using a FIFO queue.',
    },
    {
      id: 'gr-pre-2',
      question: 'What is the space complexity of an adjacency matrix for a graph with V vertices and E edges?',
      options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
      correctIndex: 3,
      explanation: 'A V × V matrix stores one cell for every ordered vertex pair.',
    },
    {
      id: 'gr-pre-3',
      question: 'Which traversal finds shortest paths (fewest edges) in an unweighted graph?',
      options: ['DFS', 'BFS', 'Preorder', 'Postorder'],
      correctIndex: 1,
      explanation: 'BFS visits nodes in strictly non-decreasing distance from the source.',
    },
  ],
  postAssessment: [
    {
      id: 'gr-post-1',
      question: 'What is the time complexity of DFS on a graph stored as an adjacency list?',
      options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
      correctIndex: 2,
      explanation: 'Each vertex is visited once and each adjacency entry is inspected once (twice for undirected).',
    },
    {
      id: 'gr-post-2',
      question: 'In a DFS of an UNDIRECTED graph, which edge types can occur?',
      options: ['Tree and Back only', 'Tree and Forward only', 'Back and Cross only', 'All four types'],
      correctIndex: 0,
      explanation: 'Undirected DFS never produces forward or cross edges—only tree and back edges.',
    },
    {
      id: 'gr-post-3',
      question: 'A directed graph possesses a valid topological ordering if and only if it is:',
      options: ['Connected', 'Bipartite', 'Acyclic (a DAG)', 'Complete'],
      correctIndex: 2,
      explanation: 'Any directed cycle creates a circular dependency preventing linear ordering.',
    },
    {
      id: 'gr-post-4',
      question: 'In a directed graph, the presence of a cycle is detected during DFS by finding a:',
      options: ['Tree edge', 'Forward edge', 'Cross edge', 'Back edge'],
      correctIndex: 3,
      explanation: 'A back edge connects a vertex to an active ancestor on the recursion stack, closing a directed cycle.',
    },
  ],
};
