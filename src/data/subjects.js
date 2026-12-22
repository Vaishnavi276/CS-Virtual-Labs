export const subjects = [
  {
    id: 'engineering-mathematics',
    code: 'GATE-01',
    name: 'Engineering Mathematics',
    shortName: 'Engineering Math',
    category: 'Foundations',
    description:
      'Discrete mathematics, linear algebra, calculus, and probability essentials forming the analytical backbone of computer science.',
    icon: 'Sigma',
    accent: 'indigo',
    topics: [
      {
        id: 'propositional-first-order-logic',
        title: 'Propositional and First-Order Logic',
        summary:
          'Connectives, truth tables, tautologies, normal forms, rules of inference, quantifiers, and logical validity.',
        concepts: [
          'Implication, contrapositive, and De Morgan equivalences',
          'Satisfiability, validity, and tautology checks',
          'Universal/existential quantifiers and nested negation',
        ],
      },
      {
        id: 'sets-relations-functions',
        title: 'Sets, Relations and Functions',
        summary:
          'Set operations, equivalence relations, partitions, relation counting, and injective, surjective, and bijective functions.',
        concepts: [
          'Reflexive, symmetric, antisymmetric, and transitive properties',
          'Equivalence classes and Bell numbers',
          'Counting one-to-one and onto functions',
        ],
      },
      {
        id: 'partial-orders-lattices',
        title: 'Partial Orders and Lattices',
        summary:
          'Posets, Hasse diagrams, maximal/minimal elements, LUB and GLB, bounded, complemented, and distributive lattices.',
        concepts: [
          'Total orders vs partial orders and Hasse edges',
          'Meet (GLB), join (LUB), and lattice duality',
          'M3 diamond and N5 pentagon sublattice tests',
        ],
      },
      {
        id: 'monoids-and-groups',
        title: 'Monoids and Groups',
        summary:
          'Algebraic structures, semigroups, monoids, subgroups, cyclic groups, cosets, and Lagrange’s theorem.',
        concepts: [
          'Closure, associativity, identity, and inverse axioms',
          'Generators of Zₙ and Euler’s totient function',
          'Lagrange’s theorem and prime-order cyclic groups',
        ],
      },
      {
        id: 'graph-theory',
        title: 'Graph Theory',
        summary:
          'Connectivity, degree sum, trees, Eulerian and Hamiltonian graphs, bipartite matching, planar graphs, and vertex coloring.',
        concepts: [
          'Handshaking lemma and Euler’s formula (V − E + F = 2)',
          'Eulerian vs Hamiltonian criteria',
          'Chromatic number and bipartite odd-cycle theorem',
        ],
      },
      {
        id: 'combinatorics',
        title: 'Combinatorics',
        summary:
          'Permutations, combinations, pigeonhole principle, inclusion-exclusion, generating functions, and recurrence relations.',
        concepts: [
          'Stars and bars and derangements',
          'Inclusion-exclusion principle for union counts',
          'Solving linear homogeneous recurrence relations',
        ],
      },
      {
        id: 'linear-algebra',
        title: 'Linear Algebra',
        summary:
          'Matrices, determinants, rank, systems of linear equations, eigenvalues, eigenvectors, Cayley-Hamilton, and LU decomposition.',
        concepts: [
          'Rank-nullity theorem and Rouché-Capelli consistency',
          'Trace, determinant, and eigenvalue properties',
          'Diagonalization and orthogonal matrices',
        ],
      },
      {
        id: 'calculus',
        title: 'Calculus',
        summary:
          'Limits, continuity, differentiability, Rolle’s and Mean Value theorems, maxima/minima, and definite integration.',
        concepts: [
          'L’Hôpital’s rule and indeterminate forms',
          'MVT conditions and critical-point second-derivative tests',
          'Fundamental theorem of calculus and improper integrals',
        ],
      },
      {
        id: 'probability-and-statistics',
        title: 'Probability and Statistics',
        summary:
          'Conditional probability, Bayes theorem, random variables, expectation, variance, and uniform, binomial, Poisson, exponential, and normal distributions.',
        concepts: [
          'Independence, conditional probability, and Bayes updates',
          'Mean, median, mode, variance, and covariance',
          'Discrete vs continuous standard distributions',
        ],
      },
    ],
  },
  {
    id: 'digital-logic',
    code: 'GATE-02',
    name: 'Digital Logic',
    shortName: 'Digital Logic',
    category: 'Foundations',
    description:
      'Boolean algebra, combinational and sequential circuits, logic minimization, and binary number representations.',
    icon: 'CircuitBoard',
    accent: 'sky',
    topics: [
      {
        id: 'logic-gates',
        title: 'Logic Gates',
        summary:
          'Basic, universal, and derived logic gates, truth tables, De Morgan equivalences, and functional completeness.',
        concepts: [
          'Basic gates: AND, OR, and NOT operations',
          'Universal gates (NAND, NOR) and minimal gate synthesis',
          'XOR and XNOR behavior for parity and equality',
        ],
      },
      {
        id: 'boolean-algebra-kmaps',
        title: 'Boolean Algebra & K-Map Minimization',
        summary:
          'Boolean postulates, canonical SOP and POS forms, duality, prime implicants, and Karnaugh map simplification with don’t care terms.',
        concepts: [
          'Boolean laws, consensus theorem, and duality principle',
          'Minterms, maxterms, and canonical SOP/POS conversion',
          'Essential prime implicants and don’t care K-map grouping',
        ],
      },
      {
        id: 'number-representations',
        title: 'Number Systems & Computer Arithmetic',
        summary:
          'Base conversions, signed representations, 1’s and 2’s complement arithmetic, overflow detection, fixed-point, and IEEE-754 floating-point.',
        concepts: [
          'Radix conversion across binary, octal, decimal, and hex',
          '2’s complement range and arithmetic overflow rules',
          'IEEE-754 single and double precision formats',
        ],
      },
      {
        id: 'combinational-circuits',
        title: 'Combinational Circuits',
        summary:
          'Half and full adders, carry-lookahead adders, multiplexers, demultiplexers, decoders, encoders, and magnitude comparators.',
        concepts: [
          'Full adder synthesis and carry-lookahead speedup',
          'Implementing Boolean functions using multiplexers',
          'Decoders, priority encoders, and hazard-free design',
        ],
      },
      {
        id: 'sequential-circuits',
        title: 'Sequential Circuits & State Machines',
        summary:
          'Latches, SR, JK, D, and T flip-flops, excitation tables, shift registers, counters, timing analysis, and Mealy/Moore FSMs.',
        concepts: [
          'Characteristic and excitation tables with conversions',
          'Synchronous vs asynchronous (ripple) counter design',
          'Mealy vs Moore machines and maximum clock frequency',
        ],
      },
    ],
  },
  {
    id: 'computer-organization-and-architecture',
    code: 'GATE-03',
    name: 'Computer Organization and Architecture',
    shortName: 'COA',
    category: 'Systems',
    description:
      'Instruction sets, ALU and control unit design, instruction pipelining, cache memory hierarchy, and I/O interfaces.',
    icon: 'Cpu',
    accent: 'blue',
    topics: [
      {
        id: 'basic-computer-organization',
        title: 'Basic Computer Organization and Functional Units',
        summary:
          'CPU, ALU, control unit, registers, datapath vs control path, Von Neumann and Harvard architectures, instruction cycle, and bus organization.',
        concepts: [
          'MAR, MDR, PC, IR, and accumulator roles',
          'Von Neumann bottleneck vs Harvard split memory',
          'Fetch-decode-execute cycle and system buses',
        ],
      },
      {
        id: 'machine-instructions-addressing',
        title: 'Machine Instructions and Addressing Modes',
        summary:
          'Instruction formats, expanding opcodes, addressing modes (immediate, direct, indirect, register, indexed, relative), sequencing, and RISC vs CISC.',
        concepts: [
          'Effective address calculations across modes',
          'Opcode/address bit budgets and expanding opcodes',
          'Load-store RISC vs complex-instruction CISC',
        ],
      },
      {
        id: 'computer-arithmetic',
        title: 'Computer Arithmetic',
        summary:
          'Binary addition/subtraction, signed arithmetic, overflow detection, Booth’s multiplication, restoring/non-restoring division, and IEEE-754 arithmetic.',
        concepts: [
          'Booth’s recoding for signed multiplication',
          'Restoring vs non-restoring division step counts',
          'Floating-point alignment, normalization, and rounding',
        ],
      },
      {
        id: 'processor-pipelining',
        title: 'Processor Organization and Pipelining',
        summary:
          'Single-cycle and multi-cycle CPUs, 5-stage pipeline, structural/data/control hazards, forwarding, stalling, CPI, and speedup calculations.',
        concepts: [
          'Uniform vs non-uniform stage delay and latch overhead',
          'RAW, WAR, and WAW hazard resolution',
          'Pipeline speedup with stall and branch penalties',
        ],
      },
      {
        id: 'memory-hierarchy-cache',
        title: 'Memory Hierarchy and Cache',
        summary:
          'SRAM vs DRAM, cache mapping (direct, associative, set-associative), hit/miss ratio, replacement and write policies, virtual memory, paging, and TLB.',
        concepts: [
          'Tag, index, and offset bit splits and tag overhead',
          'Write-through vs write-back and LRU/FIFO/Optimal',
          'AMAT and effective memory access time with TLB',
        ],
      },
      {
        id: 'io-organization',
        title: 'Input/Output Organization',
        summary:
          'Programmed I/O, interrupt-driven I/O, DMA, I/O interfaces, interrupt handling, daisy chaining, and burst vs cycle-stealing transfers.',
        concepts: [
          'Polling overhead vs interrupt latency vs DMA',
          'Burst mode vs cycle-stealing DMA CPU blocking',
          'Vectored interrupts and memory-mapped vs isolated I/O',
        ],
      },
      {
        id: 'multiprocessors-parallel',
        title: 'Multiprocessors and Parallel Architecture',
        summary:
          'Parallel processing fundamentals, shared vs distributed memory, Flynn’s taxonomy (SISD, SIMD, MISD, MIMD), interconnections, cache coherence, and Amdahl’s law.',
        concepts: [
          'UMA, NUMA, and message-passing clusters',
          'Snooping MESI cache coherence basics',
          'Amdahl’s Law speedup ceiling from serial fraction',
        ],
      },
    ],
  },
  {
    id: 'programming-and-data-structures',
    code: 'GATE-04',
    name: 'Programming and Data Structures',
    shortName: 'Programming & DS',
    category: 'Foundations',
    description:
      'Structured C programming, recursion, pointers, and core linear and hierarchical data structures.',
    icon: 'Code2',
    accent: 'emerald',
    topics: [
      {
        id: 'programming-in-c',
        title: 'Programming in C',
        summary:
          'Operators, precedence, control flow, pointers, pointer arithmetic, arrays, strings, structures, storage classes, and scoping.',
        concepts: [
          'Static vs dynamic scoping and storage classes',
          'Pointer arithmetic, decay, and double pointers',
          'Operator precedence, short-circuiting, and call-by-value',
        ],
      },
      {
        id: 'recursion',
        title: 'Recursion',
        summary:
          'Base and recursive cases, activation records, call-stack unwinding, tail recursion, and recurrence-based tracing.',
        concepts: [
          'Stack frame layout and stack-overflow limits',
          'Tree recursion vs linear and tail recursion',
          'Tracing static variables inside recursive functions',
        ],
      },
      {
        id: 'arrays-stacks-queues',
        title: 'Arrays, Stacks and Queues',
        summary:
          'Row-major and column-major addressing, LIFO stacks, infix/postfix/prefix evaluation, FIFO queues, and circular queues.',
        concepts: [
          '2D array address calculation formulas',
          'Stack-based expression conversion and balanced symbols',
          'Circular queue modulo indexing and full/empty rules',
        ],
      },
      {
        id: 'linked-lists',
        title: 'Linked Lists',
        summary:
          'Singly, doubly, and circular linked lists, pointer updates for insertion/deletion, reversal, and cycle detection.',
        concepts: [
          'Time complexity vs contiguous arrays',
          'Head, tail, and middle node pointer splicing',
          'Two-pointer fast/slow cycle detection',
        ],
      },
      {
        id: 'trees-and-bst',
        title: 'Trees and Binary Search Trees',
        summary:
          'Binary tree properties, traversals (inorder, preorder, postorder, level-order), reconstruction, BST operations, and AVL rotations.',
        concepts: [
          'Leaf-node and height bounds in binary trees',
          'Rebuilding unique trees from traversal pairs',
          'BST insertion, deletion cases, and AVL balance factor',
        ],
      },
      {
        id: 'binary-heaps',
        title: 'Binary Heaps',
        summary:
          'Complete binary tree array representation, Min/Max Heap invariants, sift-up/sift-down, insert, extract, and O(n) build-heap.',
        concepts: [
          'Parent and child index arithmetic in arrays',
          'Priority queue insert and extract-min/max in O(log n)',
          'Bottom-up Floyd build-heap in O(n) time',
        ],
      },
      {
        id: 'graphs',
        title: 'Graphs',
        summary:
          'Adjacency matrix vs adjacency list representations, BFS and DFS traversals, edge classification, and cycle/topological checks.',
        concepts: [
          'Space and neighbor-iteration trade-offs',
          'BFS shortest paths in unweighted graphs',
          'DFS timestamps, discovery/finish order, and DAGs',
        ],
      },
      {
        id: 'hashing',
        title: 'Hashing',
        summary:
          'Hash functions, load factor, separate chaining, open addressing (linear probing, quadratic probing, double hashing), and clustering.',
        concepts: [
          'Primary vs secondary clustering trade-offs',
          'Expected probe counts under uniform hashing',
          'Deletion tombstones in open addressing',
        ],
      },
    ],
  },
  {
    id: 'algorithms',
    code: 'GATE-05',
    name: 'Algorithms',
    shortName: 'Algorithms',
    category: 'Theory & Languages',
    description:
      'Asymptotic analysis, algorithm design paradigms, sorting, hashing, and graph optimization techniques.',
    icon: 'Binary',
    accent: 'violet',
    topics: [
      {
        id: 'algorithm-analysis',
        title: 'Algorithm Analysis',
        summary:
          'Algorithm fundamentals, best/average/worst-case analysis, time and space complexity, asymptotic notations (O, Ω, Θ), and recurrence relations.',
        concepts: [
          'Big-O, Big-Omega, and Big-Theta growth bounds',
          'Best, average, and worst-case cost comparisons',
          'Recurrence relations and the Master Theorem',
        ],
      },
      {
        id: 'searching-and-sorting',
        title: 'Searching and Sorting',
        summary:
          'Linear and binary search, comparison sorts (Bubble, Selection, Insertion, Merge, Quick, Heap), Counting Sort, stability, and in-place properties.',
        concepts: [
          'Comparison lower bound Ω(n log n) vs Counting Sort',
          'Stability and in-place space trade-offs',
          'Partitioning and worst-case Quick Sort behavior',
        ],
      },
      {
        id: 'divide-and-conquer',
        title: 'Divide and Conquer',
        summary:
          'Divide, conquer, and combine strategy, recursion tree analysis, Master Theorem cases, Merge/Quick Sort recurrences, and binary search applications.',
        concepts: [
          'Balancing subproblem sizes and combine cost',
          'Recursion tree level-by-level work summation',
          'Master Theorem regularity condition',
        ],
      },
      {
        id: 'greedy-algorithms',
        title: 'Greedy Algorithms',
        summary:
          'Greedy choice property, Activity Selection, Fractional Knapsack, Job Sequencing with deadlines, Huffman Coding, and Greedy vs DP.',
        concepts: [
          'Exchange arguments and optimal substructure',
          'Prefix-free Huffman trees and weighted path length',
          'When greedy fails (e.g., 0/1 Knapsack)',
        ],
      },
      {
        id: 'dynamic-programming',
        title: 'Dynamic Programming',
        summary:
          'Overlapping subproblems, optimal substructure, memoization vs tabulation, Fibonacci, 0/1 Knapsack, LCS, and Matrix Chain Multiplication.',
        concepts: [
          'Top-down memoization vs bottom-up DP tables',
          'State transition equations and base cases',
          'Reconstructing optimal solutions from tables',
        ],
      },
      {
        id: 'graph-algorithms',
        title: 'Graph Algorithms',
        summary:
          'Graph representations, BFS and DFS, topological sorting, Dijkstra, Bellman-Ford, Floyd-Warshall, and complexity trade-offs.',
        concepts: [
          'Edge relaxation and negative-weight cycle detection',
          'Single-source vs all-pairs shortest path algorithms',
          'DFS finish-time topological ordering',
        ],
      },
      {
        id: 'minimum-spanning-trees',
        title: 'Minimum Spanning Trees',
        summary:
          'Spanning trees, cut and cycle properties, Prim’s algorithm, Kruskal’s algorithm, Disjoint Set Union (Union-Find), and complexity comparisons.',
        concepts: [
          'Safe edge selection via cut and cycle properties',
          'Union by rank and path compression in DSU',
          'Sparse vs dense graph choice: Kruskal vs Prim',
        ],
      },
      {
        id: 'computational-complexity',
        title: 'Computational Complexity',
        summary:
          'Polynomial vs exponential time, classes P, NP, NP-Hard, and NP-Complete, polynomial-time reductions, and classic benchmark problems.',
        concepts: [
          'Decision problems, verifiers, and Cook-Levin theorem',
          'Many-one polynomial reductions (A ≤ₚ B)',
          'SAT, 3-SAT, Clique, Vertex Cover, and TSP',
        ],
      },
    ],
  },
  {
    id: 'theory-of-computation',
    code: 'GATE-06',
    name: 'Theory of Computation',
    shortName: 'TOC',
    category: 'Theory & Languages',
    description:
      'Formal languages, automata models, grammars, Turing computability, and limits of algorithmic decidability.',
    icon: 'GitBranch',
    accent: 'amber',
    topics: [
      {
        id: 'finite-automata',
        title: 'Finite Automata',
        summary:
          'DFA, NFA, and ε-NFA formal definitions, transition diagrams, DFA/NFA equivalence, subset construction, and Myhill-Nerode DFA minimization.',
        concepts: [
          'Formal 5-tuple definition and δ* extension',
          'Subset construction (NFA to DFA, up to 2ⁿ states)',
          'DFA state minimization by equivalence classes',
        ],
      },
      {
        id: 'regular-expressions-languages',
        title: 'Regular Expressions and Regular Languages',
        summary:
          'Regular expressions, algebraic identities, Thompson RE-to-FA construction, state elimination (FA-to-RE), and Arden’s theorem.',
        concepts: [
          'Precedence and equivalence of regular expressions',
          'Thompson’s ε-NFA construction rules',
          'Solving state equations using Arden’s theorem',
        ],
      },
      {
        id: 'properties-regular-languages',
        title: 'Properties of Regular Languages',
        summary:
          'Closure properties, Pumping Lemma proofs for non-regularity, Myhill-Nerode theorem, and distinguishable vs equivalent states.',
        concepts: [
          'Closed operations (union, intersection, complement, reversal)',
          'Pumping Lemma xyz decomposition proofs',
          'Myhill-Nerode equivalence classes and minimal DFA states',
        ],
      },
      {
        id: 'context-free-grammars',
        title: 'Context-Free Grammars',
        summary:
          'CFG 4-tuple, leftmost and rightmost derivations, parse trees, ambiguity, grammar simplification, Chomsky Normal Form, and Greibach Normal Form.',
        concepts: [
          'Leftmost vs rightmost derivations and ambiguity',
          'Eliminating useless, null (ε), and unit productions',
          'CNF (A → BC | a) and GNF (A → aα) conversion',
        ],
      },
      {
        id: 'pushdown-automata',
        title: 'Pushdown Automata',
        summary:
          'PDA 7-tuple, stack operations, instantaneous descriptions, acceptance by final state vs empty stack, CFG-PDA equivalence, and DPDA vs NPDA.',
        concepts: [
          'Stack memory for matching nested patterns (0ⁿ1ⁿ)',
          'Equivalence of final-state and empty-stack acceptance',
          'Strict hierarchy: DCFL ⊂ CFL (NPDA > DPDA)',
        ],
      },
      {
        id: 'turing-machines-decidability',
        title: 'Turing Machines and Decidability',
        summary:
          'TM 7-tuple, configurations, variants, decidable vs undecidable problems, REC vs RE languages, Halting Problem, and Rice’s theorem.',
        concepts: [
          'Multi-tape and nondeterministic TM equivalence',
          'Closure properties of Recursive vs RE languages',
          'Halting Problem diagonalization and Rice’s theorem',
        ],
      },
    ],
  },
  {
    id: 'compiler-design',
    code: 'GATE-07',
    name: 'Compiler Design',
    shortName: 'Compiler Design',
    category: 'Theory & Languages',
    description:
      'Lexical scanning, top-down and bottom-up parsing, syntax-directed translation, and intermediate code optimization.',
    icon: 'Braces',
    accent: 'teal',
    topics: [
      {
        id: 'lexical-analysis',
        title: 'Introduction to Compilers and Lexical Analysis',
        summary:
          'Compiler phases and architecture, tokens, patterns, lexemes, regular definitions, finite automata scanners, symbol tables, and lexical errors.',
        concepts: [
          'Front-end analysis vs back-end synthesis phases',
          'Maximal munch (longest match) and rule priority',
          'Input buffering, sentinel pairs, and symbol table lookup',
        ],
      },
      {
        id: 'syntax-analysis',
        title: 'Syntax Analysis',
        summary:
          'CFGs, derivations, top-down recursive descent, FIRST and FOLLOW sets, LL(1) predictive parsing, shift-reduce, and LR(0)/SLR/LALR/CLR parsers.',
        concepts: [
          'Left recursion elimination and left factoring',
          'FIRST/FOLLOW computation and LL(1) conflict checks',
          'LR parser power hierarchy and shift/reduce conflicts',
        ],
      },
      {
        id: 'sdt-intermediate-code',
        title: 'Syntax-Directed Translation and Intermediate Code Generation',
        summary:
          'SDDs, synthesized vs inherited attributes, S-/L-attributed definitions, SDTs, three-address code, quadruples, triples, indirect triples, and type checking.',
        concepts: [
          'Dependency graphs and bottom-up vs top-down evaluation',
          'Quadruples vs triples vs indirect triples trade-offs',
          'Type expressions, equivalence, and implicit coercion',
        ],
      },
      {
        id: 'code-optimization',
        title: 'Code Optimization',
        summary:
          'Basic blocks, control flow graphs, DAG representation, common subexpression elimination, constant folding/propagation, dead code, loop, and peephole optimizations.',
        concepts: [
          'Leader identification and CFG construction rules',
          'DAG-based CSE and algebraic simplification',
          'Loop-invariant code motion and strength reduction',
        ],
      },
      {
        id: 'runtime-code-generation',
        title: 'Runtime Environments and Code Generation',
        summary:
          'Runtime storage organization, activation records, stack and heap allocation, parameter passing, register allocation, instruction selection, and target code generation.',
        concepts: [
          'Activation record fields, control link, and access link',
          'Static/dynamic scoping and parameter passing effects',
          'Liveness analysis, graph coloring, and spilling',
        ],
      },
    ],
  },
  {
    id: 'operating-systems',
    code: 'GATE-08',
    name: 'Operating Systems',
    shortName: 'Operating Systems',
    category: 'Systems',
    description:
      'Processes, threads, CPU scheduling, synchronization, deadlocks, virtual memory, and disk and file management.',
    icon: 'Layers',
    accent: 'rose',
    topics: [
      {
        id: 'os-fundamentals',
        title: 'OS Fundamentals and System Calls',
        summary:
          'OS functions and services, monolithic/microkernel structures, dual-mode execution, system calls, interrupts and traps, and the booting process.',
        concepts: [
          'Kernel mode vs user mode protection bit',
          'Hardware interrupts vs software traps',
          'BIOS/UEFI, bootloader, and kernel initialization',
        ],
      },
      {
        id: 'process-management-threads',
        title: 'Process Management and Threads',
        summary:
          'Process states and transitions, PCB, context switching, fork/exit lifecycle, user-level vs kernel-level threads, and IPC mechanisms.',
        concepts: [
          '5-state and 7-state (suspended) process models',
          'fork() process tree counting (2ⁿ processes)',
          'Shared resources vs per-thread stacks and registers',
        ],
      },
      {
        id: 'cpu-scheduling',
        title: 'CPU Scheduling',
        summary:
          'Scheduling criteria, FCFS, SJF, SRTF, Priority, Round Robin, MLQ/MLFQ, Gantt charts, waiting time, turnaround time, and response time.',
        concepts: [
          'Convoy effect in FCFS and starvation/aging',
          'SRTF optimality for average waiting time',
          'Round Robin quantum trade-offs and context switches',
        ],
      },
      {
        id: 'synchronization-deadlocks',
        title: 'Process Synchronization and Deadlocks',
        summary:
          'Critical section problem, race conditions, mutexes, semaphores, classic problems, monitors, deadlock conditions, prevention/avoidance, and Banker’s algorithm.',
        concepts: [
          'Mutual exclusion, progress, and bounded waiting',
          'Coffman conditions and RAG cycle checks',
          'Banker’s safety algorithm and safe sequences',
        ],
      },
      {
        id: 'memory-virtual-memory',
        title: 'Memory Management and Virtual Memory',
        summary:
          'Contiguous allocation, paging and segmentation, page tables and TLB, demand paging, FIFO/LRU/Optimal page replacement, and thrashing.',
        concepts: [
          'Internal vs external fragmentation',
          'Multi-level page table sizing and EMAT with TLB',
          'Belady’s anomaly in FIFO and working-set thrashing',
        ],
      },
      {
        id: 'file-systems',
        title: 'File Systems',
        summary:
          'File concepts and access methods, directory structures, contiguous/linked/indexed allocation, free-space management, Unix inodes, and protection.',
        concepts: [
          'Contiguous vs linked vs indexed random access',
          'Unix inode max file size calculations',
          'Bitmaps, free lists, and access control bits',
        ],
      },
      {
        id: 'io-disk-scheduling',
        title: 'I/O Systems and Disk Scheduling',
        summary:
          'I/O hardware/software layers, interrupt-driven I/O and DMA, disk geometry, FCFS/SSTF/SCAN/C-SCAN/LOOK/C-LOOK, and disk access time.',
        concepts: [
          'Seek time, rotational latency, and transfer time',
          'Comparing SCAN vs C-SCAN vs LOOK head sweeps',
          'Exact total head movement calculations',
        ],
      },
    ],
  },
  {
    id: 'databases',
    code: 'GATE-09',
    name: 'Databases',
    shortName: 'Databases',
    category: 'Systems',
    description:
      'ER modeling, relational algebra, SQL querying, normalization, B+ tree indexing, and transaction concurrency.',
    icon: 'Database',
    accent: 'cyan',
    topics: [
      {
        id: 'dbms-fundamentals-er',
        title: 'Database Fundamentals and ER Model',
        summary:
          'Three-schema DBMS architecture, data independence, schemas vs instances, ER modeling, cardinality, participation constraints, and relational mapping.',
        concepts: [
          'Logical vs physical data independence',
          'Strong vs weak entities and total participation',
          'Minimum table counts when converting ER to relations',
        ],
      },
      {
        id: 'relational-model-algebra',
        title: 'Relational Model and Relational Algebra',
        summary:
          'Relations, tuples, super/candidate/primary/foreign keys, integrity constraints, σ/π/⋈/÷ operations, and relational calculus fundamentals.',
        concepts: [
          'Key constraints and referential integrity actions',
          'Selection, projection, natural join, and division',
          'Tuple (TRC) and domain (DRC) relational calculus',
        ],
      },
      {
        id: 'sql-database-queries',
        title: 'SQL and Database Queries',
        summary:
          'DDL/DML/DCL/TCL commands, SELECT/WHERE/GROUP BY/HAVING, aggregates, joins, nested/correlated subqueries, views, indexes, and constraints.',
        concepts: [
          'SQL evaluation order and NULL three-valued logic',
          'Correlated subqueries, EXISTS, IN, and ALL/ANY',
          'INNER, LEFT, RIGHT, and FULL OUTER joins',
        ],
      },
      {
        id: 'normalization-fds',
        title: 'Functional Dependencies and Normalization',
        summary:
          'FDs, attribute closure, candidate key discovery, Armstrong’s axioms, minimal cover, 1NF/2NF/3NF/BCNF, lossless join, and dependency preservation.',
        concepts: [
          'Computing X⁺ and finding all candidate keys',
          'Lossless join test vs dependency preservation',
          'BCNF (lossless, maybe not DP) vs 3NF (both)',
        ],
      },
      {
        id: 'transactions-concurrency',
        title: 'Transaction Management and Concurrency Control',
        summary:
          'ACID properties, transaction states, schedules, conflict & view serializability, precedence graphs, lock-based 2PL protocols, and timestamp ordering.',
        concepts: [
          'Conflict pair rules and cycle-free precedence graphs',
          'Basic, Strict, and Rigorous Two-Phase Locking',
          'Thomas Write Rule and Basic Timestamp Ordering',
        ],
      },
      {
        id: 'recovery-serializability',
        title: 'Database Recovery and Serializability',
        summary:
          'Recoverable, cascadeless, and strict schedules, WAL log-based recovery, deferred vs immediate modification, checkpoints, Undo/Redo, and shadow paging.',
        concepts: [
          'Inclusion: Strict ⊂ Cascadeless ⊂ Recoverable',
          'Write-Ahead Logging (WAL) and checkpoint recovery',
          'Determining which transactions need UNDO vs REDO',
        ],
      },
      {
        id: 'indexing-bplus-trees',
        title: 'Indexing, File Organization and Query Processing',
        summary:
          'Heap/sorted/hashed file organization, primary/clustering/secondary indexes, dense vs sparse, B/B+ trees, query optimization, and join cost estimation.',
        concepts: [
          'B-tree vs B+ tree node order calculations',
          'Block-level I/O for nested-loop, sort-merge, hash joins',
          'Push-down selection/projection optimization rules',
        ],
      },
    ],
  },
  {
    id: 'computer-networks',
    code: 'GATE-10',
    name: 'Computer Networks',
    shortName: 'Computer Networks',
    category: 'Systems',
    description:
      'Layered network architectures, error and flow control, IPv4 subnetting, routing protocols, TCP, and application services.',
    icon: 'Network',
    accent: 'slate',
    topics: [
      {
        id: 'network-fundamentals',
        title: 'Network Fundamentals and Layered Architecture',
        summary:
          'Network types, topologies, OSI and TCP/IP models, encapsulation, switching techniques, and performance metrics.',
        concepts: [
          'OSI 7-layer vs TCP/IP 4-layer mapping',
          'Circuit, packet, and virtual-circuit switching',
          'Bandwidth, throughput, delay, and jitter calculations',
        ],
      },
      {
        id: 'data-link-layer',
        title: 'Data Link Layer and Error Control',
        summary:
          'Framing methods, parity, checksum, CRC, Hamming distance, Stop-and-Wait, Go-Back-N, and Selective Repeat ARQ.',
        concepts: [
          'CRC polynomial division and burst-error detection',
          'Hamming distance for detection (d−1) and correction',
          'Sliding window sizing and ARQ link utilization',
        ],
      },
      {
        id: 'mac-lan-switching',
        title: 'MAC Layer, LAN Technologies and Switching',
        summary:
          'MAC addressing, ALOHA, CSMA/CD, IEEE 802.3 Ethernet framing, bridges, switches, VLANs, and domain isolation.',
        concepts: [
          'Pure/Slotted ALOHA throughput and CSMA/CD backoff',
          'Ethernet minimum frame size (L ≥ 2·R·d/v)',
          'Collision domains vs broadcast domains',
        ],
      },
      {
        id: 'network-layer-routing',
        title: 'Network Layer, IP Addressing and Routing',
        summary:
          'IPv4/IPv6, CIDR subnetting, fragmentation, ARP/ICMP/DHCP, Distance Vector, Link State, Dijkstra, RIP, OSPF, and BGP.',
        concepts: [
          'VLSM, CIDR supernetting, and longest prefix match',
          'IPv4 fragmentation offset (multiples of 8 bytes)',
          'Bellman-Ford vs Dijkstra and routing protocols',
        ],
      },
      {
        id: 'transport-layer',
        title: 'Transport Layer',
        summary:
          'UDP vs TCP, 3-way handshake, sequence/ACK tracking, flow control, Slow Start, AIMD congestion control, and RTT estimation.',
        concepts: [
          'TCP 3-way handshake and 4-way teardown states',
          'cwnd and ssthresh dynamics (Tahoe vs Reno)',
          'Throughput, RTT/RTO estimation, and port multiplexing',
        ],
      },
      {
        id: 'application-layer',
        title: 'Application Layer and Network Services',
        summary:
          'DNS resolution, HTTP/HTTPS, FTP, SMTP, POP3, IMAP, client-server sockets, and standard application port numbers.',
        concepts: [
          'Iterative vs recursive DNS query workflows',
          'Persistent vs non-persistent HTTP RTT calculations',
          'Email protocols (SMTP push vs POP3/IMAP pull)',
        ],
      },
    ],
  },
];

export const subjectCategories = [
  'All',
  ...new Set(subjects.map((subject) => subject.category)),
];

export function getSubjectById(subjectId) {
  return subjects.find((subject) => subject.id === subjectId);
}

export function getTopicById(subjectId, topicId) {
  const subject = getSubjectById(subjectId);
  if (!subject) return null;
  const topic = subject.topics.find((item) => item.id === topicId);
  if (!topic) return null;
  return { subject, topic };
}
