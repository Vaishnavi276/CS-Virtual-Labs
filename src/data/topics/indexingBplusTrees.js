export const indexingBplusTreesLesson = {
  subjectId: 'databases',
  topicId: 'indexing-bplus-trees',
  meta: {
    level: 'Core',
    estimatedTime: '60 min',
    prerequisites: ['Database Fundamentals and ER Model', 'Relational Model and Relational Algebra'],
  },
  introduction: {
    paragraphs: [
      'Scanning millions of disk blocks sequentially for every query is unacceptably slow. DBMS storage engines organize records into files and build ordered indexes—primarily B+ Trees—so equality and range queries finish in just a handful of disk I/Os.',
      'This topic covers file organization, primary/clustering/secondary indexes (dense vs sparse), exact GATE CS B-Tree and B+ Tree node-order calculations, hash indexing, and query optimization including join algorithms and block-cost estimates.',
    ],
    highlights: [
      { label: 'Disk Index Winner', value: 'B+ Tree (all data ptrs at leaf level)' },
      { label: 'GATE Favorite', value: 'p·Bp + (p−1)·(K + Pr) ≤ Block Size' },
      { label: 'Includes Lab', value: 'Interactive B+ Tree Visualizer' },
    ],
  },
  objectives: [
    'Distinguish primary, clustering, and secondary indexes and identify when an index is dense vs sparse.',
    'Compute maximum node order p, minimum keys, and height of B-Trees and B+ Trees for given block and pointer sizes.',
    'Insert keys and trace search paths in a B+ Tree with leaf-level sibling chaining.',
    'Compare Block Nested-Loop Join, Sort-Merge Join, and Hash Join costs and apply basic query optimization heuristics.',
  ],
  theory: [
    {
      id: 'index-types',
      heading: '1. File Organization & Index Classification',
      table: {
        caption: 'Ordered single-level index types (data file sorted vs unsorted)',
        headers: ['Index Type', 'Ordering Field Property', 'Dense or Sparse?', 'Entries in Index'],
        rows: [
          ['Primary Index', 'Sorted on unique KEY field', 'Sparse (1 entry per data block)', 'Number of data blocks (B)'],
          ['Clustering Index', 'Sorted on NON-KEY field', 'Sparse (1 entry per distinct value)', 'Number of distinct key values'],
          ['Secondary Index', 'Built on UNSORTED field', 'ALWAYS Dense (1 entry per record)', 'Number of records (R)'],
        ],
      },
      bullets: [
        'Blocking factor (bfr) = ⌊Block Size / Record Size⌋ for unspanned records (a record never crosses a block boundary).',
        'Number of file blocks B = ⌈R / bfr⌉. Binary search on a sorted file costs ⌈log₂ B⌉ block accesses; on a sparse single-level index of Bi blocks costs ⌈log₂ Bi⌉ + 1.',
        'Static hashing supports O(1) equality lookups using bucket overflow chains, while dynamic hashing (Extendible / Linear Hashing) grows gracefully without full rehashing — though hashing cannot efficiently answer range queries.',
      ],
    },
    {
      id: 'btree-vs-bplustree',
      heading: '2. B-Tree vs B+ Tree Order & Structure',
      table: {
        caption: 'Key structural differences (block ptr = Bp, key = K, record ptr = Pr, block size = S)',
        headers: ['Feature', 'B-Tree (Order p)', 'B+ Tree (Order p)'],
        rows: [
          ['Record pointers (Pr)', 'Stored in INTERNAL AND LEAF nodes', 'Stored ONLY in LEAF nodes (higher fan-out!)'],
          ['Internal node inequality', 'p·Bp + (p−1)·(K + Pr) ≤ S', 'p·Bp + (p−1)·K ≤ S'],
          ['Leaf node inequality', 'Same as internal node', 'pleaf·(K + Pr) + Bp ≤ S'],
          ['Range queries', 'Requires slow in-order tree traversal', 'Fast! Traverse to start leaf, follow linked list'],
          ['Min children (non-root internal)', '⌈p / 2⌉', '⌈p / 2⌉'],
          ['Min keys (non-root internal)', '⌈p / 2⌉ − 1', '⌈p / 2⌉ − 1'],
          ['Duplicate keys', 'Internal keys never repeated at leaves', 'Internal keys are separator copies; all keys appear in leaves'],
        ],
      },
      bullets: [
        'Because B+ Tree internal nodes omit record pointers (Pr), their order p is strictly larger than a B-Tree’s for the same block size, yielding a shorter tree and fewer disk I/Os.',
        'Every leaf in a B+ Tree sits at the exact same depth (perfectly balanced), and each leaf holds a sibling pointer (Bp) to the next leaf for sequential range scans.',
        'When a leaf splits (full at p keys or max capacity): keep first ⌈(max+1)/2⌉ keys in left leaf, move remaining to right leaf, and COPY the separator key up to the parent. When an internal node splits: PUSH (move) the middle key up (do NOT copy it).',
      ],
    },
    {
      id: 'query-processing',
      heading: '3. Query Processing, Optimization & Join Cost Estimation',
      bullets: [
        'Stages: Parsing & Translation → Relational Algebra Tree → Query Optimization (heuristic + cost-based) → Execution Engine.',
        'Golden heuristic optimizations: (1) Push selections (σ) down as early as possible, (2) Push projections (π) down to shrink tuple width, (3) Perform the most selective joins first to minimize intermediate result size.',
        'Nested-Loop Join (outer relation R with nR tuples and bR blocks; inner S with bS blocks): tuple-at-a-time costs bR + nR · bS I/Os; Block Nested-Loop costs bR + bR · bS (put smaller relation on the OUTER side!).',
        'Sort-Merge Join: efficient when inputs are already sorted on join attributes (cost ~ bR + bS after sorting). Hash Join: partitions R and S on join key (~ 3(bR + bS) I/Os when buckets fit in memory).',
      ],
    },
  ],
  definitions: [
    { term: 'Dense Index', definition: 'An index file containing an entry for every search-key value (every record) in the data file; mandatory for secondary indexes.' },
    { term: 'Sparse Index', definition: 'An index file containing entries for only some records (typically the anchor record of each data block); requires the file to be sorted on that key.' },
    { term: 'Blocking Factor (bfr)', definition: 'Maximum number of complete records that fit inside one disk block under unspanned allocation: ⌊Block Size / Record Size⌋.' },
    { term: 'Selection Pushdown', definition: 'Algebraic rewrite applying σ conditions before joins or Cartesian products to drastically reduce intermediate tuple counts.' },
  ],
  keyConcepts: [
    'Primary index → 1 entry per block (sparse); Secondary index → 1 entry per record (dense).',
    'B+ Tree leaf split copies separator key up; internal node split pushes middle key up.',
    'For Block Nested-Loop Join without extra buffer tuning, choose the relation with FEWER blocks as the outer relation.',
    'B+ Trees excel at both point and range queries; Hash indexes beat B+ Trees only for equality lookups.',
  ],
  diagrams: [
    {
      id: 'bplus-tree-diagram',
      title: 'B+ Tree Architecture with Linked Leaf Nodes',
      caption:
        'Internal nodes store routing keys and block pointers only, maximizing fan-out; leaf nodes hold all record pointers linked left-to-right for fast range scans.',
      takeaway:
        'Every root-to-leaf path has identical length, guaranteeing predictable O(log_p N) disk accesses.',
    },
  ],
  examples: [
    {
      title: 'Example 1: B+ Tree Internal & Leaf Node Order Calculation',
      problem: 'Block size S = 512 bytes, block pointer Bp = 6 B, search key K = 10 B, record pointer Pr = 8 B. Find max order of (a) internal node and (b) leaf node of a B+ Tree.',
      steps: [
        'Internal node: p·Bp + (p−1)·K ≤ 512 ⇒ 6p + 10(p − 1) ≤ 512 ⇒ 16p ≤ 522 ⇒ p ≤ 32.625.',
        'Take floor for integer order: internal order p = 32 (max 31 keys, 32 block pointers).',
        'Leaf node: pleaf·(K + Pr) + Bp ≤ 512 ⇒ pleaf·(10 + 8) + 6 ≤ 512 ⇒ 18·pleaf ≤ 506 ⇒ pleaf ≤ 28.11.',
        'Take floor: leaf capacity pleaf = 28 (max 28 key–record pairs + 1 next-leaf pointer).',
      ],
      answer: 'Internal node order p = 32; Leaf node max entries pleaf = 28.',
    },
    {
      title: 'Example 2: B-Tree vs B+ Tree Order Comparison',
      problem: 'Using the same parameters (S = 512 B, Bp = 6 B, K = 10 B, Pr = 8 B), find the max order of a B-Tree node and compare with the B+ Tree internal node.',
      steps: [
        'B-Tree internal node stores record pointers too: p·Bp + (p−1)·(K + Pr) ≤ 512.',
        '6p + (p − 1)(10 + 8) ≤ 512 ⇒ 6p + 18p − 18 ≤ 512 ⇒ 24p ≤ 530 ⇒ p ≤ 22.08.',
        'Take floor: B-Tree order p = 22 (vs 32 for B+ Tree internal node!).',
      ],
      answer: 'B-Tree order p = 22; B+ Tree achieves ~45% higher fan-out per block (32 vs 22).',
    },
    {
      title: 'Example 3: Block Nested-Loop Join Cost Optimization',
      problem: 'Relation R has 100 blocks and S has 500 blocks. Compare Block Nested-Loop Join I/O cost (with 1 buffer block each for R, S, output) when R is outer vs S is outer.',
      steps: [
        'R as outer, S as inner: cost = bR + bR · bS = 100 + 100 × 500 = 50,100 block reads.',
        'S as outer, R as inner: cost = bS + bS · bR = 500 + 500 × 100 = 50,500 block reads.',
        'Choosing the smaller relation R as outer saves 400 block reads (and even more with extra buffer memory M: cost = bR + ⌈bR / (M−2)⌉ · bS).',
      ],
      answer: 'Putting R (smaller) as outer costs 50,100 I/Os vs 50,500 with S as outer.',
    },
  ],
  simulationId: 'bplus-tree',
  preAssessment: [
    {
      id: 'idx-pre-1',
      question: 'A secondary index built on an unsorted non-key attribute MUST be:',
      options: ['Sparse', 'Dense', 'Clustered', 'Single-block'],
      correctIndex: 1,
      explanation: 'Because the file is not sorted on that attribute, every record needs an explicit index entry to be located.',
    },
    {
      id: 'idx-pre-2',
      question: 'Why does a B+ Tree generally have a shorter height than a B-Tree for the same dataset and block size?',
      options: [
        'B+ Trees store fewer keys overall',
        'B+ Tree internal nodes omit record pointers, allowing higher fan-out (order)',
        'B+ Trees skip balancing at leaf level',
        'B-Trees only store 2 keys per node',
      ],
      correctIndex: 1,
      explanation: 'Without record pointers inside internal nodes, more search keys and child pointers fit per block.',
    },
    {
      id: 'idx-pre-3',
      question: 'Which index structure is BEST suited for range queries like "salary BETWEEN 40000 AND 70000"?',
      options: ['Static Hash Index', 'Extendible Hash Index', 'B+ Tree Index', 'Unsorted Heap File'],
      correctIndex: 2,
      explanation: 'B+ Tree leaves are sorted and linked together, enabling fast sequential range scans after one root-to-leaf lookup.',
    },
  ],
  postAssessment: [
    {
      id: 'idx-post-1',
      question: 'What is the maximum order p of a B+ Tree internal node with Block Size 1024 B, key 12 B, block pointer 8 B, and record pointer 10 B?',
      options: ['49', '51', '52', '34'],
      correctIndex: 1,
      explanation: 'Internal nodes omit record pointers: 8p + 12(p−1) ≤ 1024 ⇒ 20p ≤ 1036 ⇒ p = ⌊51.8⌋ = 51.',
    },
    {
      id: 'idx-post-2',
      question: 'When splitting a full INTERNAL node in a B+ Tree, what happens to the middle separator key?',
      options: [
        'It is copied up to the parent and kept inside the left child',
        'It is moved (pushed) up to the parent and NOT retained in either split internal child',
        'It is deleted permanently from the index',
        'It is pushed down into the leaf linked list',
      ],
      correctIndex: 1,
      explanation: 'Leaf splits copy the separator up (since leaves must keep all data keys); internal splits move the middle key up.',
    },
    {
      id: 'idx-post-3',
      question: 'Which heuristic query optimization reduces intermediate join sizes most effectively?',
      options: [
        'Delaying all WHERE predicates until after every join completes',
        'Pushing selections (σ) down before joins',
        'Replacing joins with Cartesian products',
        'Removing all indexes before sorting',
      ],
      correctIndex: 1,
      explanation: 'Filtering rows early with selection pushdown shrinks input sizes before expensive joins execute.',
    },
    {
      id: 'idx-post-4',
      question: 'In a Block Nested-Loop Join between R (50 blocks) and S (400 blocks) with 1 block per relation in memory, which outer relation minimizes block reads?',
      options: [
        'S (400 blocks) — fewer outer iterations',
        'R (50 blocks) — 400 + 50 vs 50 + 50×400 gives lower cost',
        'Both yield identical I/O cost',
        'Neither — Nested-Loop Join requires equal sizes',
      ],
      correctIndex: 1,
      explanation: 'With R outer: 50 + 50×400 = 20,050 reads. With S outer: 400 + 400×50 = 20,400 reads. Smaller outer always wins.',
    },
  ],
};
