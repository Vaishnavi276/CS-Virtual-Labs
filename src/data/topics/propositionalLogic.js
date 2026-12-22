export const propositionalLogicLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'propositional-first-order-logic',
  meta: {
    level: 'Foundational',
    estimatedTime: '45 min',
    prerequisites: ['Basic mathematical reasoning'],
  },
  introduction: {
    paragraphs: [
      'Propositional and first-order logic form the formal language of mathematical proof, program verification, database queries, and automated reasoning. A proposition is a declarative sentence that is strictly true (T) or false (F).',
      'First-order (predicate) logic extends propositional logic with predicates, variables, and quantifiers (∀, ∃), enabling statements about entire domains such as integers, graphs, or processes. GATE CS frequently tests tautology checking, contrapositive equivalence, nested quantifier negation, and argument validity.',
    ],
    highlights: [
      { label: 'Propositional', value: 'Connectives, Tautology & SAT' },
      { label: 'First-Order', value: '∀, ∃ & Prenex Equivalences' },
      { label: 'Includes Lab', value: 'Interactive Truth-Table Explorer' },
    ],
  },
  objectives: [
    'Evaluate compound propositions using truth tables and logical equivalences.',
    'Distinguish tautologies, contradictions, contingencies, and satisfiable formulas.',
    'Translate English statements into first-order logic and negate nested quantifiers accurately.',
    'Verify deductive validity using standard rules of inference such as modus ponens and modus tollens.',
  ],
  theory: [
    {
      id: 'connectives',
      heading: '1. Core Connectives & Equivalence Laws',
      paragraphs: [
        'Propositional formulas combine atomic propositions using negation (¬), conjunction (∧), disjunction (∨), implication (→), and biconditional (↔). Implication P → Q is false only when P is true and Q is false.',
      ],
      table: {
        caption: 'Truth table of primary propositional connectives',
        headers: ['P', 'Q', 'P ∧ Q', 'P ∨ Q', 'P → Q', 'P ↔ Q'],
        rows: [
          ['F', 'F', 'F', 'F', 'T', 'T'],
          ['F', 'T', 'F', 'T', 'T', 'F'],
          ['T', 'F', 'F', 'T', 'F', 'F'],
          ['T', 'T', 'T', 'T', 'T', 'T'],
        ],
      },
      bullets: [
        'Implication rewrite: P → Q ≡ ¬P ∨ Q.',
        'Contrapositive (equivalent): P → Q ≡ ¬Q → ¬P. Converse (Q → P) and inverse (¬P → ¬Q) are equivalent to each other, NOT to P → Q.',
        'Precedence (highest to lowest): ¬, ∧, ∨, →, ↔.',
      ],
    },
    {
      id: 'inference',
      heading: '2. Classification & Rules of Inference',
      paragraphs: [
        'An argument P₁, P₂, …, Pₖ ⊢ Q is valid if and only if (P₁ ∧ P₂ ∧ … ∧ Pₖ) → Q is a tautology.',
      ],
      bullets: [
        'Tautology: true under every assignment. Contradiction: false under every assignment. Satisfiable: true under at least one assignment.',
        'Modus Ponens: (P ∧ (P → Q)) ⇒ Q.',
        'Modus Tollens: (¬Q ∧ (P → Q)) ⇒ ¬P.',
        'Hypothetical Syllogism: ((P → Q) ∧ (Q → R)) ⇒ (P → R).',
        'Resolution: ((P ∨ Q) ∧ (¬P ∨ R)) ⇒ (Q ∨ R).',
      ],
    },
    {
      id: 'fol',
      heading: '3. First-Order Logic & Quantifiers',
      paragraphs: [
        'The universal quantifier ∀x P(x) asserts P holds for every element in the domain; the existential quantifier ∃x P(x) asserts P holds for at least one element.',
      ],
      bullets: [
        'Generalized De Morgan: ¬∀x P(x) ≡ ∃x ¬P(x), and ¬∃x P(x) ≡ ∀x ¬P(x).',
        'Quantifier order matters when types differ: ∀x ∃y P(x, y) is weaker than ∃y ∀x P(x, y). Specifically, ∃y ∀x P(x, y) ⇒ ∀x ∃y P(x, y), but the converse fails.',
        'Distribution: ∀x (P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x); ∃x (P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x).',
        'Pairings: use → with ∀ (“All A are B”: ∀x (A(x) → B(x))) and ∧ with ∃ (“Some A is B”: ∃x (A(x) ∧ B(x))).',
      ],
    },
  ],
  definitions: [
    { term: 'Tautology', definition: 'A propositional formula that evaluates to True under every possible truth assignment.' },
    { term: 'Satisfiability', definition: 'A formula is satisfiable if at least one assignment makes it True; its negation is then not a tautology.' },
    { term: 'Contrapositive', definition: 'The logically equivalent form ¬Q → ¬P of an implication P → Q.' },
    { term: 'Valid Argument', definition: 'A deduction whose conclusion must be True whenever all its premises are True.' },
    { term: 'Bound Variable', definition: 'A variable within the scope of a ∀ or ∃ quantifier in a first-order formula.' },
    { term: 'Conjunctive Normal Form (CNF)', definition: 'A conjunction of clauses, where each clause is a disjunction of literals.' },
  ],
  keyConcepts: [
    'P → Q is vacuously true whenever P is false.',
    'F is a tautology if and only if ¬F is a contradiction (unsatisfiable).',
    '∀ does NOT distribute over ∨, and ∃ does NOT distribute over ∧.',
    'Resolution is a sound and refutation-complete rule for propositional clauses in CNF.',
  ],
  diagrams: [],
  examples: [
    {
      title: 'Example 1: Negating a Nested Quantified Statement',
      problem: 'Find the simplified negation of ∀x ∃y (P(x, y) → Q(x)).',
      steps: [
        'Push ¬ past ∀x: ∃x ¬∃y (P(x, y) → Q(x)).',
        'Push ¬ past ∃y: ∃x ∀y ¬(P(x, y) → Q(x)).',
        'Use ¬(A → B) ≡ ¬(¬A ∨ B) ≡ A ∧ ¬B.',
      ],
      answer: '∃x ∀y (P(x, y) ∧ ¬Q(x))',
    },
    {
      title: 'Example 2: Checking Validity of an Implication Chain',
      problem: 'Given premises P → Q, ¬R → ¬Q, and ¬R, determine what logically follows.',
      steps: [
        'By modus ponens on ¬R and ¬R → ¬Q, deduce ¬Q.',
        'By modus tollens on ¬Q and P → Q, deduce ¬P.',
      ],
      answer: 'Both ¬Q and ¬P follow validly.',
    },
  ],
  simulationId: 'truth-table',
  preAssessment: [
    {
      id: 'pl-pre-1',
      question: 'When is the implication P → Q FALSE?',
      options: ['P = F, Q = F', 'P = F, Q = T', 'P = T, Q = F', 'P = T, Q = T'],
      correctIndex: 2,
      explanation: 'An implication fails only when a true antecedent leads to a false consequent (T → F = F).',
    },
    {
      id: 'pl-pre-2',
      question: 'Which statement is logically equivalent to P → Q?',
      options: ['Q → P', '¬P → ¬Q', '¬Q → ¬P', 'P ∧ ¬Q'],
      correctIndex: 2,
      explanation: 'The contrapositive ¬Q → ¬P always shares the exact same truth table as P → Q.',
    },
    {
      id: 'pl-pre-3',
      question: 'What is the negation of ∀x P(x)?',
      options: ['∀x ¬P(x)', '∃x ¬P(x)', '¬∃x P(x)', '∃x P(x)'],
      correctIndex: 1,
      explanation: 'A universal claim is falsified by finding at least one counterexample: ∃x ¬P(x).',
    },
  ],
  postAssessment: [
    {
      id: 'pl-post-1',
      question: 'Which of the following formulas is a tautology?',
      options: [
        '(P → Q) ∧ (Q → P)',
        '(P → Q) ↔ (¬P ∨ Q)',
        '(P ∧ Q) → (P ↔ ¬Q)',
        '∃x P(x) → ∀x P(x)',
      ],
      correctIndex: 1,
      explanation: 'By definition of material implication, P → Q is equivalent to ¬P ∨ Q, so their biconditional is always true.',
    },
    {
      id: 'pl-post-2',
      question: 'Which implication between nested quantifiers is universally valid?',
      options: [
        '∀x ∃y P(x, y) → ∃y ∀x P(x, y)',
        '∃y ∀x P(x, y) → ∀x ∃y P(x, y)',
        '∀x (P(x) ∨ Q(x)) → (∀x P(x) ∨ ∀x Q(x))',
        '(∃x P(x) ∧ ∃x Q(x)) → ∃x (P(x) ∧ Q(x))',
      ],
      correctIndex: 1,
      explanation: 'If a single y works for all x, then certainly every x has a y that works (choose that same y).',
    },
    {
      id: 'pl-post-3',
      question: 'The negation of (P → Q) is equivalent to:',
      options: ['¬P → ¬Q', '¬P ∧ Q', 'P ∧ ¬Q', 'P ∨ ¬Q'],
      correctIndex: 2,
      explanation: '¬(¬P ∨ Q) ≡ P ∧ ¬Q by De Morgan’s law.',
    },
    {
      id: 'pl-post-4',
      question: 'From (P ∨ Q) and (¬P ∨ R), which clause follows directly by resolution?',
      options: ['P ∨ R', 'Q ∨ R', 'Q ∧ R', '¬Q ∨ ¬R'],
      correctIndex: 1,
      explanation: 'Eliminating the complementary pair P and ¬P yields the resolvent Q ∨ R.',
    },
  ],
};
