export const probabilityStatisticsLesson = {
  subjectId: 'engineering-mathematics',
  topicId: 'probability-and-statistics',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Combinatorics', 'Calculus'],
  },
  introduction: {
    paragraphs: [
      'Probability and statistics model uncertainty in randomized algorithms, queueing systems, network packet loss, caching behavior, and machine learning.',
      'GATE CS consistently tests conditional probability, Bayes’ theorem, linearity of expectation, variance properties, and standard discrete and continuous distributions (Uniform, Binomial, Poisson, Exponential, and Normal).',
    ],
    highlights: [
      { label: 'Core Rule', value: 'Bayes’ Theorem & Total Prob.' },
      { label: 'Moments', value: 'Var(X) = E[X²] − (E[X])²' },
      { label: 'Distributions', value: 'Binomial, Poisson, Exp, Normal' },
    ],
  },
  objectives: [
    'Compute conditional probabilities and apply Bayes’ theorem to update beliefs.',
    'Calculate expectation, variance, and standard deviation for discrete and continuous random variables.',
    'Apply linearity of expectation even when random variables are dependent.',
    'Identify mean, variance, and characteristic properties of Uniform, Binomial, Poisson, Exponential, and Normal distributions.',
  ],
  theory: [
    {
      id: 'bayes-moments',
      heading: '1. Conditional Probability, Bayes’ Theorem & Moments',
      bullets: [
        'Conditional probability: P(A | B) = P(A ∩ B) / P(B). Events A, B are independent iff P(A ∩ B) = P(A)P(B).',
        'Bayes’ theorem: P(Aᵢ | B) = P(B | Aᵢ)P(Aᵢ) / ∑ⱼ P(B | Aⱼ)P(Aⱼ).',
        'Linearity of expectation (ALWAYS holds): E[aX + bY + c] = aE[X] + bE[Y] + c.',
        'Variance: Var(X) = E[X²] − (E[X])², and Var(aX + b) = a² Var(X). For independent X, Y: Var(X + Y) = Var(X) + Var(Y).',
      ],
    },
    {
      id: 'distributions',
      heading: '2. Standard Probability Distributions',
      table: {
        caption: 'Mean and variance of key GATE CS distributions',
        headers: ['Distribution', 'Type', 'Mean E[X]', 'Variance Var(X)', 'Notable Property'],
        rows: [
          ['Uniform [a, b]', 'Continuous', '(a + b) / 2', '(b − a)² / 12', 'Constant PDF 1/(b − a)'],
          ['Binomial (n, p)', 'Discrete', 'np', 'np(1 − p)', 'n independent Bernoulli trials'],
          ['Poisson (λ)', 'Discrete', 'λ', 'λ', 'Mean = Variance; rare-event counts'],
          ['Exponential (λ)', 'Continuous', '1 / λ', '1 / λ²', 'Memoryless inter-arrival time'],
          ['Normal (μ, σ²)', 'Continuous', 'μ', 'σ²', 'Symmetric bell curve (68–95–99.7)'],
        ],
      },
    },
  ],
  definitions: [
    { term: 'Random Variable', definition: 'A function mapping outcomes of a sample space to real numbers.' },
    { term: 'Mutually Exclusive Events', definition: 'Events that cannot occur together (P(A ∩ B) = 0); distinct from statistical independence.' },
    { term: 'Memoryless Property', definition: 'Satisfied by Geometric (discrete) and Exponential (continuous) distributions: P(X > s + t | X > s) = P(X > t).' },
    { term: 'Mean, Median & Mode', definition: 'Measures of central tendency. For a symmetric unimodal distribution like Normal, Mean = Median = Mode.' },
  ],
  keyConcepts: [
    'Two events with positive probabilities cannot be both mutually exclusive and independent.',
    'For a standard normal Z ~ N(0, 1): P(|Z| ≤ 1) ≈ 68.27%, P(|Z| ≤ 2) ≈ 95.45%, P(|Z| ≤ 3) ≈ 99.73%.',
    'Standard deviation σ = √Var(X) shares the same units as X.',
  ],
  diagrams: [
    {
      id: 'normal-distribution-diagram',
      title: 'Normal Distribution Empirical Rule (68–95–99.7)',
      caption:
        'Probability mass lying within ±1σ, ±2σ, and ±3σ of the mean μ in any Gaussian distribution N(μ, σ²).',
      takeaway:
        'Half of the distribution lies above μ and half below; nearly all observations (99.7%) fall within μ ± 3σ.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Bayes’ Theorem Medical Test',
      problem:
        'A disease affects 1% of a population. A test has 99% sensitivity (true positive) and 5% false positive rate. Given a positive test, find the probability the person actually has the disease.',
      steps: [
        'Given: P(D) = 0.01, P(¬D) = 0.99, P(+ | D) = 0.99, P(+ | ¬D) = 0.05.',
        'Total probability of positive test: P(+) = (0.01)(0.99) + (0.99)(0.05) = 0.0099 + 0.0495 = 0.0594.',
        'Bayes’ theorem: P(D | +) = 0.0099 / 0.0594 = 1/6.',
      ],
      answer: '1/6 (≈ 16.67%).',
    },
    {
      title: 'Example 2: Poisson Arrival Probability',
      problem: 'Requests arrive at a server according to a Poisson distribution with mean λ = 2 per minute. Find the probability of observing 0 requests in a minute.',
      steps: [
        'Poisson PMF: P(X = k) = e^(−λ) λᵏ / k!.',
        'Substitute λ = 2, k = 0: P(X = 0) = e⁻² · 2⁰ / 0! = e⁻².',
      ],
      answer: 'e⁻² (≈ 0.1353).',
    },
  ],
  preAssessment: [
    {
      id: 'ps-pre-1',
      question: 'If two fair coins are tossed, what is the probability of getting at least one head?',
      options: ['1/4', '1/2', '3/4', '1'],
      correctIndex: 2,
      explanation: 'P(at least one H) = 1 − P(TT) = 1 − 1/4 = 3/4.',
    },
    {
      id: 'ps-pre-2',
      question: 'Which identity always holds for variance?',
      options: [
        'Var(X) = E[X²] − (E[X])²',
        'Var(X) = (E[X])² − E[X²]',
        'Var(aX) = a·Var(X)',
        'Var(X + b) = Var(X) + b',
      ],
      correctIndex: 0,
      explanation: 'Variance equals the second raw moment minus the square of the mean.',
    },
    {
      id: 'ps-pre-3',
      question: 'For a Binomial random variable X ~ B(n, p), the mean is:',
      options: ['p', 'np', 'np(1 − p)', '√(np)'],
      correctIndex: 1,
      explanation: 'By linearity of expectation over n Bernoulli(p) trials, E[X] = np.',
    },
  ],
  postAssessment: [
    {
      id: 'ps-post-1',
      question: 'For which distribution are the mean and variance ALWAYS equal?',
      options: ['Binomial', 'Uniform', 'Poisson', 'Normal'],
      correctIndex: 2,
      explanation: 'For X ~ Poisson(λ), both E[X] = λ and Var(X) = λ.',
    },
    {
      id: 'ps-post-2',
      question: 'Which continuous distribution exhibits the memoryless property?',
      options: ['Uniform', 'Normal', 'Exponential', 'Beta'],
      correctIndex: 2,
      explanation: 'Exponential(λ) satisfies P(X > s + t | X > s) = P(X > t).',
    },
    {
      id: 'ps-post-3',
      question: 'If Var(X) = 4, what is Var(3X − 5)?',
      options: ['7', '12', '31', '36'],
      correctIndex: 3,
      explanation: 'Var(aX + b) = a² Var(X) = 3² × 4 = 36 (shifting by −5 does not affect variance).',
    },
    {
      id: 'ps-post-4',
      question: 'Approximately what percentage of values in a Normal distribution lie within μ ± 2σ?',
      options: ['68%', '75%', '95%', '99.7%'],
      correctIndex: 2,
      explanation: 'By the empirical rule, ~95.45% of observations fall within two standard deviations of the mean.',
    },
  ],
};
