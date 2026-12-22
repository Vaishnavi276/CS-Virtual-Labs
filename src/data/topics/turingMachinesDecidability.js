export const turingMachinesDecidabilityLesson = {
  subjectId: 'theory-of-computation',
  topicId: 'turing-machines-decidability',
  meta: {
    level: 'Advanced',
    estimatedTime: '50 min',
    prerequisites: ['Pushdown Automata', 'Computational Complexity'],
  },
  introduction: {
    paragraphs: [
      'A Turing Machine (TM) is the most general standard model of computation: a finite control with a two-way read/write head moving over an infinite tape. By the Church-Turing thesis, anything effectively computable can be computed by a TM.',
      'Crucially, some well-defined decision problems—like the Halting Problem—cannot be solved by ANY Turing Machine, proving fundamental limits to computation.',
    ],
    highlights: [
      { label: 'Models', value: 'Single ≡ Multi-Tape ≡ Non-Det TM' },
      { label: 'Classes', value: 'Recursive (DEC) ⊂ RE' },
      { label: 'Includes Lab', value: 'Turing Machine Tape Simulator' },
    ],
  },
  objectives: [
    'Trace Turing Machine configurations and tape/head transitions step by step.',
    'Explain why multi-tape and nondeterministic TMs add NO extra computability power.',
    'Compare closure properties of Recursive (decidable) vs Recursively Enumerable (RE) languages.',
    'Apply the Halting Problem, complement test (L & L′ ∈ RE ⇔ L ∈ REC), and Rice’s theorem.',
  ],
  theory: [
    {
      id: 'rec-re',
      heading: '1. Recursive (Decidable) vs RE (Semi-Decidable) Languages',
      table: {
        caption: 'Closure and halting behavior comparison',
        headers: ['Property', 'Recursive (REC / Decidable)', 'Recursively Enumerable (RE)'],
        rows: [
          ['TM Behavior on w ∈ L', 'Halts & accepts', 'Halts & accepts'],
          ['TM Behavior on w ∉ L', 'Halts & rejects', 'Rejects OR loops forever'],
          ['Closed under Complement?', 'YES', 'NO'],
          ['Closed under Union, ∩, ·, *', 'YES', 'YES'],
          ['Countability', 'Countably infinite', 'Countably infinite'],
        ],
      },
      bullets: [
        'Theorem: A language L is Recursive IFF both L AND its complement L′ are Recursively Enumerable.',
        'Halting Problem HALT = {⟨M, w⟩ | TM M halts on w} is RE (semi-decidable) but NOT Recursive (undecidable). Its complement HALT′ is NOT even RE!',
        'Rice’s Theorem: EVERY non-trivial semantic property of the language L(M) recognized by a TM (e.g., “is L(M) empty?”, “is L(M) regular?”, “is L(M) finite?”) is UNDECIDABLE.',
        'All variants—multi-tape TM, two-way infinite tape, multi-track, and Nondeterministic TM (NTM)—recognize the EXACT same class of RE languages.',
      ],
    },
  ],
  definitions: [
    { term: 'Decidable (Recursive) Language', definition: 'A language recognized by a TM that ALWAYS halts (accept or reject) on every input string.' },
    { term: 'Recursively Enumerable (RE)', definition: 'A language accepted by a TM that halts and accepts for w ∈ L, but may loop forever for w ∉ L.' },
    { term: 'Rice’s Theorem', definition: 'Any non-trivial property of the language recognized by Turing Machines is undecidable.' },
    { term: 'Chomsky Hierarchy', definition: 'Strict inclusion: Regular ⊂ DCFL ⊂ CFL ⊂ CSL ⊂ Recursive ⊂ RE ⊂ All Languages (uncountable).' },
  ],
  keyConcepts: [
    'Number of languages over Σ = {0, 1} is UNCOUNTABLE (2^ℵ₀), while number of TMs is COUNTABLE (ℵ₀)—so most languages are not even RE!',
    'Emptiness, finiteness, equivalence, and regularity of TM languages are all undecidable by Rice’s theorem.',
    'Membership in a fixed DFA, NFA, or CFG IS decidable; ambiguity and equivalence of CFGs are undecidable.',
  ],
  diagrams: [
    {
      id: 'tm-architecture-diagram',
      title: 'Single-Tape Turing Machine Architecture',
      caption:
        'A read/write head scans an unbounded tape divided into cells (padded with blanks ⊔), moving Left (L) or Right (R) based on δ(q, a) = (q′, b, D).',
      takeaway:
        'Because the head can rewrite cells and move both ways, a TM can simulate any general-purpose algorithm.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Binary Increment TM Trace',
      problem: 'Trace a TM that adds 1 to unsigned binary string "101" (head starts at rightmost bit).',
      steps: [
        'State q₀ at rightmost "1": rewrite to "0", move Left (carry=1). Tape: 10[0].',
        'At "0": rewrite to "1", enter halt-accept q_h. Tape: 1[1]0.',
      ],
      answer: 'Result tape: "110" (5 + 1 = 6).',
    },
    {
      title: 'Example 2: Applying Complement Closure',
      problem: 'Given that HALT is RE and undecidable, prove that HALT′ (non-halting pairs) is NOT RE.',
      steps: [
        'Theorem: L is Recursive iff both L ∈ RE and L′ ∈ RE.',
        'If HALT′ were in RE, since HALT ∈ RE, HALT would be Recursive (decidable).',
        'This contradicts undecidability of the Halting Problem.',
      ],
      answer: 'HALT′ is not even recursively enumerable.',
    },
    {
      title: 'Example 3: Rice’s Theorem Check',
      problem: 'Is the problem “Given a TM M, does M have exactly 5 states?” undecidable by Rice’s theorem?',
      steps: [
        'Counting states is a SYNTACTIC property of M’s description, NOT a semantic property of the language L(M).',
        'You can trivially count states directly from the encoding ⟨M⟩.',
      ],
      answer: 'No — it is DECIDABLE (Rice’s theorem applies only to semantic properties of L(M)).',
    },
  ],
  simulationId: 'turing-machine',
  preAssessment: [
    {
      id: 'tm-pre-1',
      question: 'Which statement compares a multi-tape Turing Machine with a standard single-tape TM?',
      options: [
        'Multi-tape is strictly more powerful in computability',
        'Single-tape is strictly more powerful',
        'Both recognize the exact same class of languages',
        'Multi-tape cannot handle blank symbols',
      ],
      correctIndex: 2,
      explanation: 'A single-tape TM can simulate a k-tape TM with polynomial slowdown—identical computability.',
    },
    {
      id: 'tm-pre-2',
      question: 'A language L is Recursive (Decidable) iff its deciding Turing Machine:',
      options: [
        'Never rejects',
        'Halts on every input string (accept or reject)',
        'Uses only 1 state',
        'Has no L moves',
      ],
      correctIndex: 1,
      explanation: 'Deciders are total TMs guaranteed to terminate on all inputs.',
    },
    {
      id: 'tm-pre-3',
      question: 'Which classic problem was proven undecidable by Alan Turing?',
      options: ['DFA emptiness', 'CFG membership', 'The Halting Problem', 'Shortest path'],
      correctIndex: 2,
      explanation: 'Turing proved via diagonalization that no TM can decide halting for all ⟨M, w⟩.',
    },
  ],
  postAssessment: [
    {
      id: 'tm-post-1',
      question: 'If BOTH a language L and its complement L′ are Recursively Enumerable, then L MUST be:',
      options: ['Regular', 'Context-Free', 'Recursive (Decidable)', 'Undecidable'],
      correctIndex: 2,
      explanation: 'Running the recognizers for L and L′ in parallel (dovetailing) guarantees one halts and decides L.',
    },
    {
      id: 'tm-post-2',
      question: 'Recursively Enumerable (RE) languages are NOT closed under which operation?',
      options: ['Union', 'Intersection', 'Concatenation', 'Complementation'],
      correctIndex: 3,
      explanation: 'HALT is RE, yet its complement HALT′ is not RE.',
    },
    {
      id: 'tm-post-3',
      question: 'By Rice’s theorem, which of the following questions about a TM M is UNDECIDABLE?',
      options: [
        'Does M have more than 10 states?',
        'Does M accept a regular language?',
        'Does M’s transition table contain symbol 0?',
        'Is the encoding of M shorter than 100 bits?',
      ],
      correctIndex: 1,
      explanation: 'Regularity of L(M) is a non-trivial semantic property of the recognized language, hence undecidable.',
    },
    {
      id: 'tm-post-4',
      question: 'How does the cardinality of the set of ALL languages compare to the set of all Turing Machines?',
      options: [
        'Both are finite',
        'Both are countably infinite',
        'TMs are countable, while all languages are uncountable',
        'TMs are uncountable',
      ],
      correctIndex: 2,
      explanation: 'TM encodings are finite strings (ℵ₀), whereas subsets of Σ* are uncountable (2^ℵ₀).',
    },
  ],
};
