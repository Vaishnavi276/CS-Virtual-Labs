export const processManagementLesson = {
  subjectId: 'operating-systems',
  topicId: 'process-management-threads',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['OS Fundamentals and System Calls'],
  },
  introduction: {
    paragraphs: [
      'A process is a program in execution, encapsulated by its Process Control Block (PCB) and isolated address space. Threads are lightweight execution units inside a process that share code, heap, and open files while maintaining private stacks and registers.',
    ],
    highlights: [
      { label: '5-State Model', value: 'New · Ready · Running · Waiting · Exit' },
      { label: 'fork() Rule', value: 'n sequential forks → 2ⁿ processes' },
      { label: 'Includes Lab', value: 'Process State Simulator' },
    ],
  },
  objectives: [
    'Trace transitions across New, Ready, Running, Waiting (Blocked), and Terminated states.',
    'Explain PCB contents and context-switch overhead.',
    'Count total processes created by combinations of fork() calls.',
    'Compare User-Level Threads (ULT) vs Kernel-Level Threads (KLT) and IPC mechanisms.',
  ],
  theory: [
    {
      id: 'states-threads',
      heading: '1. Process States, fork() & Threads',
      table: {
        caption: 'User-Level Threads (ULT) vs Kernel-Level Threads (KLT)',
        headers: ['Feature', 'User-Level Threads', 'Kernel-Level Threads'],
        rows: [
          ['Managed by', 'User-space library', 'OS kernel'],
          ['Context switch speed', 'Very fast (no trap)', 'Slower (mode switch)'],
          ['Blocking system call', 'Blocks ENTIRE process', 'Other threads keep running'],
          ['True multicore parallelism', 'No (1 kernel thread)', 'Yes'],
        ],
      },
      bullets: [
        'Shared among threads of the same process: Code, Data, Heap, open files, signals.',
        'Private per thread: Thread ID, Program Counter, CPU registers, and Call Stack.',
        'fork() returns 0 to the child process and child’s PID (> 0) to the parent. Executing n unconditional fork() calls yields 2ⁿ total processes (2ⁿ − 1 children).',
        'IPC models: Shared Memory (fastest after setup, needs synchronization) and Message Passing (pipes, message queues, sockets; easier across machines).',
      ],
    },
  ],
  definitions: [
    { term: 'Process Control Block (PCB)', definition: 'Kernel struct tracking PID, state, PC, registers, scheduling priority, memory pointers, and open file table.' },
    { term: 'Context Switch', definition: 'Saving the outgoing process’s PCB state and restoring the incoming process’s PCB state (pure overhead).' },
    { term: 'Zombie Process', definition: 'A terminated child whose exit status remains in the process table until its parent calls wait().' },
    { term: 'Orphan Process', definition: 'A running child whose parent terminated early; adopted by PID 1 (init/systemd).' },
  ],
  keyConcepts: [
    'On a uniprocessor, at most ONE process can be in the Running state at any instant.',
    'Direct Ready → Waiting and Waiting → Running transitions do NOT occur in the standard 5-state model.',
    'Thread context switching inside the same process avoids flushing the TLB/page table base register (faster than switching processes).',
  ],
  diagrams: [
    {
      id: 'process-states-diagram',
      title: '5-State Process Transition Diagram',
      caption:
        'Admit, dispatch, preempt (time quantum), I/O wait, I/O complete, and exit drive processes smoothly between lifecycle states.',
      takeaway:
        'A blocked process always returns to Ready—never directly to Running.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Counting fork() Calls',
      problem: 'How many child processes are created by: fork(); fork(); fork();',
      steps: [
        'n = 3 unconditional fork() calls produce 2³ = 8 total processes.',
        'Subtract the 1 original parent process: 8 − 1 = 7 children.',
      ],
      answer: '8 total processes (7 newly created children).',
    },
    {
      title: 'Example 2: Conditional fork() with Logical AND',
      problem: 'How many processes exist after: if (fork() && fork()) fork();',
      steps: [
        'First fork() creates C1. Parent P gets >0 (continues to 2nd fork); C1 gets 0 (&& short-circuits, stops).',
        'Parent P’s 2nd fork creates C2. P gets >0 (true → executes 3rd fork → creates C3); C2 gets 0 (stops).',
        'Total: P, C1, C2, C3.',
      ],
      answer: '4 total processes (3 children).',
    },
    {
      title: 'Example 3: Thread Sharing Check',
      problem: 'Two threads inside process P execute simultaneously. Which items do they NOT share?',
      steps: [
        'Code, global data, heap allocations, and file descriptors are shared.',
        'Each thread owns its own call stack, register set, and program counter so execution paths stay independent.',
      ],
      answer: 'Registers, PC, and local stack frames are strictly per-thread.',
    },
  ],
  simulationId: 'process-state-sim',
  preAssessment: [
    {
      id: 'pm-pre-1',
      question: 'Which item is NOT shared between threads belonging to the same process?',
      options: ['Heap memory', 'Open file descriptors', 'Thread stack', 'Code (text) section'],
      correctIndex: 2,
      explanation: 'Each thread maintains its own stack, registers, and program counter.',
    },
    {
      id: 'pm-pre-2',
      question: 'How many TOTAL processes exist after executing fork(); fork(); in sequence?',
      options: ['2', '3', '4', '6'],
      correctIndex: 2,
      explanation: '2² = 4 total processes (1 original parent + 3 children).',
    },
    {
      id: 'pm-pre-3',
      question: 'In a uniprocessor system, when an I/O operation finishes, a Waiting process moves directly to which state?',
      options: ['Running', 'Ready', 'New', 'Terminated'],
      correctIndex: 1,
      explanation: 'It enters the Ready queue to wait for the CPU scheduler to dispatch it.',
    },
  ],
  postAssessment: [
    {
      id: 'pm-post-1',
      question: 'What value does fork() return to the newly created CHILD process?',
      options: ['−1', '0', 'Child’s PID (> 0)', 'Parent’s PID'],
      correctIndex: 1,
      explanation: 'fork() returns 0 to the child and the child’s positive PID to the parent.',
    },
    {
      id: 'pm-post-2',
      question: 'Which state transition is INVALID in the standard 5-state process model?',
      options: ['Running → Ready', 'Running → Waiting', 'Waiting → Running', 'Ready → Running'],
      correctIndex: 2,
      explanation: 'A process finishing I/O must go to Ready first so the scheduler selects it.',
    },
    {
      id: 'pm-post-3',
      question: 'What is the major drawback of pure User-Level Threads (ULTs)?',
      options: [
        'Very slow creation time',
        'A single blocking system call blocks the entire process',
        'Cannot share global variables',
        'Requires kernel mode trap per switch',
      ],
      correctIndex: 1,
      explanation: 'Because the kernel sees only one schedulable thread, blocking puts the whole process to sleep.',
    },
    {
      id: 'pm-post-4',
      question: 'A terminated child process whose entry remains in the process table waiting for parent wait() is called a:',
      options: ['Daemon', 'Orphan', 'Zombie', 'Kernel thread'],
      correctIndex: 2,
      explanation: 'Zombies keep their exit status until reaped by the parent via wait().',
    },
  ],
};
