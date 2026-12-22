export const graphTheoryLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'graph-theory',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Sets, Relations and Functions'],
  },
  introduction: {
    paragraphs: [
      'Graph theory models pairwise relationships across networks, compilers (register allocation via graph coloring), operating systems (resource allocation graphs), and route optimization.',
      'For GATE CS, the highest-yield topics are the handshaking lemma, tree properties, Euler’s planar graph formula, Eulerian vs Hamiltonian conditions, bipartite detection, and chromatic numbers.',
    ],
    highlights: [
      { label: 'Degree Sum', value: '∑ deg(v) = 2E' },
      { label: 'Planarity', value: 'V − E + F = 2' },
      { label: 'Coloring', value: 'Bipartite ⇔ χ(G) ≤ 2' },
    ],
  },
  objectives: [
    'Apply the handshaking lemma and deduce degree-sequence feasibility.',
    'Prove and use fundamental tree invariants (E = V − 1, uniqueness of paths).',
    'Determine whether a graph is Eulerian, semi-Eulerian, bipartite, or planar.',
    'Compute chromatic numbers and edge bounds for planar and complete graphs.',
  ],
  theory: [
    {
      id: 'basics-trees',
      heading: '1. Degree Sum, Special Graphs & Trees',
      table: {
        caption: 'Key formulas for standard simple undirected graphs on n vertices',
        headers: ['Graph Family', 'Edges (E)', 'Chromatic No. χ(G)', 'Planar?'],
        rows: [
          ['Complete Kₙ', 'n(n − 1) / 2', 'n', 'Iff n ≤ 4'],
          ['Cycle Cₙ (n ≥ 3)', 'n', '2 (even n), 3 (odd n)', 'Always'],
          ['Tree Tₙ', 'n − 1', '2 (for n ≥ 2)', 'Always'],
          ['Complete Bipartite Kₘ,ₙ', 'm · n', '2 (m, n ≥ 1)', 'Iff min(m, n) ≤ 2'],
        ],
      },
      bullets: [
        'Handshaking Lemma: ∑ deg(v) = 2E; hence the number of odd-degree vertices is always even.',
        'A connected graph with V vertices is a tree iff it has E = V − 1 edges, or iff it is acyclic and maximally edge-free.',
        'Every connected planar graph obeys Euler’s formula: V − E + F = 2 (for k components: V − E + F = k + 1).',
        'Planar edge bounds (simple, V ≥ 3): E ≤ 3V − 6 in general; E ≤ 2V − 4 if triangle-free (e.g., bipartite).',
      ],
    },
    {
      id: 'traversals-coloring',
      heading: '2. Eulerian, Hamiltonian, Coloring & Matching',
      bullets: [
        'Eulerian circuit (visits every edge once, returns to start): connected graph iff every vertex has even degree.',
        'Eulerian path (non-closed): connected graph iff exactly 2 vertices have odd degree.',
        'Bipartite graph characterization: G is bipartite iff it contains NO odd-length cycle (2-colorable).',
        'Graph Matching: a set M of pairwise non-adjacent edges. Maximal (cannot extend), Maximum (largest |M|), Perfect (covers all V vertices; requires V even).',
        'Hall’s Marriage Theorem: a bipartite graph (X, Y) has a matching covering all of X iff |N(S)| ≥ |S| for every subset S ⊆ X. By König’s theorem, max matching size equals min vertex cover size in bipartite graphs.',
        'Kuratowski’s theorem: a graph is planar iff it contains no subdivision of K₅ or K₃,₃.',
        'Every planar graph is 4-colorable (Four Color Theorem).',
      ],
    },
  ],
  definitions: [
    { term: 'Chromatic Number χ(G)', definition: 'Minimum number of colors needed to color all vertices so no adjacent vertices share a color.' },
    { term: 'Independent Set / Vertex Cover', definition: 'An independent set contains no adjacent vertices; a vertex cover hits every edge. Their maximum/minimum sizes satisfy α(G) + τ(G) = V.' },
    { term: 'Eulerian Graph', definition: 'A connected graph containing a closed trail that traverses every edge exactly once.' },
    { term: 'Hamiltonian Cycle', definition: 'A simple cycle that visits every vertex of the graph exactly once.' },
    { term: 'Cut Vertex / Bridge', definition: 'A vertex (or edge) whose removal increases the number of connected components.' },
  ],
  keyConcepts: [
    'Number of spanning trees in Kₙ is n^(n−2) (Cayley’s formula).',
    'A simple graph with n vertices and k connected components has at most (n − k)(n − k + 1) / 2 edges.',
    'Every tree with n ≥ 2 vertices has at least 2 leaves (vertices of degree 1).',
  ],
  diagrams: [
    {
      id: 'graph-connectivity-diagram',
      title: 'Planar Embedding of K₄ Verifying Euler’s Formula',
      caption:
        'Drawing K₄ without edge crossings creates V = 4 vertices, E = 6 edges, and F = 4 faces (3 inner triangles + 1 outer face).',
      takeaway:
        'Check Euler’s formula: V − E + F = 4 − 6 + 4 = 2. K₄ is the largest planar complete graph.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Proving K₃,₃ Is Non-Planar',
      problem: 'Use Euler’s triangle-free edge bound to prove K₃,₃ is non-planar.',
      steps: [
        'K₃,₃ is bipartite, so it has no odd cycles and therefore no triangles.',
        'Count vertices and edges: V = 3 + 3 = 6, E = 3 × 3 = 9.',
        'Triangle-free planar bound: E ≤ 2V − 4 = 2(6) − 4 = 8.',
        'Since 9 > 8, K₃,₃ violates the bound.',
      ],
      answer: 'K₃,₃ is non-planar.',
    },
    {
      title: 'Example 2: Faces in a Connected Planar Graph',
      problem: 'A connected planar graph has 10 vertices, each of degree 3. How many faces (regions) does it have?',
      steps: [
        'Apply handshaking lemma: 2E = 10 × 3 = 30 → E = 15.',
        'Apply Euler’s formula: F = E − V + 2 = 15 − 10 + 2 = 7.',
      ],
      answer: '7 faces (including the unbounded outer face).',
    },
  ],
  preAssessment: [
    {
      id: 'gt-pre-1',
      question: 'In any undirected graph, the sum of degrees of all vertices equals:',
      options: ['V', 'E', '2E', 'V + E'],
      correctIndex: 2,
      explanation: 'Each edge contributes 1 to each of its two endpoints, totaling 2E.',
    },
    {
      id: 'gt-pre-2',
      question: 'How many edges does a tree with 12 vertices have?',
      options: ['10', '11', '12', '13'],
      correctIndex: 1,
      explanation: 'Every tree on V vertices has exactly V − 1 edges: 12 − 1 = 11.',
    },
    {
      id: 'gt-pre-3',
      question: 'What is the chromatic number of an odd cycle C₅?',
      options: ['2', '3', '4', '5'],
      correctIndex: 1,
      explanation: 'All odd cycles require 3 colors (even cycles require 2).',
    },
  ],
  postAssessment: [
    {
      id: 'gt-post-1',
      question: 'How many labeled spanning trees does the complete graph K₄ have?',
      options: ['4', '8', '16', '24'],
      correctIndex: 2,
      explanation: 'By Cayley’s formula, Kₙ has n^(n−2) labeled spanning trees. For n = 4: 4² = 16.',
    },
    {
      id: 'gt-post-2',
      question: 'A connected graph possesses an Eulerian circuit if and only if:',
      options: [
        'It has no cycles',
        'Every vertex has even degree',
        'Exactly two vertices have odd degree',
        'It is planar',
      ],
      correctIndex: 1,
      explanation: 'An Eulerian circuit enters and leaves each vertex the same number of times, forcing all vertex degrees to be even.',
    },
    {
      id: 'gt-post-3',
      question: 'An undirected graph is bipartite if and only if it contains NO:',
      options: ['Self-loops', 'Even cycles', 'Odd cycles', 'Complete subgraphs K₃ only if V > 5'],
      correctIndex: 2,
      explanation: 'A graph is 2-colorable (bipartite) iff it has no odd-length cycle.',
    },
    {
      id: 'gt-post-4',
      question: 'What is the maximum number of edges in a simple planar graph with 6 vertices?',
      options: ['9', '12', '15', '18'],
      correctIndex: 1,
      explanation: 'By E ≤ 3V − 6: 3(6) − 6 = 12 edges.',
    },
  ],
};
