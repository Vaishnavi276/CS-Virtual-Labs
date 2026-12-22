export const numberRepresentationsLesson = {
  subjectId: 'digital-logic',
  topicId: 'number-representations',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Basic arithmetic', 'Positional notation'],
  },
  introduction: {
    paragraphs: [
      'Computers store every integer, character, and real number as finite sequences of bits. Understanding radix conversion, signed complement representations, overflow detection, and IEEE-754 floating-point encoding is essential for both Digital Logic and Computer Organization.',
      'In GATE CS, questions routinely test 2’s complement ranges, finding unknown radices from arithmetic equations, sign extension, and decoding IEEE-754 single-precision hexadecimal values.',
    ],
    highlights: [
      { label: 'Signed Standard', value: '2’s Complement (single zero)' },
      { label: 'Real Numbers', value: 'Fixed & IEEE-754 Floating Point' },
      { label: 'Includes Lab', value: '8-Bit Signed/Base Inspector' },
    ],
  },
  objectives: [
    'Convert integers and fractions accurately between binary, octal, decimal, and hexadecimal bases.',
    'Compare ranges and zero representations of sign-magnitude, 1’s complement, and 2’s complement.',
    'Perform signed binary addition/subtraction and detect arithmetic overflow reliably.',
    'Encode and decode numbers in IEEE-754 single-precision (32-bit) and double-precision (64-bit) formats.',
  ],
  theory: [
    {
      id: 'signed-representations',
      heading: '1. Signed Integer Representations (n bits)',
      paragraphs: [
        'Three schemes represent signed integers using a fixed width of n bits. Modern processors almost universally adopt 2’s complement because it has a unique representation of zero and lets addition and subtraction share the same adder hardware.',
      ],
      table: {
        caption: 'Comparison of n-bit signed integer encodings',
        headers: ['Representation', 'Minimum', 'Maximum', 'Zero Encodings', '8-bit Example (−5)'],
        rows: [
          ['Sign-Magnitude', '−(2ⁿ⁻¹ − 1)', '+(2ⁿ⁻¹ − 1)', '2 (+0, −0)', '10000101'],
          ['1’s Complement', '−(2ⁿ⁻¹ − 1)', '+(2ⁿ⁻¹ − 1)', '2 (+0, −0)', '11111010'],
          ['2’s Complement', '−2ⁿ⁻¹', '+(2ⁿ⁻¹ − 1)', '1 (000…0)', '11111011'],
        ],
      },
    },
    {
      id: 'overflow-rules',
      heading: '2. 2’s Complement Arithmetic & Overflow',
      paragraphs: [
        'In n-bit 2’s complement, subtracting B from A is equivalent to adding A + (−B) where −B = (1’s complement of B) + 1. Discard any carry out of the MSB, and test for overflow separately.',
      ],
      bullets: [
        'Overflow never occurs when adding two numbers of opposite signs.',
        'Overflow occurs when two positive numbers produce a negative sign bit, or two negative numbers produce a positive sign bit.',
        'Hardware formula: Overflow = C_in(MSB) ⊕ C_out(MSB).',
        'Sign extension preserves value when widening a 2’s complement integer: replicate the MSB into all new higher bits.',
      ],
    },
    {
      id: 'ieee-754',
      heading: '3. Fixed-Point & IEEE-754 Floating-Point Format',
      paragraphs: [
        'Fixed-point fixes the binary point at a predetermined position—simple and fast, but limited in range. IEEE-754 floating-point uses normalized scientific notation (−1)ˢ × (1.F)₂ × 2^(E − bias) to cover enormous dynamic ranges.',
      ],
      table: {
        caption: 'IEEE-754 binary floating-point field layout',
        headers: ['Format', 'Total Bits', 'Sign (S)', 'Exponent (E)', 'Bias', 'Mantissa (F)'],
        rows: [
          ['Single Precision', '32', '1 bit', '8 bits', '127', '23 bits'],
          ['Double Precision', '64', '1 bit', '11 bits', '1023', '52 bits'],
        ],
      },
      bullets: [
        'Special cases in single precision: E = 0, F = 0 represents ±0; E = 0, F ≠ 0 represents subnormal numbers.',
        'E = 255, F = 0 represents ±∞; E = 255, F ≠ 0 represents NaN (Not a Number).',
        'Normalized values always assume an implicit leading 1 before the binary point (1.F), giving 24 bits of significand precision in 32-bit format.',
      ],
    },
  ],
  definitions: [
    {
      term: 'Radix (Base)',
      definition:
        'The number of distinct digits used in a positional numeral system, including zero (e.g., base 2 for binary, base 16 for hexadecimal).',
    },
    {
      term: '2’s Complement',
      definition:
        'For an n-bit value x, its negation is 2ⁿ − x, computed by flipping every bit and adding 1.',
    },
    {
      term: 'Arithmetic Overflow',
      definition:
        'A condition where the exact mathematical result of an arithmetic operation falls outside the representable range of the fixed bit width.',
    },
    {
      term: 'Sign Extension',
      definition:
        'Widening a signed integer by copying its most significant (sign) bit into the newly added upper bit positions without altering its numeric value.',
    },
    {
      term: 'Biased Exponent',
      definition:
        'An exponent stored by adding a fixed offset (127 for single precision, 1023 for double) so signed exponents can be compared as unsigned integers.',
    },
    {
      term: 'Implicit Leading 1 (Hidden Bit)',
      definition:
        'In normalized IEEE-754 numbers, the integer digit before the binary point is always 1 and is therefore omitted from storage to gain an extra bit of precision.',
    },
  ],
  keyConcepts: [
    'Shortcut to negate in 2’s complement: scan from LSB to MSB, keep bits up to and including the first 1, then flip every bit to its left.',
    'An n-bit 2’s complement system has asymmetric range: −128 exists in 8-bit, but +128 does not.',
    'Carry-out (C_out) indicates unsigned overflow, whereas C_in(MSB) ⊕ C_out(MSB) indicates signed 2’s complement overflow.',
    'Three binary bits map cleanly to 1 octal digit; four binary bits map cleanly to 1 hexadecimal digit.',
  ],
  diagrams: [
    {
      id: 'ieee754-single-diagram',
      title: 'IEEE-754 Single-Precision (32-Bit) Layout',
      caption:
        'Field allocation showing 1 sign bit (bit 31), 8 biased exponent bits (bits 30–23), and 23 fraction bits (bits 22–0), illustrated with −13.25 = 0xC1540000.',
      takeaway:
        'Exponent bias 127 shifts true exponent +3 to stored unsigned value 130 (10000010₂).',
    },
    {
      id: 'twos-complement-wheel-diagram',
      title: '4-Bit 2’s Complement Wrap-Around & Overflow Boundary',
      caption:
        'Values run from −8 (1000) to +7 (0111). Crossing the boundary between +7 and −8 causes signed overflow.',
      takeaway:
        'Adding +1 to 0111 (+7) wraps to 1000 (−8) with no carry-out, showing why C_out alone cannot detect signed overflow.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Encoding −13.25 in IEEE-754 Single Precision',
      problem:
        'Find the 32-bit IEEE-754 hexadecimal representation of −13.25.',
      steps: [
        'Determine sign bit: negative number → S = 1.',
        'Convert magnitude to binary: 13 = 1101₂ and 0.25 = 0.01₂ → 13.25 = 1101.01₂.',
        'Normalize: 1101.01₂ = 1.10101₂ × 2³ (true exponent e = 3).',
        'Compute biased exponent: E = 127 + 3 = 130 = 10000010₂.',
        'Extract 23-bit mantissa after the leading 1: F = 10101000000000000000000.',
        'Concatenate and group by 4 bits: 1100 0001 0101 0100 0000 0000 0000 0000 = 0xC1540000.',
      ],
      answer: '0xC1540000',
    },
    {
      title: 'Example 2: Detecting Overflow in 8-Bit 2’s Complement',
      problem:
        'Add +95 and +50 in 8-bit 2’s complement and determine if overflow occurs.',
      steps: [
        '+95 in 8-bit binary = 01011111₂; +50 in 8-bit binary = 00110010₂.',
        'Binary sum = 10010001₂. Carry into MSB (C_in) = 1; carry out of MSB (C_out) = 0.',
        'Overflow = C_in ⊕ C_out = 1 ⊕ 0 = 1 (also evident because two positive operands produced a negative sign bit).',
        'Interpreted as signed 8-bit, 10010001₂ represents −111 instead of +145 (which exceeds +127).',
      ],
      answer: 'Yes, signed overflow occurs (true sum +145 > max +127).',
    },
    {
      title: 'Example 3: Solving an Unknown Radix Equation',
      problem:
        'Find the base r such that (24)ᵣ + (17)ᵣ = (40)ᵣ.',
      steps: [
        'Expand each number in base 10: (2r + 4) + (r + 7) = 4r + 0.',
        'Simplify left-hand side: 3r + 11 = 4r.',
        'Solve for r: r = 11.',
        'Verify all digits are strictly less than r: max digit is 7 < 11, so r = 11 is valid.',
      ],
      answer: 'r = 11',
    },
  ],
  simulationId: 'number-systems',
  preAssessment: [
    {
      id: 'nr-pre-1',
      question: 'What is the decimal value of the binary number 1011.1₂?',
      options: ['11.25', '11.5', '13.5', '10.5'],
      correctIndex: 1,
      explanation: '8 + 0 + 2 + 1 + 0.5 = 11.5.',
    },
    {
      id: 'nr-pre-2',
      question:
        'How many distinct values can an 8-bit unsigned integer represent?',
      options: ['128', '255', '256', '512'],
      correctIndex: 2,
      explanation: '8 bits produce 2⁸ = 256 distinct patterns, covering 0 through 255.',
    },
    {
      id: 'nr-pre-3',
      question:
        'Which signed representation has only one representation for zero?',
      options: [
        'Sign-magnitude',
        '1’s complement',
        '2’s complement',
        'Both 1’s and 2’s complement',
      ],
      correctIndex: 2,
      explanation:
        'In 2’s complement, zero is uniquely encoded as all 0s; negating all 0s wraps back to all 0s.',
    },
  ],
  postAssessment: [
    {
      id: 'nr-post-1',
      question:
        'What is the range of representable integers in 8-bit 2’s complement?',
      options: [
        '−127 to +127',
        '−128 to +127',
        '−128 to +128',
        '−255 to +255',
      ],
      correctIndex: 1,
      explanation: 'An n-bit 2’s complement system covers −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1). For n = 8: −128 to +127.',
    },
    {
      id: 'nr-post-2',
      question:
        'In IEEE-754 32-bit single precision, how many bits are allocated to the exponent and what is its bias?',
      options: [
        '8 bits, bias 127',
        '8 bits, bias 128',
        '11 bits, bias 1023',
        '7 bits, bias 63',
      ],
      correctIndex: 0,
      explanation:
        'Single precision uses 1 sign bit, 8 exponent bits with bias 127, and 23 fraction bits.',
    },
    {
      id: 'nr-post-3',
      question:
        'Which condition ALWAYS indicates signed overflow during 2’s complement addition?',
      options: [
        'Carry-out of MSB equals 1',
        'MSB equals 1',
        'Carry-in to MSB differs from carry-out of MSB',
        'Operands have opposite signs',
      ],
      correctIndex: 2,
      explanation:
        'Signed overflow occurs precisely when C_in(MSB) ⊕ C_out(MSB) = 1.',
    },
    {
      id: 'nr-post-4',
      question:
        'What is the 8-bit 2’s complement representation of −18?',
      options: ['11101101', '11101110', '10010010', '11101111'],
      correctIndex: 1,
      explanation:
        '+18 = 00010010. Invert bits → 11101101. Add 1 → 11101110.',
    },
  ],
};
