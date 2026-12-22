export const contextFreeGrammarsLesson = {
  subjectId: 'theory-of-computation',
  topicId: 'context-free-grammars',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Regular Expressions and Regular Languages'],
  },
  introduction: {
    paragraphs: [
      'Context-Free Grammars (CFGs) describe nested, recursive structures such as balanced parentheses, arithmetic expressions, and programming-language syntax—going strictly beyond the power of regular expressions.',
      'GATE CS tests leftmost vs rightmost derivations, parse tree ambiguity, eliminating useless/ε/unit productions, Chomsky Normal Form (CNF), and Greibach Normal Form (GNF).',
    ],
    highlights: [
      { label: 'Grammar', value: 'G = (V, T, P, S)' },
      { label: 'Normal Forms', value: 'CNF (A→BC|a) & GNF (A→aα)' },
      { label: 'Includes Lab', value: 'CFG Derivation & Parse Tree Lab' },
    ],
  },
  objectives: [
    'Construct leftmost derivations, rightmost derivations, and parse trees for a given CFG.',
    'Identify ambiguous grammars and inherently ambiguous languages.',
    'Simplify CFGs in the exact safe order: remove ε → unit → useless productions.',
    'Convert CFGs into Chomsky Normal Form (CNF) and Greibach Normal Form (GNF).',
  ],
  theory: [
    {
      id: 'cfg-normal-forms',
      heading: '1. Simplification Order & Normal Forms',
      table: {
        caption: 'Allowed production shapes in standard CFG normal forms',
        headers: ['Normal Form', 'Permitted Rules', 'Key Application'],
        rows: [
          ['Chomsky Normal Form (CNF)', 'A → BC  or  A → a  (S → ε if ε ∈ L)', 'CYK parsing in O(n³)'],
          ['Greibach Normal Form (GNF)', 'A → aα  (a ∈ T, α ∈ V*)', 'Direct CFG → PDA conversion'],
        ],
      },
      bullets: [
        'A grammar is ambiguous if some string w ∈ L(G) has TWO distinct parse trees (equivalently, two distinct leftmost derivations).',
        'Correct simplification order: (1) eliminate ε-productions, (2) eliminate unit productions (A → B), (3) eliminate non-generating then unreachable (useless) symbols.',
        'In CNF, any derivation of a string of length n ≥ 1 takes EXACTLY 2n − 1 derivation steps!',
        'CFLs are closed under union, concatenation, Kleene star, reversal, and intersection with regular languages—NOT closed under intersection or complementation.',
      ],
    },
  ],
  definitions: [
    { term: 'Leftmost / Rightmost Derivation', definition: 'Replacing strictly the leftmost (or rightmost) non-terminal at every derivation step.' },
    { term: 'Ambiguous Grammar', definition: 'A CFG producing at least two distinct parse trees for some terminal string.' },
    { term: 'Inherently Ambiguous CFL', definition: 'A context-free language for which NO unambiguous CFG exists (e.g., {aⁱbʲcᵏ | i=j or j=k}).' },
    { term: 'Unit Production', definition: 'A rule of the form A → B where both A and B are single non-terminals.' },
  ],
  keyConcepts: [
    'Ambiguity is a property of a GRAMMAR; inherent ambiguity is a property of a LANGUAGE.',
    'Disambiguating arithmetic expressions encodes precedence (E→E+T|T, T→T*F|F) and associativity (left-recursive for left-associative).',
    'Checking whether an arbitrary CFG is ambiguous is UNDECIDABLE.',
  ],
  diagrams: [
    {
      id: 'cfg-parse-tree-diagram',
      title: 'Parse Tree for E → E + E | E * E | id on "id + id * id"',
      caption:
        'Unambiguous precedence layering evaluates multiplication deeper in the tree so it binds tighter than addition.',
      takeaway:
        'Every internal node is a non-terminal; reading the leaves left-to-right yields the derived terminal string.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Proving Ambiguity of E → E + E | E * E | id',
      problem: 'Show that w = "id + id * id" has two distinct leftmost derivations.',
      steps: [
        'Derivation 1 (× binds tighter): E ⇒ E+E ⇒ id+E ⇒ id+E*E ⇒ id+id*E ⇒ id+id*id.',
        'Derivation 2 (+ binds tighter): E ⇒ E*E ⇒ E+E*E ⇒ id+E*E ⇒ id+id*E ⇒ id+id*id.',
        'Both yield distinct parse trees (root + vs root *).',
      ],
      answer: 'The grammar is ambiguous.',
    },
    {
      title: 'Example 2: CNF Derivation Step Count',
      problem: 'How many derivation steps does a CNF grammar take to derive a string of length n = 6?',
      steps: [
        'n − 1 binary rules (A → BC) expand S into 6 non-terminals.',
        'n terminal rules (A → a) convert those 6 non-terminals into terminals.',
        'Total = 2n − 1 = 2(6) − 1 = 11 steps.',
      ],
      answer: '11 steps (always 2n − 1).',
    },
    {
      title: 'Example 3: Eliminating ε-Productions',
      problem: 'Remove nullable production B → ε from S → ABa, A → a, B → b | ε.',
      steps: [
        'Only B is nullable.',
        'In S → ABa, add a variant with B omitted: S → ABa | Aa.',
        'Drop B → ε, leaving B → b.',
      ],
      answer: 'S → ABa | Aa,  A → a,  B → b.',
    },
  ],
  simulationId: 'cfg-derivation',
  preAssessment: [
    {
      id: 'cfg-pre-1',
      question: 'A grammar is called ambiguous if some string in its language has:',
      options: [
        'More than 3 symbols',
        'At least two distinct parse trees',
        'Both leftmost and rightmost derivations',
        'An ε-production',
      ],
      correctIndex: 1,
      explanation: 'Every string has both a leftmost and rightmost derivation; ambiguity means ≥ 2 distinct parse trees.',
    },
    {
      id: 'cfg-pre-2',
      question: 'Which production shape is valid in Chomsky Normal Form (CNF)?',
      options: ['A → aB', 'A → BCD', 'A → BC', 'A → B'],
      correctIndex: 2,
      explanation: 'CNF restricts rules to two non-terminals (A → BC) or a single terminal (A → a).',
    },
    {
      id: 'cfg-pre-3',
      question: 'Context-Free Languages are NOT closed under which operation?',
      options: ['Union', 'Concatenation', 'Intersection', 'Reversal'],
      correctIndex: 2,
      explanation: '{aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ}, which is not context-free.',
    },
  ],
  postAssessment: [
    {
      id: 'cfg-post-1',
      question: 'How many steps does a CNF grammar take to derive any terminal string of length n = 10?',
      options: ['10', '18', '19', '20'],
      correctIndex: 2,
      explanation: 'CNF always requires 2n − 1 steps: 2(10) − 1 = 19.',
    },
    {
      id: 'cfg-post-2',
      question: 'Which production shape characterizes Greibach Normal Form (GNF)?',
      options: ['A → BC', 'A → aα (a ∈ T, α ∈ V*)', 'A → αa', 'A → B'],
      correctIndex: 1,
      explanation: 'Every GNF rule begins with a single terminal followed by zero or more non-terminals.',
    },
    {
      id: 'cfg-post-3',
      question: 'What is the intersection of a Context-Free Language with a Regular Language?',
      options: ['Always Regular', 'Always Context-Free', 'Always Undecidable', 'Never Context-Free'],
      correctIndex: 1,
      explanation: 'Product construction of a PDA and a DFA yields a valid PDA, proving CFL ∩ Regular is always CFL.',
    },
    {
      id: 'cfg-post-4',
      question: 'In what safe order should you simplify a CFG?',
      options: [
        'Useless → Unit → ε',
        'ε → Unit → Useless',
        'Unit → Useless → ε',
        'Any order always gives the same result',
      ],
      correctIndex: 1,
      explanation: 'Removing ε can introduce unit rules, and removing unit rules can leave unreachable symbols.',
    },
  ],
};
