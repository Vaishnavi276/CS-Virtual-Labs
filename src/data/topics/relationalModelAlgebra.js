export const relationalModelAlgebraLesson = {
  subjectId: 'databases',
  topicId: 'relational-model-algebra',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Database Fundamentals and ER Model'],
  },
  introduction: {
    paragraphs: [
      'The Relational Model represents all data as mathematical relations (tables) of unique tuples. Relational Algebra is a procedural query language (σ, π, ∪, −, ×, ρ, ⋈, ÷) specifying HOW to compute results, while Relational Calculus (TRC/DRC) is declarative—specifying WHAT to retrieve.',
    ],
    highlights: [
      { label: 'Core Keys', value: 'Super · Candidate · Primary · Foreign' },
      { label: 'Operators', value: 'σ, π, ∪, −, ×, ρ, ⋈, ÷' },
      { label: 'Includes Lab', value: 'Relational Algebra Simulator' },
    ],
  },
  objectives: [
    'Distinguish super keys, candidate keys, primary keys, and foreign keys.',
    'Write and evaluate selection, projection, Cartesian product, join, set, and division queries.',
    'Compute tuple count bounds for natural and outer joins.',
    'Contrast procedural Relational Algebra with declarative Tuple/Domain Relational Calculus.',
  ],
  theory: [
    {
      id: 'ra-operators',
      heading: '1. Relational Algebra Core & Derived Operators',
      table: {
        caption: 'Fundamental and derived operators in Relational Algebra',
        headers: ['Operator', 'Symbol', 'Purpose', 'Fundamental?'],
        rows: [
          ['Selection', 'σ_P(R)', 'Keep rows satisfying predicate P', 'Yes'],
          ['Projection', 'π_cols(R)', 'Keep specified columns (deduplicates!)', 'Yes'],
          ['Union / Diff', 'R ∪ S, R − S', 'Set ops (requires union compatibility)', 'Yes'],
          ['Cartesian Product', 'R × S', 'All pairs (|R| × |S| tuples)', 'Yes'],
          ['Rename', 'ρ_S(R)', 'Rename relation/attributes', 'Yes'],
          ['Natural Join', 'R ⋈ S', 'Match equal common attributes & merge', 'Derived'],
          ['Division', 'R ÷ S', 'Tuples in R paired with ALL tuples in S (“for all”)', 'Derived'],
        ],
      },
      bullets: [
        'Relational Algebra uses SET semantics (projection π automatically removes duplicate rows), unlike SQL which uses BAG/MULTISET semantics unless DISTINCT is specified.',
        'Natural join tuple bounds for |R| = m, |S| = n: min = 0 (no matches), max = m × n (all identical join keys). If common key is PK of R and FK in S: max = n.',
        'Division identity: R(A, B) ÷ S(B) = π_A(R) − π_A((π_A(R) × S) − R).',
      ],
    },
  ],
  definitions: [
    { term: 'Super Key / Candidate Key', definition: 'A super key uniquely identifies tuples; a candidate key is a MINIMAL super key (no proper subset is a super key).' },
    { term: 'Foreign Key', definition: 'Attribute set referencing a candidate/primary key of another (or same) relation to enforce referential integrity.' },
    { term: 'Safe Calculus Expression', definition: 'A TRC/DRC query guaranteed to return a finite result set over finite database instances.' },
  ],
  keyConcepts: [
    'Basic (minimal) complete operator set of Relational Algebra: {σ, π, ∪, −, ×, ρ}.',
    'R ∩ S = R − (R − S) is derived.',
    'Relational Algebra and Safe Tuple/Domain Relational Calculus have IDENTICAL expressive power (Codd’s theorem).',
  ],
  diagrams: [
    {
      id: 'relational-join-diagram',
      title: 'Inner vs Left / Right / Full Outer Join Coverage',
      caption:
        'Outer joins preserve unmatched tuples from the left, right, or both relations by padding missing attributes with NULL.',
      takeaway:
        'Inner join returns strictly matching pairs; outer joins never drop unmatched rows on the preserved side.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Natural Join Max/Min Tuples',
      problem: 'R(A, B) has 100 tuples (A is PK); S(A, C) has 250 tuples (A is FK referencing R). Find min and max rows of R ⋈ S.',
      steps: [
        'Every tuple of S references a valid row in R via FK (assuming non-null FK): each row of S matches EXACTLY 1 row of R.',
        'If FK allows NULL, min = 0; if FK is NOT NULL, min = 250 and max = 250.',
      ],
      answer: 'Max = 250 tuples (min = 0 if FK nullable, 250 if NOT NULL).',
    },
    {
      title: 'Example 2: Division Query Semantics',
      problem: 'Enrolled(sid, cid) ÷ CoreCourses(cid) returns which students?',
      steps: [
        'Division finds every sid such that for ALL cid ∈ CoreCourses, (sid, cid) ∈ Enrolled.',
      ],
      answer: 'Students enrolled in EVERY core course.',
    },
    {
      title: 'Example 3: Expressing Intersection Using Difference',
      problem: 'Write R ∩ S using only set difference (−).',
      steps: [
        'R − S gives tuples in R but NOT in S.',
        'Removing those from R leaves strictly tuples in BOTH R and S.',
      ],
      answer: 'R ∩ S = R − (R − S).',
    },
  ],
  simulationId: 'relational-algebra',
  preAssessment: [
    {
      id: 'ra-pre-1',
      question: 'Which Relational Algebra operator filters ROWS based on a condition?',
      options: ['Projection (π)', 'Selection (σ)', 'Union (∪)', 'Rename (ρ)'],
      correctIndex: 1,
      explanation: 'Selection (σ) filters horizontal rows; Projection (π) chooses vertical columns.',
    },
    {
      id: 'ra-pre-2',
      question: 'A minimal super key is called a:',
      options: ['Foreign key', 'Candidate key', 'Composite key', 'Secondary key'],
      correctIndex: 1,
      explanation: 'Removing any attribute from a candidate key destroys its uniqueness property.',
    },
    {
      id: 'ra-pre-3',
      question: 'Unlike SQL SELECT, Relational Algebra Projection (π) automatically:',
      options: ['Sorts output', 'Removes duplicate tuples', 'Adds NULL rows', 'Creates an index'],
      correctIndex: 1,
      explanation: 'Relational algebra is strictly set-based, eliminating duplicates automatically.',
    },
  ],
  postAssessment: [
    {
      id: 'ra-post-1',
      question: 'Which Relational Algebra operator directly answers “find students enrolled in ALL required courses”?',
      options: ['Natural Join', 'Selection', 'Division (÷)', 'Union'],
      correctIndex: 2,
      explanation: 'Division encodes universal quantification (“for all”) queries.',
    },
    {
      id: 'ra-post-2',
      question: 'Which operator is NOT in the minimal basic set {σ, π, ∪, −, ×, ρ}?',
      options: ['σ', '×', '⋈ (Natural Join)', '−'],
      correctIndex: 2,
      explanation: 'Natural join is derived using ×, σ, and π.',
    },
    {
      id: 'ra-post-3',
      question: 'What is the maximum number of tuples in R ⋈ S when |R| = 10, |S| = 20, and they share non-key attribute A?',
      options: ['10', '20', '30', '200'],
      correctIndex: 3,
      explanation: 'If every tuple in R and S shares the same value of A, natural join yields 10 × 20 = 200 tuples.',
    },
    {
      id: 'ra-post-4',
      question: 'Which language has the exact same expressive power as Relational Algebra?',
      options: ['C programming', 'Safe Tuple Relational Calculus', 'SQL with recursion', 'Regular expressions'],
      correctIndex: 1,
      explanation: 'Codd’s theorem proves RA ≡ Safe TRC ≡ Safe DRC.',
    },
  ],
};
