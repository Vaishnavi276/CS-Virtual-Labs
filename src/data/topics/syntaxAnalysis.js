export const syntaxAnalysisLesson = {
  subjectId: 'compiler-design',
  topicId: 'syntax-analysis',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Context-Free Grammars', 'Introduction to Compilers and Lexical Analysis'],
  },
  introduction: {
    paragraphs: [
      'Syntax Analysis (parsing) verifies that the token stream conforms to the programming language’s Context-Free Grammar and constructs a parse tree. Parsers fall into two families: Top-Down (LL) and Bottom-Up (LR).',
      'GATE CS tests FIRST/FOLLOW computation, left recursion elimination, LL(1) table conflicts, and comparing LR(0), SLR(1), LALR(1), and CLR(1) item counts and parsing power.',
    ],
    highlights: [
      { label: 'Top-Down', value: 'Recursive Descent & LL(1)' },
      { label: 'Bottom-Up', value: 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)' },
      { label: 'Includes Lab', value: 'FIRST/FOLLOW & LL(1) Parser' },
    ],
  },
  objectives: [
    'Eliminate immediate left recursion and left-factor common prefixes for top-down parsing.',
    'Compute exact FIRST and FOLLOW sets for any CFG.',
    'Build LL(1) predictive parsing tables and detect conflicts.',
    'Compare LR(0), SLR(1), LALR(1), and CLR(1) item sets, state counts, and shift/reduce conflicts.',
  ],
  theory: [
    {
      id: 'first-follow-ll1',
      heading: '1. FIRST, FOLLOW & LL(1) Conditions',
      bullets: [
        'FIRST(α): set of terminals that begin strings derived from α (plus ε if α ⇒* ε).',
        'FOLLOW(A): set of terminals that can appear immediately to the right of A in any sentential form (always put $ in FOLLOW(Start)).',
        'ε NEVER belongs to FOLLOW(A).',
        'Left recursion elimination: A → Aα | β becomes A → βA′,  A′ → αA′ | ε.',
        'A grammar is LL(1) iff every parsing table cell M[A, a] has AT MOST one production (no ambiguous, left-recursive, or un-factored grammar can be LL(1)).',
      ],
    },
    {
      id: 'lr-hierarchy',
      heading: '2. Bottom-Up LR Parser Hierarchy',
      table: {
        caption: 'Power, lookahead, and state-count comparison of LR parsers',
        headers: ['Parser', 'Reduce Condition', 'States', 'Relative Power'],
        rows: [
          ['LR(0)', 'Reduce on ALL terminals + $', 'Smallest (same as SLR)', 'Weakest'],
          ['SLR(1)', 'Reduce A → α only on FOLLOW(A)', 'Same as LR(0)', 'Stronger than LR(0)'],
          ['LALR(1)', 'Merge CLR states with same LR(0) core', 'Same as LR(0) / SLR', 'Practical (Yacc/Bison)'],
          ['CLR(1)', 'Exact per-item lookahead set', 'Largest (may blow up)', 'Most powerful LR(1)'],
        ],
      },
      bullets: [
        'Merging CLR(1) states into LALR(1) can NEVER introduce a new Shift-Reduce (SR) conflict—only a Reduce-Reduce (RR) conflict!',
        'Strict grammar class inclusion: LL(1) ⊂ CLR(1) and LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1).',
      ],
    },
  ],
  definitions: [
    { term: 'Handle', definition: 'A substring matching a production’s RHS whose reduction reverses one step of a rightmost derivation.' },
    { term: 'Shift-Reduce Conflict', definition: 'An LR state cannot decide between shifting the next input token or reducing a completed item.' },
    { term: 'Reduce-Reduce Conflict', definition: 'An LR state contains two completed items eligible to reduce on the same lookahead symbol.' },
  ],
  keyConcepts: [
    'Ambiguous grammars are NEVER LL(1), SLR(1), LALR(1), or CLR(1).',
    'LR(0), SLR(1), and LALR(1) always have the exact same number of states for a given grammar.',
    'Top-down LL(1) traces Leftmost Derivation; bottom-up LR traces Rightmost Derivation in reverse.',
  ],
  diagrams: [
    {
      id: 'lr-hierarchy-diagram',
      title: 'Hierarchy of Deterministic Parser Families',
      caption:
        'Containment among LL(1), LR(0), SLR(1), LALR(1), and CLR(1) grammar classes inside unambiguous CFGs.',
      takeaway:
        'CLR(1) recognizes the broadest deterministic set, while LALR(1) achieves nearly the same power with SLR-sized tables.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Computing FIRST and FOLLOW',
      problem: 'For E → TE′, E′ → +TE′ | ε, T → FT′, T′ → *FT′ | ε, F → (E) | id, find FIRST(E) and FOLLOW(E′).',
      steps: [
        'FIRST(F) = { (, id } → FIRST(T) = { (, id } → FIRST(E) = { (, id }.',
        'E is start symbol, so $ ∈ FOLLOW(E). From F → (E), ) ∈ FOLLOW(E).',
        'From E → TE′, everything in FOLLOW(E) enters FOLLOW(E′).',
      ],
      answer: 'FIRST(E) = { (, id }; FOLLOW(E′) = { ), $ }.',
    },
    {
      title: 'Example 2: Eliminating Immediate Left Recursion',
      problem: 'Eliminate left recursion from S → S + T | T.',
      steps: [
        'Match A → Aα | β with A = S, α = +T, β = T.',
        'Rewrite as S → TS′,  S′ → +TS′ | ε.',
      ],
      answer: 'S → TS′,  S′ → +TS′ | ε.',
    },
    {
      title: 'Example 3: LALR vs CLR Merging Conflict',
      problem: 'Does merging two CLR(1) states with identical LR(0) cores ever introduce a shift-reduce conflict?',
      steps: [
        'If merged state has shift on a and reduce A → α on a, then the LR(0) core already had both items.',
        'The reduce item’s lookahead a came from one of the two original CLR states, which already had the shift on a!',
        'Thus that original CLR state already had the shift-reduce conflict.',
      ],
      answer: 'No — merging creates ONLY Reduce-Reduce conflicts (never new Shift-Reduce conflicts).',
    },
  ],
  simulationId: 'll1-parser',
  preAssessment: [
    {
      id: 'sa-pre-1',
      question: 'Which derivation does a bottom-up shift-reduce (LR) parser trace in reverse?',
      options: ['Leftmost', 'Rightmost', 'Random', 'Parallel'],
      correctIndex: 1,
      explanation: 'Reducing handles bottom-up reconstructs a rightmost derivation backwards.',
    },
    {
      id: 'sa-pre-2',
      question: 'Can a left-recursive grammar be LL(1)?',
      options: ['Yes, always', 'Only with ε-rules', 'Never', 'Only for arithmetic'],
      correctIndex: 2,
      explanation: 'Left recursion puts duplicate productions in the same LL(1) table cell (infinite loop in recursive descent).',
    },
    {
      id: 'sa-pre-3',
      question: 'Which symbol is ALWAYS placed into FOLLOW(S) for the start symbol S?',
      options: ['ε', '$ (end-of-input)', '#', 'S'],
      correctIndex: 1,
      explanation: '$ denotes end of input, which follows any valid derivation from start symbol S.',
    },
  ],
  postAssessment: [
    {
      id: 'sa-post-1',
      question: 'Which type of conflict can be newly introduced when merging CLR(1) states into LALR(1)?',
      options: ['Shift-Shift', 'Shift-Reduce', 'Reduce-Reduce', 'Left-recursion'],
      correctIndex: 2,
      explanation: 'Merging lookahead sets of identical cores can collide two completed reduce items (RR conflict), never a new SR conflict.',
    },
    {
      id: 'sa-post-2',
      question: 'Which pair of LR parsers ALWAYS has the exact same number of states?',
      options: ['LR(0) and CLR(1)', 'SLR(1) and LALR(1)', 'LL(1) and CLR(1)', 'SLR(1) and CLR(1)'],
      correctIndex: 1,
      explanation: 'LR(0), SLR(1), and LALR(1) share the exact same LR(0) state cores.',
    },
    {
      id: 'sa-post-3',
      question: 'Which symbol can NEVER belong to FOLLOW(A) for any non-terminal A?',
      options: ['$', 'id', 'ε', ')'],
      correctIndex: 2,
      explanation: 'FOLLOW sets contain only terminals and the end marker $ — never ε.',
    },
    {
      id: 'sa-post-4',
      question: 'After eliminating left recursion from A → Aa | b, the resulting grammar is:',
      options: ['A → aA′ | b, A′ → ε', 'A → bA′, A′ → aA′ | ε', 'A → abA′', 'A → bA | a'],
      correctIndex: 1,
      explanation: 'Standard transformation replaces A → Aα | β with A → βA′, A′ → αA′ | ε.',
    },
  ],
};
