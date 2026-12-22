export const memoryHierarchyCacheLesson = {
  subjectId: 'computer-organization-and-architecture',
  topicId: 'memory-hierarchy-cache',
  meta: {
    level: 'Core',
    estimatedTime: '55 min',
    prerequisites: ['Basic Computer Organization and Functional Units', 'Number Systems & Computer Arithmetic'],
  },
  introduction: {
    paragraphs: [
      'Memory hierarchy bridges the huge gap between fast CPUs and large, cheap storage by exploiting temporal and spatial locality. Registers, SRAM caches, DRAM main memory, and SSD/disk storage cooperate so the CPU sees speed close to SRAM and capacity close to disk.',
      'GATE CS tests cache address bit-splitting (Tag / Index / Offset), tag directory overhead, AMAT, replacement policies (LRU/FIFO/Optimal), write-through vs write-back, and virtual memory paging with TLB.',
    ],
    highlights: [
      { label: 'Mappings', value: 'Direct, Associative, k-Way Set' },
      { label: 'AMAT', value: 'T_c + (1 − h) · T_miss_penalty' },
      { label: 'Includes Lab', value: 'Cache Mapping & Hit/Miss Lab' },
    ],
  },
  objectives: [
    'Contrast SRAM (cache) and DRAM (main memory) in speed, density, and refresh needs.',
    'Partition memory addresses into Tag, Index, and Block Offset for all three cache mappings.',
    'Calculate tag directory overhead, hit ratio, AMAT, and TLB effective memory access time.',
    'Compare LRU, FIFO, and Optimal replacement plus write-through vs write-back policies.',
  ],
  theory: [
    {
      id: 'cache-mapping',
      heading: '1. Cache Mapping & Address Bit Partitioning',
      table: {
        caption: 'Address breakdown for address width A bits, block size B, cache lines L, associativity k',
        headers: ['Mapping', 'Block Offset', 'Index (Set/Line)', 'Tag Bits', 'Comparators'],
        rows: [
          ['Direct-Mapped (k=1)', 'log₂ B', 'log₂ L', 'A − log₂ L − log₂ B', '1'],
          ['k-Way Set-Associative', 'log₂ B', 'log₂ (L / k)', 'A − log₂(L/k) − log₂ B', 'k'],
          ['Fully Associative (k=L)', 'log₂ B', '0 bits', 'A − log₂ B', 'L'],
        ],
      },
      bullets: [
        'SRAM uses 6-transistor flip-flop cells (fast, no refresh, expensive → L1/L2/L3 cache). DRAM uses 1T+1C capacitors (dense, cheap, requires periodic refresh → main memory).',
        'Write-Through updates cache + RAM on every write (simple, higher bus traffic). Write-Back updates RAM only on eviction using a Dirty bit (faster, needs 1 extra bit per line).',
        'Total tag directory bits = L × (Tag bits + Valid bit + Dirty bit if write-back).',
      ],
    },
    {
      id: 'amat-tlb',
      heading: '2. AMAT, Virtual Memory & TLB',
      bullets: [
        'AMAT (hierarchical): T_cache + (1 − hit_ratio) × Miss_Penalty.',
        'Simultaneous TLB/cache lookup vs hierarchical TLB: EMAT = h·(T_tlb + T_m) + (1 − h)·(T_tlb + 2·T_m) = T_tlb + (2 − h)·T_m (single-level page table).',
        'Replacement policies: LRU (exploits temporal locality), FIFO (may suffer Belady’s anomaly), Optimal (theoretical minimum misses).',
      ],
    },
  ],
  definitions: [
    { term: 'Temporal Locality', definition: 'Tendency to re-access the same memory address shortly after it was accessed.' },
    { term: 'Spatial Locality', definition: 'Tendency to access memory addresses physically close to recently accessed addresses (motivates multi-byte cache blocks).' },
    { term: 'Dirty Bit', definition: 'Status bit in a write-back cache line indicating the line was modified and must be written to lower memory upon eviction.' },
    { term: 'TLB (Translation Lookaside Buffer)', definition: 'Fast associative hardware cache storing recent virtual-to-physical page table translations.' },
  ],
  keyConcepts: [
    'Increasing associativity reduces conflict misses but raises tag width, comparator count, and hit latency.',
    'The three types of cache misses (3Cs): Compulsory (cold), Capacity, and Conflict misses.',
    'Conflict misses vanish completely in a fully associative cache.',
  ],
  diagrams: [
    {
      id: 'memory-hierarchy-diagram',
      title: 'Memory Hierarchy & Speed-Capacity-Cost Pyramid',
      caption:
        'Moving down from Registers through SRAM cache and DRAM to SSD/HDD trades lower latency for exponentially larger capacity and lower cost per bit.',
      takeaway:
        'Locality of reference keeps most CPU requests serviced at the fast top levels of the pyramid.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Tag / Index / Offset Split',
      problem: 'Byte-addressable 32-bit address space, 64 KiB cache, 64-byte blocks. Find bit splits for (a) Direct-Mapped and (b) 4-Way Set-Associative.',
      steps: [
        'Block offset = log₂(64) = 6 bits. Total cache lines L = 64 KiB / 64 B = 1024 lines.',
        '(a) Direct-mapped: index = log₂(1024) = 10 bits; tag = 32 − 10 − 6 = 16 bits.',
        '(b) 4-way set-associative: sets = 1024 / 4 = 256; index = log₂(256) = 8 bits; tag = 32 − 8 − 6 = 18 bits.',
      ],
      answer: 'Direct: 16 / 10 / 6; 4-Way: 18 / 8 / 6.',
    },
    {
      title: 'Example 2: Average Memory Access Time (AMAT)',
      problem: 'Cache hit rate = 90%, cache access time = 2 ns, main memory penalty = 50 ns. Compute AMAT.',
      steps: [
        'AMAT = T_c + (1 − h) × Miss_Penalty.',
        'Substitute: 2 + (1 − 0.90) × 50 = 2 + 5 = 7 ns.',
      ],
      answer: 'AMAT = 7 ns.',
    },
    {
      title: 'Example 3: Effective Access Time with TLB',
      problem: 'TLB hit ratio = 80%, TLB time = 10 ns, main memory time = 100 ns (single-level page table in RAM). Find EMAT.',
      steps: [
        'EMAT = T_tlb + (2 − h) × T_m.',
        'Substitute: 10 + (2 − 0.80) × 100 = 10 + 120 = 130 ns.',
      ],
      answer: 'EMAT = 130 ns.',
    },
  ],
  simulationId: 'cache-mapping',
  preAssessment: [
    {
      id: 'mh-pre-1',
      question: 'Which memory technology requires periodic refreshing to retain stored data?',
      options: ['SRAM', 'DRAM', 'ROM', 'Registers'],
      correctIndex: 1,
      explanation: 'DRAM stores charge on leaky capacitors and must be refreshed periodically.',
    },
    {
      id: 'mh-pre-2',
      question: 'Which cache mapping has ZERO conflict misses?',
      options: ['Direct-mapped', '2-way set-associative', '4-way set-associative', 'Fully associative'],
      correctIndex: 3,
      explanation: 'Any memory block can occupy any cache frame in a fully associative cache.',
    },
    {
      id: 'mh-pre-3',
      question: 'What does a Dirty Bit indicate in a cache line?',
      options: [
        'The line contains stale instructions',
        'The line was modified under write-back and must be flushed on eviction',
        'The line failed parity check',
        'The line is pinned in cache',
      ],
      correctIndex: 1,
      explanation: 'Write-back defers updating main memory until a modified (dirty) line is evicted.',
    },
  ],
  postAssessment: [
    {
      id: 'mh-post-1',
      question: 'A 32-bit byte-addressable CPU has a 32 KiB, 4-way set-associative cache with 32-byte blocks. How many TAG bits are required?',
      options: ['17', '18', '19', '20'],
      correctIndex: 2,
      explanation: 'Offset = log₂32 = 5. Lines = 32K/32 = 1024. Sets = 1024/4 = 256 → Index = 8. Tag = 32 − 8 − 5 = 19 bits.',
    },
    {
      id: 'mh-post-2',
      question: 'Cache hit time = 3 ns, hit rate = 95%, miss penalty = 80 ns. What is AMAT?',
      options: ['4 ns', '7 ns', '11 ns', '19 ns'],
      correctIndex: 1,
      explanation: 'AMAT = 3 + 0.05 × 80 = 3 + 4 = 7 ns.',
    },
    {
      id: 'mh-post-3',
      question: 'Which replacement policy is known to suffer from Belady’s anomaly (more frames can yield more misses)?',
      options: ['LRU', 'Optimal', 'FIFO', 'MRU never has it'],
      correctIndex: 2,
      explanation: 'FIFO is not a stack algorithm, so increasing frames can paradoxically increase faults.',
    },
    {
      id: 'mh-post-4',
      question: 'What is the purpose of the Translation Lookaside Buffer (TLB)?',
      options: [
        'Store dirty cache lines',
        'Accelerate virtual-to-physical address translation',
        'Refresh DRAM rows',
        'Replace the L1 instruction cache',
      ],
      correctIndex: 1,
      explanation: 'The TLB caches recent page table entries to avoid extra memory accesses on every reference.',
    },
  ],
};
