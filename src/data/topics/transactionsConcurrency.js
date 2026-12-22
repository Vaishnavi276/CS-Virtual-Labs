export const transactionsConcurrencyLesson = {
  subjectId: 'databases',
  topicId: 'transactions-concurrency',
  meta: {
    level: 'Core',
    estimatedTime: '60 min',
    prerequisites: ['SQL and Database Queries', 'Functional Dependencies and Normalization'],
  },
  introduction: {
    paragraphs: [
      'A transaction is a logical unit of database work that must execute reliably even when hundreds of users run concurrently or power fails mid-operation. Concurrency control ensures interleaved execution produces the same result as some serial order while maximizing throughput.',
      'This topic covers ACID guarantees, transaction state transitions, conflict and view serializability via precedence graphs, and lock-based (2PL) and timestamp-ordering protocols heavily tested in GATE CS.',
    ],
    highlights: [
      { label: 'Core Test', value: 'Acyclic Precedence Graph ⇒ Conflict Serializable' },
      { label: 'Strictness', value: 'Rigorous 2PL ⊂ Strict 2PL ⊂ Basic 2PL' },
      { label: 'Includes Lab', value: 'Serializability & 2PL Simulator' },
    ],
  },
  objectives: [
    'Explain ACID properties and map each property to the responsible DBMS subsystem.',
    'Trace all transaction states: Active, Partially Committed, Committed, Failed, Aborted, and Terminated.',
    'Identify conflicting operations, build precedence graphs, and test conflict and view serializability.',
    'Compare Basic, Conservative, Strict, and Rigorous Two-Phase Locking (2PL) and Timestamp Ordering with Thomas Write Rule.',
  ],
  theory: [
    {
      id: 'acid-and-states',
      heading: '1. ACID Properties & Transaction States',
      table: {
        caption: 'ACID properties and enforcing DBMS components',
        headers: ['Property', 'Guarantee', 'Enforced By'],
        rows: [
          ['Atomicity', 'All operations commit or none take effect (no partial update)', 'Recovery Manager (Undo)'],
          ['Consistency', 'Preserves all integrity constraints across valid executions', 'Application & Constraint Checker'],
          ['Isolation', 'Concurrent execution hides intermediate states of other transactions', 'Concurrency Control Manager'],
          ['Durability', 'Committed updates survive crashes permanently', 'Recovery Manager (Redo / WAL)'],
        ],
      },
      bullets: [
        'Transaction lifecycle: Active → Partially Committed (final statement executed) → Committed → Terminated.',
        'On failure from Active or Partially Committed: enters Failed → rolled back → Aborted → Terminated (may restart or be killed).',
        'A schedule S over n transactions has n! possible serial schedules, which serve as the correctness benchmark.',
      ],
    },
    {
      id: 'serializability',
      heading: '2. Conflicts, Conflict Serializability & View Serializability',
      bullets: [
        'Two operations conflict if and only if they belong to DIFFERENT transactions, access the SAME data item, and at least one is a WRITE (R–W, W–R, W–W). Read–Read (R–R) never conflicts.',
        'Conflict Equivalent schedules preserve the relative order of every conflicting pair. A schedule is Conflict Serializable (CS) iff it is conflict equivalent to some serial schedule.',
        'Precedence (Serialization) Graph: one node per transaction Ti; add directed edge Ti → Tj whenever Ti executes an operation before a conflicting operation of Tj. S is CS iff the graph is acyclic (DAG). Any topological order is an equivalent serial order.',
        'View Equivalence requires: (1) identical initial reads, (2) identical reads-from relationships (same writer for each read), and (3) identical final writes.',
        'Every conflict-serializable schedule is view serializable (CS ⊂ VS). A schedule that is VS but NOT CS necessarily contains blind writes (a write without a prior read of the same item).',
        'Testing conflict serializability takes polynomial time O(V + E) / O(n²); testing view serializability is NP-Complete in general.',
      ],
    },
    {
      id: 'concurrency-protocols',
      heading: '3. Lock-Based (2PL) & Timestamp-Ordering Protocols',
      table: {
        caption: 'Comparison of Two-Phase Locking variants',
        headers: ['Variant', 'Rule', 'Serializability', 'Deadlock-Free?', 'Cascadeless / Strict?'],
        rows: [
          ['Basic 2PL', 'Growing phase (locks only), then Shrinking phase (unlocks only)', 'Yes (CS)', 'No', 'No'],
          ['Conservative 2PL', 'Acquire ALL needed locks before execution begins', 'Yes (CS)', 'Yes', 'No'],
          ['Strict 2PL', 'Hold all EXCLUSIVE (X) locks until commit/abort', 'Yes (CS)', 'No', 'Yes (Strict & Cascadeless)'],
          ['Rigorous 2PL', 'Hold ALL locks (S and X) until commit/abort', 'Yes (CS)', 'No', 'Yes (Strict; commit order = serial order)'],
        ],
      },
      bullets: [
        'Basic 2PL guarantees conflict serializability (serialization order = order of lock points, when each transaction acquires its last lock) but does NOT prevent deadlocks or cascading rollbacks.',
        'Basic Timestamp Ordering (TO) assigns unique TS(Ti) at start. For item Q, tracks R-TS(Q) and W-TS(Q): if Ti reads Q and TS(Ti) < W-TS(Q), rollback Ti; if Ti writes Q and TS(Ti) < R-TS(Q) or TS(Ti) < W-TS(Q), rollback Ti.',
        'Thomas Write Rule modifies TO for W-W: if Ti writes Q and TS(Ti) < W-TS(Q) (with TS(Ti) ≥ R-TS(Q)), simply IGNORE the obsolete write instead of aborting. It allows view-serializable schedules that are NOT conflict serializable!',
        'Wait-Die (non-preemptive, older waits for younger, younger dies) and Wound-Wait (preemptive, older wounds/aborts younger, younger waits for older) prevent deadlocks using timestamps.',
      ],
    },
  ],
  definitions: [
    { term: 'Conflicting Operations', definition: 'Pair of operations from different transactions on the same data item where at least one is a write (R–W, W–R, or W–W).' },
    { term: 'Blind Write', definition: 'A write operation W(X) performed by a transaction that never read X earlier; required for a schedule to be View Serializable without being Conflict Serializable.' },
    { term: 'Lock Point', definition: 'The instant in a 2PL transaction when it acquires its final lock; lock-point order yields the equivalent serial order.' },
    { term: 'Thomas Write Rule', definition: 'Timestamp optimization that ignores an obsolete write when TS(Ti) < W-TS(Q) instead of aborting Ti, permitting non-conflict view-serializable schedules.' },
  ],
  keyConcepts: [
    'Cycle in the precedence graph ⇒ NOT conflict serializable; acyclic ⇒ conflict serializable (topological sort gives equivalent serial order).',
    'Strict 2PL prevents cascading rollbacks by holding exclusive locks until commit/abort; Rigorous 2PL holds both shared and exclusive locks until commit/abort.',
    'Timestamp Ordering is deadlock-free (no waiting) but can suffer starvation from repeated aborts.',
    'Compatibility matrix: Shared (S) is compatible with Shared (S); Exclusive (X) is incompatible with both S and X.',
  ],
  diagrams: [
    {
      id: 'precedence-graph-diagram',
      title: 'Precedence Graph: Conflict Serializable vs Non-Serializable Schedule',
      caption:
        'Each conflicting pair Ti op before Tj op creates a directed edge Ti → Tj. A cycle proves the schedule is not conflict serializable.',
      takeaway:
        'Topological ordering of an acyclic precedence graph always produces an equivalent serial schedule.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Testing Conflict Serializability via Precedence Graph',
      problem: 'Schedule S: R1(A), W2(A), R2(B), W1(B), R3(B). Determine if S is conflict serializable and give equivalent serial orders.',
      steps: [
        'Check conflicts on A: R1(A) before W2(A) → edge T1 → T2.',
        'Check conflicts on B: R2(B) before W1(B) → edge T2 → T1.',
        'Check conflicts on B: W1(B) before R3(B) → edge T1 → T3; R2(B) before R3(B) is R–R (no edge).',
        'Inspect graph: T1 → T2 → T1 forms a cycle of length 2.',
      ],
      answer: 'NOT conflict serializable (cycle T1 ↔ T2 exists in precedence graph).',
    },
    {
      title: 'Example 2: Acyclic Schedule & Topological Serial Order',
      problem: 'Schedule S: R1(A), R2(A), W1(B), W2(B), R3(B), W3(C). Is S conflict serializable?',
      steps: [
        'On A: R1(A) and R2(A) do NOT conflict (both reads).',
        'On B: W1(B) before W2(B) → edge T1 → T2; W1(B) before R3(B) → T1 → T3; W2(B) before R3(B) → T2 → T3.',
        'On C: only T3 accesses C (no conflicts).',
        'Precedence graph has edges T1 → T2, T1 → T3, T2 → T3 — completely acyclic.',
      ],
      answer: 'YES — conflict serializable with unique equivalent serial order T1 → T2 → T3.',
    },
    {
      title: 'Example 3: View Serializable but NOT Conflict Serializable',
      problem: 'Schedule S: R1(X), W2(X), W1(X), W3(X). Show why S is view serializable yet not conflict serializable.',
      steps: [
        'Conflict edges on X: R1(X)→W2(X) gives T1→T2; W2(X)→W1(X) gives T2→T1 → cycle! So NOT conflict serializable.',
        'Check view equivalence with serial schedule T1 → T2 → T3:',
        '  1. Initial read of X: T1 reads initial DB value in both S and T1→T2→T3.',
        '  2. Reads-from: no transaction reads a value written by another transaction in either.',
        '  3. Final write on X: T3 performs the final write in both schedules.',
        'All three view conditions match T1 → T2 → T3 (enabled by blind writes W2(X) and W3(X)).',
      ],
      answer: 'NOT conflict serializable, YES view serializable (equivalent to T1 → T2 → T3).',
    },
    {
      title: 'Example 4: Timestamp Ordering with Thomas Write Rule',
      problem: 'Let TS(T1)=10, TS(T2)=20. Initially R-TS(A)=0, W-TS(A)=0. Trace: R1(A), W2(A), W1(A).',
      steps: [
        'R1(A): TS(T1)=10 ≥ W-TS(A)=0 → succeeds. Update R-TS(A) = max(0, 10) = 10.',
        'W2(A): TS(T2)=20 ≥ R-TS(A)=10 and ≥ W-TS(A)=0 → succeeds. Update W-TS(A) = 20.',
        'W1(A): TS(T1)=10 ≥ R-TS(A)=10 (not violated), but TS(T1)=10 < W-TS(A)=20.',
        'Under basic TO, T1 aborts. Under Thomas Write Rule, W1(A) is obsolete and safely IGNORED.',
      ],
      answer: 'Basic TO aborts T1 on W1(A); Thomas Write Rule ignores W1(A) and allows T1 to proceed.',
    },
  ],
  simulationId: 'serializability-lab',
  preAssessment: [
    {
      id: 'tx-pre-1',
      question: 'Which pair of operations from two different transactions on the SAME data item does NOT conflict?',
      options: ['Read–Write', 'Write–Read', 'Write–Write', 'Read–Read'],
      correctIndex: 3,
      explanation: 'Two reads never modify state and commute without changing values returned.',
    },
    {
      id: 'tx-pre-2',
      question: 'A schedule is conflict serializable if and only if its precedence graph:',
      options: ['Is fully connected', 'Contains at least one cycle', 'Is acyclic (a DAG)', 'Has equal in-degree and out-degree for all nodes'],
      correctIndex: 2,
      explanation: 'No cycles means a topological order exists, defining an equivalent serial schedule.',
    },
    {
      id: 'tx-pre-3',
      question: 'Which ACID property is primarily enforced by preserving committed updates across system crashes?',
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
      correctIndex: 3,
      explanation: 'Durability guarantees that once a transaction commits, its effects survive failures via logging/redo.',
    },
  ],
  postAssessment: [
    {
      id: 'tx-post-1',
      question: 'A schedule that is view serializable but NOT conflict serializable must necessarily contain:',
      options: ['Shared locks', 'Deadlocks', 'Blind writes', 'Aborted transactions'],
      correctIndex: 2,
      explanation: 'Without blind writes (writing without first reading), view serializability reduces to conflict serializability.',
    },
    {
      id: 'tx-post-2',
      question: 'What is the main advantage of Strict 2PL over Basic 2PL?',
      options: ['Strict 2PL is deadlock-free', 'Strict 2PL prevents cascading rollbacks by holding exclusive locks until commit/abort', 'Strict 2PL allows non-serializable schedules', 'Strict 2PL removes the shrinking phase entirely before execution'],
      correctIndex: 1,
      explanation: 'Holding exclusive locks until commit/abort ensures no other transaction reads uncommitted writes.',
    },
    {
      id: 'tx-post-3',
      question: 'Under Thomas Write Rule, if TS(Ti) ≥ R-TS(Q) but TS(Ti) < W-TS(Q), then a write W_i(Q) is:',
      options: ['Executed and overwrites Q', 'Ignored (skipped) without aborting Ti', 'Converted into a read lock', 'Delayed until Q is deleted'],
      correctIndex: 1,
      explanation: 'A younger transaction already wrote Q, so Ti’s older write is obsolete and ignored.',
    },
    {
      id: 'tx-post-4',
      question: 'In Conservative 2PL, which problem of Basic 2PL is completely eliminated?',
      options: ['Deadlocks', 'Need for locking', 'Serializability', 'Transaction parsing'],
      correctIndex: 0,
      explanation: 'Acquiring all locks atomically before execution eliminates hold-and-wait, preventing deadlocks.',
    },
  ],
};
