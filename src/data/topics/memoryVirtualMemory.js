export const memoryVirtualMemoryLesson = {
  subjectId: 'operating-systems',
  topicId: 'memory-virtual-memory',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Memory Hierarchy and Cache'],
  },
  introduction: {
    paragraphs: [
      'Memory management maps logical process addresses onto physical RAM safely and efficiently. Paging eliminates external fragmentation by dividing memory into fixed-size frames and pages, while demand-paged virtual memory lets processes exceed physical RAM using disk backing store.',
    ],
    highlights: [
      { label: 'Addressing', value: 'Paging + Multi-Level PT + TLB' },
      { label: 'Replacement', value: 'FIFO, LRU & Optimal' },
      { label: 'Includes Lab', value: 'Page Replacement & Paging Lab' },
    ],
  },
  objectives: [
    'Contrast internal fragmentation (paging) with external fragmentation (segmentation/contiguous).',
    'Calculate page table size, multi-level paging levels, and EMAT with TLB.',
    'Trace FIFO, LRU, and Optimal page replacement algorithms and recognize Belady’s anomaly.',
    'Compute effective access time under demand paging and explain thrashing.',
  ],
  theory: [
    {
      id: 'paging-replacement',
      heading: '1. Paging, Segmentation & Page Replacement',
      table: {
        caption: 'Comparison of page replacement policies',
        headers: ['Policy', 'Eviction Rule', 'Belady’s Anomaly?', 'Practicality'],
        rows: [
          ['FIFO', 'Oldest loaded page', 'YES', 'Simple queue; suboptimal'],
          ['LRU', 'Least recently used page', 'NO (stack algo)', 'Widely approximated (clock/NRU)'],
          ['Optimal (Bélády)', 'Farthest future reference', 'NO (stack algo)', 'Theoretical benchmark only'],
        ],
      },
      bullets: [
        'Contiguous allocation strategies: First Fit (fast), Best Fit (smallest hole, leaves tiny shards), Worst Fit (largest hole).',
        'Virtual address split: Page Number (p) + Page Offset (d = log₂ pageSize).',
        'Single-level page table size = (Number of virtual pages) × (PTE size). Multi-level paging stores only active portions.',
        'Demand paging EMAT = (1 − p) · T_mem + p · T_page_fault, where p is page fault rate.',
        'Thrashing occurs when processes spend more time swapping pages than executing—fixed by lowering multiprogramming degree or using the Working-Set model.',
      ],
    },
  ],
  definitions: [
    { term: 'Internal Fragmentation', definition: 'Wasted space inside an allocated fixed-size block/page frame (avg = pageSize / 2 per process).' },
    { term: 'External Fragmentation', definition: 'Total free memory suffices for a request, yet it is split into non-contiguous holes too small to satisfy it.' },
    { term: 'Belady’s Anomaly', definition: 'Counterintuitive behavior in FIFO where allocating MORE physical frames causes MORE page faults.' },
    { term: 'Thrashing', definition: 'Severe performance collapse caused by excessive continuous page faults when active working sets exceed RAM.' },
  ],
  keyConcepts: [
    'Paging eliminates external fragmentation completely; segmentation eliminates internal fragmentation.',
    'Average internal fragmentation per process is half a page frame (last page only).',
    'LRU and Optimal are stack algorithms and are mathematically immune to Belady’s anomaly.',
  ],
  diagrams: [
    {
      id: 'paging-tlb-diagram',
      title: 'Virtual Address Translation with TLB and Page Table',
      caption:
        'Virtual address (p, d) checks the fast TLB first; on a miss it walks the Page Table in RAM to obtain frame f and concatenates (f, d).',
      takeaway:
        'High TLB hit rates (98%+) hide the extra RAM access of page-table lookups.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Single-Level Page Table Size',
      problem: 'A 32-bit virtual address space uses 4 KiB pages and 4-byte page table entries. Find page table size per process.',
      steps: [
        'Number of pages = 2³² / 2¹² = 2²⁰ pages.',
        'Table size = 2²⁰ × 4 B = 2²² B = 4 MiB.',
      ],
      answer: '4 MiB per process.',
    },
    {
      title: 'Example 2: Demand Paging EMAT',
      problem: 'RAM access = 100 ns, page fault service = 8 ms, fault rate p = 0.0001. Compute EMAT.',
      steps: [
        'Convert 8 ms = 8,000,000 ns.',
        'EMAT = (1 − 0.0001)(100) + (0.0001)(8,000,000) = 99.99 + 800 = 899.99 ns.',
      ],
      answer: '≈ 900 ns (9× slowdown from just 0.01% faults!).',
    },
    {
      title: 'Example 3: Optimal Page Replacement (3 Frames)',
      problem: 'Trace reference string 1, 2, 3, 4, 1, 2, 5 with 3 empty frames under Optimal.',
      steps: [
        '1(F):[1], 2(F):[1,2], 3(F):[1,2,3].',
        '4(F): 3 is never used again → evict 3 → [1,2,4].',
        '1(H), 2(H). 5(F): evict any → [5,2,4].',
      ],
      answer: '5 page faults, 2 hits.',
    },
  ],
  simulationId: 'page-replacement',
  preAssessment: [
    {
      id: 'mvm-pre-1',
      question: 'Which fragmentation type is completely eliminated by paging?',
      options: ['Internal fragmentation', 'External fragmentation', 'Swap fragmentation', 'Cache fragmentation'],
      correctIndex: 1,
      explanation: 'Any free physical frame can satisfy any virtual page regardless of contiguity.',
    },
    {
      id: 'mvm-pre-2',
      question: 'Which page replacement policy yields the theoretical minimum number of page faults?',
      options: ['FIFO', 'LRU', 'Optimal', 'Random'],
      correctIndex: 2,
      explanation: 'Bélády’s Optimal algorithm evicts the page whose next use is farthest in the future.',
    },
    {
      id: 'mvm-pre-3',
      question: 'What hardware structure accelerates virtual-to-physical page number translation?',
      options: ['ALU', 'DMA controller', 'TLB', 'Interrupt vector'],
      correctIndex: 2,
      explanation: 'The Translation Lookaside Buffer caches recent PTE mappings.',
    },
  ],
  postAssessment: [
    {
      id: 'mvm-post-1',
      question: 'A 32-bit virtual address space has 8 KiB pages and 4-byte PTEs. How big is one process’s single-level page table?',
      options: ['1 MiB', '2 MiB', '4 MiB', '8 MiB'],
      correctIndex: 1,
      explanation: 'Pages = 2³² / 2¹³ = 2¹⁹. Size = 2¹⁹ × 4 = 2²¹ B = 2 MiB.',
    },
    {
      id: 'mvm-post-2',
      question: 'Which page replacement algorithm can suffer from Belady’s anomaly?',
      options: ['LRU', 'Optimal', 'FIFO', 'MRU never does'],
      correctIndex: 2,
      explanation: 'FIFO violates the stack-inclusion property, so adding frames can occasionally increase faults.',
    },
    {
      id: 'mvm-post-3',
      question: 'Excessive page swapping causing CPU utilization to plummet is known as:',
      options: ['Convoy effect', 'Thrashing', 'Aging', 'Fragmentation'],
      correctIndex: 1,
      explanation: 'Thrashing happens when total working sets exceed available physical frames.',
    },
    {
      id: 'mvm-post-4',
      question: 'Which contiguous allocation heuristic chooses the smallest free hole that fits a process?',
      options: ['First Fit', 'Best Fit', 'Worst Fit', 'Next Fit'],
      correctIndex: 1,
      explanation: 'Best Fit minimizes leftover hole size at the expense of scanning the list and leaving tiny fragments.',
    },
  ],
};
