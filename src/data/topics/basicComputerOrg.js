export const basicComputerOrgLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'basic-computer-organization',
  meta: {
    level: 'Foundational',
    estimatedTime: '40 min',
    prerequisites: ['Digital Logic fundamentals'],
  },
  introduction: {
    paragraphs: [
      'Computer Organization describes how hardware components—the ALU, control unit, registers, memory, and buses—are interconnected to execute machine instructions. Computer Architecture focuses on the programmer-visible attributes such as instruction set, word size, and addressing modes.',
    ],
    highlights: [
      { label: 'Core Units', value: 'ALU, CU, Registers, Memory, I/O' },
      { label: 'Architectures', value: 'Von Neumann vs Harvard' },
      { label: 'Includes Lab', value: 'Instruction Cycle Simulator' },
    ],
  },
  objectives: [
    'Explain the roles of PC, IR, MAR, MDR, ACC, and general-purpose registers.',
    'Differentiate datapath from control path and hardwired from microprogrammed control.',
    'Compare Von Neumann and Harvard memory architectures.',
    'Trace the fetch-decode-execute instruction cycle across address, data, and control buses.',
  ],
  theory: [
    {
      id: 'registers-units',
      heading: '1. CPU Registers & System Bus Organization',
      table: {
        caption: 'Key special-purpose registers in a basic stored-program CPU',
        headers: ['Register', 'Full Name', 'Primary Function'],
        rows: [
          ['PC', 'Program Counter', 'Holds address of the NEXT instruction to fetch'],
          ['IR', 'Instruction Register', 'Holds the currently fetched instruction during decode/execute'],
          ['MAR', 'Memory Address Register', 'Drives the address bus for memory reads/writes'],
          ['MDR / MBR', 'Memory Data Register', 'Buffers data transferred to or from memory'],
          ['ACC', 'Accumulator', 'Default ALU operand/result register in 1-address machines'],
        ],
      },
      bullets: [
        'Address bus (unidirectional): width k bits addresses at most 2ᵏ memory locations.',
        'Data bus (bidirectional): width determines bits transferred per bus cycle (word size alignment).',
        'Control bus (bidirectional signals): carries Read, Write, Clock, Reset, and Interrupt lines.',
        'Von Neumann shares one memory and bus for instructions & data (creates the Von Neumann bottleneck). Harvard separates instruction and data memories for simultaneous fetch + data access.',
      ],
    },
    {
      id: 'control-unit',
      heading: '2. Datapath, Control Path & Control Unit Design',
      bullets: [
        'Datapath performs computation and storage (ALU, registers, multiplexers, internal buses).',
        'Control path generates timing and control signals (e.g., RegWrite, MemRead, ALUOp) directing the datapath.',
        'Hardwired Control Unit: combinational logic/FSM—faster, ideal for RISC, harder to modify.',
        'Microprogrammed Control Unit: control signals stored as microinstructions in control memory (ROM)—flexible, ideal for CISC.',
      ],
    },
  ],
  definitions: [
    { term: 'Stored-Program Concept', definition: 'Instructions and data reside together in addressable main memory and are fetched sequentially via PC.' },
    { term: 'Von Neumann Bottleneck', definition: 'Throughput limitation caused by sharing a single memory bus between instruction fetches and data transfers.' },
    { term: 'Instruction Cycle', definition: 'Sequence of steps (Fetch → Decode → Read Operands → Execute → Write Back) required to complete one instruction.' },
    { term: 'System Bus', definition: 'Shared set of address, data, and control lines connecting CPU, memory, and I/O subsystems.' },
  ],
  keyConcepts: [
    'On a fetch cycle: MAR ← PC, MDR ← M[MAR], IR ← MDR, PC ← PC + instructionSize.',
    'Single-bus CPU organizations require temporary registers (Y, Z) so two ALU inputs don’t collide on the bus.',
    'Modern processors often look Von Neumann externally (unified RAM) yet use Harvard internally (split L1 I-cache and D-cache).',
  ],
  diagrams: [
    {
      id: 'cpu-architecture-diagram',
      title: 'CPU Functional Units & System Bus Organization',
      caption:
        'Internal registers (PC, IR, MAR, MDR), ALU, and Control Unit communicate with memory and I/O across unidirectional address, bidirectional data, and control buses.',
      takeaway:
        'Address bus width fixes addressable space (2ᵏ words), while data bus width fixes transfer size per cycle.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Maximum Addressable Memory',
      problem: 'A byte-addressable CPU has a 32-bit address bus and a 64-bit data bus. Find max RAM size.',
      steps: [
        'Each unique address points to 1 byte (byte-addressable).',
        'Addressable locations = 2³² bytes = 4 GiB.',
        'The 64-bit data bus transfers 8 bytes per cycle but does NOT increase addressable space.',
      ],
      answer: '4 GiB maximum addressable memory.',
    },
    {
      title: 'Example 2: Fetch Phase Micro-Operations',
      problem: 'List the exact register transfer steps to fetch a 4-byte instruction at PC = 0x1000.',
      steps: [
        'T1: MAR ← PC (MAR becomes 0x1000).',
        'T2: Read signal asserted; MDR ← M[MAR]; PC ← PC + 4 (PC becomes 0x1004).',
        'T3: IR ← MDR (instruction ready for Control Unit decoding).',
      ],
      answer: 'IR holds instruction from 0x1000; PC advances to 0x1004.',
    },
    {
      title: 'Example 3: Microprogrammed Control Memory Size',
      problem: 'A control memory stores 256 microinstructions, each containing 40 control bits. Compute control memory size in bytes.',
      steps: [
        'Total bits = 256 × 40 = 10,240 bits.',
        'Convert to bytes: 10,240 / 8 = 1,280 bytes.',
      ],
      answer: '1,280 bytes (1.25 KiB).',
    },
  ],
  simulationId: 'instruction-cycle',
  preAssessment: [
    {
      id: 'bco-pre-1',
      question: 'Which CPU register holds the memory address of the next instruction to be fetched?',
      options: ['IR', 'MAR', 'PC', 'ACC'],
      correctIndex: 2,
      explanation: 'The Program Counter (PC) always tracks the next instruction address.',
    },
    {
      id: 'bco-pre-2',
      question: 'Which architecture uses separate memories and buses for instructions and data?',
      options: ['Von Neumann', 'Harvard', 'Single-accumulator', 'Stack-only'],
      correctIndex: 1,
      explanation: 'Harvard architecture separates instruction and data memory to allow parallel fetch and data access.',
    },
    {
      id: 'bco-pre-3',
      question: 'Which system bus is strictly unidirectional from the CPU to memory?',
      options: ['Data bus', 'Address bus', 'Control bus', 'Internal ALU bus'],
      correctIndex: 1,
      explanation: 'The CPU always emits target addresses onto the address bus toward memory/I/O.',
    },
  ],
  postAssessment: [
    {
      id: 'bco-post-1',
      question: 'A word-addressable CPU has 20 address lines and 16-bit words. What is its maximum addressable memory size in bytes?',
      options: ['1 MiB', '2 MiB', '4 MiB', '16 MiB'],
      correctIndex: 1,
      explanation: '2²⁰ words × 2 bytes/word = 2²¹ bytes = 2 MiB.',
    },
    {
      id: 'bco-post-2',
      question: 'Which control unit implementation offers higher execution speed and is typically favored in RISC designs?',
      options: ['Vertical microprogrammed', 'Horizontal microprogrammed', 'Hardwired', 'ROM-emulated'],
      correctIndex: 2,
      explanation: 'Hardwired control uses direct combinational logic/FSMs with minimal decoding latency.',
    },
    {
      id: 'bco-post-3',
      question: 'Why do modern processors employ split L1 instruction and L1 data caches?',
      options: [
        'To reduce RAM capacity',
        'To eliminate the Von Neumann bottleneck at L1 by allowing simultaneous fetch and load/store',
        'To avoid using an ALU',
        'To disable virtual memory',
      ],
      correctIndex: 1,
      explanation: 'Modified Harvard L1 caches allow parallel instruction fetch and data access inside the pipeline.',
    },
    {
      id: 'bco-post-4',
      question: 'During the Fetch phase, immediately after MDR receives the instruction word from memory, where is it copied?',
      options: ['PC', 'MAR', 'IR', 'SP'],
      correctIndex: 2,
      explanation: 'The Instruction Register (IR) latches the fetched instruction for decoding by the Control Unit.',
    },
  ],
};
