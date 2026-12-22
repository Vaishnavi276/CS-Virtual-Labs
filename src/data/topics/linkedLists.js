export const linkedListsLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'linked-lists',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Programming in C', 'Arrays, Stacks and Queues'],
  },
  introduction: {
    paragraphs: [
      'Linked lists store elements in dynamically allocated nodes connected via pointers rather than contiguous memory. They excel at O(1) insertion and deletion when a node pointer is already known, at the cost of O(n) sequential search and extra pointer memory.',
    ],
    highlights: [
      { label: 'Head Insert', value: 'O(1) Pointer Update' },
      { label: 'Random Access', value: 'O(n) Traversal' },
      { label: 'Includes Lab', value: 'Interactive Linked List Lab' },
    ],
  },
  objectives: [
    'Compare singly, doubly, and circular linked list structures and pointer overheads.',
    'Perform safe pointer updates for head/tail/middle insertion and deletion.',
    'Reverse a singly linked list iteratively in O(n) time and O(1) space.',
    'Apply Floyd’s slow/fast two-pointer algorithm to detect cycles and find the middle node.',
  ],
  theory: [
    {
      id: 'variants',
      heading: '1. Singly, Doubly & Circular Linked Lists',
      table: {
        caption: 'Worst-case time complexities across linked list variants',
        headers: ['Operation', 'Singly (head only)', 'Singly (head+tail)', 'Doubly (head+tail)'],
        rows: [
          ['Insert at front', 'O(1)', 'O(1)', 'O(1)'],
          ['Insert at end', 'O(n)', 'O(1)', 'O(1)'],
          ['Delete at front', 'O(1)', 'O(1)', 'O(1)'],
          ['Delete at end', 'O(n)', 'O(n)', 'O(1)'],
          ['Search value', 'O(n)', 'O(n)', 'O(n)'],
        ],
      },
      bullets: [
        'Deleting the last node of a singly linked list takes O(n) even with a tail pointer because you cannot access tail’s predecessor in O(1).',
        'A circular singly linked list with ONLY a tail pointer supports BOTH insert-at-front and insert-at-end in O(1) (head is tail->next)!',
        'Floyd’s cycle detection moves slow by 1 step and fast by 2 steps; if a cycle exists, they are guaranteed to meet in O(n) time and O(1) space.',
      ],
    },
  ],
  definitions: [
    { term: 'Node', definition: 'A dynamically allocated struct storing data alongside one (next) or two (prev, next) link pointers.' },
    { term: 'Sentinel / Dummy Node', definition: 'A placeholder head/tail node that simplifies edge-case pointer logic for empty lists.' },
    { term: 'XOR Linked List', definition: 'A memory-efficient doubly linked list storing prev ⊕ next in a single pointer field.' },
    { term: 'Floyd’s Tortoise & Hare', definition: 'Two-pointer technique moving at speeds 1 and 2 to detect cycles or locate the list midpoint.' },
  ],
  keyConcepts: [
    'Deleting a given middle node p in O(1) without head access: copy p->next->data into p, then bypass and free p->next.',
    'Always link the new node’s next pointer BEFORE redirecting head/prev->next to avoid losing the rest of the list.',
    'In-place reversal uses three pointers: prev, curr, next — O(n) time, O(1) space.',
  ],
  diagrams: [
    {
      id: 'linked-list-diagram',
      title: 'Singly Linked List Pointer Structure',
      caption:
        'Each node stores its payload and a pointer to the next node; head points to the first node and the final node terminates at NULL.',
      takeaway:
        'Inserting at the head only allocates one node, sets newNode->next = head, and updates head = newNode — O(1).',
    },
  ],
  examples: [
    {
      title: 'Example 1: In-Place Singly Linked List Reversal',
      problem: 'Trace reversing 10 → 20 → 30 → NULL using prev, curr, next.',
      steps: [
        'Initialize prev = NULL, curr = 10.',
        'Step 1: next = 20; 10->next = NULL; prev = 10; curr = 20.',
        'Step 2: next = 30; 20->next = 10; prev = 20; curr = 30.',
        'Step 3: next = NULL; 30->next = 20; prev = 30; curr = NULL.',
        'Update head = prev (30).',
      ],
      answer: '30 → 20 → 10 → NULL (O(n) time, O(1) extra space).',
    },
  ],
  simulationId: 'linked-list',
  preAssessment: [
    {
      id: 'll-pre-1',
      question: 'What is the time complexity to access the k-th element in a singly linked list?',
      options: ['O(1)', 'O(log n)', 'O(k)', 'O(k²)'],
      correctIndex: 2,
      explanation: 'You must follow k next pointers sequentially from the head.',
    },
    {
      id: 'll-pre-2',
      question: 'What does the next pointer of the last node in a non-circular singly linked list store?',
      options: ['head', '0x1', 'NULL', 'Its own address'],
      correctIndex: 2,
      explanation: 'NULL marks the end of a non-circular linked list.',
    },
    {
      id: 'll-pre-3',
      question: 'Which advantage does a linked list have over a fixed-size array?',
      options: ['Faster binary search', 'Better cache locality', 'O(1) insertion at head without shifting', 'Lower per-element memory'],
      correctIndex: 2,
      explanation: 'Inserting at head only updates two pointers—no element shifting required.',
    },
  ],
  postAssessment: [
    {
      id: 'll-post-1',
      question: 'In a singly linked list maintaining BOTH head and tail pointers, which operation still takes O(n) in the worst case?',
      options: ['Insert at front', 'Insert at end', 'Delete at front', 'Delete at end'],
      correctIndex: 3,
      explanation: 'To update tail to its predecessor, you must traverse from head to the second-to-last node.',
    },
    {
      id: 'll-post-2',
      question: 'Which pointer gives BOTH O(1) insert-at-front and O(1) insert-at-end in a circular singly linked list?',
      options: ['head only', 'tail only', 'middle pointer', 'prev pointer'],
      correctIndex: 1,
      explanation: 'With tail, tail->next is the head, so both ends are directly accessible in O(1).',
    },
    {
      id: 'll-post-3',
      question: 'What is the auxiliary space complexity of Floyd’s cycle-detection algorithm?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 0,
      explanation: 'Floyd’s algorithm uses only two pointers (slow and fast).',
    },
    {
      id: 'll-post-4',
      question: 'Which space/time complexity achieves in-place reversal of an n-node singly linked list iteratively?',
      options: ['O(n) time, O(n) space', 'O(n) time, O(1) space', 'O(log n) time, O(1) space', 'O(n²) time, O(1) space'],
      correctIndex: 1,
      explanation: 'Using prev, curr, and next reverses every link in a single pass with constant extra space.',
    },
  ],
};
