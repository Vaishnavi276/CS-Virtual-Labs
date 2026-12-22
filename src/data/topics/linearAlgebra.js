export const linearAlgebraLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'linear-algebra',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Basic matrix operations and determinants'],
  },
  introduction: {
    paragraphs: [
      'Linear algebra powers machine learning, computer graphics, network analysis (PageRank), and solving large systems of equations. Matrices represent linear transformations, while eigenvalues and eigenvectors reveal the directions that remain invariant under those transformations.',
      'GATE CS strongly emphasizes matrix rank, Rouché-Capelli solution consistency, trace/determinant eigenvalue shortcuts, the Cayley-Hamilton theorem, and LU decomposition.',
    ],
    highlights: [
      { label: 'Consistency', value: 'rank(A) = rank([A | b])' },
      { label: 'Eigenvalues', value: '∑λᵢ = tr(A), ∏λᵢ = det(A)' },
      { label: 'Theorem', value: 'Cayley-Hamilton: p(A) = 0' },
    ],
  },
  objectives: [
    'Compute matrix rank via row echelon form and classify solutions of Ax = b.',
    'Calculate eigenvalues and eigenvectors and use trace/determinant shortcuts.',
    'Apply the rank-nullity theorem and Cayley-Hamilton theorem.',
    'Identify symmetric, orthogonal, and diagonalizable matrices and understand LU decomposition.',
  ],
  theory: [
    {
      id: 'rank-systems',
      heading: '1. Rank & Consistency of Linear Systems (Ax = b)',
      paragraphs: [
        'For an m × n matrix A, the rank is the number of linearly independent rows (or columns), and equals the number of non-zero pivot rows in row echelon form.',
      ],
      table: {
        caption: 'Rouché-Capelli classification for Ax = b (n unknowns)',
        headers: ['Rank Condition', 'System Status', 'Number of Solutions'],
        rows: [
          ['rank(A) ≠ rank([A | b])', 'Inconsistent', 'No solution'],
          ['rank(A) = rank([A | b]) = n', 'Consistent (full rank)', 'Unique solution'],
          ['rank(A) = rank([A | b]) < n', 'Consistent (rank deficient)', 'Infinite solutions (n − r free vars)'],
        ],
      },
      bullets: [
        'Rank-Nullity Theorem: rank(A) + nullity(A) = n (number of columns).',
        'For homogeneous Ax = 0, a non-trivial solution exists iff rank(A) < n (for square A, iff det(A) = 0).',
      ],
    },
    {
      id: 'eigenvalues',
      heading: '2. Eigenvalues, Eigenvectors & Special Matrices',
      paragraphs: [
        'A non-zero vector v is an eigenvector of square matrix A with eigenvalue λ if Av = λv. Eigenvalues are roots of the characteristic equation det(A − λI) = 0.',
      ],
      bullets: [
        'Sum of eigenvalues = trace(A) = ∑ aᵢᵢ; Product of eigenvalues = det(A).',
        'If λ is an eigenvalue of A, then λᵏ is an eigenvalue of Aᵏ, and 1/λ is an eigenvalue of A⁻¹ (if invertible).',
        'Eigenvalues of a triangular matrix are simply its diagonal entries.',
        'Cayley-Hamilton Theorem: every square matrix satisfies its own characteristic polynomial.',
        'Real symmetric matrices always have real eigenvalues and orthogonal eigenvectors for distinct λ.',
        'LU decomposition factors a matrix into lower-triangular L and upper-triangular U for efficient solving via forward/back substitution.',
      ],
    },
  ],
  definitions: [
    { term: 'Rank of a Matrix', definition: 'Maximum number of linearly independent rows or columns; equivalently, the order of the largest non-vanishing minor.' },
    { term: 'Null Space (Kernel)', definition: 'The vector subspace {x ∈ ℝⁿ | Ax = 0}; its dimension is the nullity.' },
    { term: 'Orthogonal Matrix', definition: 'A square real matrix Q satisfying QᵀQ = I (so Q⁻¹ = Qᵀ) and |det(Q)| = 1.' },
    { term: 'Diagonalizable Matrix', definition: 'An n × n matrix with n linearly independent eigenvectors, writable as A = PDP⁻¹.' },
  ],
  keyConcepts: [
    'rank(AB) ≤ min(rank(A), rank(B)).',
    'A matrix with n distinct eigenvalues is always diagonalizable.',
    'For a rank-1 matrix uvᵀ, its only potentially non-zero eigenvalue is trace(uvᵀ) = vᵀu.',
  ],
  diagrams: [
    {
      id: 'eigen-transform-diagram',
      title: 'Geometric Meaning of an Eigenvector',
      caption:
        'Under a linear transformation A, general vector x rotates and scales, while eigenvector v only scales along its own span (Av = λv).',
      takeaway:
        'Eigenvectors identify the invariant axes of a matrix transformation.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Eigenvalues via Trace and Determinant',
      problem: 'Find the eigenvalues of A = [[4, 1], [2, 3]].',
      steps: [
        'Trace(A) = 4 + 3 = 7 → λ₁ + λ₂ = 7.',
        'Det(A) = (4)(3) − (1)(2) = 10 → λ₁ · λ₂ = 10.',
        'Characteristic equation: λ² − 7λ + 10 = 0 → (λ − 5)(λ − 2) = 0.',
      ],
      answer: 'λ₁ = 5, λ₂ = 2.',
    },
    {
      title: 'Example 2: Rank-Nullity Application',
      problem: 'A 4 × 6 matrix A has rank 3. Find the dimension of its null space.',
      steps: [
        'Number of columns n = 6.',
        'Apply rank-nullity: nullity(A) = n − rank(A) = 6 − 3 = 3.',
      ],
      answer: 'Nullity = 3.',
    },
  ],
  preAssessment: [
    {
      id: 'la-pre-1',
      question: 'For a square matrix A, det(A) = 0 implies that A is:',
      options: ['Orthogonal', 'Singular (non-invertible)', 'Symmetric', 'Diagonal'],
      correctIndex: 1,
      explanation: 'A matrix is invertible iff its determinant is non-zero; det(A) = 0 means A is singular.',
    },
    {
      id: 'la-pre-2',
      question: 'The sum of the eigenvalues of a square matrix equals its:',
      options: ['Determinant', 'Rank', 'Trace', 'Nullity'],
      correctIndex: 2,
      explanation: 'The sum of eigenvalues always equals the sum of main-diagonal entries (trace).',
    },
    {
      id: 'la-pre-3',
      question: 'The eigenvalues of an upper-triangular matrix are:',
      options: [
        'All zero',
        'Its main-diagonal entries',
        'Its first-row entries',
        'All equal to 1',
      ],
      correctIndex: 1,
      explanation: 'det(A − λI) for a triangular matrix is the product of (aᵢᵢ − λ), giving roots λ = aᵢᵢ.',
    },
  ],
  postAssessment: [
    {
      id: 'la-post-1',
      question: 'If A is a 3 × 3 matrix with eigenvalues 2, −3, and 4, what is det(A²)?',
      options: ['−24', '24', '576', '144'],
      correctIndex: 2,
      explanation: 'det(A) = 2 × (−3) × 4 = −24. Hence det(A²) = (det(A))² = (−24)² = 576.',
    },
    {
      id: 'la-post-2',
      question: 'A system Ax = b with 4 unknowns satisfies rank(A) = rank([A | b]) = 3. How many solutions does it have?',
      options: ['No solution', 'Unique solution', 'Infinitely many solutions', 'Exactly 3 solutions'],
      correctIndex: 2,
      explanation: 'Since rank(A) = rank([A | b]) < n (3 < 4), the system is consistent with 1 free variable and infinitely many solutions.',
    },
    {
      id: 'la-post-3',
      question: 'What is the rank of the 3 × 3 matrix A = uvᵀ where u = [1, 2, 3]ᵀ and v = [4, 5, 6]ᵀ?',
      options: ['0', '1', '2', '3'],
      correctIndex: 1,
      explanation: 'Every column is a scalar multiple of u, so a non-zero outer product uvᵀ always has rank 1.',
    },
    {
      id: 'la-post-4',
      question: 'Which statement is TRUE for every real symmetric matrix?',
      options: [
        'Its determinant is positive',
        'All its eigenvalues are real',
        'It is always invertible',
        'Its trace is zero',
      ],
      correctIndex: 1,
      explanation: 'By the spectral theorem, real symmetric matrices have strictly real eigenvalues and are orthogonally diagonalizable.',
    },
  ],
};
