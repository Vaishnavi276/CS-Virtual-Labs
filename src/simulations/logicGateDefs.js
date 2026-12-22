export const GATES = [
  {
    id: 'AND',
    label: 'AND',
    category: 'Basic',
    inputs: 2,
    expr: 'Y = A · B',
    formatEval: (a, b, y) => `${a} · ${b} = ${y}`,
    explanation:
      'Performs logical conjunction. The output Y is HIGH (1) only when both inputs A and B are HIGH (1); otherwise, it is LOW (0).',
    evaluate: (a, b) => (a && b ? 1 : 0),
  },
  {
    id: 'OR',
    label: 'OR',
    category: 'Basic',
    inputs: 2,
    expr: 'Y = A + B',
    formatEval: (a, b, y) => `${a} + ${b} = ${y}`,
    explanation:
      'Performs logical disjunction. The output Y is HIGH (1) whenever at least one input is HIGH (1), and LOW (0) only when both inputs are 0.',
    evaluate: (a, b) => (a || b ? 1 : 0),
  },
  {
    id: 'NOT',
    label: 'NOT',
    category: 'Basic',
    inputs: 1,
    expr: 'Y = A′',
    formatEval: (a, _b, y) => `${a}′ = ${y}`,
    explanation:
      'Performs logical inversion on a single input A. It flips HIGH (1) to LOW (0) and LOW (0) to HIGH (1).',
    evaluate: (a) => (a ? 0 : 1),
  },
  {
    id: 'NAND',
    label: 'NAND',
    category: 'Universal',
    inputs: 2,
    expr: 'Y = (A · B)′',
    formatEval: (a, b, y) => `(${a} · ${b})′ = ${y}`,
    explanation:
      'Complement of the AND gate. Outputs LOW (0) only when both inputs are HIGH (1). Because it is universal, any Boolean function can be built from NAND gates alone.',
    evaluate: (a, b) => (!(a && b) ? 1 : 0),
  },
  {
    id: 'NOR',
    label: 'NOR',
    category: 'Universal',
    inputs: 2,
    expr: 'Y = (A + B)′',
    formatEval: (a, b, y) => `(${a} + ${b})′ = ${y}`,
    explanation:
      'Complement of the OR gate. Outputs HIGH (1) only when both inputs are LOW (0). Like NAND, NOR is functionally complete and universal.',
    evaluate: (a, b) => (!(a || b) ? 1 : 0),
  },
  {
    id: 'XOR',
    label: 'XOR',
    category: 'Derived',
    inputs: 2,
    expr: 'Y = A ⊕ B',
    formatEval: (a, b, y) => `${a} ⊕ ${b} = ${y}`,
    explanation:
      'Exclusive-OR outputs HIGH (1) when the two inputs differ and LOW (0) when they match. Used in binary adders and odd-parity checks.',
    evaluate: (a, b) => (a !== b ? 1 : 0),
  },
  {
    id: 'XNOR',
    label: 'XNOR',
    category: 'Derived',
    inputs: 2,
    expr: 'Y = A ⊙ B',
    formatEval: (a, b, y) => `${a} ⊙ ${b} = ${y}`,
    explanation:
      'Exclusive-NOR outputs HIGH (1) when both inputs are equal and LOW (0) when they differ. Often used as a 1-bit equality comparator.',
    evaluate: (a, b) => (a === b ? 1 : 0),
  },
];

export function getGateById(gateId) {
  return GATES.find((gate) => gate.id === gateId) || GATES[0];
}

export function getTruthTable(gate) {
  if (gate.inputs === 1) {
    return [
      { a: 0, b: null, y: gate.evaluate(0, 0) },
      { a: 1, b: null, y: gate.evaluate(1, 0) },
    ];
  }
  return [
    { a: 0, b: 0, y: gate.evaluate(0, 0) },
    { a: 0, b: 1, y: gate.evaluate(0, 1) },
    { a: 1, b: 0, y: gate.evaluate(1, 0) },
    { a: 1, b: 1, y: gate.evaluate(1, 1) },
  ];
}
