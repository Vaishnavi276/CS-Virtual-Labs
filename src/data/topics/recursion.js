export const recursionLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'recursion',
  meta: {
    level: 'Core',
    estimatedTime: '35 min',
    prerequisites: ['Programming in C'],
  },
  introduction: {
    paragraphs: [
      'Recursion solves a problem by reducing it to smaller instances of the same problem until hitting a base case. Every recursive call pushes a new activation record (stack frame) onto the runtime call stack.',
      'GATE CS loves tracing recursive C functions—especially those mixing print statements before and after recursive calls, double recursion, and local static variables.',
    ],
    highlights: [
      { label: 'Core Parts', value: 'Base Case + Recursive Step' },
      { label: 'Space Cost', value: 'O(max recursion depth)' },
      { label: 'Optimization', value: 'Tail Recursion → Loop' },
    ],
  },
  objectives: [
    'Trace activation records through both winding (descent) and unwinding (return) phases.',
    'Predict outputs of functions with static variables or pre-/post-call print statements.',
    'Distinguish linear, tail, tree, and indirect recursion.',
    'Determine exact time and call-stack space complexity using recurrence trees.',
  ],
  theory: [
    {
      id: 'activation-records',
      heading: '1. Call Stack & Types of Recursion',
      bullets: [
        'Each activation record stores local non-static variables, parameters, and the return address.',
        'Statements BEFORE the recursive call execute during winding (top-down); statements AFTER execute during unwinding (bottom-up).',
        'Tail recursion: the recursive call is the very last operation in the function; compilers can optimize it into O(1) stack space (loop).',
        'Tree recursion (e.g., naive Fibonacci fib(n-1) + fib(n-2)) takes O(2ⁿ) time yet only O(n) stack space at any instant.',
      ],
    },
    {
      id: 'static-recursion',
      heading: '2. Static Variables in Recursive Calls',
      paragraphs: [
        'A static local variable is shared by ALL activation records in the call stack. If it is incremented during winding and read during unwinding, every returning frame sees the FINAL accumulated value—not its value when that frame was created!',
      ],
    },
  ],
  definitions: [
    { term: 'Base Case', definition: 'A terminating condition that returns directly without issuing further recursive calls.' },
    { term: 'Activation Record (Stack Frame)', definition: 'Memory block pushed onto the call stack per function invocation holding parameters, locals, and return address.' },
    { term: 'Tail Recursion', definition: 'Recursion where the recursive call is the final action before returning, allowing tail-call elimination.' },
    { term: 'Stack Overflow', definition: 'Runtime error occurring when recursion depth exhausts the fixed call-stack memory (often due to missing base case).' },
  ],
  keyConcepts: [
    'Space complexity of recursion depends on maximum stack depth, NOT total number of calls.',
    'Any recursive algorithm can be converted to an iterative one using an explicit stack.',
    'Missing or unreachable base cases cause infinite recursion and stack overflow.',
  ],
  diagrams: [
    {
      id: 'recursion-stack-diagram',
      title: 'Call Stack Activation Records for fact(4)',
      caption:
        'Frames stack upward until reaching base case fact(1) = 1, then unwind downward multiplying results back to 24.',
      takeaway:
        'Peak stack depth equals 4 frames — O(n) auxiliary space.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Tracing a Static Variable in Recursion',
      problem: 'Evaluate f(3) where: int f(int n) { static int k = 0; if (n <= 0) return 0; k++; return f(n - 1) + k; }',
      steps: [
        'Winding phase: f(3) sets k=1, calls f(2); f(2) sets k=2, calls f(1); f(1) sets k=3, calls f(0).',
        'Base case: f(0) returns 0. At this instant, shared static k = 3.',
        'Unwinding phase: f(1) returns 0 + 3 = 3; f(2) returns 3 + 3 = 6; f(3) returns 6 + 3 = 9.',
      ],
      answer: '9 (every returning frame adds the final shared k = 3).',
    },
    {
      title: 'Example 2: Pre-Order vs Post-Order Print',
      problem: 'What does g(3) print for: void g(int n) { if (n == 0) return; g(n - 1); printf("%d ", n); }',
      steps: [
        'g(3) calls g(2) → g(1) → g(0) (returns without printing).',
        'Unwinding prints 1, then 2, then 3.',
      ],
      answer: '1 2 3',
    },
  ],
  preAssessment: [
    {
      id: 'rec-pre-1',
      question: 'Which data structure manages function calls during recursion?',
      options: ['Queue', 'Stack', 'Heap', 'Hash table'],
      correctIndex: 1,
      explanation: 'The runtime call stack operates LIFO, returning to the most recently suspended caller.',
    },
    {
      id: 'rec-pre-2',
      question: 'What happens if a recursive function lacks a reachable base case?',
      options: ['Returns 0', 'Compiles with no error, runs in O(1)', 'Stack overflow error', 'Automatically becomes iterative'],
      correctIndex: 2,
      explanation: 'Activation records accumulate indefinitely until call-stack memory is exhausted.',
    },
    {
      id: 'rec-pre-3',
      question: 'What is the auxiliary stack space of recursive factorial(n)?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correctIndex: 2,
      explanation: 'n nested stack frames remain active simultaneously before the base case returns.',
    },
  ],
  postAssessment: [
    {
      id: 'rec-post-1',
      question: 'For int f(int n) { static int k = 0; if (n <= 0) return 0; k++; return f(n-1) + k; }, what does f(4) return?',
      options: ['4', '10', '16', '20'],
      correctIndex: 2,
      explanation: 'k reaches 4 before unwinding, so each of the 4 returning frames adds 4: 4 + 4 + 4 + 4 = 16.',
    },
    {
      id: 'rec-post-2',
      question: 'What is the space complexity (call stack) of naive recursive Fibonacci fib(n) = fib(n−1) + fib(n−2)?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(2ⁿ)'],
      correctIndex: 2,
      explanation: 'Although time is exponential, the deepest active call chain has length at most n.',
    },
    {
      id: 'rec-post-3',
      question: 'A recursive function is called tail-recursive when:',
      options: [
        'It has two recursive calls',
        'Its recursive call is the very last operation before returning',
        'It uses a static variable',
        'Its base case returns 1',
      ],
      correctIndex: 1,
      explanation: 'No pending computation remains after the recursive return, so compilers can reuse the current stack frame.',
    },
    {
      id: 'rec-post-4',
      question: 'How many total calls to fib() occur when evaluating fib(4) with base cases fib(0) = 0, fib(1) = 1?',
      options: ['5', '7', '9', '15'],
      correctIndex: 2,
      explanation: 'f(4)→f(3)+f(2); f(3)→f(2)+f(1); each f(2)→f(1)+f(0). Counting all nodes: 1+1+1+1+1+1+1+1+1 = 9 calls.',
    },
  ],
};
