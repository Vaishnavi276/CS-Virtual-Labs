export const dbmsFundamentalsErLesson = {
  subjectId: 'databases',
  topicId: 'dbms-fundamentals-er',
  meta: {
    level: 'Foundational',
    estimatedTime: '40 min',
    prerequisites: ['Discrete Mathematics (sets and relations)'],
  },
  introduction: {
    paragraphs: [
      'A Database Management System (DBMS) centralizes persistent data with consistency, concurrency, recovery, and security guarantees. The three-schema architecture isolates user views from physical storage via logical and physical data independence.',
      'Entity-Relationship (ER) modeling captures conceptual domain requirements before mapping them cleanly into relational tables with minimal redundancy.',
    ],
    highlights: [
      { label: 'Architecture', value: 'External · Conceptual · Internal' },
      { label: 'ER Mapping', value: '1:1, 1:N, M:N Table Merging Rules' },
      { label: 'Includes Lab', value: 'Interactive ER Diagram Builder' },
    ],
  },
  objectives: [
    'Contrast logical and physical data independence across the three-schema architecture.',
    'Identify strong/weak entities, composite/multivalued/derived attributes, and participation constraints.',
    'Map ER diagrams to the MINIMUM number of relational tables accurately.',
  ],
  theory: [
    {
      id: 'er-mapping',
      heading: '1. Minimum Tables When Converting ER Diagrams to Relations',
      table: {
        caption: 'Table merging rules for binary relationship R between E1 and E2',
        headers: ['Cardinality & Participation', 'Minimum Tables', 'Merge Rule'],
        rows: [
          ['M : N (any participation)', '3', 'E1, E2, plus separate relation R(K1, K2)'],
          ['1 : N (partial on N side)', '2', 'Merge R into N-side entity table (FK = K1)'],
          ['1 : N (total on 1 side only)', '2', 'Merge R into N-side entity table'],
          ['1 : 1 (partial both)', '2', 'Merge R into either entity table'],
          ['1 : 1 (total both)', '1', 'Combine E1, R, E2 into a single table'],
        ],
      },
      bullets: [
        'Every multivalued attribute requires its own separate table (PK = entity key + attribute value).',
        'A weak entity ALWAYS merges with its identifying relationship (cannot stand alone without owner’s PK + partial key).',
        'Logical data independence: changing conceptual schema (e.g., adding a column/table) without breaking external views. Physical data independence: changing internal storage (indexes, file layout) without altering conceptual schema.',
      ],
    },
  ],
  definitions: [
    { term: 'Schema vs Instance', definition: 'Schema is the stable structural definition (intension); instance is the actual data snapshot at a moment in time (extension).' },
    { term: 'Weak Entity', definition: 'Entity lacking a standalone primary key; identified by combining its partial key with its owner entity’s primary key.' },
    { term: 'Total Participation', definition: 'Every entity instance in the set must participate in at least one relationship instance (double line in ER diagrams).' },
  ],
  keyConcepts: [
    'Rectangles represent entities, diamonds represent relationships, ovals represent attributes (double oval = multivalued, dashed = derived).',
    'A single-valued composite attribute flattens into separate columns inside the same entity table—no extra table needed.',
    'Physical data independence is far easier to achieve in practice than logical data independence.',
  ],
  diagrams: [
    {
      id: 'er-model-diagram',
      title: 'ER Diagram: Student — Enrolls (M:N) — Course',
      caption:
        'Strong entities Student and Course connect through an M:N relationship Enrolls with descriptive attribute Grade, requiring 3 relational tables.',
      takeaway:
        'M:N relationships always produce a junction table carrying both entities’ primary keys as a composite key.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Minimum Tables for Mixed ER Model',
      problem: 'Entities A, B, C: R1 is 1:N from A to B; R2 is M:N between B and C; A has a multivalued attribute M. Find minimum tables.',
      steps: [
        'Strong entities: A, B, C → 3 tables.',
        'R1 (1:N from A to B) merges into B (adds FK to A) → +0 tables.',
        'R2 (M:N between B and C) needs junction table → +1 table.',
        'Multivalued attribute M on A needs its own table → +1 table.',
      ],
      answer: 'Minimum 5 tables: A, B(with A_id), C, R2(B_id, C_id), A_M(A_id, M).',
    },
    {
      title: 'Example 2: Total 1:1 Relationship Merging',
      problem: 'Two entities Employee and Badge share a 1:1 relationship with total participation on both sides. How many tables suffice?',
      steps: [
        'Every Employee has exactly one Badge and every Badge belongs to exactly one Employee.',
        'Merge both entities and relationship attributes into a single relation.',
      ],
      answer: '1 table.',
    },
    {
      title: 'Example 3: Weak Entity Key Formation',
      problem: 'Employee(emp_id) owns weak entity Dependent(dep_name, age). What is the primary key of Dependent?',
      steps: [
        'Dependent’s partial key (discriminator) is dep_name.',
        'Combine with identifying owner’s primary key emp_id.',
      ],
      answer: 'Composite primary key: (emp_id, dep_name).',
    },
  ],
  simulationId: 'er-diagram-builder',
  preAssessment: [
    {
      id: 'db1-pre-1',
      question: 'In an ER diagram, which shape represents a relationship set?',
      options: ['Rectangle', 'Diamond', 'Ellipse', 'Triangle'],
      correctIndex: 1,
      explanation: 'Rectangles = entities, diamonds = relationships, ellipses = attributes.',
    },
    {
      id: 'db1-pre-2',
      question: 'Ability to change physical storage/indexes without rewriting the conceptual schema is called:',
      options: ['Logical data independence', 'Physical data independence', 'Referential integrity', 'Schema evolution'],
      correctIndex: 1,
      explanation: 'Physical independence isolates conceptual tables from internal file structures.',
    },
    {
      id: 'db1-pre-3',
      question: 'An M:N binary relationship between two strong entities requires at least how many relational tables?',
      options: ['1', '2', '3', '4'],
      correctIndex: 2,
      explanation: 'Both entity tables plus a separate junction table storing their primary keys.',
    },
  ],
  postAssessment: [
    {
      id: 'db1-post-1',
      question: 'Which attribute type ALWAYS requires creating an extra relational table when converting an ER diagram?',
      options: ['Composite single-valued', 'Derived', 'Multivalued', 'Simple primary key'],
      correctIndex: 2,
      explanation: 'Relational 1NF forbids storing sets/lists in one cell, so multivalued attributes need a dedicated table.',
    },
    {
      id: 'db1-post-2',
      question: 'A 1:N relationship from Department (1) to Employee (N) with partial participation on Employee merges cleanly into:',
      options: ['Department table', 'Employee table (adding dept_id FK)', 'Always a 3rd table', 'Cannot be mapped'],
      correctIndex: 1,
      explanation: 'Each employee references at most one department, avoiding multivalued foreign keys.',
    },
    {
      id: 'db1-post-3',
      question: 'In ER notation, a double ellipse denotes a:',
      options: ['Primary key', 'Derived attribute', 'Multivalued attribute', 'Composite attribute'],
      correctIndex: 2,
      explanation: 'Double ellipse = multivalued; dashed ellipse = derived; underlined text = key.',
    },
    {
      id: 'db1-post-4',
      question: 'Which of the following is the MINIMUM number of tables for two strong entities linked by a 1:1 relationship with total participation on both sides?',
      options: ['1', '2', '3', '4'],
      correctIndex: 0,
      explanation: 'Bijective 1-to-1 correspondence lets both entities merge cleanly into one table with zero NULLs.',
    },
  ],
};
