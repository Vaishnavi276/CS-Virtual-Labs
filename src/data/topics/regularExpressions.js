export const regularExpressionsLesson = {
  subjectId: 'theory-of-computation',
  topicId: 'regular-expressions-languages',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Finite Automata'],
  },
  introduction: {
    paragraphs: [
      'Regular Expressions (REs) provide a concise algebraic notation for describing exactly the Regular Languages accepted by finite automata. By Kleene’s theorem, REs, DFAs, NFAs, and ε-NFAs are all fully interchangeable.',
      'Thompson’s construction converts any RE to an ε-NFA systematically, while Arden’s theorem and state elimination convert any finite automaton back into an equivalent RE.',
    ],
    highlights: [
      { label: 'Equivalence', value: 'Kleene’s Theorem: RE ≡ FA' },
      { label: 'FA → RE', value: 'Arden’s Theorem & Elimination' },
      { label: 'Includes Lab', value: 'NFA→DFA & RE→ε-NFA Lab' },
    ],
  },
  objectives: [
    'Read, write, and simplify regular expressions using algebraic identities.',
    'Convert regular expressions into ε-NFAs using Thompson’s construction rules.',
    'Convert finite automata into regular expressions using Arden’s theorem.',
    'Apply operator precedence (Kleene star > concatenation > union) accurately.',
  ],
  theory: [
    {
      id: 're-identities',
      heading: '1. Regular Expression Identities & Arden’s Theorem',
      bullets: [
        'Precedence (highest to lowest): parentheses, Kleene star (*), concatenation (·), union (+ or |).',
        'Arden’s Theorem: if P does NOT contain ε (ε ∉ P), then the equation R = Q + R·P has the UNIQUE solution R = Q·P*.',
        'Key identities: (R*)* = R*; ε + R·R* = R*; (a + b)* = (a*b*)* = (a* + b*)*; ∅* = ε; R + ∅ = R; R·∅ = ∅.',
        'Thompson’s construction builds small ε-NFAs with one start and one final state for ε, a, R+S, R·S, and R*, then wires them together.',
      ],
    },
  ],
  definitions: [
    { term: 'Kleene Star (L*)', definition: 'Zero or more concatenations of strings from L: L* = ⋃ᵢ≥₀ Lⁱ (always includes ε).' },
    { term: 'Positive Closure (L⁺)', definition: 'One or more concatenations: L⁺ = L·L* (contains ε iff ε ∈ L).' },
    { term: 'Arden’s Theorem', definition: 'If ε ∉ P, R = Q + RP has unique solution R = QP* — used to solve linear FA state equations.' },
  ],
  keyConcepts: [
    '∅* = {ε}, whereas ∅⁺ = ∅.',
    'If ε ∈ P, then R = Q + RP has infinitely many solutions (QP* is only the smallest solution).',
    'Two REs are equal iff their minimal DFAs are isomorphic.',
  ],
  diagrams: [
    {
      id: 're-to-nfa-diagram',
      title: 'Thompson’s RE → ε-NFA Building Blocks',
      caption:
        'Compositional templates for union (R+S), concatenation (R·S), and Kleene star (R*) preserve a single start and single accept state.',
      takeaway:
        'Every regular expression of length m converts into an ε-NFA with O(m) states and transitions.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Arden’s Theorem (FA → RE)',
      problem: 'Solve state equations: q₁ = ε + q₁·0 + q₂·0, and q₂ = q₁·1 (with q₁ start, q₂ final).',
      steps: [
        'Substitute q₂ = q₁·1 into q₁: q₁ = ε + q₁·0 + q₁·10 = ε + q₁(0 + 10).',
        'Since ε ∉ (0 + 10), apply Arden’s theorem: q₁ = (0 + 10)*.',
        'Substitute into final state q₂: q₂ = (0 + 10)*1.',
      ],
      answer: 'RE = (0 + 10)*1 (strings ending in 1 with no consecutive 1s before the final 1).',
    },
    {
      title: 'Example 2: Simplifying Regular Expressions',
      problem: 'Simplify (a*b*)* + (a + b)*.',
      steps: [
        'Recall (a*b*)* generates every possible string over {a, b}, i.e., (a + b)*.',
        'By idempotence (R + R = R): (a + b)* + (a + b)* = (a + b)*.',
      ],
      answer: '(a + b)*',
    },
    {
      title: 'Example 3: Strings Containing Even Number of 0s',
      problem: 'Write a regular expression over {0, 1} for all strings with an even number of 0s.',
      steps: [
        'Allow any number of 1s before, between, and after pairs of 0s.',
        'One pair block: 1*01*0. Repeat zero or more times and allow trailing 1s.',
      ],
      answer: '(1*01*0)*1*  (equivalently 1*(01*01*)*).',
    },
  ],
  simulationId: 'nfa-to-dfa',
  preAssessment: [
    {
      id: 're-pre-1',
      question: 'Which operator has the HIGHEST precedence in regular expressions?',
      options: ['Union (+)', 'Concatenation (·)', 'Kleene Star (*)', 'All have equal precedence'],
      correctIndex: 2,
      explanation: 'Standard precedence is Parentheses > Kleene Star (*) > Concatenation > Union (+).',
    },
    {
      id: 're-pre-2',
      question: 'What does the regular expression ∅* denote?',
      options: ['∅ (empty language)', '{ε}', 'Σ*', '{0}'],
      correctIndex: 1,
      explanation: 'Zero concatenations of anything always produces the empty string ε.',
    },
    {
      id: 're-pre-3',
      question: 'Which theorem guarantees the equivalence between regular expressions and finite automata?',
      options: ['Cook-Levin Theorem', 'Kleene’s Theorem', 'Master Theorem', 'Rice’s Theorem'],
      correctIndex: 1,
      explanation: 'Kleene’s theorem proves a language is regular iff it is denoted by a regular expression.',
    },
  ],
  postAssessment: [
    {
      id: 're-post-1',
      question: 'Arden’s theorem says R = Q + RP has the UNIQUE solution R = QP* provided that:',
      options: ['P is infinite', 'Q contains ε', 'P does NOT contain ε', 'R is empty'],
      correctIndex: 2,
      explanation: 'Uniqueness fails when ε ∈ P; ε ∉ P guarantees QP* is the sole solution.',
    },
    {
      id: 're-post-2',
      question: 'Which regular expression is equivalent to (a*b*)*?',
      options: ['a*b*', '(a + b)*', '(ab)*', 'a* + b*'],
      correctIndex: 1,
      explanation: 'Repeating blocks of a’s and b’s generates every string in {a, b}*.',
    },
    {
      id: 're-post-3',
      question: 'What is the language of (0 + 1)*01?',
      options: [
        'Strings starting with 01',
        'Strings ending with 01',
        'Strings containing only 01',
        'Strings of even length',
      ],
      correctIndex: 1,
      explanation: 'Any prefix over {0, 1} followed by the suffix "01".',
    },
    {
      id: 're-post-4',
      question: 'Which construction systematically converts any regular expression into an ε-NFA with O(|RE|) states?',
      options: ['Subset construction', 'Thompson’s construction', 'CYK algorithm', 'Floyd-Warshall'],
      correctIndex: 1,
      explanation: 'Thompson’s inductive rules compose tiny ε-NFA gadgets in linear size.',
    },
  ],
};
