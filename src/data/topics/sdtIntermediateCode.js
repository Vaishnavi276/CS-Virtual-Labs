export const sdtIntermediateCodeLesson = {
  subjectId: 'compiler-design',
  topicId: 'sdt-intermediate-code',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Syntax Analysis'],
  },
  introduction: {
    paragraphs: [
      'Syntax-Directed Translation (SDT) attaches semantic rules and actions directly to grammar productions to perform type checking, expression evaluation, and Intermediate Code Generation (ICG).',
      'Three-Address Code (TAC)—encoded as quadruples, triples, or indirect triples—decouples front-end language rules from back-end machine details, enabling portable optimizations.',
    ],
    highlights: [
      { label: 'Attributes', value: 'Synthesized vs Inherited' },
      { label: 'TAC Forms', value: 'Quadruples, Triples, Indirect' },
      { label: 'Includes Lab', value: 'Three-Address Code Generator' },
    ],
  },
  objectives: [
    'Distinguish synthesized from inherited attributes and S-attributed from L-attributed SDDs.',
    'Generate Three-Address Code (TAC) for arithmetic and control expressions.',
    'Compare quadruples, triples, and indirect triples for code-motion ease.',
    'Explain structural vs name type equivalence and implicit type coercion.',
  ],
  theory: [
    {
      id: 'sdd-attributes',
      heading: '1. S-Attributed vs L-Attributed Definitions',
      table: {
        caption: 'Attribute evaluation rules in Syntax-Directed Definitions',
        headers: ['Type', 'Allowed Attributes', 'Compatible Parsing'],
        rows: [
          ['S-Attributed', 'Synthesized ONLY (children → parent)', 'Bottom-up (LR) on the fly'],
          ['L-Attributed', 'Synthesized + restricted inherited (from parent or LEFT siblings only)', 'Top-down (LL) & DFS left-to-right'],
        ],
      },
      bullets: [
        'Every S-attributed definition is automatically L-attributed (S-attributed ⊂ L-attributed).',
        'Static Single Assignment (SSA) ensures every variable is assigned exactly once, simplifying dataflow analysis.',
      ],
    },
    {
      id: 'tac-forms',
      heading: '2. Quadruples, Triples & Indirect Triples',
      table: {
        caption: 'Three-address code storage representations',
        headers: ['Representation', 'Fields', 'Reorder Cost (Optimization)'],
        rows: [
          ['Quadruple', '(op, arg1, arg2, result)', 'Easy (explicit temp names)'],
          ['Triple', '(op, arg1, arg2) — refs by index', 'Hard (must update index refs)'],
          ['Indirect Triple', 'Pointer array → Triples table', 'Easy (reorder pointers only)'],
        ],
      },
    },
  ],
  definitions: [
    { term: 'Synthesized Attribute', definition: 'Computed at a parse-tree node solely from attributes of its children and the node itself.' },
    { term: 'Inherited Attribute', definition: 'Computed at a node from attributes of its parent and/or siblings (e.g., passing variable type down a declaration list).' },
    { term: 'Three-Address Code (TAC)', definition: 'Linear IR where each instruction has at most one operator on the RHS (x = y op z).' },
    { term: 'Type Coercion', definition: 'Automatic implicit conversion performed by the compiler (e.g., widening int → float in a mixed expression).' },
  ],
  keyConcepts: [
    'Bottom-up LR parsers evaluate S-attributed SDDs smoothly using a parallel value stack.',
    'An expression with k operators produces k TAC instructions (without optimization).',
    'Structural type equivalence compares underlying type shapes; name equivalence checks declared type names.',
  ],
  diagrams: [
    {
      id: 'tac-representations-diagram',
      title: 'Quadruple vs Triple Encoding for a = b * -c + b * -c',
      caption:
        'Quadruples store explicit temporary names (t1, t2) while Triples reference earlier instructions directly by row index (0), (1).',
      takeaway:
        'Indirect triples combine triple memory savings with easy instruction reordering during optimization.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Generating TAC for a + b * c',
      problem: 'Translate x = a + b * c into Three-Address Code and Quadruples.',
      steps: [
        'Respect precedence (* before +):',
        't1 = b * c   →  (*, b, c, t1)',
        't2 = a + t1  →  (+, a, t1, t2)',
        'x = t2       →  (=, t2, —, x)',
      ],
      answer: '3 TAC instructions (2 arithmetic temps + 1 assignment).',
    },
    {
      title: 'Example 2: Checking L-Attributed Validity',
      problem: 'In A → BCD, is rule B.inh = D.syn valid in an L-attributed SDD?',
      steps: [
        'L-attributed allows B.inh to depend ONLY on A.inh or siblings to the LEFT of B.',
        'D lies to the RIGHT of B, creating a backward dependency.',
      ],
      answer: 'No — it violates L-attributed ordering.',
    },
    {
      title: 'Example 3: Reordering Triples vs Indirect Triples',
      problem: 'Why do optimizers prefer quadruples or indirect triples over raw triples?',
      steps: [
        'In raw triples, moving instruction (2) to slot (0) breaks every later instruction that referenced index (2).',
        'Quadruples use stable temp names; indirect triples only swap entries in a pointer list.',
      ],
      answer: 'Quadruples and indirect triples avoid rewriting cross-instruction indices.',
    },
  ],
  simulationId: 'three-address-code',
  preAssessment: [
    {
      id: 'sdt-pre-1',
      question: 'A synthesized attribute at a parse-tree node is computed from:',
      options: ['Only its parent', 'Its children (and itself)', 'Only right siblings', 'Global register map'],
      correctIndex: 1,
      explanation: 'Synthesized attributes flow strictly upward from children to parent.',
    },
    {
      id: 'sdt-pre-2',
      question: 'At most how many addresses/operands appear on the right-hand side of a standard Three-Address Code instruction?',
      options: ['1', '2', '3', '4'],
      correctIndex: 1,
      explanation: 'TAC uses forms like x = y op z (2 RHS operands + 1 LHS destination = 3 addresses).',
    },
    {
      id: 'sdt-pre-3',
      question: 'Every S-attributed definition is automatically:',
      options: ['Ambiguous', 'L-attributed', 'Non-deterministic', 'Left-recursive'],
      correctIndex: 1,
      explanation: 'S-attributed restricts attributes to synthesized only—a strict subset of L-attributed.',
    },
  ],
  postAssessment: [
    {
      id: 'sdt-post-1',
      question: 'In a quadruple representation of TAC, what are the four fields?',
      options: [
        '(op, arg1, arg2, result)',
        '(state, input, stack, next)',
        '(tag, index, offset, valid)',
        '(addr, label, jump, flag)',
      ],
      correctIndex: 0,
      explanation: 'Quadruples explicitly store operator, two source operands, and result temp name.',
    },
    {
      id: 'sdt-post-2',
      question: 'Which TAC representation avoids explicit temporary names AND keeps code reordering inexpensive?',
      options: ['Raw quadruples', 'Raw triples', 'Indirect triples', 'Postfix stack'],
      correctIndex: 2,
      explanation: 'Indirect triples store an extra pointer array that can be reordered without renaming rows.',
    },
    {
      id: 'sdt-post-3',
      question: 'Which parsing strategy evaluates S-attributed SDDs seamlessly on the fly?',
      options: ['Bottom-up (LR) parsing', 'Lexical scanning only', 'Random-walk parsing', 'Two-pass macro expansion'],
      correctIndex: 0,
      explanation: 'LR parsers reduce children before parents, matching upward synthesized attribute flow.',
    },
    {
      id: 'sdt-post-4',
      question: 'In SSA (Static Single Assignment) form, how many times may each variable name be assigned in the IR?',
      options: ['Zero', 'Exactly once', 'At most twice', 'Unlimited'],
      correctIndex: 1,
      explanation: 'SSA versions every assignment (x1, x2, …) to make def-use chains explicit.',
    },
  ],
};
