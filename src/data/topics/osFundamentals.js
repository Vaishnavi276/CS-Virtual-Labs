export const osFundamentalsLesson = {
  subjectId: 'operating-systems',
  topicId: 'os-fundamentals',
  meta: {
    level: 'Foundational',
    estimatedTime: '35 min',
    prerequisites: ['Basic Computer Organization and Functional Units'],
  },
  introduction: {
    paragraphs: [
      'An Operating System (OS) acts as a resource manager and hardware abstraction layer between user applications and physical hardware. It isolates processes safely using dual-mode execution and services privileged requests via system calls.',
    ],
    highlights: [
      { label: 'Protection', value: 'Kernel Mode (0) vs User Mode (1)' },
      { label: 'Interface', value: 'System Calls (via Traps)' },
      { label: 'Structures', value: 'Monolithic, Layered, Microkernel' },
    ],
  },
  objectives: [
    'Classify core OS services and compare monolithic, layered, and microkernel designs.',
    'Explain how the CPU mode bit protects privileged instructions.',
    'Differentiate hardware interrupts, exceptions, and software traps (system calls).',
    'Trace the booting sequence from power-on BIOS/UEFI to the init/systemd user process.',
  ],
  theory: [
    {
      id: 'modes-structures',
      heading: '1. OS Structures, Dual-Mode & System Calls',
      table: {
        caption: 'Comparison of major OS kernel architectures',
        headers: ['Architecture', 'Design Principle', 'Pros / Cons'],
        rows: [
          ['Monolithic', 'All services in kernel space (Linux)', 'Very fast; fault can crash whole OS'],
          ['Microkernel', 'Minimal kernel (IPC, sched, VM); drivers in user space', 'High reliability; IPC overhead'],
          ['Layered', 'Strict hierarchical layers', 'Clean modularity; call overhead'],
        ],
      },
      bullets: [
        'Dual-mode operation: mode bit = 0 (kernel/supervisor), mode bit = 1 (user). Privileged instructions (I/O, halt, disable interrupts, modify page table base) trap if invoked in user mode.',
        'System call categories: Process control (fork, exec, exit), File management (open, read, write), Device management (ioctl), Information (getpid), Communication (pipe, socket).',
        'Booting sequence: Power-on → BIOS/UEFI POST → Bootloader (GRUB/MBR) → Load OS kernel → Mount root FS → Spawn PID 1 (init/systemd).',
      ],
    },
  ],
  definitions: [
    { term: 'System Call', definition: 'Controlled software trap allowing user-mode programs to request privileged kernel services.' },
    { term: 'Trap (Exception)', definition: 'Synchronous software-triggered transfer to kernel mode caused by a system call or error (e.g., divide-by-zero, page fault).' },
    { term: 'Privileged Instruction', definition: 'CPU instruction executable strictly in kernel mode to protect system integrity.' },
  ],
  keyConcepts: [
    'Hardware interrupts are asynchronous (external devices); traps/exceptions are synchronous (executing instruction).',
    'On a system call: save user context → flip mode bit 1→0 → run kernel handler → restore context & flip 0→1.',
    'In Linux, fork() creates a child copy; exec() replaces the caller’s address space with a new program.',
  ],
  diagrams: [
    {
      id: 'os-architecture-diagram',
      title: 'Dual-Mode User Space vs Kernel Space Transition',
      caption:
        'Applications invoke library wrappers that trigger a trap instruction, switching mode bit from 1 (User) to 0 (Kernel) to execute privileged services.',
      takeaway:
        'Mode bit enforcement prevents user programs from corrupting other processes or issuing raw hardware commands.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Privileged vs Non-Privileged Instructions',
      problem: 'Classify: (a) Disable interrupts, (b) Set timer, (c) Read clock, (d) Clear memory.',
      steps: [
        '(a) Disabling interrupts prevents preemption → privileged.',
        '(b) Setting the hardware timer controls scheduling → privileged.',
        '(c) Reading the current clock value cannot corrupt OS state → non-privileged.',
        '(d) Clearing arbitrary physical memory affects other processes → privileged.',
      ],
      answer: 'Privileged: (a), (b), (d). Non-privileged: (c).',
    },
    {
      title: 'Example 2: Mode Transitions During read()',
      problem: 'Count the mode switches performed when a user program invokes a single blocking read() system call that returns immediately from buffer cache.',
      steps: [
        'User program calls read() → trap switches User (1) → Kernel (0).',
        'Kernel copies buffered bytes and returns → switches Kernel (0) → User (1).',
      ],
      answer: '2 mode transitions (1→0 on entry, 0→1 on return).',
    },
    {
      title: 'Example 3: Microkernel vs Monolithic Fault Isolation',
      problem: 'Why does a buggy filesystem driver crash a monolithic OS more easily than a microkernel OS?',
      steps: [
        'In a monolithic kernel, the driver executes in privileged kernel space with full memory access.',
        'In a microkernel, the driver runs as an isolated user-space server communicating via IPC, so a crash can be restarted without halting the kernel.',
      ],
      answer: 'Address-space isolation in microkernels contains driver crashes.',
    },
  ],
  preAssessment: [
    {
      id: 'osf-pre-1',
      question: 'Which mode bit value traditionally denotes Kernel (supervisor) mode?',
      options: ['0', '1', '2', '−1'],
      correctIndex: 0,
      explanation: 'Mode bit 0 represents privileged kernel mode; 1 represents restricted user mode.',
    },
    {
      id: 'osf-pre-2',
      question: 'A page fault or divide-by-zero error is best classified as a:',
      options: ['Hardware interrupt', 'Synchronous trap/exception', 'DMA request', 'Polling loop'],
      correctIndex: 1,
      explanation: 'Exceptions/traps happen synchronously while executing a specific instruction.',
    },
    {
      id: 'osf-pre-3',
      question: 'Which program runs immediately after BIOS/UEFI POST to load the operating system kernel into RAM?',
      options: ['Compiler', 'Linker', 'Bootloader', 'Shell'],
      correctIndex: 2,
      explanation: 'The bootloader (e.g., GRUB) locates and loads the kernel image from disk.',
    },
  ],
  postAssessment: [
    {
      id: 'osf-post-1',
      question: 'Which of the following instructions is NON-privileged?',
      options: ['Disable interrupts', 'Load Page Table Base Register', 'Read the system clock', 'Modify timer interval'],
      correctIndex: 2,
      explanation: 'Reading the time does not alter protection or scheduling state.',
    },
    {
      id: 'osf-post-2',
      question: 'Which OS design keeps IPC, basic scheduling, and virtual memory in kernel space while running drivers in user space?',
      options: ['Monolithic', 'Microkernel', 'Batch OS', 'MS-DOS'],
      correctIndex: 1,
      explanation: 'Microkernels minimize kernel code size for fault isolation and security.',
    },
    {
      id: 'osf-post-3',
      question: 'Which system call replaces the calling process’s current memory image with a brand-new executable program?',
      options: ['fork()', 'exec()', 'wait()', 'open()'],
      correctIndex: 1,
      explanation: 'fork() duplicates a process; exec() overwrites the process image with a new program.',
    },
    {
      id: 'osf-post-4',
      question: 'How does the OS regain CPU control if a user-mode process enters an infinite loop?',
      options: ['Wait for exit()', 'Periodic hardware timer interrupt', 'Microkernel reboot', 'TLB flush'],
      correctIndex: 1,
      explanation: 'Timer interrupts asynchronously force a trap back to the kernel scheduler.',
    },
  ],
};
