export const ioOrganizationLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'io-organization',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Basic Computer Organization and Functional Units'],
  },
  introduction: {
    paragraphs: [
      'Input/Output peripherals operate orders of magnitude slower than CPUs and RAM. Effective I/O architectures decouple slow device transfers from processor execution using three progressively more autonomous mechanisms: Programmed I/O (polling), Interrupt-Driven I/O, and Direct Memory Access (DMA).',
    ],
    highlights: [
      { label: 'Transfer Modes', value: 'Polling, Interrupt, DMA' },
      { label: 'DMA Modes', value: 'Burst & Cycle Stealing' },
      { label: 'Includes Lab', value: 'DMA & Interrupt I/O Lab' },
    ],
  },
  objectives: [
    'Compare Programmed I/O, Interrupt-Driven I/O, and DMA by CPU overhead.',
    'Calculate percentage of CPU cycles consumed during polling, interrupts, and DMA.',
    'Distinguish Burst Mode from Cycle-Stealing DMA transfers.',
    'Explain memory-mapped vs isolated I/O and daisy-chained / vectored interrupts.',
  ],
  theory: [
    {
      id: 'io-modes',
      heading: '1. Comparison of I/O Data Transfer Modes',
      table: {
        caption: 'CPU involvement and throughput characteristics',
        headers: ['Mode', 'Who Moves Data?', 'CPU Overhead', 'Best For'],
        rows: [
          ['Programmed I/O (Polling)', 'CPU loops checking status flag', 'Very high (busy wait)', 'Simple embedded devices'],
          ['Interrupt-Driven I/O', 'CPU only when device signals ready', 'Moderate (context switch/word)', 'Keyboards, low-rate I/O'],
          ['DMA (Direct Memory Access)', 'DMA controller directly to/from RAM', 'Lowest (setup + completion IRQ)', 'Disks, GPUs, NICs (bulk)'],
        ],
      },
      bullets: [
        'Burst Mode DMA: DMA controller seizes the bus for the entire block transfer—highest throughput, stalls CPU longer.',
        'Cycle-Stealing DMA: DMA steals 1 bus cycle per word, interleaving with CPU—lower latency impact on CPU.',
        'Transparent DMA: transfers only when CPU does not use the system bus (e.g., during internal ALU/cache hits).',
        'Memory-Mapped I/O shares address space and Load/Store instructions with RAM. Isolated (I/O-mapped) uses separate IN/OUT instructions.',
      ],
    },
  ],
  definitions: [
    { term: 'DMA Controller', definition: 'Dedicated hardware unit that takes over system buses to copy blocks directly between I/O devices and main memory.' },
    { term: 'Vectored Interrupt', definition: 'An interrupt where the device directly supplies an interrupt vector/address pointing to its ISR.' },
    { term: 'Daisy Chaining', definition: 'Serial priority hardware connecting multiple devices so the device physically closest to the CPU wins bus/interrupt priority.' },
    { term: 'ISR (Interrupt Service Routine)', definition: 'Software handler executed when the CPU pauses its current program to service a device interrupt.' },
  ],
  keyConcepts: [
    'Before servicing an interrupt, the CPU finishes the current instruction, saves PC/PSW, masks lower-priority interrupts, and jumps to the ISR.',
    'In DMA, the CPU only programs source/destination address, byte count, and direction—then receives a single interrupt when done.',
    'Polling overhead grows linearly with polling frequency even if no data arrives.',
  ],
  diagrams: [
    {
      id: 'dma-architecture-diagram',
      title: 'Direct Memory Access (DMA) Bus Interface',
      caption:
        'Using Hold Request (HRQ) and Hold Acknowledge (HLDA), the DMA controller bypasses the CPU to transfer words directly between peripheral and RAM.',
      takeaway:
        'The CPU only pays setup cost once per block and resumes execution on the completion interrupt.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Cycle-Stealing DMA Overhead',
      problem: 'A 1 GHz CPU uses cycle-stealing DMA to read a 2 MB/s device transferring 4-byte words (2 CPU cycles stolen per word). Find % CPU time used by DMA.',
      steps: [
        'Words per second = (2 × 10⁶ bytes/s) / (4 bytes/word) = 5 × 10⁵ words/s.',
        'Cycles stolen per second = 5 × 10⁵ × 2 = 10⁶ cycles/s.',
        'Fraction of CPU = 10⁶ / 10⁹ = 0.001 = 0.1%.',
      ],
      answer: '0.1% of CPU cycles.',
    },
    {
      title: 'Example 2: Polling Overhead Calculation',
      problem: 'A 500 MHz CPU polls a device 1,000 times/sec; each poll takes 400 cycles. Find CPU overhead.',
      steps: [
        'Polling cycles/sec = 1,000 × 400 = 4 × 10⁵ cycles/s.',
        'Overhead = (4 × 10⁵) / (5 × 10⁸) = 0.0008 = 0.08%.',
      ],
      answer: '0.08% CPU overhead.',
    },
    {
      title: 'Example 3: DMA vs Interrupt Efficiency',
      problem: 'Why is DMA vastly faster than Interrupt-Driven I/O for a 64 KiB disk sector transfer?',
      steps: [
        'Interrupt I/O triggers an ISR (save/restore registers) for every single word (16,384 interrupts for 4-byte words).',
        'DMA transfers the entire 64 KiB block autonomously and raises just ONE completion interrupt.',
      ],
      answer: '1 interrupt per block instead of thousands of per-word interrupts.',
    },
  ],
  simulationId: 'dma-io',
  preAssessment: [
    {
      id: 'io-pre-1',
      question: 'Which I/O mode continuously wastes CPU cycles polling a device status register?',
      options: ['DMA', 'Interrupt-driven I/O', 'Programmed I/O', 'Burst mode'],
      correctIndex: 2,
      explanation: 'Programmed I/O relies on busy-wait loops checking device readiness.',
    },
    {
      id: 'io-pre-2',
      question: 'Which component oversees bulk data movement directly between a disk and RAM without CPU word copies?',
      options: ['ALU', 'DMA controller', 'Program Counter', 'TLB'],
      correctIndex: 1,
      explanation: 'The DMA controller requests the system bus and performs direct memory transfers.',
    },
    {
      id: 'io-pre-3',
      question: 'In Isolated (I/O-mapped) I/O, peripherals are accessed using:',
      options: ['Regular memory Load/Store instructions', 'Dedicated IN/OUT instructions', 'DMA only', 'Stack push/pop'],
      correctIndex: 1,
      explanation: 'Isolated I/O uses a separate address space and special I/O instructions.',
    },
  ],
  postAssessment: [
    {
      id: 'io-post-1',
      question: 'Which DMA transfer mode steals just one bus cycle at a time to interleave smoothly with CPU execution?',
      options: ['Burst mode', 'Cycle stealing', 'Busy polling', 'Daisy chaining'],
      correctIndex: 1,
      explanation: 'Cycle stealing interleaves single-word DMA transfers with CPU bus cycles.',
    },
    {
      id: 'io-post-2',
      question: 'When a hardware interrupt arrives mid-instruction, when does the CPU normally service it?',
      options: [
        'Immediately mid-cycle',
        'After completing the current instruction',
        'After the entire program ends',
        'After clearing main memory',
      ],
      correctIndex: 1,
      explanation: 'Completing the current instruction preserves a clean, restartable architectural state.',
    },
    {
      id: 'io-post-3',
      question: 'In daisy-chaining interrupt priority, which device receives the highest priority?',
      options: [
        'Slowest device',
        'Device physically closest to the CPU on the acknowledge chain',
        'Device with highest memory address',
        'Last device powered on',
      ],
      correctIndex: 1,
      explanation: 'The INTA signal propagates serially; the first requesting device intercepts it and blocks downstream devices.',
    },
    {
      id: 'io-post-4',
      question: 'A 1 GHz CPU spends 500 cycles handling each interrupt from a 10,000 events/sec device. What percentage of CPU time goes to interrupts?',
      options: ['0.05%', '0.5%', '5%', '50%'],
      correctIndex: 1,
      explanation: '10,000 × 500 = 5 × 10⁶ cycles/s ÷ 10⁹ cycles/s = 0.005 = 0.5%.',
    },
  ],
};
