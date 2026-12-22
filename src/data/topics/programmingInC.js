export const programmingInCLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'programming-in-c',
  meta: {
    level: 'Foundational',
    estimatedTime: '45 min',
    prerequisites: ['Basic programming concepts'],
  },
  introduction: {
    paragraphs: [
      'C exposes low-level memory behavior directly—making it the standard language for GATE CS output-tracing questions. Understanding pointers, array decay, parameter passing, storage classes, and scoping rules eliminates nearly every trap encountered in exam problems.',
    ],
    highlights: [
      { label: 'Parameter Passing', value: 'Call-by-Value (pointers simulate ref)' },
      { label: 'Scoping', value: 'C uses Static (Lexical) Scoping' },
      { label: 'Memory', value: 'Stack, Heap, Data & BSS Segments' },
    ],
  },
  objectives: [
    'Trace C expressions involving operator precedence, associativity, and short-circuit evaluation.',
    'Differentiate static vs dynamic scoping and auto, static, extern, and register storage classes.',
    'Evaluate pointer arithmetic, array-to-pointer decay, and multi-level indirection safely.',
    'Distinguish struct padding layout from union shared-memory layout.',
  ],
  theory: [
    {
      id: 'storage-scoping',
      heading: '1. Storage Classes & Scoping Rules',
      table: {
        caption: 'Summary of C storage classes',
        headers: ['Class', 'Lifetime', 'Scope', 'Default Value', 'Segment'],
        rows: [
          ['auto', 'Block duration', 'Local block', 'Garbage', 'Stack'],
          ['static (local)', 'Entire program', 'Local block', '0', 'Data / BSS'],
          ['extern', 'Entire program', 'Global across files', '0', 'Data / BSS'],
          ['register', 'Block duration', 'Local block', 'Garbage', 'CPU Register (hint)'],
        ],
      },
      bullets: [
        'C strictly uses static (lexical) scoping: unresolved identifiers bind to the enclosing textual block, never the caller’s stack frame.',
        'Local static variables initialize once at program start and retain updated values across function calls.',
      ],
    },
    {
      id: 'pointers-arrays',
      heading: '2. Pointers, Arrays & Parameter Passing',
      bullets: [
        'C passes ALL arguments by value. Passing &x copies the address of x, allowing the callee to mutate *p.',
        'Pointer arithmetic scales by sizeof(*p): if p is int * at 1000 and sizeof(int) = 4, then p + 3 = 1012.',
        'Subtracting two pointers into the same array yields the element count difference: (q − p) = (addr(q) − addr(p)) / sizeof(*p).',
        'Array name a decays to &a[0] in most expressions, except under sizeof(a) and &a.',
        'For short-circuit operators: A && B skips B if A is 0; A || B skips B if A is non-zero.',
      ],
    },
  ],
  definitions: [
    { term: 'Pointer Arithmetic', definition: 'Adding integer k to pointer p advances its byte address by k × sizeof(*p).' },
    { term: 'Static Scoping', definition: 'Binding variable names to declarations based on lexical nesting structure in source code.' },
    { term: 'Dynamic Scoping', definition: 'Binding variable names to the most recent active declaration along the runtime call stack (not used by C).' },
    { term: 'Dangling Pointer', definition: 'A pointer referencing memory that has already been freed or whose stack frame has popped.' },
  ],
  keyConcepts: [
    'a[i] is defined identically to *(a + i), which equals *(i + a) and therefore i[a].',
    'A union allocates memory equal to the largest member (plus alignment); a struct allocates the sum plus padding.',
    'String literals reside in read-only memory; modifying char *s = "abc" via s[0] is undefined behavior.',
  ],
  diagrams: [],
  examples: [
    {
      title: 'Example 1: Pointer Arithmetic & Double Pointer',
      problem: 'Given int a[] = {10, 20, 30, 40}; int *p = a + 1; what does *(p + 2) + p[-1] evaluate to?',
      steps: [
        'a + 1 points to a[1] (value 20).',
        'p + 2 points to a[3], so *(p + 2) = 40.',
        'p[-1] means *(p − 1), which points to a[0] = 10.',
        'Sum: 40 + 10 = 50.',
      ],
      answer: '50',
    },
    {
      title: 'Example 2: Short-Circuit Side Effect',
      problem: 'Given int x = 0, y = 1; int z = (x && ++y) || y++; find final values of x, y, z.',
      steps: [
        'Evaluate (x && ++y): since x is 0, ++y is SKIPPED by short-circuiting. Expression yields 0.',
        'Now evaluate (0 || y++): y is 1 (post-increment returns 1, then sets y = 2).',
        'So z = 1, x = 0, y = 2.',
      ],
      answer: 'x = 0, y = 2, z = 1.',
    },
  ],
  preAssessment: [
    {
      id: 'c-pre-1',
      question: 'What is the default value of an uninitialized local static int variable in C?',
      options: ['Garbage value', '0', '−1', 'Compile error'],
      correctIndex: 1,
      explanation: 'Static and global variables are zero-initialized automatically in BSS.',
    },
    {
      id: 'c-pre-2',
      question: 'Which parameter passing mechanism does standard C natively use?',
      options: ['Call by reference', 'Call by name', 'Call by value', 'Call by value-result'],
      correctIndex: 2,
      explanation: 'C always copies arguments by value; pointers pass addresses by value to simulate reference semantics.',
    },
    {
      id: 'c-pre-3',
      question: 'If int *p = (int *)2000 and sizeof(int) = 4, what is the address p + 3?',
      options: ['2003', '2006', '2012', '2016'],
      correctIndex: 2,
      explanation: 'Pointer arithmetic scales by sizeof(int): 2000 + 3 × 4 = 2012.',
    },
  ],
  postAssessment: [
    {
      id: 'c-post-1',
      question: 'For int a[5] = {2, 4, 6, 8, 10}; what does 3[a] evaluate to?',
      options: ['Compile error', '6', '8', '10'],
      correctIndex: 2,
      explanation: 'a[3] ≡ *(a + 3) ≡ *(3 + a) ≡ 3[a] = 8.',
    },
    {
      id: 'c-post-2',
      question: 'Which scoping rule is used by C?',
      options: ['Dynamic scoping', 'Static (lexical) scoping', 'Hybrid scoping', 'Global-only scoping'],
      correctIndex: 1,
      explanation: 'C resolves variable references using lexical block nesting at compile time.',
    },
    {
      id: 'c-post-3',
      question: 'Given int x = 5; int y = 0; what is y after if (x > 2 || ++y) { }?',
      options: ['0', '1', '2', 'Undefined'],
      correctIndex: 0,
      explanation: 'Because x > 2 is true, || short-circuits and never evaluates ++y.',
    },
    {
      id: 'c-post-4',
      question: 'Memory allocated with malloc() resides in which segment?',
      options: ['Stack', 'Heap', 'Text (Code)', 'BSS'],
      correctIndex: 1,
      explanation: 'Dynamic allocations via malloc/calloc/realloc come from the heap and persist until free() is called.',
    },
  ],
};
