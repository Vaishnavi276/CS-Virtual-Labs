export const finiteAutomataLesson = {
  subjectId: 'theory-of-computation',
  topicId: 'finite-automata',
  meta: {
    level: 'Foundational',
    estimatedTime: '50 min',
    prerequisites: ['Discrete Mathematics (sets, relations, graphs)'],
  },
  introduction: {
    paragraphs: [
      'Finite Automata are the simplest mathematical model of computation, possessing only a finite set of states and zero external memory. They recognize exactly the class of Regular Languages and power lexical analyzers, protocol validators, and hardware FSMs.',
      'GATE CS tests minimum-state DFA construction, comparing DFA vs NFA vs ε-NFA expressive power, subset construction (up to 2ⁿ states), and partition-refinement DFA minimization.',
    ],
    highlights: [
      { label: 'Models', value: 'DFA ≡ NFA ≡ ε-NFA (same power)' },
      { label: 'Conversion', value: 'Subset Construction (≤ 2ⁿ states)' },
      { label: 'Includes Lab', value: 'Editable DFA / NFA Simulator' },
    ],
  },
  objectives: [
    'Define DFA, NFA, and ε-NFA formally using the 5-tuple (Q, Σ, δ, q₀, F).',
    'Convert an NFA (or ε-NFA) into an equivalent DFA via subset construction.',
    'Minimize a DFA by removing unreachable states and merging indistinguishable state pairs.',
    'Determine exact minimum state counts for pattern-matching and divisibility DFAs.',
  ],
  theory: [
    {
      id: 'dfa-nfa-comparison',
      heading: '1. DFA, NFA & ε-NFA Comparison',
      table: {
        caption: 'Structural differences among finite-state acceptors',
        headers: ['Feature', 'DFA', 'NFA', 'ε-NFA'],
        rows: [
          ['Transition function δ', 'Q × Σ → Q', 'Q × Σ → 2^Q', 'Q × (Σ ∪ {ε}) → 2^Q'],
          ['Transitions per (q, a)', 'Exactly 1', '0, 1, or many', '0, 1, or many (+ ε moves)'],
          ['Max equivalent DFA states', 'n', '2ⁿ', '2ⁿ'],
          ['Language class recognized', 'Regular', 'Regular', 'Regular'],
        ],
      },
      bullets: [
        'DFA, NFA, and ε-NFA have IDENTICAL expressive power; nondeterminism only simplifies design and reduces state count exponentially.',
        'DFA minimization steps: (1) drop unreachable states from q₀, (2) partition remaining into Final (F) and Non-Final (Q \\ F), (3) iteratively split groups whose states transition to different groups on some symbol.',
        'Complementing a DFA is trivial: swap final and non-final states (F → Q \\ F). Complementing an NFA directly fails without determinizing first!',
      ],
    },
  ],
  definitions: [
    { term: 'ε-Closure(q)', definition: 'Set of all states reachable from q by following zero or more ε-transitions alone.' },
    { term: 'Dead (Trap) State', definition: 'A non-final state whose self-transitions loop back to itself on every alphabet symbol.' },
    { term: 'Distinguishable States', definition: 'Two states p and q for which some suffix string w causes δ*(p, w) ∈ F and δ*(q, w) ∉ F (or vice versa).' },
    { term: 'Minimal DFA', definition: 'The unique (up to renaming) complete DFA accepting a regular language with the fewest possible states.' },
  ],
  keyConcepts: [
    'Minimum states in a DFA accepting strings ending in a fixed pattern of length k is k + 1.',
    'Minimum states in a DFA for binary numbers divisible by m is m (when gcd(2, m) = 1).',
    'Complementing a complete DFA preserves state count; the complement of a minimal DFA is also minimal.',
  ],
  diagrams: [
    {
      id: 'dfa-ends-01-diagram',
      title: 'Minimal 3-State DFA Accepting Binary Strings Ending in "01"',
      caption:
        'q₀ tracks no match progress, q₁ remembers last symbol was 0, and accepting state q₂ confirms the string ends with "01".',
      takeaway:
        'Every transition specifies exactly one next state—the hallmark of a complete DFA.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Minimum DFA for Strings Ending in "01"',
      problem: 'Count minimum states and verify acceptance of "1101" and rejection of "1010".',
      steps: [
        'States: q₀ (start, default), q₁ (last=0), q₂ (accept, last=01).',
        'Trace "1101": q₀ —1→ q₀ —1→ q₀ —0→ q₁ —1→ q₂ (Accept).',
        'Trace "1010": q₀ —1→ q₀ —0→ q₁ —1→ q₂ —0→ q₁ (Reject).',
      ],
      answer: 'Minimum 3 states (k + 1 = 2 + 1).',
    },
    {
      title: 'Example 2: Subset Construction State Bound',
      problem: 'An NFA has 4 states accepting strings whose 3rd-from-last symbol is 1. What is the minimum state count of the equivalent DFA?',
      steps: [
        'To remember the last 3 bits over Σ = {0, 1}, a DFA must track all 2³ = 8 distinct 3-bit histories.',
        'Note the NFA only needs 4 states (k + 1), showing exponential blowup 2ᵏ.',
      ],
      answer: '8 states in the minimal DFA (4 in the NFA).',
    },
    {
      title: 'Example 3: DFA Minimization Partition Refinement',
      problem: 'Suppose DFA has states {A, B, C} with F={C}, δ(A,0)=B, δ(B,0)=B, δ(A,1)=C, δ(B,1)=C, δ(C,0)=C, δ(C,1)=C. Minimize it.',
      steps: [
        'Initial partition P₀: {A, B} (non-final), {C} (final).',
        'Check {A, B}: on 0 both go to B ∈ {A, B}; on 1 both go to C ∈ {C}.',
        'Partition stabilizes immediately: merge A and B into one state [AB].',
      ],
      answer: 'Minimal DFA has 2 states: {[AB], C}.',
    },
  ],
  simulationId: 'dfa-nfa-simulator',
  preAssessment: [
    {
      id: 'fa-pre-1',
      question: 'In a DFA, how many outgoing transitions exist from every state for each symbol in Σ?',
      options: ['0 or 1', 'Exactly 1', 'At least 1', 'Up to |Q|'],
      correctIndex: 1,
      explanation: 'Determinism requires δ: Q × Σ → Q to yield exactly one next state per (state, symbol) pair.',
    },
    {
      id: 'fa-pre-2',
      question: 'Which statement compares the language-recognition power of DFA, NFA, and ε-NFA?',
      options: ['DFA < NFA < ε-NFA', 'DFA = NFA < ε-NFA', 'DFA = NFA = ε-NFA', 'NFA > ε-NFA'],
      correctIndex: 2,
      explanation: 'All three models recognize strictly the class of Regular Languages.',
    },
    {
      id: 'fa-pre-3',
      question: 'How do you complement a complete DFA without changing its transition graph?',
      options: [
        'Reverse all arrows',
        'Swap final and non-final states',
        'Remove the start state',
        'Add ε-transitions',
      ],
      correctIndex: 1,
      explanation: 'Flipping membership in F accepts exactly the strings the original DFA rejected.',
    },
  ],
  postAssessment: [
    {
      id: 'fa-post-1',
      question: 'What is the maximum number of states in a DFA constructed from an n-state NFA via subset construction?',
      options: ['n', 'n²', '2ⁿ', 'n!'],
      correctIndex: 2,
      explanation: 'Each DFA state represents a subset of Q, so at most |2^Q| = 2ⁿ states can arise.',
    },
    {
      id: 'fa-post-2',
      question: 'What is the minimum number of states in a DFA accepting all binary strings whose 4th symbol from the RIGHT is 1?',
      options: ['4', '5', '8', '16'],
      correctIndex: 3,
      explanation: 'The DFA must remember the last 4 symbols: 2⁴ = 16 states.',
    },
    {
      id: 'fa-post-3',
      question: 'How many states does the minimal DFA accepting binary strings divisible by 5 (leading zeros allowed, empty string rejected or accepted as 0) require?',
      options: ['2', '4', '5', '6'],
      correctIndex: 2,
      explanation: 'States track remainder mod 5 ∈ {0, 1, 2, 3, 4}, giving 5 minimal states.',
    },
    {
      id: 'fa-post-4',
      question: 'Why does swapping final and non-final states NOT necessarily complement an NFA?',
      options: [
        'NFAs cannot have final states',
        'A string can have BOTH an accepting path and a rejecting path simultaneously',
        'NFAs lack a start state',
        'Complement of a regular language is not regular',
      ],
      correctIndex: 1,
      explanation: 'If a string has one accepting and one rejecting run, swapping F still leaves an accepting run!',
    },
  ],
};
