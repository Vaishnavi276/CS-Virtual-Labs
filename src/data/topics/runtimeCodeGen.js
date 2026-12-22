export const runtimeCodeGenLesson = {
  subjectId: 'compiler-design',
  topicId: 'runtime-code-generation',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Code Optimization', 'Machine Instructions and Addressing Modes'],
  },
  introduction: {
    paragraphs: [
      'A compiler’s Runtime Environment manages memory segments (Code, Static/BSS, Stack, Heap) and organizes function calls via Activation Records. The Code Generator then maps optimized IR onto real registers and target machine instructions.',
      'Register allocation—often modeled as graph coloring of an interference graph—has the single largest performance impact on generated machine code.',
    ],
    highlights: [
      { label: 'Storage', value: 'Code · Static · Stack · Heap' },
      { label: 'Activation', value: 'Params, Ret Addr, Links, Locals' },
      { label: 'Includes Lab', value: 'Graph-Coloring Register Allocator' },
    ],
  },
  objectives: [
    'Diagram the layout of an activation record including control (dynamic) and access (static) links.',
    'Compare static, stack, and heap allocation strategies.',
    'Trace parameter passing effects under call-by-value, call-by-reference, call-by-value-result, and call-by-name.',
    'Perform register allocation using liveness analysis and interference-graph coloring (with spilling).',
  ],
  theory: [
    {
      id: 'activation-records',
      heading: '1. Runtime Storage & Parameter Passing',
      table: {
        caption: 'Parameter passing mechanisms tested in GATE CS',
        headers: ['Mechanism', 'What Is Passed?', 'Caller Variable Mutated?'],
        rows: [
          ['Call by Value', 'Copy of argument value', 'No'],
          ['Call by Reference', 'Address / alias of argument', 'Yes, immediately'],
          ['Call by Value-Result', 'Copy in; final value copied back on return', 'Yes, upon return (differs on aliases)'],
          ['Call by Name', 'Unevaluated expression thunk (textual sub)', 'If l-value evaluated'],
        ],
      },
      bullets: [
        'Activation Record (Stack Frame) holds: return value, actual parameters, control link (caller’s frame pointer), access link (lexical enclosing frame for nested functions), saved registers, locals, and temporaries.',
        'Control (dynamic) link enables returning to the dynamic caller; Access (static) link locates non-local variables under lexical scoping.',
        'Graph coloring register allocation: nodes = variables, edges = simultaneously live (interfering) pairs, colors = physical registers k. If uncolorable with k colors, spill a variable to RAM.',
      ],
    },
  ],
  definitions: [
    { term: 'Activation Record', definition: 'Per-call stack frame allocated when a function is entered and popped when it returns.' },
    { term: 'Access (Static) Link', definition: 'Pointer to the activation record of the lexically enclosing procedure, supporting static scoping of nested functions.' },
    { term: 'Interference Graph', definition: 'Undirected graph linking variables that are simultaneously live and therefore cannot share the same CPU register.' },
    { term: 'Register Spilling', definition: 'Storing a variable in stack RAM because more variables are simultaneously live than physical registers exist.' },
  ],
  keyConcepts: [
    'Languages allowing recursion CANNOT rely purely on static allocation—they require stack-allocated activation records.',
    'With k registers, if the interference graph has chromatic number χ(G) > k, at least one variable must be spilled.',
    'Sethi-Ullman numbering minimizes register count required to evaluate an expression tree without spilling.',
  ],
  diagrams: [
    {
      id: 'activation-record-diagram',
      title: 'Typical Activation Record (Stack Frame) Layout',
      caption:
        'Each recursive or nested invocation pushes its own frame containing parameters, return address, dynamic/static links, saved registers, and locals.',
      takeaway:
        'The dynamic link restores the caller’s frame pointer on return; the static link resolves non-local lexical variables.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Minimum Registers via Interference Graph',
      problem: 'Variables {a, b, c, d} interfere on edges (a,b), (b,c), (a,c), (c,d). Find minimum registers needed.',
      steps: [
        'Observe {a, b, c} forms a triangle (K₃) requiring 3 distinct registers.',
        'Color: a→R1, b→R2, c→R3.',
        'Node d only conflicts with c (R3), so reuse R1 for d!',
      ],
      answer: '3 registers (chromatic number χ = 3).',
    },
    {
      title: 'Example 2: Call-by-Reference vs Call-by-Value-Result',
      problem: 'x = 5; f(x, x) where void f(int a, int b) { a = a + 2; b = b + 3; }. Compare final x.',
      steps: [
        'Call-by-Reference (aliased!): both a and b point to x → x becomes 5+2=7, then 7+3=10.',
        'Call-by-Value-Result: local a=5→7, local b=5→8; copied back to x right-to-left or left-to-right → final x is 8 (or 7), NOT 10!',
      ],
      answer: 'Reference: x = 10; Value-Result: x = 8 (or 7 depending on copy-back order).',
    },
    {
      title: 'Example 3: Sethi-Ullman Registers for (a + b) * (c + d)',
      problem: 'Find minimum registers to evaluate (a + b) * (c + d) assuming leaves load into registers.',
      steps: [
        'Leaves get label 1 (1 reg each). Left subtree (a+b) has equal labels (1,1) → needs 2 regs.',
        'Right subtree (c+d) likewise needs 2 regs.',
        'Root (*) has equal child labels (2, 2) → needs max + 1 = 3 regs.',
      ],
      answer: 'Minimum 3 registers (compute left, hold 1 reg, compute right using 2 regs).',
    },
  ],
  simulationId: 'register-allocation',
  preAssessment: [
    {
      id: 'rcg-pre-1',
      question: 'Which memory segment stores dynamically allocated objects created via malloc()/new?',
      options: ['Code segment', 'Static segment', 'Stack', 'Heap'],
      correctIndex: 3,
      explanation: 'Heap manages arbitrary-lifetime dynamic allocations.',
    },
    {
      id: 'rcg-pre-2',
      question: 'Why is static memory allocation alone insufficient for recursive functions?',
      options: [
        'Static memory is read-only',
        'Each active recursive call needs its own separate copy of local variables',
        'Registers cannot access static RAM',
        'Recursion uses no parameters',
      ],
      correctIndex: 1,
      explanation: 'Stack-allocated activation records isolate each concurrent invocation’s locals.',
    },
    {
      id: 'rcg-pre-3',
      question: 'In graph-coloring register allocation, what do the COLORS represent?',
      options: ['Basic blocks', 'Physical CPU registers', 'Tokens', 'Operators'],
      correctIndex: 1,
      explanation: 'Two connected (simultaneously live) variables must receive different physical registers.',
    },
  ],
  postAssessment: [
    {
      id: 'rcg-post-1',
      question: 'Which activation record pointer locates non-local variables in nested lexically scoped functions?',
      options: ['Control (dynamic) link', 'Access (static) link', 'Stack pointer', 'Instruction register'],
      correctIndex: 1,
      explanation: 'The static/access link points to the lexically enclosing procedure’s frame.',
    },
    {
      id: 'rcg-post-2',
      question: 'If an interference graph contains a clique of 4 simultaneously live variables and only 3 registers exist, the compiler must:',
      options: ['Abort compilation', 'Spill at least one variable to memory', 'Merge two variables', 'Disable the ALU'],
      correctIndex: 1,
      explanation: 'A K₄ clique requires 4 colors; with 3 registers, spilling moves at least one variable onto the stack.',
    },
    {
      id: 'rcg-post-3',
      question: 'Which parameter passing mechanism behaves identically to Call-by-Reference EXCEPT when arguments are aliased?',
      options: ['Call by Value', 'Call by Value-Result', 'Call by Constant', 'Macro Expansion'],
      correctIndex: 1,
      explanation: 'Value-Result copies locals back only on return, producing different results when two parameters alias the same variable.',
    },
    {
      id: 'rcg-post-4',
      question: 'The minimum number of registers needed to color an interference graph G equals its:',
      options: ['Number of vertices', 'Number of edges', 'Chromatic number χ(G)', 'Diameter'],
      correctIndex: 2,
      explanation: 'Assigning distinct registers to adjacent live variables is identical to proper vertex coloring.',
    },
  ],
};
