export const processorPipeliningLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'processor-pipelining',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Basic Computer Organization and Functional Units', 'Machine Instructions and Addressing Modes'],
  },
  introduction: {
    paragraphs: [
      'Pipelining overlaps the execution of multiple instructions simultaneously—like an assembly line—dramatically boosting instruction throughput without shortening any single instruction’s latency.',
      'GATE CS tests pipelining heavily: non-uniform stage clock period calculation, latch overhead, ideal vs actual speedup with stalls, identifying RAW/WAR/WAW hazards, operand forwarding, and branch penalties.',
    ],
    highlights: [
      { label: 'Classic 5-Stage', value: 'IF · ID · EX · MEM · WB' },
      { label: 'Hazards', value: 'Structural, Data & Control' },
      { label: 'Includes Lab', value: 'CPU Pipeline Hazard Simulator' },
    ],
  },
  objectives: [
    'Compare single-cycle, multi-cycle, and pipelined processor timing.',
    'Compute pipeline clock period t_p = max(stage delays) + latch delay and speedup.',
    'Classify Structural, Data (RAW, WAR, WAW), and Control hazards.',
    'Calculate effective CPI and speedup with stall cycles and forwarding.',
  ],
  theory: [
    {
      id: 'pipeline-formulas',
      heading: '1. Pipeline Performance & Speedup Formulas',
      bullets: [
        '5-stage RISC pipeline: IF (Fetch), ID (Decode/Reg Read), EX (ALU/Address), MEM (Data Cache), WB (Write Back).',
        'Clock cycle time: t_p = max(t₁, t₂, …, tₖ) + t_latch.',
        'Total cycles for n instructions in a k-stage pipeline (no stalls): k + (n − 1).',
        'Ideal speedup: S = T_nonpipe / T_pipe. As n → ∞, S → t_nonpipe / t_p (equals k if stages are balanced with zero latch overhead).',
        'With stalls: CPI_pipe = 1 + stall cycles per instruction. Effective Speedup = (CPI_nonpipe · t_nonpipe) / ((1 + stalls) · t_p).',
      ],
    },
    {
      id: 'hazards',
      heading: '2. Pipeline Hazards & Mitigations',
      table: {
        caption: 'Classification of pipeline hazards and hardware/software remedies',
        headers: ['Hazard Type', 'Root Cause', 'Primary Mitigation'],
        rows: [
          ['Structural', 'Two stages need same hardware unit', 'Duplicate resource (e.g., split I/D cache)'],
          ['Data — RAW (True)', 'Read After Write dependency', 'Operand forwarding/bypassing, stalls'],
          ['Data — WAR (Anti)', 'Write After Read', 'Register renaming'],
          ['Data — WAW (Output)', 'Write After Write', 'Register renaming'],
          ['Control (Branch)', 'Next PC unknown until branch resolves', 'Branch prediction, flush/stalls, delayed branch'],
        ],
      },
      bullets: [
        'Even WITH full forwarding, a Load-Use dependency (LW followed immediately by ALU reading the loaded reg) forces 1 bubble/stall cycle because data arrives after MEM.',
      ],
    },
  ],
  definitions: [
    { term: 'Operand Forwarding (Bypassing)', definition: 'Routing an ALU/MEM result directly from an intermediate pipeline register back to EX input without waiting for WB.' },
    { term: 'Load-Use Hazard', definition: 'A RAW dependency where an instruction uses a register loaded by the immediately preceding LOAD instruction; requires 1 stall even with forwarding.' },
    { term: 'Pipeline Bubble (Stall)', definition: 'A NOP cycle inserted into the pipeline to wait for a hazard to clear.' },
  ],
  keyConcepts: [
    'Pipelining improves THROUGHPUT (instructions/sec), NOT individual instruction latency.',
    'WAR and WAW hazards occur only in out-of-order execution or multi-writeback pipelines—not in simple in-order 5-stage RISC.',
    'Average branch penalty = (branch frequency) × (stall cycles per branch).',
  ],
  diagrams: [
    {
      id: 'pipeline-stages-diagram',
      title: '5-Stage Instruction Pipeline Space-Time Diagram',
      caption:
        'Once full at cycle 5, one instruction finishes every clock cycle—achieving ideal CPI = 1.',
      takeaway:
        'k = 5 stages, n = 4 instructions complete in k + n − 1 = 8 cycles instead of 20.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Non-Uniform Pipeline Speedup',
      problem: 'Stage delays are 5, 6, 11, 8 ns with 1 ns latch overhead. Compare against a non-pipelined processor summing all stages.',
      steps: [
        'Non-pipelined cycle time: 5 + 6 + 11 + 8 = 30 ns.',
        'Pipelined clock cycle: t_p = max(5, 6, 11, 8) + 1 = 12 ns.',
        'Steady-state speedup (n → ∞): 30 / 12 = 2.5×.',
      ],
      answer: 'Speedup = 2.5× (clock = 12 ns).',
    },
    {
      title: 'Example 2: CPI with Branch Penalty',
      problem: '20% of instructions are branches; each branch incurs 2 stall cycles. Compute effective CPI (ideal = 1).',
      steps: [
        'Stall cycles per instruction = 0.20 × 2 = 0.40.',
        'CPI = 1 + 0.40 = 1.40.',
      ],
      answer: 'CPI = 1.40.',
    },
    {
      title: 'Example 3: Load-Use Hazard Detection',
      problem: 'I1: LW R1, 0(R2); I2: ADD R3, R1, R4. How many stalls are needed (a) without forwarding, (b) with full forwarding?',
      steps: [
        'Without forwarding: I2 reads R1 in ID; I1 writes R1 in WB → 2 stall cycles (with split-cycle RF write/read).',
        'With forwarding: I1 produces R1 after MEM; I2 needs R1 entering EX → 1 stall cycle.',
      ],
      answer: '2 stalls without forwarding; 1 stall with full forwarding.',
    },
  ],
  simulationId: 'pipeline-simulator',
  preAssessment: [
    {
      id: 'pp-pre-1',
      question: 'Which performance metric does instruction pipelining directly improve?',
      options: ['Individual instruction latency', 'Instruction throughput', 'Memory capacity', 'Instruction bit width'],
      correctIndex: 1,
      explanation: 'Overlapping instructions increases instructions completed per second (throughput).',
    },
    {
      id: 'pp-pre-2',
      question: 'How many clock cycles do n instructions take in a k-stage ideal pipeline (no stalls)?',
      options: ['k · n', 'k + n', 'k + n − 1', 'n − k + 1'],
      correctIndex: 2,
      explanation: 'First instruction takes k cycles; each remaining n − 1 finishes 1 cycle later.',
    },
    {
      id: 'pp-pre-3',
      question: 'Which hazard arises when a conditional branch changes the program counter?',
      options: ['Structural hazard', 'RAW hazard', 'Control hazard', 'WAW hazard'],
      correctIndex: 2,
      explanation: 'Branch outcome determines which instruction should enter IF next.',
    },
  ],
  postAssessment: [
    {
      id: 'pp-post-1',
      question: 'Stage delays are 4, 8, 5, 6 ns with 2 ns latch delay. What is the pipeline clock period?',
      options: ['6 ns', '8 ns', '10 ns', '23 ns'],
      correctIndex: 2,
      explanation: 'Clock period = max(4, 8, 5, 6) + 2 = 10 ns.',
    },
    {
      id: 'pp-post-2',
      question: 'In a classic 5-stage pipeline WITH full operand forwarding, a Load-Use hazard still causes:',
      options: ['0 stalls', '1 stall', '2 stalls', '4 stalls'],
      correctIndex: 1,
      explanation: 'Loaded data becomes available at the end of MEM, one cycle too late for the next instruction’s EX stage.',
    },
    {
      id: 'pp-post-3',
      question: 'Which hazard is a TRUE data dependency?',
      options: ['WAR', 'WAW', 'RAW', 'Structural'],
      correctIndex: 2,
      explanation: 'RAW (Read After Write) requires the genuine produced value; WAR and WAW are false name dependencies.',
    },
    {
      id: 'pp-post-4',
      question: 'Which hardware technique eliminates WAR and WAW false dependencies?',
      options: ['Increasing cache size', 'Register renaming', 'Adding more ALUs', 'Disabling interrupts'],
      correctIndex: 1,
      explanation: 'Mapping architectural registers to distinct physical registers removes false write conflicts.',
    },
  ],
};
