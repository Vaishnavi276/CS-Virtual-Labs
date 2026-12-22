export const normalizationFdsLesson = {
  subjectId: 'databases',
  topicId: 'normalization-fds',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Relational Model and Relational Algebra'],
  },
  introduction: {
    paragraphs: [
      'Poor schema design causes insertion, update, and deletion anomalies. Functional Dependencies (FDs) formalize attribute relationships so normalization can decompose tables cleanly into 2NF, 3NF, or BCNF while preserving lossless joins.',
    ],
    highlights: [
      { label: 'Core Tool', value: 'Attribute Closure X⁺ & Minimal Cover' },
      { label: 'BCNF vs 3NF', value: '3NF guarantees Lossless + DP' },
      { label: 'Includes Lab', value: 'FD Closure & Key Calculator' },
    ],
  },
  objectives: [
    'Compute attribute closure X⁺ and discover all candidate keys of a relation.',
    'Apply Armstrong’s axioms and compute canonical (minimal) covers.',
    'Determine highest normal form (1NF, 2NF, 3NF, BCNF) for any schema and FD set.',
    'Verify lossless-join and dependency-preserving decompositions.',
  ],
  theory: [
    {
      id: 'normal-forms',
      heading: '1. Normal Forms Hierarchy & Decomposition Guarantees',
      table: {
        caption: 'Strict inclusion: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF',
        headers: ['Normal Form', 'Condition on Every Non-Trivial FD X → Y', 'Guarantees'],
        rows: [
          ['1NF', 'All attribute values are atomic', 'No repeating groups'],
          ['2NF', 'No partial dependency (proper subset of CK → non-prime)', 'Eliminates partial redundancy'],
          ['3NF', 'X is a super key OR Y is a prime attribute', 'Lossless + Dependency Preserving'],
          ['BCNF', 'X MUST be a super key', 'Lossless (may lose DP!)'],
        ],
      },
      bullets: [
        'Armstrong’s Axioms (sound & complete): Reflexivity (Y ⊆ X ⇒ X→Y), Augmentation (X→Y ⇒ XZ→YZ), Transitivity (X→Y, Y→Z ⇒ X→Z).',
        'Lossless Join test (binary split R1, R2): R1 ∩ R2 must be a super key of R1 OR of R2.',
        'Any relation with strictly 2 attributes is AUTOMATICALLY in BCNF!',
        'Candidate key shortcut: attributes appearing ONLY on the LHS (or nowhere) must be in EVERY candidate key; attributes ONLY on the RHS (and not on LHS) are never in any candidate key.',
      ],
    },
  ],
  definitions: [
    { term: 'Attribute Closure (X⁺)', definition: 'Set of all attributes functionally determined by X under a given FD set F.' },
    { term: 'Prime Attribute', definition: 'An attribute belonging to at least one candidate key of the relation.' },
    { term: 'Minimal (Canonical) Cover', definition: 'Equivalent FD set with single-attribute RHS, no extraneous LHS attributes, and no redundant FDs.' },
    { term: 'Dependency Preservation', definition: 'Every FD of F can be enforced inside a single decomposed table without performing joins.' },
  ],
  keyConcepts: [
    '3NF synthesis algorithm ALWAYS produces a lossless AND dependency-preserving decomposition.',
    'BCNF decomposition is ALWAYS lossless, though occasionally some FD cannot be preserved.',
    'Update anomaly happens when a fact is duplicated across rows and updated only partially.',
  ],
  diagrams: [
    {
      id: 'normalization-levels-diagram',
      title: 'Normal Forms Hierarchy (1NF → 2NF → 3NF → BCNF)',
      caption:
        'Each higher normal form imposes stricter constraints on functional dependencies, eliminating progressively more redundancy.',
      takeaway:
        'BCNF eliminates all FD-driven redundancy; 3NF relaxes slightly to preserve every dependency without joins.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Attribute Closure & Candidate Key',
      problem: 'R(A, B, C, D) with F = {A → B, B → C, C → D}. Find A⁺ and all candidate keys.',
      steps: [
        'A⁺: start {A} → {A,B} → {A,B,C} → {A,B,C,D} = R.',
        'A never appears on the RHS, so A must be in every candidate key.',
        'Since A⁺ = R alone, A is the unique candidate key.',
      ],
      answer: 'Candidate key = {A}; A⁺ = {A, B, C, D}.',
    },
    {
      title: 'Example 2: Checking Highest Normal Form',
      problem: 'R(A, B, C) with F = {AB → C, C → B}. Find highest normal form.',
      steps: [
        'Candidate keys: AB⁺ = ABC, AC⁺ = ABC → CKs are {AB} and {AC}.',
        'Prime attributes: {A, B, C} (all attributes are prime!).',
        'Check C → B: C is NOT a super key (fails BCNF), yet B IS prime (passes 3NF!).',
      ],
      answer: 'Highest normal form is 3NF (NOT BCNF).',
    },
    {
      title: 'Example 3: Lossless Binary Decomposition Test',
      problem: 'Split R(A, B, C) with F = {A → B} into R1(A, B) and R2(A, C). Is it lossless?',
      steps: [
        'Intersection: R1 ∩ R2 = {A}.',
        'Check if {A} is a super key of R1(A, B): since A → B, A⁺ = {A, B} = R1.',
      ],
      answer: 'Yes — lossless join decomposition.',
    },
  ],
  simulationId: 'fd-closure',
  preAssessment: [
    {
      id: 'nf-pre-1',
      question: 'Which normal form allows a non-trivial FD X → Y where X is not a super key, as long as Y is a prime attribute?',
      options: ['1NF', '2NF', '3NF', 'BCNF'],
      correctIndex: 2,
      explanation: '3NF allows Y to be prime; BCNF strictly requires X to be a super key.',
    },
    {
      id: 'nf-pre-2',
      question: 'Every binary relation (having strictly 2 attributes) is ALWAYS in:',
      options: ['1NF only', '2NF only', '3NF only', 'BCNF'],
      correctIndex: 3,
      explanation: 'With 2 attributes {A, B}, any non-trivial FD is A→B or B→A, making its LHS a candidate key.',
    },
    {
      id: 'nf-pre-3',
      question: 'Which axiom states that if X → Y and Y → Z, then X → Z?',
      options: ['Reflexivity', 'Augmentation', 'Transitivity', 'Pseudo-transitivity'],
      correctIndex: 2,
      explanation: 'Transitivity is one of the three core Armstrong axioms.',
    },
  ],
  postAssessment: [
    {
      id: 'nf-post-1',
      question: 'For R(A, B, C) with F = {AB → C, C → B}, what is the highest normal form?',
      options: ['1NF', '2NF', '3NF', 'BCNF'],
      correctIndex: 2,
      explanation: 'CKs are {AB, AC}, so B is prime; C → B passes 3NF yet violates BCNF.',
    },
    {
      id: 'nf-post-2',
      question: 'Which decomposition guarantees BOTH lossless join AND dependency preservation for every FD set?',
      options: ['2NF only', '3NF', 'BCNF', 'None'],
      correctIndex: 1,
      explanation: '3NF always admits a lossless, dependency-preserving decomposition; BCNF may sacrifice DP.',
    },
    {
      id: 'nf-post-3',
      question: 'A decomposition of R into R1 and R2 is guaranteed lossless if R1 ∩ R2 is:',
      options: [
        'Empty',
        'A super key of R1 or of R2',
        'A non-prime attribute',
        'Strictly smaller than R1',
      ],
      correctIndex: 1,
      explanation: 'Either (R1 ∩ R2) → R1 or (R1 ∩ R2) → R2 must hold in F⁺.',
    },
    {
      id: 'nf-post-4',
      question: 'In R(A, B, C, D) with F = {A → B, B → C}, which attributes MUST belong to every candidate key?',
      options: ['{A}', '{A, D}', '{B, C}', '{D}'],
      correctIndex: 1,
      explanation: 'Neither A nor D ever appears on the RHS of any FD, so no other attributes can derive them.',
    },
  ],
};
