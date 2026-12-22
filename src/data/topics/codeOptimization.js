export const codeOptimizationLesson = {
  subjectId: 'compiler-design',
  topicId: 'code-optimization',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Syntax-Directed Translation and Intermediate Code Generation'],
  },
  introduction: {
    paragraphs: [
      'Code optimization transforms intermediate or target code to run faster, consume less power, or occupy less memory—while strictly preserving observable program semantics.',
      'Basic blocks and Control Flow Graphs (CFGs) decompose code into straight-line units. Local optimizations operate inside a single basic block (via DAGs), while global and loop optimizations span the whole CFG.',
    ],
    highlights: [
      { label: 'Structure', value: 'Leaders → Basic Blocks → CFG' },
      { label: 'Local Tool', value: 'DAG for CSE & Folding' },
      { label: 'Includes Lab', value: 'Basic Block & DAG Optimizer' },
    ],
  },
  objectives: [
    'Identify leaders and partition Three-Address Code into Basic Blocks and CFGs.',
    'Construct a DAG for a basic block to eliminate common subexpressions and dead assignments.',
    'Apply constant folding, constant propagation, algebraic simplification, and dead code elimination.',
    'Recognize loop-invariant code motion, strength reduction, and peephole optimizations.',
  ],
  theory: [
    {
      id: 'leaders-optimizations',
      heading: '1. Basic Block Leaders & Core Optimizations',
      bullets: [
        'Three Leader rules: (1) The first instruction is a leader; (2) Any target of a conditional or unconditional jump is a leader; (3) Any instruction immediately following a jump is a leader.',
        'Each basic block runs from one leader up to (but not including) the next leader—single entry, single exit.',
      ],
      table: {
        caption: 'Key compiler optimization transformations',
        headers: ['Optimization', 'Example Before → After', 'Scope'],
        rows: [
          ['Constant Folding', 't1 = 3 * 4  →  t1 = 12', 'Local (compile-time eval)'],
          ['Constant Propagation', 'x = 5; y = x + 2  →  y = 7', 'Local / Global'],
          ['Common Subexpr. Elim.', 't1=a+b; t2=a+b  →  t1=a+b; t2=t1', 'Local (DAG) / Global'],
          ['Dead Code Elimination', 'Remove unused assignment x = 10', 'Local / Global (liveness)'],
          ['Strength Reduction', 'x * 8  →  x << 3  (or mul → add in loop)', 'Loop / Peephole'],
          ['Code Motion', 'Hoist loop-invariant expr outside loop', 'Loop'],
        ],
      },
    },
    {
      id: 'data-flow-analysis',
      heading: '2. Global Data-Flow Analysis (GATE CS Core)',
      bullets: [
        'Data-flow analysis solves iterative set equations over the Control Flow Graph (CFG) until a fixed point is reached, enabling safe global optimizations across basic blocks.',
        'Reaching Definitions (Forward, Union ∪): OUT[B] = gen[B] ∪ (IN[B] − kill[B]); IN[B] = ⋃_{p ∈ pred(B)} OUT[p]. Used for constant propagation and detecting uninitialized variables.',
        'Live Variable Analysis (Backward, Union ∪): IN[B] = use[B] ∪ (OUT[B] − def[B]); OUT[B] = ⋃_{s ∈ succ(B)} IN[s]. Used for dead code elimination and register allocation.',
        'Available Expressions (Forward, Intersection ∩): OUT[B] = e_gen[B] ∪ (IN[B] − e_kill[B]); IN[B] = ⋂_{p ∈ pred(B)} OUT[p]. Used for global common subexpression elimination (CSE).',
        'Constant Propagation tracks variable-to-constant bindings across paths using meet semantics (if two incoming paths disagree on x’s value, x becomes NAC — Not A Constant).',
      ],
    },
  ],
  definitions: [
    { term: 'Basic Block', definition: 'Maximal sequence of consecutive instructions with control entering only at the start and leaving only at the end.' },
    { term: 'Control Flow Graph (CFG)', definition: 'Directed graph whose nodes are basic blocks and edges represent possible control transfers.' },
    { term: 'DAG (Directed Acyclic Graph)', definition: 'Graph inside a basic block sharing nodes for identical expressions to expose CSE and dead code.' },
    { term: 'Peephole Optimization', definition: 'Final target-code pass inspecting a tiny sliding window of instructions to drop redundant loads/jumps or simplify idioms.' },
  ],
  keyConcepts: [
    'Two occurrences of (a + b) are NOT a common subexpression if either a or b is reassigned in between.',
    'DAG node sharing automatically merges identical subexpressions within a basic block.',
    'Strength reduction replaces expensive operations (multiplication/exponentiation) with cheaper equivalents (addition/shifts).',
  ],
  diagrams: [
    {
      id: 'basic-block-cfg-diagram',
      title: 'Basic Blocks & Control Flow Graph (If-Else + Loop)',
      caption:
        'Leaders split sequential TAC into four straight-line blocks (B1–B4) connected by directed jump and fall-through edges.',
      takeaway:
        'Optimizations inside a block are safe whenever variables stay live-equivalent at the block exit.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Identifying Leaders and Basic Blocks',
      problem: 'Given: (1) i=1 (2) t1=2*i (3) if i<10 goto (2) (4) x=t1 (5) return x. Find leaders.',
      steps: [
        'Rule 1: Line (1) is first instruction → leader.',
        'Rule 2: Jump target line (2) → leader.',
        'Rule 3: Immediately after jump, line (4) → leader.',
      ],
      answer: 'Leaders: {1, 2, 4} → 3 basic blocks: B1=[1], B2=[2–3], B3=[4–5].',
    },
    {
      title: 'Example 2: Constant Folding vs Constant Propagation',
      problem: 'Simplify: a = 4; b = a * 5; c = b + 2.',
      steps: [
        'Propagate a=4 into b: b = 4 * 5.',
        'Fold constant 4 * 5 = 20 → b = 20.',
        'Propagate b=20 and fold: c = 22.',
      ],
      answer: 'a = 4; b = 20; c = 22 (zero runtime arithmetic!).',
    },
    {
      title: 'Example 3: Strength Reduction in a Loop',
      problem: 'Optimize for (i = 0; i < n; i++) print(4 * i);',
      steps: [
        'Introduce induction variable t initialized to 0 before the loop.',
        'Inside loop replace 4 * i with t, and increment t = t + 4 each iteration.',
      ],
      answer: 'Replaces integer multiplication with cheaper addition every iteration.',
    },
  ],
  simulationId: 'dag-optimization',
  preAssessment: [
    {
      id: 'co-pre-1',
      question: 'Which statement MUST be a leader when partitioning code into basic blocks?',
      options: ['Every assignment', 'The first instruction of the program', 'Every arithmetic op', 'Only return statements'],
      correctIndex: 1,
      explanation: 'Rule 1 marks the first instruction as a leader; jump targets and post-jump lines are the other two rules.',
    },
    {
      id: 'co-pre-2',
      question: 'Replacing x = 4 * 8 with x = 32 at compile time is called:',
      options: ['Loop unrolling', 'Constant folding', 'Strength reduction', 'Inlining'],
      correctIndex: 1,
      explanation: 'Evaluating constant expressions during compilation is constant folding.',
    },
    {
      id: 'co-pre-3',
      question: 'Replacing x * 8 with x << 3 is an example of:',
      options: ['Dead code elimination', 'Strength reduction', 'Common subexpression elimination', 'Register spilling'],
      correctIndex: 1,
      explanation: 'Replacing an expensive multiply with a cheaper bit shift is strength reduction.',
    },
  ],
  postAssessment: [
    {
      id: 'co-post-1',
      question: 'Which data structure exposes common subexpressions inside a single basic block?',
      options: ['Control Flow Graph', 'Directed Acyclic Graph (DAG)', 'Stack', 'Hash set only'],
      correctIndex: 1,
      explanation: 'A basic-block DAG reuses an existing node whenever an identical (op, left, right) is requested.',
    },
    {
      id: 'co-post-2',
      question: 'In a program with 1 conditional jump jumping backward to line 3 (total 10 lines), at most how many leaders exist?',
      options: ['1', '2', '3', '4'],
      correctIndex: 2,
      explanation: 'Line 1 (entry), line 3 (target), and the line right after the jump (at most 3 leaders).',
    },
    {
      id: 'co-post-3',
      question: 'Moving a computation whose operands do not change across iterations out of a loop is called:',
      options: ['Loop fusion', 'Loop-invariant code motion', 'Peephole elimination', 'Constant folding'],
      correctIndex: 1,
      explanation: 'Hoisting invariant expressions computes them once instead of on every iteration.',
    },
    {
      id: 'co-post-4',
      question: 'Which optimization removes an assignment whose value is NEVER read on any subsequent path?',
      options: ['Dead code elimination', 'Copy propagation', 'Strength reduction', 'Loop unrolling'],
      correctIndex: 0,
      explanation: 'Liveness analysis proves the assigned variable is dead, so the statement is safely deleted.',
    },
  ],
};
