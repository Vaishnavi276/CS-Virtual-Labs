export const syncDeadlocksLesson = {
  subjectId: 'operating-systems',
  topicId: 'synchronization-deadlocks',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Process Management and Threads'],
  },
  introduction: {
    paragraphs: [
      'When concurrent processes share data, unsynchronized interleavings cause race conditions. Mutexes, semaphores, and monitors enforce mutual exclusion, progress, and bounded waiting—yet careless locking can trigger deadlock, halting progress forever.',
    ],
    highlights: [
      { label: 'CS Criteria', value: 'Mutual Exclusion, Progress, Bounded Wait' },
      { label: 'Deadlock', value: '4 Coffman Conditions' },
      { label: 'Includes Lab', value: 'Banker’s & Semaphore Lab' },
    ],
  },
  objectives: [
    'Verify mutual exclusion, progress, and bounded waiting on critical-section solutions.',
    'Apply counting and binary semaphores to Producer-Consumer and Readers-Writers problems.',
    'State all four necessary conditions for deadlock and map prevention strategies to each.',
    'Run Banker’s safety algorithm to determine safe sequences and grantable requests.',
  ],
  theory: [
    {
      id: 'sync-deadlock',
      heading: '1. Synchronization & Deadlock Handling',
      bullets: [
        'Three Critical Section requirements: Mutual Exclusion (≤ 1 inside), Progress (decision cannot postpone indefinitely), Bounded Waiting (no starvation).',
        'Counting Semaphore initialized to N lets N processes proceed; wait(S) decrements (blocks if S < 0), signal(S) increments (wakes one blocked process).',
        'Binary semaphore / Mutex (0/1) enforces mutual exclusion; Monitors encapsulate shared data + lock + condition variables safely inside the language.',
        'Four Coffman Deadlock Conditions (ALL 4 required): (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, (4) Circular Wait.',
        'Deadlock Handling: Prevention (break 1 condition, e.g., resource ordering breaks Circular Wait), Avoidance (Banker’s Algorithm keeps system in a safe state), Detection & Recovery (RAG cycle / kill/rollback), Ignorance (Ostrich algorithm).',
      ],
    },
  ],
  definitions: [
    { term: 'Race Condition', definition: 'Bug where final output depends on the unpredictable scheduling order of concurrent accesses to shared state.' },
    { term: 'Safe State', definition: 'A state where there exists at least one process completion order (safe sequence) allowing every process to finish without deadlock.' },
    { term: 'Banker’s Need Matrix', definition: 'Need[i][j] = Max[i][j] − Allocation[i][j]. Process i can finish if Need[i] ≤ Work.' },
  ],
  keyConcepts: [
    'Every safe state is deadlock-free; an unsafe state is NOT necessarily deadlocked—it merely risks deadlock.',
    'Resource Allocation Graph (RAG): for single-instance resources, a cycle is BOTH necessary and sufficient for deadlock; for multi-instance resources, a cycle is necessary but NOT sufficient.',
    'With p processes each needing at most r instances of one resource, minimum instances guaranteeing NO deadlock = p(r − 1) + 1.',
  ],
  diagrams: [
    {
      id: 'deadlock-rag-diagram',
      title: 'Resource Allocation Graph Showing Circular Wait',
      caption:
        'P1 holds R1 and requests R2; P2 holds R2 and requests R1. With single-instance resources, this cycle guarantees deadlock.',
      takeaway:
        'Enforcing a global resource ordering (always acquire R1 before R2) eliminates circular wait permanently.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Minimum Resources to Prevent Deadlock',
      problem: '3 processes each require up to 4 tape drives. Find the minimum number of drives guaranteeing no deadlock.',
      steps: [
        'Worst case: every process holds r − 1 = 3 drives → 3 × 3 = 9 drives allocated, all stuck.',
        'Add 1 extra drive: 9 + 1 = 10 drives guarantees at least one process finishes and frees all 4.',
      ],
      answer: '10 tape drives (p(r − 1) + 1).',
    },
    {
      title: 'Example 2: Counting Semaphore Value',
      problem: 'Counting semaphore S starts at 7. Twenty wait(S) and 15 signal(S) operations execute. Find final S.',
      steps: [
        'S = initial − waits + signals = 7 − 20 + 15 = 2.',
      ],
      answer: 'S = 2.',
    },
    {
      title: 'Example 3: Banker’s Safe Sequence Check',
      problem: '3 processes, 1 resource type (Available = 3). Max=[9,4,6], Alloc=[6,2,3]. Is the state safe?',
      steps: [
        'Need = Max − Alloc = [3, 2, 3].',
        'P1 has Need=2 ≤ 3 → runs, releases Alloc=2 → Work = 5.',
        'P0 has Need=3 ≤ 5 → runs, releases 6 → Work = 11.',
        'P2 has Need=3 ≤ 11 → runs, finishes.',
      ],
      answer: 'Safe! Safe sequence: ⟨P1, P0, P2⟩ (also ⟨P0, P1, P2⟩, ⟨P2, P0, P1⟩, etc.).',
    },
  ],
  simulationId: 'bankers-algorithm',
  preAssessment: [
    {
      id: 'sd-pre-1',
      question: 'Which condition is NOT one of the four Coffman necessary conditions for deadlock?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'],
      correctIndex: 2,
      explanation: 'Deadlock requires NO preemption; allowing preemption breaks deadlock.',
    },
    {
      id: 'sd-pre-2',
      question: 'Which deadlock strategy uses Banker’s Algorithm?',
      options: ['Prevention', 'Avoidance', 'Detection', 'Ostrich ignorance'],
      correctIndex: 1,
      explanation: 'Banker’s checks ahead of granting requests to avoid entering unsafe states.',
    },
    {
      id: 'sd-pre-3',
      question: 'A binary semaphore initialized to 1 is primarily used to guarantee:',
      options: ['Mutual exclusion', 'Paging', 'CPU speed', 'Disk scheduling'],
      correctIndex: 0,
      explanation: 'At most one process can pass wait(S) into the critical section at a time.',
    },
  ],
  postAssessment: [
    {
      id: 'sd-post-1',
      question: 'Four processes each need up to 3 instances of resource R. What is the minimum count of R ensuring NO deadlock?',
      options: ['8', '9', '10', '12'],
      correctIndex: 1,
      explanation: 'p(r − 1) + 1 = 4(3 − 1) + 1 = 9.',
    },
    {
      id: 'sd-post-2',
      question: 'A counting semaphore starts at 10. After 16 wait() and 12 signal() operations, its final value is:',
      options: ['−4', '2', '6', '14'],
      correctIndex: 2,
      explanation: '10 − 16 + 12 = 6.',
    },
    {
      id: 'sd-post-3',
      question: 'Numbering resources and requiring processes to request them in strictly ascending order breaks which Coffman condition?',
      options: ['Mutual Exclusion', 'Hold and Wait', 'No Preemption', 'Circular Wait'],
      correctIndex: 3,
      explanation: 'Strict ordering makes cycles impossible in the wait-for graph.',
    },
    {
      id: 'sd-post-4',
      question: 'In a multi-instance Resource Allocation Graph, a cycle indicates deadlock:',
      options: ['Always', 'Never', 'Necessary but NOT sufficient', 'Only with 2 processes'],
      correctIndex: 2,
      explanation: 'Another instance outside the cycle might satisfy a waiting process and resolve the cycle.',
    },
  ],
};
