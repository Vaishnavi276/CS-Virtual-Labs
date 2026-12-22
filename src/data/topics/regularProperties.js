export const regularPropertiesLesson = {
  subjectId: 'theory-of-computation',
  topicId: 'properties-regular-languages',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Finite Automata', 'Regular Expressions and Regular Languages'],
  },
  introduction: {
    paragraphs: [
      'Not every formal language can be recognized by finite memory—for example, {0ⁿ1ⁿ | n ≥ 0} requires unbounded counting. Closure properties, the Pumping Lemma, and the Myhill-Nerode theorem let you prove whether a language is regular or non-regular rigorously.',
    ],
    highlights: [
      { label: 'Closure', value: 'Closed under ∪, ∩, ′, ·, *, R, h, h⁻¹' },
      { label: 'Proof Tool', value: 'Pumping Lemma (disproof only!)' },
      { label: 'Exact Test', value: 'Myhill-Nerode (finite index ⇔ regular)' },
    ],
  },
  objectives: [
    'Use closure properties to construct regular languages or prove non-regularity by contradiction.',
    'Apply the Pumping Lemma correctly to show languages like {aⁿbⁿ} are non-regular.',
    'Compute Myhill-Nerode equivalence classes (index of R_L) to determine minimal DFA state counts.',
    'Avoid the common trap of using the Pumping Lemma to prove a language IS regular.',
  ],
  theory: [
    {
      id: 'closure-pumping',
      heading: '1. Closure Properties & Pumping Lemma',
      table: {
        caption: 'Closure properties of Regular Languages',
        headers: ['Operation', 'Closed?', 'Key Idea'],
        rows: [
          ['Union, Intersection, Difference', 'Yes', 'Product construction of DFAs'],
          ['Complement (Σ* \\ L)', 'Yes', 'Swap F and Q \\ F in complete DFA'],
          ['Concatenation, Kleene Star', 'Yes', 'ε-NFA composition'],
          ['Reversal (Lᴿ)', 'Yes', 'Reverse transitions, swap start/final'],
          ['Homomorphism & Inverse h⁻¹', 'Yes', 'Substitute REs / pull back transitions'],
          ['Infinite Union / Intersection', 'NO', 'Counterexample: ⋃ {aⁿbⁿ} is non-regular'],
        ],
      },
      bullets: [
        'Pumping Lemma: If L is regular, ∃ pumping length p ≥ 1 such that every w ∈ L with |w| ≥ p splits as w = xyz where: (1) |xy| ≤ p, (2) |y| ≥ 1, and (3) xyⁱz ∈ L for all i ≥ 0.',
        'The Pumping Lemma is a NECESSARY (not sufficient) condition—use it ONLY to prove a language is NOT regular.',
        'Myhill-Nerode Theorem: L is regular IFF the indistinguishability relation R_L has FINITE index (number of equivalence classes = exact minimal DFA state count!).',
      ],
    },
  ],
  definitions: [
    { term: 'Indistinguishability (x R_L y)', definition: 'Strings x and y are equivalent iff for every suffix z ∈ Σ*, xz ∈ L ⇔ yz ∈ L.' },
    { term: 'Index of R_L', definition: 'Total number of equivalence classes of Σ* under R_L; finite iff L is regular.' },
    { term: 'Pumping Length (p)', definition: 'Threshold length guaranteed by the pigeonhole principle (at most |Q|) beyond which any accepted string repeats a state.' },
  ],
  keyConcepts: [
    'Every FINITE language is automatically regular.',
    'If L is non-regular and R is regular, L ∪ R or L ∩ R can still be regular (e.g., L ∪ Σ* = Σ*).',
    'To prove {aⁿbⁿ} is non-regular with Myhill-Nerode, note all prefixes aⁱ (i ≥ 0) are pairwise distinguishable via suffix bⁱ.',
  ],
  diagrams: [
    {
      id: 'pumping-lemma-diagram',
      title: 'Pumping Lemma Loop Decomposition (w = xyz)',
      caption:
        'Any accepted string of length ≥ p must revisit some DFA state within its first p symbols, creating a pumpable cycle y.',
      takeaway:
        'Repeating y any number of times (i = 0, 1, 2, …) stays accepted—contradicting languages needing exact counts like aⁿbⁿ.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Proving {0ⁿ1ⁿ | n ≥ 0} Is Non-Regular',
      problem: 'Use the Pumping Lemma to prove L = {0ⁿ1ⁿ} is not regular.',
      steps: [
        'Assume L is regular with pumping length p. Pick w = 0ᵖ1ᵖ ∈ L (|w| = 2p ≥ p).',
        'Since |xy| ≤ p and |y| ≥ 1, y consists purely of 0s (say y = 0ᵏ, k ≥ 1).',
        'Pump with i = 2: xy²z = 0^(p+k)1ᵖ ∉ L because p + k ≠ p.',
      ],
      answer: 'Contradiction — L = {0ⁿ1ⁿ} is not regular.',
    },
    {
      title: 'Example 2: Proving {a^p | p prime} Is Non-Regular',
      problem: 'Show L = {aᵖ | p is prime} is not regular.',
      steps: [
        'Assume regular with pumping length m. Pick prime p ≥ m, w = aᵖ, y = aᵏ (1 ≤ k ≤ m).',
        'Pump with i = p + 1: |xy^(p+1)z| = p + p·k = p(1 + k).',
        'Since p ≥ 2 and 1 + k ≥ 2, p(1 + k) is composite → not in L.',
      ],
      answer: 'Contradiction — prime-length unary language is non-regular.',
    },
    {
      title: 'Example 3: Closure-Based Non-Regularity Proof',
      problem: 'Prove L = {w ∈ {a, b}* | #a(w) = #b(w)} is non-regular using intersection closure.',
      steps: [
        'Suppose L were regular. Intersect it with the regular language R = a*b*.',
        'L ∩ a*b* = {aⁿbⁿ | n ≥ 0}, which is known to be non-regular.',
        'Since regular languages are closed under intersection, L cannot be regular.',
      ],
      answer: 'L is non-regular.',
    },
  ],
  preAssessment: [
    {
      id: 'prl-pre-1',
      question: 'Which statement about finite languages is ALWAYS true?',
      options: ['None are regular', 'Every finite language is regular', 'They need a Turing machine', 'Only unary ones are regular'],
      correctIndex: 1,
      explanation: 'Any finite set of strings can be expressed as the finite union of those strings (a valid RE).',
    },
    {
      id: 'prl-pre-2',
      question: 'Which class is CLOSED under complementation and intersection?',
      options: ['Regular languages', 'Context-Free Languages', 'Only finite languages', 'Undecidable languages'],
      correctIndex: 0,
      explanation: 'Regular languages are closed under all Boolean operations (union, intersection, complement).',
    },
    {
      id: 'prl-pre-3',
      question: 'What is the primary valid use of the Pumping Lemma?',
      options: [
        'Proving a language IS regular',
        'Proving a language is NOT regular',
        'Minimizing a DFA',
        'Converting NFA to RE',
      ],
      correctIndex: 1,
      explanation: 'The Pumping Lemma gives a necessary condition, so violating it proves non-regularity.',
    },
  ],
  postAssessment: [
    {
      id: 'prl-post-1',
      question: 'By the Myhill-Nerode theorem, the number of equivalence classes of R_L equals:',
      options: [
        'Length of the shortest string in L',
        'Number of states in the minimal complete DFA for L',
        'Maximum NFA transitions',
        'Alphabet size |Σ|',
      ],
      correctIndex: 1,
      explanation: 'Each equivalence class corresponds 1-to-1 with a state of the minimal DFA.',
    },
    {
      id: 'prl-post-2',
      question: 'Which of the following languages is REGULAR?',
      options: [
        '{aⁿbⁿ | n ≥ 0}',
        '{aᵖ | p is prime}',
        '{aⁿbᵐ | n, m ≥ 0}',
        '{ww | w ∈ {0,1}*}',
      ],
      correctIndex: 2,
      explanation: '{aⁿbᵐ} imposes no coupling between n and m—it is simply a*b*.',
    },
    {
      id: 'prl-post-3',
      question: 'Regular languages are NOT closed under which operation?',
      options: ['Reversal', 'Inverse homomorphism', 'Infinite union', 'Set difference'],
      correctIndex: 2,
      explanation: 'An infinite union of singletons {aⁿbⁿ} yields the non-regular language {aⁿbⁿ | n ≥ 0}.',
    },
    {
      id: 'prl-post-4',
      question: 'In the Pumping Lemma decomposition w = xyz, which constraint MUST hold?',
      options: ['|yz| ≤ p', '|y| = 0', '|xy| ≤ p and |y| ≥ 1', '|x| = |z|'],
      correctIndex: 2,
      explanation: 'The pumped middle segment y must be non-empty and finish within the first p characters.',
    },
  ],
};
