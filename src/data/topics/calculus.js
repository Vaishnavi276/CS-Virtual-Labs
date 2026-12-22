export const calculusLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'calculus',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['High-school algebra and trigonometry'],
  },
  introduction: {
    paragraphs: [
      'Calculus underpins algorithm optimization, asymptotic limit comparisons, continuous probability densities, and machine learning gradient descent.',
      'GATE CS tests evaluating indeterminate limits with L’Hôpital’s rule, continuity and differentiability checks, Rolle’s and Lagrange’s Mean Value theorems, local extrema via derivative tests, and definite integration.',
    ],
    highlights: [
      { label: 'Limits', value: 'L’Hôpital & Standard Forms' },
      { label: 'Theorems', value: 'Rolle’s & Lagrange’s MVT' },
      { label: 'Optimization', value: '1st & 2nd Derivative Tests' },
    ],
  },
  objectives: [
    'Evaluate limits involving 0/0, ∞/∞, and 1^∞ indeterminate forms.',
    'Check continuity and differentiability at piecewise boundaries.',
    'Apply Rolle’s theorem and Lagrange’s Mean Value theorem.',
    'Identify local maxima, minima, and inflection points, and evaluate definite integrals.',
  ],
  theory: [
    {
      id: 'limits-continuity',
      heading: '1. Standard Limits, Continuity & Differentiability',
      bullets: [
        'limₓ→₀ (sin x) / x = 1,  limₓ→₀ (1 − cos x) / x² = 1/2,  limₓ→₀ (eˣ − 1) / x = 1.',
        'For 1^∞ form: lim f(x)^g(x) = exp(lim g(x)·(f(x) − 1)).',
        'L’Hôpital’s Rule (0/0 or ∞/∞): lim f(x)/g(x) = lim f′(x)/g′(x) when the RHS limit exists.',
        'Differentiability implies continuity, but continuity does NOT imply differentiability (e.g., f(x) = |x| at x = 0).',
      ],
    },
    {
      id: 'mvt-extrema',
      heading: '2. Mean Value Theorems, Extrema & Integration',
      table: {
        caption: 'Summary of key single-variable theorems',
        headers: ['Theorem', 'Hypotheses on [a, b]', 'Conclusion'],
        rows: [
          ['Rolle’s', 'Cont. on [a,b], diff. on (a,b), f(a) = f(b)', '∃ c ∈ (a,b) with f′(c) = 0'],
          ['Lagrange MVT', 'Cont. on [a,b], diff. on (a,b)', '∃ c ∈ (a,b) with f′(c) = (f(b)−f(a))/(b−a)'],
          ['2nd Deriv. Test', 'f′(c) = 0 and f″(c) exists', 'f″<0: local max; f″>0: local min'],
        ],
      },
      bullets: [
        'Fundamental Theorem of Calculus: d/dx ∫ₐˣ f(t) dt = f(x); ∫ₐᵇ f(x) dx = F(b) − F(a).',
        'Symmetry shortcut: for odd f(x), ∫₋ₐᵃ f(x) dx = 0; for even f(x), ∫₋ₐᵃ f(x) dx = 2 ∫₀ᵃ f(x) dx.',
        'King’s property: ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx.',
      ],
    },
  ],
  definitions: [
    { term: 'Indeterminate Form', definition: 'A limit expression (such as 0/0, ∞/∞, 0·∞, ∞−∞, 1^∞, 0⁰, ∞⁰) whose value depends on the specific functions involved.' },
    { term: 'Critical Point', definition: 'An interior domain point c where f′(c) = 0 or f′(c) does not exist.' },
    { term: 'Inflection Point', definition: 'A point where a curve changes concavity (f″ changes sign).' },
    { term: 'Improper Integral', definition: 'A definite integral with an infinite limit or an integrand blowing up on the interval.' },
  ],
  keyConcepts: [
    'Always verify that a limit is actually 0/0 or ∞/∞ before applying L’Hôpital’s rule.',
    'Taylor expansion of eˣ, sin x, and ln(1 + x) around 0 is often faster than repeated L’Hôpital differentiation.',
    'To find global extrema on a closed interval [a, b], compare f at all critical points AND both endpoints a, b.',
  ],
  diagrams: [
    {
      id: 'calculus-mvt-diagram',
      title: 'Lagrange’s Mean Value Theorem Geometry',
      caption:
        'At some interior point c ∈ (a, b), the tangent line to f(x) has the exact same slope as the secant line connecting (a, f(a)) and (b, f(b)).',
      takeaway:
        'Average rate of change over [a, b] must equal the instantaneous derivative at least once inside (a, b).',
    },
  ],
  examples: [
    {
      title: 'Example 1: Finding Local Extrema',
      problem: 'Find the local maximum and local minimum values of f(x) = x³ − 3x² + 4.',
      steps: [
        'Differentiate: f′(x) = 3x² − 6x = 3x(x − 2). Set f′(x) = 0 → critical points x = 0 and x = 2.',
        'Second derivative: f″(x) = 6x − 6.',
        'At x = 0: f″(0) = −6 < 0 → local maximum, f(0) = 4.',
        'At x = 2: f″(2) = +6 > 0 → local minimum, f(2) = 8 − 12 + 4 = 0.',
      ],
      answer: 'Local max = 4 at x = 0; Local min = 0 at x = 2.',
    },
    {
      title: 'Example 2: Evaluating a 1^∞ Limit',
      problem: 'Evaluate limₓ→∞ (1 + 3/x)^(2x).',
      steps: [
        'This is of the indeterminate form 1^∞.',
        'Use exp(lim g(x)·(f(x) − 1)) = exp(lim 2x · (3/x)).',
        'Simplify exponent: lim 6 = 6.',
      ],
      answer: 'e⁶',
    },
  ],
  preAssessment: [
    {
      id: 'ca-pre-1',
      question: 'What is limₓ→₀ (sin x) / x?',
      options: ['0', '1', '∞', 'Undefined'],
      correctIndex: 1,
      explanation: 'Standard trigonometric limit equals 1 (for x in radians).',
    },
    {
      id: 'ca-pre-2',
      question: 'Which statement about f(x) = |x| at x = 0 is true?',
      options: [
        'Neither continuous nor differentiable',
        'Continuous, not differentiable',
        'Differentiable, not continuous',
        'Both continuous and differentiable',
      ],
      correctIndex: 1,
      explanation: 'The left derivative is −1 and the right derivative is +1, so it is continuous but not differentiable at 0.',
    },
    {
      id: 'ca-pre-3',
      question: 'What is the value of ∫₋₂² x³ dx?',
      options: ['0', '4', '8', '16'],
      correctIndex: 0,
      explanation: 'x³ is an odd function integrated over a symmetric interval [−2, 2], so the integral equals 0.',
    },
  ],
  postAssessment: [
    {
      id: 'ca-post-1',
      question: 'Evaluate limₓ→₀ (1 − cos x) / x².',
      options: ['0', '1/2', '1', '2'],
      correctIndex: 1,
      explanation: 'Applying L’Hôpital twice gives lim (sin x)/(2x) = 1/2.',
    },
    {
      id: 'ca-post-2',
      question: 'At x = 2, the function f(x) = x³ − 3x² + 4 has a:',
      options: ['Local maximum', 'Local minimum', 'Inflection point', 'Discontinuity'],
      correctIndex: 1,
      explanation: 'f′(2) = 0 and f″(2) = 6 > 0, confirming a local minimum.',
    },
    {
      id: 'ca-post-3',
      question: 'Evaluate limₓ→∞ (1 + 2/x)^(5x).',
      options: ['e²', 'e⁵', 'e⁷', 'e¹⁰'],
      correctIndex: 3,
      explanation: 'exp(lim 5x · 2/x) = e¹⁰.',
    },
    {
      id: 'ca-post-4',
      question: 'What is ∫₀^π sin(x) dx?',
      options: ['0', '1', '2', 'π'],
      correctIndex: 2,
      explanation: '[−cos x]₀^π = −(−1) − (−1) = 2.',
    },
  ],
};
