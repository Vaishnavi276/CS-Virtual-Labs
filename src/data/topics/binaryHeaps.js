export const binaryHeapsLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'binary-heaps',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Arrays, Stacks and Queues', 'Trees and Binary Search Trees'],
  },
  introduction: {
    paragraphs: [
      'A binary heap is a complete binary tree stored compactly in an array with no pointer overhead. It implements priority queues efficiently—supporting O(1) peek, O(log n) insertion and extraction, and O(n) linear-time construction (Floyd’s build-heap).',
    ],
    highlights: [
      { label: 'Structure', value: 'Complete Binary Tree in Array' },
      { label: 'Insert / Extract', value: 'O(log n)' },
      { label: 'Includes Lab', value: 'Interactive Min/Max Heap Lab' },
    ],
  },
  objectives: [
    'Map between tree parent/child nodes and 0-based or 1-based array indices.',
    'Maintain Min-Heap and Max-Heap invariants using sift-up and sift-down (heapify).',
    'Explain why bottom-up build-heap runs in O(n) rather than O(n log n).',
    'Locate possible positions of minimum/maximum elements in a Max/Min heap.',
  ],
  theory: [
    {
      id: 'array-indexing',
      heading: '1. Array Representation & Operations',
      table: {
        caption: 'Parent and child index arithmetic for binary heaps',
        headers: ['Indexing Scheme', 'Root', 'Parent(i)', 'Left(i)', 'Right(i)'],
        rows: [
          ['0-based array', '0', '⌊(i − 1) / 2⌋', '2i + 1', '2i + 2'],
          ['1-based array', '1', '⌊i / 2⌋', '2i', '2i + 1'],
        ],
      },
      bullets: [
        'Min-Heap invariant: A[parent(i)] ≤ A[i] (root is minimum). Max-Heap invariant: A[parent(i)] ≥ A[i] (root is maximum).',
        'Insert: append at end and sift-up while violating heap invariant — O(log n).',
        'Extract-Min/Max: swap root with last element, pop last, and sift-down (heapify) from root — O(log n).',
        'Floyd’s Build-Heap: run sift-down from index ⌊n/2⌋ − 1 down to 0 — O(n) total time (most nodes sit near the leaves with small heights).',
      ],
    },
  ],
  definitions: [
    { term: 'Heap Property', definition: 'Local parent-child ordering constraint (≤ for Min-Heap, ≥ for Max-Heap) with NO ordering guaranteed between siblings.' },
    { term: 'Heapify (Sift-Down)', definition: 'Restoring the heap invariant by swapping a violating node down with its larger (Max-Heap) or smaller (Min-Heap) child.' },
    { term: 'Priority Queue', definition: 'Abstract data type allowing efficient retrieval and removal of the highest- or lowest-priority element.' },
  ],
  keyConcepts: [
    'In a Max-Heap of n elements, the minimum element MUST reside at one of the ⌈n/2⌉ leaf positions.',
    'In a Min-Heap, the 2nd smallest element is always one of the root’s two children (index 1 or 2 in 0-based array).',
    'Arbitrary search for a key in a binary heap takes O(n) time because heaps are only partially ordered.',
  ],
  diagrams: [
    {
      id: 'heap-array-diagram',
      title: 'Max-Heap Tree and 0-Based Array Mapping',
      caption:
        'A complete binary tree maps level-by-level into contiguous array slots with zero wasted space.',
      takeaway:
        'Parent and child navigation requires only integer shifts/additions — no pointers needed.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Inserting into a Min-Heap',
      problem: 'Insert 5 into the 0-based Min-Heap [10, 15, 20, 30, 25].',
      steps: [
        'Append 5 at index 5: [10, 15, 20, 30, 25, 5].',
        'Parent of index 5 is ⌊(5−1)/2⌋ = 2 (value 20). Since 5 < 20, swap → [10, 15, 5, 30, 25, 20].',
        'Parent of index 2 is 0 (value 10). Since 5 < 10, swap → [5, 15, 10, 30, 25, 20].',
        'Reached root (index 0); heap invariant restored.',
      ],
      answer: '[5, 15, 10, 30, 25, 20]',
    },
  ],
  simulationId: 'binary-heap',
  preAssessment: [
    {
      id: 'bh-pre-1',
      question: 'A binary heap always maintains which structural shape?',
      options: ['Skewed binary tree', 'Complete binary tree', 'AVL balanced BST', 'B+ tree'],
      correctIndex: 1,
      explanation: 'Completeness lets heaps pack directly into a contiguous array with height ⌊log₂ n⌋.',
    },
    {
      id: 'bh-pre-2',
      question: 'In a 0-based array representing a binary heap, the left child of index i is at:',
      options: ['2i', '2i + 1', '2i + 2', '⌊i / 2⌋'],
      correctIndex: 1,
      explanation: '0-based child formulas are 2i + 1 (left) and 2i + 2 (right).',
    },
    {
      id: 'bh-pre-3',
      question: 'What is the time complexity of finding (peeking) the maximum element in a Max-Heap?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 0,
      explanation: 'The maximum is always stored at the root (index 0).',
    },
  ],
  postAssessment: [
    {
      id: 'bh-post-1',
      question: 'What is the tight worst-case time complexity of building a binary heap from an unsorted array of n elements using Floyd’s bottom-up algorithm?',
      options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
      correctIndex: 0,
      explanation: 'Summing (n / 2^(h+1)) · O(h) converges to O(n).',
    },
    {
      id: 'bh-post-2',
      question: 'In a Max-Heap of n distinct elements, where can the smallest element reside?',
      options: ['Only at index n − 1', 'Only at depth 1', 'At any leaf node', 'At the root'],
      correctIndex: 2,
      explanation: 'No internal node can be smaller than its children, so the global minimum must be a leaf.',
    },
    {
      id: 'bh-post-3',
      question: 'What is the worst-case time to search for an arbitrary element k in a binary Min-Heap of n elements?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 2,
      explanation: 'Heaps do not enforce left-vs-right BST ordering, so linear scanning is needed.',
    },
    {
      id: 'bh-post-4',
      question: 'Which of the following 0-based arrays is a valid Max-Heap?',
      options: ['[50, 40, 30, 45, 20]', '[50, 40, 30, 20, 45]', '[50, 45, 30, 40, 20]', '[40, 50, 30, 20, 10]'],
      correctIndex: 2,
      explanation: 'Check parents: 50 ≥ 45,30; 45 ≥ 40,20. All parent-child invariants hold.',
    },
  ],
};
