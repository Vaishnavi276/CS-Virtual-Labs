export const machineInstructionsLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'machine-instructions-addressing',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Basic Computer Organization and Functional Units'],
  },
  introduction: {
    paragraphs: [
      'The Instruction Set Architecture (ISA) forms the contract between software and hardware. Instruction formats pack opcodes, register specifiers, and immediates into fixed or variable bit widths, while addressing modes specify how operands’ effective addresses (EA) are computed.',
    ],
    highlights: [
      { label: 'Core Modes', value: 'Imm, Direct, Indirect, Reg, Indexed, Rel' },
      { label: 'ISA Styles', value: 'RISC (Load-Store) vs CISC' },
      { label: 'Includes Lab', value: 'Addressing Modes Explorer' },
    ],
  },
  objectives: [
    'Compute remaining opcode bits and solve expanding-opcode design problems.',
    'Calculate the effective address (EA) and memory accesses for all standard addressing modes.',
    'Classify 0-, 1-, 2-, and 3-address instruction formats.',
    'Compare RISC and CISC philosophies across pipelining, code density, and instruction length.',
  ],
  theory: [
    {
      id: 'addressing-modes',
      heading: '1. Standard Addressing Modes',
      table: {
        caption: 'Effective address (EA) and operand access across common modes',
        headers: ['Mode', 'Syntax / Operand', 'Effective Address (EA)', 'Typical Use'],
        rows: [
          ['Immediate', '#val', 'Operand inside instruction', 'Constants (ADDI R1, R2, #5)'],
          ['Direct (Absolute)', 'Addr', 'EA = Addr', 'Global/static variables'],
          ['Indirect', '(Addr)', 'EA = M[Addr]', 'Pointers'],
          ['Register', 'R1', 'Operand in CPU register R1', 'Fast local variables'],
          ['Register Indirect', '(R1)', 'EA = R1', 'Pointer dereference (*p)'],
          ['Indexed', 'X(R1)', 'EA = X + R1', 'Array traversal A[i]'],
          ['PC-Relative', 'offset(PC)', 'EA = PC + offset', 'Position-independent branches'],
        ],
      },
      bullets: [
        'Expanding opcodes: reserve one bit-pattern in a k-address format to escape into fewer-address instructions with extra opcode bits.',
        'PC-relative addressing computes branch targets relative to the updated PC (pointing to the next instruction).',
      ],
    },
    {
      id: 'risc-cisc',
      heading: '2. RISC vs CISC Comparison',
      table: {
        caption: 'Architectural trade-offs between RISC and CISC',
        headers: ['Attribute', 'RISC', 'CISC'],
        rows: [
          ['Instruction length', 'Fixed (e.g., 32-bit)', 'Variable (e.g., 1–15 bytes)'],
          ['Memory model', 'Load-store only', 'Memory-to-memory ALU ops allowed'],
          ['Control unit', 'Hardwired', 'Often microprogrammed'],
          ['Registers', 'Large general-purpose bank', 'Fewer registers'],
          ['Pipelining', 'Simple & uniform', 'Complex due to variable length'],
        ],
      },
    },
  ],
  definitions: [
    { term: 'Effective Address (EA)', definition: 'The actual memory address where the operand resides after applying the instruction’s addressing mode.' },
    { term: 'Expanding Opcode', definition: 'Variable-length opcode scheme allowing instructions with fewer addresses to borrow unused operand bits for extra opcodes.' },
    { term: 'Load-Store Architecture', definition: 'ISA where only LOAD and STORE access memory; all arithmetic operates strictly on CPU registers.' },
  ],
  keyConcepts: [
    'Each 2-address pattern unused by format A frees 2ʳ patterns of a 1-address format where r is one address field width.',
    '0-address machines use an evaluation stack (PUSH, POP, ADD); 1-address machines use an accumulator (ACC).',
    'Base/indexed addressing enables relocatable code and O(1) array indexing.',
  ],
  diagrams: [
    {
      id: 'instruction-format-diagram',
      title: 'Fixed-Length 32-Bit Register vs Immediate Instruction Format',
      caption:
        'Partitioning 32 bits cleanly into Opcode, Register Specifiers (rs, rt, rd), and either Function or Immediate offset fields.',
      takeaway:
        'Fixed field positions let RISC hardware decode source registers before opcode decoding even finishes.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Expanding Opcode Calculation',
      problem: 'A 12-bit instruction uses 4-bit register specifiers (16 registers) and encodes 14 two-address instructions. How many one-address instructions remain?',
      steps: [
        '2-address format uses 4 + 4 = 8 register bits, leaving a 4-bit base opcode (2⁴ = 16 patterns).',
        'With 14 two-address opcodes used, 16 − 14 = 2 escape patterns remain.',
        'Each free pattern borrows the second 4-bit register field: 2 × 2⁴ = 32 one-address instructions.',
      ],
      answer: '32 one-address instructions remain.',
    },
    {
      title: 'Example 2: Effective Address Comparison',
      problem: 'PC = 200 (after fetch), R1 = 400, offset = 50, M[400] = 750, M[450] = 900. Find operand for Register Indirect (R1), Indexed 50(R1), and Relative 50(PC).',
      steps: [
        'Register Indirect (R1): EA = R1 = 400 → operand M[400] = 750.',
        'Indexed 50(R1): EA = 400 + 50 = 450 → operand M[450] = 900.',
        'PC-Relative 50(PC): EA = 200 + 50 = 250 → target address is 250.',
      ],
      answer: 'Reg Indirect: 750; Indexed: 900; Relative EA: 250.',
    },
    {
      title: 'Example 3: Instruction Bit Budget',
      problem: 'A 32-bit instruction has 64 opcodes, 32 registers, and 2 register operands plus 1 immediate. Find immediate field width.',
      steps: [
        'Opcode bits = log₂(64) = 6 bits.',
        'Register bits = 2 × log₂(32) = 2 × 5 = 10 bits.',
        'Remaining bits for immediate = 32 − 6 − 10 = 16 bits.',
      ],
      answer: '16 bits for the immediate field.',
    },
  ],
  simulationId: 'addressing-modes',
  preAssessment: [
    {
      id: 'mi-pre-1',
      question: 'In Immediate addressing mode, where is the operand located?',
      options: ['In main memory', 'In a CPU register', 'Inside the instruction itself', 'On the stack'],
      correctIndex: 2,
      explanation: 'Immediate mode embeds the constant directly in the instruction word.',
    },
    {
      id: 'mi-pre-2',
      question: 'Which addressing mode is most commonly used for position-independent branch instructions?',
      options: ['Immediate', 'PC-Relative', 'Auto-decrement', 'Direct'],
      correctIndex: 1,
      explanation: 'PC-relative offsets remain valid even when a program is relocated in memory.',
    },
    {
      id: 'mi-pre-3',
      question: 'Which architectural style enforces a strict load-store memory model?',
      options: ['CISC', 'RISC', 'Microcoded accumulator', 'Variable-length CIS'],
      correctIndex: 1,
      explanation: 'RISC allows only LOAD and STORE instructions to touch memory.',
    },
  ],
  postAssessment: [
    {
      id: 'mi-post-1',
      question: 'A 16-bit instruction supports 15 three-register instructions using 4-bit register specifiers. How many two-register instructions can be encoded if the remaining opcode prefix is expanded?',
      options: ['1', '4', '16', '32'],
      correctIndex: 2,
      explanation: 'Base opcode = 16 − 12 = 4 bits (16 patterns). 15 used → 1 left; freeing one 4-bit register gives 1 × 2⁴ = 16 instructions.',
    },
    {
      id: 'mi-post-2',
      question: 'If R1 = 500, displacement = 20, and M[520] = 88, what is the fetched operand for Indexed mode 20(R1)?',
      options: ['20', '500', '520', '88'],
      correctIndex: 3,
      explanation: 'EA = 500 + 20 = 520; operand stored at memory 520 is 88.',
    },
    {
      id: 'mi-post-3',
      question: 'Which addressing mode requires TWO memory reads to retrieve the operand (after fetching the instruction)?',
      options: ['Direct', 'Register', 'Memory Indirect', 'Immediate'],
      correctIndex: 2,
      explanation: 'First read fetches EA = M[Addr]; second read fetches Operand = M[EA].',
    },
    {
      id: 'mi-post-4',
      question: 'How many address bits are needed per operand in a machine with 64 general-purpose registers?',
      options: ['4', '5', '6', '8'],
      correctIndex: 2,
      explanation: 'log₂(64) = 6 bits uniquely select one of 64 registers.',
    },
  ],
};
