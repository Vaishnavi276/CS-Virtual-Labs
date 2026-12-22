export const setsRelationsFunctionsLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'sets-relations-functions',
  meta: {
    level: 'Foundational',
    estimatedTime: '45 min',
    prerequisites: ['Propositional and First-Order Logic'],
  },
  introduction: {
    paragraphs: [
      'Sets, relations, and functions provide the structural vocabulary for all of discrete computer science—from formal language definitions and relational database tables to graph adjacency matrices and algorithm mappings.',
      'GATE CS regularly tests counting specific types of relations (reflexive, symmetric, antisymmetric, equivalence), computing partitions via Bell numbers, and counting injective or surjective functions.',
    ],
    highlights: [
      { label: 'Power Set', value: '|P(A)| = 2ⁿ' },
      { label: 'Relations', value: 'Equivalence & Partitions (Bₙ)' },
      { label: 'Functions', value: 'Injective, Surjective & Bijective' },
    ],
  },
  objectives: [
    'Compute set operations, cardinalities, and power-set properties.',
    'Classify binary relations as reflexive, irreflexive, symmetric, antisymmetric, and transitive.',
    'Count the number of relations of each property on an n-element set.',
    'Calculate the number of total, injective, surjective, and bijective functions between finite sets.',
  ],
  theory: [
    {
      id: 'relation-counts',
      heading: '1. Properties & Counting of Relations on a Set of Size n',
      paragraphs: [
        'A binary relation R on set A (|A| = n) is a subset of A × A, represented visually as an n × n Boolean matrix.',
      ],
      table: {
        caption: 'Exact counts of relations on an n-element set',
        headers: ['Relation Type', 'Defining Condition', 'Count on n Elements'],
        rows: [
          ['Total relations', 'Any R ⊆ A × A', '2^(n²)'],
          ['Reflexive', '∀a, (a,a) ∈ R', '2^(n² − n)'],
          ['Irreflexive', '∀a, (a,a) ∉ R', '2^(n² − n)'],
          ['Symmetric', '(a,b)∈R ⇒ (b,a)∈R', '2^(n(n+1)/2)'],
          ['Antisymmetric', '(a,b),(b,a)∈R ⇒ a=b', '2ⁿ · 3^(n(n−1)/2)'],
          ['Equivalence', 'Refl. + Symm. + Trans.', 'Bell number Bₙ (B₃ = 5, B₄ = 15)'],
        ],
      },
      bullets: [
        'A relation can be both symmetric and antisymmetric (any subset of the diagonal {(a, a)}).',
        'Equivalence relations on A are in 1-to-1 correspondence with partitions of A into non-empty disjoint subsets.',
        'If R₁ and R₂ are equivalence relations, R₁ ∩ R₂ is always an equivalence relation, whereas R₁ ∪ R₂ need not be transitive.',
      ],
    },
    {
      id: 'functions',
      heading: '2. Functions & Mappings (|A| = m, |B| = n)',
      paragraphs: [
        'A function f: A → B assigns every element of domain A to exactly one element of codomain B.',
      ],
      table: {
        caption: 'Counting functions from A (size m) to B (size n)',
        headers: ['Function Type', 'Requirement', 'Formula'],
        rows: [
          ['Total functions', 'Every a ∈ A maps once', 'nᵐ'],
          ['Injective (one-to-one)', 'm ≤ n; distinct outputs', 'P(n, m) = n! / (n − m)!'],
          ['Surjective (onto)', 'm ≥ n; range = B', '∑ₖ₌₀ⁿ (−1)ᵏ C(n, k) (n − k)ᵐ'],
          ['Bijective', 'm = n; both 1-1 & onto', 'n!'],
        ],
      },
    },
  ],
  definitions: [
    { term: 'Equivalence Relation', definition: 'A binary relation that is reflexive, symmetric, and transitive.' },
    { term: 'Partition of a Set', definition: 'A collection of non-empty, pairwise disjoint subsets whose union equals the entire set.' },
    { term: 'Bell Number (Bₙ)', definition: 'The total number of distinct partitions (and equivalence relations) of an n-element set: B₀=1, B₁=1, B₂=2, B₃=5, B₄=15.' },
    { term: 'Injective Function', definition: 'A function where f(x) = f(y) implies x = y (no two inputs share an output).' },
    { term: 'Surjective Function', definition: 'A function where every element in the codomain has at least one pre-image in the domain.' },
    { term: 'Symmetric Difference (A ⊕ B)', definition: 'Elements belonging to A or B, but not both: (A − B) ∪ (B − A).' },
  ],
  keyConcepts: [
    'Symmetric + reflexive count = 2^(n(n−1)/2) because diagonal entries are fixed to 1.',
    'The intersection of two reflexive, symmetric, antisymmetric, or transitive relations preserves that property.',
    'Number of onto functions for m = n + 1, |B| = n equals C(n+1, 2) · n!.',
    'If f: A → B is invertible, it must be bijective, and (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.',
  ],
  diagrams: [
    {
      id: 'set-venn-diagram',
      title: 'Two-Set Partition & Symmetric Difference',
      caption:
        'A ∪ B splits cleanly into three disjoint regions: A − B, A ∩ B, and B − A, giving |A ∪ B| = |A| + |B| − |A ∩ B|.',
      takeaway:
        'Symmetric difference A ⊕ B excludes the overlap A ∩ B and matches Boolean XOR on membership bits.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Counting Onto Functions',
      problem: 'How many surjective (onto) functions exist from a 4-element set A to a 2-element set B?',
      steps: [
        'Total functions from A to B = 2⁴ = 16.',
        'Functions that miss element b₁ (all map to b₂) = 1⁴ = 1.',
        'Functions that miss element b₂ (all map to b₁) = 1⁴ = 1.',
        'Subtract constant functions: 16 − 2 = 14.',
      ],
      answer: '14 onto functions',
    },
    {
      title: 'Example 2: Reflexive and Symmetric Relations',
      problem: 'How many relations on A = {1, 2, 3} are both reflexive and symmetric?',
      steps: [
        'Diagonal pairs (1,1), (2,2), (3,3) must all be included (1 choice each).',
        'Off-diagonal unordered pairs are {1,2}, {1,3}, {2,3} — that is n(n−1)/2 = 3 pairs.',
        'Each unordered pair is either both included or both excluded (2 choices each): 2³ = 8.',
      ],
      answer: '8 relations',
    },
  ],
  preAssessment: [
    {
      id: 'srf-pre-1',
      question: 'If |A| = 5, what is the cardinality of the power set P(A)?',
      options: ['10', '25', '32', '64'],
      correctIndex: 2,
      explanation: 'A set with n elements has 2ⁿ subsets. For n = 5, 2⁵ = 32.',
    },
    {
      id: 'srf-pre-2',
      question: 'Which property must an equivalence relation satisfy along with reflexivity and symmetry?',
      options: ['Antisymmetry', 'Transitivity', 'Irreflexivity', 'Asymmetry'],
      correctIndex: 1,
      explanation: 'An equivalence relation is defined as reflexive, symmetric, and transitive.',
    },
    {
      id: 'srf-pre-3',
      question: 'How many bijections exist from a 4-element set onto itself?',
      options: ['4', '16', '24', '256'],
      correctIndex: 2,
      explanation: 'Bijections on an n-element set are permutations: 4! = 24.',
    },
  ],
  postAssessment: [
    {
      id: 'srf-post-1',
      question: 'How many equivalence relations exist on a set with 3 elements?',
      options: ['3', '5', '6', '8'],
      correctIndex: 1,
      explanation: 'The count equals the 3rd Bell number B₃ = 5, corresponding to the 5 partitions of a 3-element set.',
    },
    {
      id: 'srf-post-2',
      question: 'How many antisymmetric relations exist on a set of size 2?',
      options: ['8', '9', '12', '16'],
      correctIndex: 2,
      explanation: '2ⁿ · 3^(n(n−1)/2) = 2² · 3¹ = 4 × 3 = 12.',
    },
    {
      id: 'srf-post-3',
      question: 'If |A| = 3 and |B| = 5, how many injective (one-to-one) functions f: A → B exist?',
      options: ['15', '60', '125', '243'],
      correctIndex: 1,
      explanation: 'P(5, 3) = 5 × 4 × 3 = 60.',
    },
    {
      id: 'srf-post-4',
      question: 'If R₁ and R₂ are two equivalence relations on set A, which is ALWAYS an equivalence relation?',
      options: ['R₁ ∪ R₂', 'R₁ ∩ R₂', 'R₁ − R₂', 'R₁ ⊕ R₂'],
      correctIndex: 1,
      explanation: 'Intersection preserves reflexivity, symmetry, and transitivity; union may fail transitivity.',
    },
  ],
};
