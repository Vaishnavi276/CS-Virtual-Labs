export const arraysStacksQueuesLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'arrays-stacks-queues',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Programming in C'],
  },
  introduction: {
    paragraphs: [
      'Arrays store elements contiguously for O(1) random access. Stacks (LIFO) and queues (FIFO) restrict insertions and deletions to disciplined ends—powering function call stacks, expression parsing, BFS traversal, and OS scheduling buffers.',
    ],
    highlights: [
      { label: 'Arrays', value: 'O(1) Address Arithmetic' },
      { label: 'Stack / Queue', value: 'LIFO vs FIFO Operations' },
      { label: 'Includes Lab', value: 'Interactive Stack & Queue Lab' },
    ],
  },
  objectives: [
    'Compute memory addresses of 2D array elements in row-major and column-major order.',
    'Trace push, pop, enqueue, dequeue, and circular-queue modulo wrap-around.',
    'Convert infix expressions to postfix and evaluate postfix expressions using a stack.',
    'Implement a queue using two stacks and identify amortized time complexity.',
  ],
  theory: [
    {
      id: 'arrays-addressing',
      heading: '1. 2D Array Address Calculation (A[m][n], base B, size w)',
      bullets: [
        'Row-major order (used in C): addr(A[i][j]) = B + ((i − L₁)·n + (j − L₂)) · w.',
        'Column-major order (used in Fortran): addr(A[i][j]) = B + ((j − L₂)·m + (i − L₁)) · w.',
      ],
    },
    {
      id: 'stacks-queues',
      heading: '2. Stacks, Queues & Circular Queues',
      table: {
        caption: 'Operation time complexities for array-based linear structures',
        headers: ['Structure', 'Insert', 'Delete', 'Peek', 'Key Application'],
        rows: [
          ['Array (unsorted)', 'O(n) middle / O(1) end', 'O(n) middle', 'O(1) index', 'Random-access lookup'],
          ['Stack (LIFO)', 'Push: O(1)', 'Pop: O(1)', 'Top: O(1)', 'Postfix eval, DFS, recursion'],
          ['Circular Queue (FIFO)', 'Enqueue: O(1)', 'Dequeue: O(1)', 'Front: O(1)', 'BFS, CPU/IO buffering'],
        ],
      },
      bullets: [
        'Circular queue of capacity N: rear = (rear + 1) % N; front = (front + 1) % N.',
        'Full check (leaving 1 slot empty): (rear + 1) % N == front. Empty check: front == rear.',
        'Catalan count: n distinct push inputs 1..n yield Cₙ = C(2n, n)/(n + 1) valid stack pop permutations.',
      ],
    },
  ],
  definitions: [
    { term: 'Row-Major Order', definition: 'Storing a multidimensional array so elements of each row occupy consecutive memory addresses.' },
    { term: 'LIFO (Last-In, First-Out)', definition: 'Access policy where the most recently inserted element is removed first (stack).' },
    { term: 'FIFO (First-In, First-Out)', definition: 'Access policy where the earliest inserted element is removed first (queue).' },
    { term: 'Circular Queue', definition: 'A fixed-size array queue that wraps indices modulo capacity N to reuse freed front slots.' },
  ],
  keyConcepts: [
    'Amortized cost of dequeue in a 2-stack queue (moving S1 to S2 only when S2 is empty) is O(1).',
    'Postfix evaluation requires no parentheses or precedence rules—scan left-to-right pushing operands.',
    'A linear array queue suffers false overflow when rear reaches N − 1 despite empty slots at the front.',
  ],
  diagrams: [],
  examples: [
    {
      title: 'Example 1: Row-Major Address Calculation',
      problem: 'Given int A[10][20] starting at base address 1000 with sizeof(int) = 4, find addr(A[3][5]).',
      steps: [
        '0-based row-major formula: B + (i · cols + j) · w.',
        'Compute index offset: (3 × 20) + 5 = 65.',
        'Multiply by element size and add base: 1000 + 65 × 4 = 1260.',
      ],
      answer: '1260',
    },
    {
      title: 'Example 2: Evaluating a Postfix Expression',
      problem: 'Evaluate 6 2 3 + − 3 8 2 / + * using a stack.',
      steps: [
        'Push 6, 2, 3. Read +: pop 3 & 2, push 5. Stack: [6, 5].',
        'Read −: pop 5 & 6, push 6 − 5 = 1. Stack: [1].',
        'Push 3, 8, 2. Read /: pop 2 & 8, push 4. Stack: [1, 3, 4].',
        'Read +: pop 4 & 3, push 7. Stack: [1, 7].',
        'Read *: pop 7 & 1, push 7.',
      ],
      answer: '7',
    },
  ],
  simulationId: 'stack-queue',
  preAssessment: [
    {
      id: 'asq-pre-1',
      question: 'Which principle governs a stack?',
      options: ['FIFO', 'LIFO', 'Priority order', 'Random access'],
      correctIndex: 1,
      explanation: 'Stacks always pop the most recently pushed element (Last-In, First-Out).',
    },
    {
      id: 'asq-pre-2',
      question: 'What is the time complexity of accessing A[i] in a 1D array?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correctIndex: 0,
      explanation: 'Contiguous layout allows direct address calculation B + i × w in O(1).',
    },
    {
      id: 'asq-pre-3',
      question: 'In C, 2D arrays are stored in which layout?',
      options: ['Column-major', 'Row-major', 'Linked chunks', 'Diagonal-major'],
      correctIndex: 1,
      explanation: 'C stores consecutive columns of each row contiguously (row-major order).',
    },
  ],
  postAssessment: [
    {
      id: 'asq-post-1',
      question: 'How many valid stack output permutations can be generated from pushing 1, 2, 3 in order?',
      options: ['4', '5', '6', '9'],
      correctIndex: 1,
      explanation: 'Count equals the 3rd Catalan number C₃ = C(6,3)/4 = 5 (only 3-1-2 is impossible).',
    },
    {
      id: 'asq-post-2',
      question: 'For a circular queue of array size N using front and rear (keeping 1 slot empty), when is it FULL?',
      options: ['rear == N − 1', 'front == rear', '(rear + 1) % N == front', '(front + 1) % N == rear'],
      correctIndex: 2,
      explanation: 'Wrapping rear forward by 1 collides with front precisely when the queue is full.',
    },
    {
      id: 'asq-post-3',
      question: 'What is the result of evaluating the postfix expression 5 3 2 * +?',
      options: ['11', '16', '30', '13'],
      correctIndex: 0,
      explanation: '3 * 2 = 6; then 5 + 6 = 11.',
    },
    {
      id: 'asq-post-4',
      question: 'What is the minimum number of stacks needed to implement a FIFO queue?',
      options: ['1', '2', '3', '4'],
      correctIndex: 1,
      explanation: 'Two stacks (input stack and output stack) reverse LIFO twice to yield FIFO behavior with amortized O(1) operations.',
    },
  ],
};
