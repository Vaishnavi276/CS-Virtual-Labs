export const multiprocessorsParallelLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'multiprocessors-parallel',
  meta: {
    level: 'Advanced',
    estimatedTime: '45 min',
    prerequisites: ['Processor Organization and Pipelining', 'Memory Hierarchy and Cache'],
  },
  introduction: {
    paragraphs: [
      'Physical heat and power limits stalled single-core clock scaling, shifting processor design toward multicore and multiprocessor parallel architectures. Understanding Flynn’s taxonomy, shared vs distributed memory, cache coherence, and Amdahl’s Law clarifies the real limits of parallel speedup.',
    ],
    highlights: [
      { label: 'Flynn Taxonomy', value: 'SISD, SIMD, MISD, MIMD' },
      { label: 'Coherence', value: 'Snooping MESI Protocol' },
      { label: 'Includes Lab', value: 'Amdahl’s Law Calculator' },
    ],
  },
  objectives: [
    'Classify architectures using Flynn’s SISD, SIMD, MISD, and MIMD categories.',
    'Compare shared-memory (UMA, NUMA) and distributed-memory message-passing systems.',
    'Explain the cache coherence problem and how snooping protocols (MSI/MESI) resolve it.',
    'Calculate maximum achievable parallel speedup using Amdahl’s Law.',
  ],
  theory: [
    {
      id: 'flynn-memory',
      heading: '1. Flynn’s Taxonomy & Memory Models',
      table: {
        caption: 'Classification by instruction streams and data streams',
        headers: ['Class', 'Full Name', 'Example'],
        rows: [
          ['SISD', 'Single Instruction, Single Data', 'Classic uniprocessor CPU'],
          ['SIMD', 'Single Instruction, Multiple Data', 'Vector units, GPU warps, AVX/SSE'],
          ['MISD', 'Multiple Instruction, Single Data', 'Fault-tolerant redundant flight computers'],
          ['MIMD', 'Multiple Instruction, Multiple Data', 'Multicore CPUs, compute clusters'],
        ],
      },
      bullets: [
        'UMA (Uniform Memory Access): symmetric multiprocessor (SMP) where every core sees equal latency to shared RAM.',
        'NUMA (Non-Uniform Memory Access): each socket owns fast local RAM and slower remote RAM over an interconnect.',
        'Distributed Memory (Clusters): private memory per node; processes coordinate via message passing (e.g., MPI).',
        'Interconnection networks: shared bus (cheap, poor scaling), crossbar (non-blocking, O(n²) switches), multistage Omega/Butterfly networks (O(n log n)).',
      ],
    },
    {
      id: 'coherence-amdahl',
      heading: '2. Cache Coherence & Amdahl’s Law',
      bullets: [
        'Cache Coherence problem: two cores cache the same memory line; Core 0 writes a new value while Core 1 reads a stale copy.',
        'Snooping protocols (Write-Invalidate like MSI/MESI) broadcast writes over a shared bus so peer caches invalidate stale copies.',
        'MESI states: Modified, Exclusive, Shared, Invalid.',
        'Amdahl’s Law: S(N) = 1 / ((1 − P) + P / N), where P is the parallelizable fraction and N is the number of cores. Maximum ceiling (N → ∞) is 1 / (1 − P).',
      ],
    },
  ],
  definitions: [
    { term: 'Cache Coherence', definition: 'Guarantee that all processors observe a consistent, up-to-date view of any shared memory location across private caches.' },
    { term: 'False Sharing', definition: 'Performance degradation when two cores modify unrelated variables that happen to reside in the same cache line, causing constant invalidations.' },
    { term: 'Amdahl’s Law', definition: 'Bounds maximum theoretical speedup by the strictly sequential portion (1 − P) of a workload.' },
  ],
  keyConcepts: [
    'Even if 95% of a program is parallelizable (5% serial), infinite cores yield AT MOST 1 / 0.05 = 20× speedup.',
    'Directory-based coherence scales better than bus-snooping for large core counts because it avoids global broadcasts.',
    'True speedup is bounded below linear N because of serial sections, synchronization locks, and communication overhead.',
  ],
  diagrams: [
    {
      id: 'flynn-taxonomy-diagram',
      title: 'Shared-Memory vs Distributed-Memory Multiprocessor Models',
      caption:
        'SMP/UMA cores share a global address space over a bus or crossbar, whereas distributed-memory nodes hold private RAM and communicate via network messages.',
      takeaway:
        'Shared memory simplifies programming (but needs cache coherence); distributed memory scales to thousands of nodes.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Amdahl’s Law Speedup with 4 Cores',
      problem: '80% of a program is perfectly parallelizable (P = 0.80) and 20% is strictly serial. Compute speedup on N = 4 cores.',
      steps: [
        'S(N) = 1 / ((1 − P) + P / N).',
        'S(4) = 1 / (0.20 + 0.80 / 4) = 1 / (0.20 + 0.20) = 1 / 0.40.',
      ],
      answer: 'Speedup = 2.5×.',
    },
    {
      title: 'Example 2: Infinite-Core Speedup Ceiling',
      problem: 'If 10% of an application cannot be parallelized, what is the maximum theoretical speedup regardless of core count?',
      steps: [
        'As N → ∞, P / N → 0.',
        'S_max = 1 / (1 − P) = 1 / 0.10 = 10×.',
      ],
      answer: 'Maximum speedup = 10×.',
    },
    {
      title: 'Example 3: Crossbar Switch Count',
      problem: 'How many crosspoint switches are required to connect 8 processors to 8 memory modules using a full crossbar?',
      steps: [
        'Full n × m crossbar requires n × m switches.',
        '8 × 8 = 64 switches.',
      ],
      answer: '64 crosspoint switches (O(n²) scaling).',
    },
  ],
  simulationId: 'amdahl-law',
  preAssessment: [
    {
      id: 'mp-pre-1',
      question: 'Which Flynn class best describes modern multicore general-purpose CPUs?',
      options: ['SISD', 'SIMD', 'MISD', 'MIMD'],
      correctIndex: 3,
      explanation: 'Each core executes independent instructions on independent data streams.',
    },
    {
      id: 'mp-pre-2',
      question: 'What is the maximum theoretical speedup if 25% of a task is strictly sequential?',
      options: ['2×', '4×', '8×', 'Unlimited'],
      correctIndex: 1,
      explanation: 'By Amdahl’s Law: 1 / 0.25 = 4×.',
    },
    {
      id: 'mp-pre-3',
      question: 'In the MESI cache coherence protocol, what does the letter "M" stand for?',
      options: ['Mapped', 'Modified', 'Master', 'Multicast'],
      correctIndex: 1,
      explanation: 'Modified indicates the cache holds the only valid copy and it is dirty relative to RAM.',
    },
  ],
  postAssessment: [
    {
      id: 'mp-post-1',
      question: 'A workload is 90% parallelizable. What speedup is achieved on N = 9 cores?',
      options: ['4×', '5×', '7.5×', '9×'],
      correctIndex: 1,
      explanation: 'S(9) = 1 / (0.10 + 0.90/9) = 1 / 0.20 = 5×.',
    },
    {
      id: 'mp-post-2',
      question: 'Which memory organization gives each processor fast access to local RAM and slightly slower access to remote nodes’ RAM?',
      options: ['SISD', 'UMA', 'NUMA', 'Stack-only'],
      correctIndex: 2,
      explanation: 'Non-Uniform Memory Access (NUMA) preserves a single shared address space with location-dependent latency.',
    },
    {
      id: 'mp-post-3',
      question: 'Which phenomenon occurs when two cores repeatedly write to DIFFERENT variables sharing the same cache line?',
      options: ['Belady’s anomaly', 'False sharing', 'Thrashing', 'Pipeline bubbling'],
      correctIndex: 1,
      explanation: 'Because coherence tracks whole cache lines, independent writes ping-pong invalidations between cores.',
    },
    {
      id: 'mp-post-4',
      question: 'GPU vector lanes executing the same instruction simultaneously across thousands of data elements exemplify:',
      options: ['SISD', 'SIMD', 'MISD', 'Single-cycle RISC'],
      correctIndex: 1,
      explanation: 'Single Instruction, Multiple Data applies one instruction stream across parallel data elements.',
    },
  ],
};
