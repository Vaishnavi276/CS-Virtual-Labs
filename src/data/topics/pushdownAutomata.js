export const pushdownAutomataLesson = {
  subjectId: 'theory-of-computation',
  topicId: 'pushdown-automata',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Finite Automata', 'Context-Free Grammars'],
  },
  introduction: {
    paragraphs: [
      'A Pushdown Automaton (PDA) equips a finite automaton with an unbounded LIFO stack. That single stack enables recognizing nested, balanced languages such as {0ⁿ1ⁿ} and arithmetic expressions—matching exactly the Context-Free Languages (CFLs).',
      'Crucially, unlike finite automata (where DFA ≡ NFA), a Nondeterministic PDA (NPDA) is STRICTLY more powerful than a Deterministic PDA (DPDA).',
    ],
    highlights: [
      { label: '7-Tuple', value: '(Q, Σ, Γ, δ, q₀, Z₀, F)' },
      { label: 'Strict Gap', value: 'DCFL ⊂ CFL (NPDA > DPDA)' },
      { label: 'Includes Lab', value: 'PDA Stack Simulator (0ⁿ1ⁿ)' },
    ],
  },
  objectives: [
    'Describe PDA transitions and instantaneous descriptions (q, w, γ).',
    'Relate acceptance by final state and acceptance by empty stack.',
    'Explain why NPDA is equivalent in power to CFGs.',
    'Distinguish DCFLs (DPDA) from general CFLs (NPDA) and their closure properties.',
  ],
  theory: [
    {
      id: 'pda-basics',
      heading: '1. DPDA vs NPDA & Acceptance Modes',
      table: {
        caption: 'Comparing deterministic and nondeterministic pushdown automata',
        headers: ['Property', 'DPDA (DCFL)', 'NPDA (CFL)'],
        rows: [
          ['Equivalent Grammar', 'LR(k) grammars', 'All CFGs'],
          ['Closed under Complement?', 'YES', 'NO'],
          ['Closed under Union?', 'NO', 'YES'],
          ['Closed under ∩ with Regular?', 'YES', 'YES'],
          ['Example Language', '{0ⁿ1ⁿ}, {wcwᴿ}', '{wwᴿ} (even palindromes!)'],
        ],
      },
      bullets: [
        'Instantaneous Description (ID): triple (q, w, γ) giving current state q, remaining input w, and stack content γ (top on left).',
        'For NPDAs, acceptance by final state and acceptance by empty stack are EQUIVALENT in expressive power.',
        'For DPDAs, acceptance by final state is strictly more powerful than acceptance by empty stack (empty-stack DPDAs require prefix-free languages).',
        'Every regular language is a DCFL: Regular ⊂ DCFL ⊂ CFL ⊂ CSL ⊂ REC ⊂ RE.',
      ],
    },
  ],
  definitions: [
    { term: 'Stack Alphabet (Γ)', definition: 'Finite set of symbols allowed on the PDA stack, including initial bottom-of-stack marker Z₀.' },
    { term: 'Instantaneous Description', definition: 'Snapshot (q, w, γ) capturing state, unread input suffix, and stack contents.' },
    { term: 'Prefix-Free Language', definition: 'No string in L is a proper prefix of another string in L (characteristic of empty-stack DPDAs).' },
  ],
  keyConcepts: [
    'Even-length palindromes {wwᴿ} require nondeterminism to guess the midpoint—thus CFL, NOT DCFL.',
    'Marked palindromes {wcwᴿ} tell the DPDA exactly when to switch from push to pop—thus DCFL.',
    'Two stacks give a PDA the FULL computational power of a Turing Machine!',
  ],
  diagrams: [
    {
      id: 'pda-architecture-diagram',
      title: 'Pushdown Automaton Architecture',
      caption:
        'Finite control reads input left-to-right while pushing/popping symbols on top of an unbounded LIFO stack.',
      takeaway:
        'Adding one LIFO stack lifts expressive power from Regular to Context-Free; adding a second stack reaches Turing completeness.',
    },
  ],
  examples: [
    {
      title: 'Example 1: PDA Accepting L = {0ⁿ1ⁿ | n ≥ 1}',
      problem: 'Trace the IDs of a DPDA accepting "0011".',
      steps: [
        '(q₀, 0011, Z₀) ⊢ (q₀, 011, 0Z₀)  [push 0].',
        '(q₀, 011, 0Z₀) ⊢ (q₀, 11, 00Z₀)  [push 0].',
        '(q₀, 11, 00Z₀) ⊢ (q₁, 1, 0Z₀)    [pop 0 on seeing 1].',
        '(q₁, 1, 0Z₀) ⊢ (q₁, ε, Z₀)       [pop 0 on seeing 1].',
        '(q₁, ε, Z₀) ⊢ (q_f, ε, Z₀)       [accept on Z₀ at end of input].',
      ],
      answer: 'String "0011" is accepted.',
    },
    {
      title: 'Example 2: Why {0ⁿ1ⁿ2ⁿ} Cannot Be Recognized by a PDA',
      problem: 'Explain intuitively why a single-stack PDA fails on {0ⁿ1ⁿ2ⁿ}.',
      steps: [
        'Push 0s onto the stack while reading 0ⁿ.',
        'Pop 0s while reading 1ⁿ to verify #0 = #1.',
        'By the time 2ⁿ begins, the stack is empty—the count n has been destroyed!',
      ],
      answer: 'Requires two stacks or a Turing Machine (context-sensitive language).',
    },
    {
      title: 'Example 3: DCFL Complement Closure',
      problem: 'Is the complement of {wcwᴿ} a CFL?',
      steps: [
        '{wcwᴿ} is deterministic context-free (DCFL) because marker c marks the midpoint.',
        'DCFLs are closed under complementation.',
        'Every DCFL is also a CFL.',
      ],
      answer: 'Yes—its complement is a DCFL (hence CFL).',
    },
  ],
  simulationId: 'pda-stack',
  preAssessment: [
    {
      id: 'pda-pre-1',
      question: 'Which auxiliary memory structure distinguishes a PDA from a finite automaton?',
      options: ['FIFO Queue', 'LIFO Stack', 'Hash Table', 'Two-way infinite tape'],
      correctIndex: 1,
      explanation: 'A PDA adds an unbounded Last-In, First-Out stack.',
    },
    {
      id: 'pda-pre-2',
      question: 'Which class of languages is recognized by Nondeterministic PDAs?',
      options: ['Regular', 'Context-Free (CFL)', 'Context-Sensitive', 'All languages'],
      correctIndex: 1,
      explanation: 'NPDAs recognize strictly the Context-Free Languages.',
    },
    {
      id: 'pda-pre-3',
      question: 'What is the relation between DCFL and CFL?',
      options: ['DCFL = CFL', 'DCFL ⊂ CFL (strict subset)', 'CFL ⊂ DCFL', 'Disjoint'],
      correctIndex: 1,
      explanation: 'Languages like {wwᴿ} are in CFL but cannot be accepted by any DPDA.',
    },
  ],
  postAssessment: [
    {
      id: 'pda-post-1',
      question: 'Which language is Context-Free (NPDA) but NOT Deterministic Context-Free (DPDA)?',
      options: ['{0ⁿ1ⁿ | n ≥ 0}', '{wcwᴿ | w ∈ {a,b}*}', '{wwᴿ | w ∈ {a,b}*}', '{0*1*}'],
      correctIndex: 2,
      explanation: 'Without a center marker c, an NPDA must nondeterministically guess the midpoint of wwᴿ.',
    },
    {
      id: 'pda-post-2',
      question: 'A Pushdown Automaton augmented with TWO independent stacks has the same computational power as:',
      options: ['DFA', 'Single-stack PDA', 'Linear Bounded Automaton', 'Turing Machine'],
      correctIndex: 3,
      explanation: 'Two stacks simulate the left and right halves of an unbounded Turing Machine tape.',
    },
    {
      id: 'pda-post-3',
      question: 'DCFLs are CLOSED under which operation (where general CFLs fail)?',
      options: ['Union', 'Intersection', 'Complementation', 'Concatenation'],
      correctIndex: 2,
      explanation: 'Complementation preserves DCFLs, whereas CFLs are not closed under complement.',
    },
    {
      id: 'pda-post-4',
      question: 'In a PDA instantaneous description (q, ab, 0Z₀), what does the symbol 0 represent?',
      options: ['Next input symbol', 'Top of the stack', 'Bottom of the stack', 'Current state'],
      correctIndex: 1,
      explanation: 'By convention, the leftmost symbol of the stack string γ is the top of the stack.',
    },
  ],
};
