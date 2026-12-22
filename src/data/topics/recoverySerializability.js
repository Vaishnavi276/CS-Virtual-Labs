export const recoverySerializabilityLesson = {
  subjectId: 'databases',
  topicId: 'recovery-serializability',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Transaction Management and Concurrency Control'],
  },
  introduction: {
    paragraphs: [
      'Even when schedules are serializable, a crash or transaction abort can leave uncommitted dirtied data in storage or lose committed updates sitting in volatile RAM. Recoverability rules determine which schedules can safely abort without corrupting committed transactions.',
      'This topic covers the recoverability hierarchy (Strict ⊂ Cascadeless ⊂ Recoverable), Write-Ahead Logging (WAL), deferred versus immediate database modification, checkpointing, Undo/Redo recovery passes, and shadow paging.',
    ],
    highlights: [
      { label: 'Hierarchy', value: 'Strict ⊂ Cascadeless ⊂ Recoverable' },
      { label: 'Golden Rule', value: 'Write-Ahead Logging (WAL)' },
      { label: 'Recovery Passes', value: 'Redo Committed, Undo Uncommitted' },
    ],
  },
  objectives: [
    'Classify schedules as Irrecoverable, Recoverable, Cascadeless (ACA), or Strict.',
    'Compare Undo/Redo requirements for Deferred and Immediate database modification schemes.',
    'Apply checkpoint records to determine exactly which transactions need Undo vs Redo after a crash.',
    'Explain Write-Ahead Logging (WAL) and Shadow Paging trade-offs.',
  ],
  theory: [
    {
      id: 'recoverability-hierarchy',
      heading: '1. Recoverable, Cascadeless & Strict Schedules',
      table: {
        caption: 'Strict inclusion: Strict ⊂ Cascadeless ⊂ Recoverable',
        headers: ['Class', 'Condition when Tj reads/writes X after Ti wrote X', 'Failure Behavior'],
        rows: [
          ['Recoverable', 'If Tj reads X written by Ti, Ti MUST commit before Tj commits', 'Prevents committing dirty reads; cascading aborts still possible'],
          ['Cascadeless (ACA)', 'Tj may read X ONLY after Ti commits or aborts', 'No cascading aborts; every ACA schedule is recoverable'],
          ['Strict', 'Tj may NEITHER read NOR write X until Ti commits or aborts', 'Allows simple physical undo using old-value restoration'],
        ],
      },
      bullets: [
        'Irrecoverable example: W1(A), R2(A), C2, A1 — T2 already committed using T1’s aborted value, so atomicity is violated permanently.',
        'Recoverable but cascading example: W1(A), R2(A), A1, A2 — T2 didn’t commit before T1, so it can abort too, causing a cascade.',
        'Note: Recoverability is orthogonal to conflict serializability! A schedule can be strict yet non-serializable, or conflict serializable yet irrecoverable.',
      ],
    },
    {
      id: 'log-based-recovery',
      heading: '2. Write-Ahead Logging (WAL): Deferred vs Immediate Update',
      bullets: [
        'Log record formats: <Ti, start>, <Ti, X, old_val, new_val>, <Ti, commit>, <Ti, abort>.',
        'Write-Ahead Logging (WAL) rule: before writing a dirty data page to disk, all log records describing that modification (especially undo info) must be flushed to stable storage.',
        'Deferred Database Modification (NO-UNDO / REDO): updates are buffered in memory/log only and written to DB only AFTER <Ti, commit>. On crash: UNDO is never needed; REDO all transactions that have both <start> and <commit>.',
        'Immediate Database Modification (UNDO / REDO): updates may reach disk BEFORE commit (requires WAL). On crash: UNDO transactions with <start> but NO <commit> (in reverse chronological order); REDO transactions with both <start> and <commit> (in forward order).',
        'Both Undo and Redo operations are idempotent: repeating them multiple times during recovery after repeated crashes yields the exact same consistent database state.',
      ],
    },
    {
      id: 'checkpoints-shadow',
      heading: '3. Checkpoints & Shadow Paging',
      table: {
        caption: 'Checkpoint recovery decision table (checkpoint record: <checkpoint L>)',
        headers: ['Transaction Case Relative to Checkpoint & Crash', 'Action (Immediate Update)', 'Action (Deferred Update)'],
        rows: [
          ['Committed BEFORE checkpoint', 'No action (already on disk)', 'No action'],
          ['Active at checkpoint (in L), committed BEFORE crash', 'REDO', 'REDO'],
          ['Started after checkpoint, committed BEFORE crash', 'REDO', 'REDO'],
          ['Active at checkpoint OR started after, NO commit at crash', 'UNDO', 'No action (ignore)'],
        ],
      },
      bullets: [
        'Checkpointing periodically flushes dirty log records and modified buffer pages to disk and writes <checkpoint L> listing active transactions L, bounding how far back the log must be scanned.',
        'Shadow Paging maintains two page tables: Current Page Table (modified in memory) and Shadow Page Table (unchanged snapshot on disk). Commit simply switches the root pointer atomically to the current table.',
        'Shadow paging needs no log for single-user recovery and avoids Undo/Redo, but suffers data fragmentation, high commit overhead for copying page tables, and difficulty supporting concurrent transactions.',
      ],
    },
  ],
  definitions: [
    { term: 'Cascading Rollback', definition: 'Situation where a single transaction abort forces a chain of dependent transactions that read its uncommitted writes to abort as well.' },
    { term: 'Write-Ahead Logging (WAL)', definition: 'Rule requiring log records containing undo information to be written to stable storage before corresponding dirty database pages are flushed to disk.' },
    { term: 'Idempotent Recovery', definition: 'Property where executing Redo(Redo(X)) = Redo(X) and Undo(Undo(X)) = Undo(X), making crash recovery safe even if interrupted repeatedly.' },
    { term: 'Checkpoint', definition: 'Periodic synchronization point recording active transactions and flushing dirty pages/logs so recovery avoids scanning the entire history.' },
  ],
  keyConcepts: [
    'Strict ⊂ Cascadeless ⊂ Recoverable; Strict schedules support trivial before-image undo without overwriting another transaction’s uncommitted write.',
    'Deferred modification never writes dirty pages before commit (NO-UNDO / REDO).',
    'Immediate modification writes anytime after WAL flush (UNDO / REDO).',
    'Undo runs backward from end of log (restoring old values); Redo runs forward (reapplying new values).',
  ],
  diagrams: [
    {
      id: 'recovery-log-diagram',
      title: 'Log Timeline, Checkpoint & Undo/Redo Recovery Classification',
      caption:
        'A transaction’s start and commit timestamps relative to the latest checkpoint and crash point determine whether it requires Undo, Redo, or no action.',
      takeaway:
        'Transactions committed before a checkpoint are guaranteed durable and never scanned again during recovery.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Classifying Schedule Recoverability',
      problem: 'Classify S1: W1(A), R2(A), C1, C2 and S2: W1(A), W2(A), C2, C1.',
      steps: [
        'S1: T2 reads A written by T1 BEFORE T1 commits → NOT cascadeless (and NOT strict). However, T1 commits (C1) BEFORE T2 commits (C2) → RECOVERABLE.',
        'S2: T2 overwrites A written by T1 BEFORE T1 commits → NOT strict (violates no-write-on-dirty rule). Neither transaction reads another’s dirty write → CASCADELESS (and therefore also recoverable).',
      ],
      answer: 'S1 is Recoverable only (not cascadeless/strict); S2 is Cascadeless (not strict).',
    },
    {
      title: 'Example 2: Immediate Update Recovery with Checkpoint',
      problem: 'Log order: <T1,start>, <T1,A,10,20>, <T1,commit>, <T2,start>, <T2,B,5,8>, <checkpoint {T2}>, <T3,start>, <T3,C,1,9>, <T2,commit>, <T4,start>, <T4,D,3,6>, CRASH. Find Undo/Redo sets.',
      steps: [
        'T1 committed before the checkpoint → already flushed to disk → IGNORE.',
        'T2 was active at checkpoint and committed before crash → REDO (apply B=8).',
        'T3 started after checkpoint and has NO commit record → UNDO (restore C=1).',
        'T4 started after checkpoint and has NO commit record → UNDO (restore D=3).',
      ],
      answer: 'Redo = {T2}; Undo = {T4, T3} (in reverse order); Ignore = {T1}.',
    },
    {
      title: 'Example 3: Why Strictness Matters for Physical Undo',
      problem: 'Consider S: W1(A)=10 (initial A=0), W2(A)=20, C2, A1. Show what happens during physical undo of T1.',
      steps: [
        'Because T2 wrote A before T1 committed/aborted, S is NOT strict (even though T2 didn’t read A, making S cascadeless!).',
        'When T1 aborts, naive physical undo restores T1’s before-image A = 0.',
        'This silently wipes out T2’s already-committed update A = 20!',
        'Strict schedules prevent this bug by disallowing W2(A) until T1 finishes.',
      ],
      answer: 'Physical undo clobbers T2’s committed write (A=20 becomes A=0); strict schedules are required to make before-image undo safe.',
    },
  ],
  preAssessment: [
    {
      id: 'db-rec-pre-1',
      question: 'Which inclusion relationship among schedule classes is ALWAYS true?',
      options: [
        'Recoverable ⊂ Cascadeless ⊂ Strict',
        'Strict ⊂ Cascadeless ⊂ Recoverable',
        'Cascadeless ⊂ Strict ⊂ Recoverable',
        'Strict ⊂ Recoverable ⊂ Cascadeless',
      ],
      correctIndex: 1,
      explanation: 'Every strict schedule is cascadeless, and every cascadeless schedule is recoverable.',
    },
    {
      id: 'db-rec-pre-2',
      question: 'Which log-based recovery scheme never needs an UNDO pass after a crash?',
      options: ['Immediate database modification', 'Deferred database modification', 'Shadow-free dirty flushing', 'No-force No-steal logging'],
      correctIndex: 1,
      explanation: 'Deferred updates write nothing to the database before commit, so uncommitted transactions leave nothing to undo.',
    },
    {
      id: 'db-rec-pre-3',
      question: 'What does the Write-Ahead Logging (WAL) rule mandate?',
      options: [
        'Flush data pages to disk before writing any log record',
        'Write log records to stable storage before flushing modified data pages to disk',
        'Delete logs immediately after each write operation',
        'Disable checkpoints during read operations',
      ],
      correctIndex: 1,
      explanation: 'Log entries must hit stable storage first so undo information exists if a crash follows a dirty page write.',
    },
  ],
  postAssessment: [
    {
      id: 'db-rec-post-1',
      question: 'In a schedule S: W1(X), R2(X), A1, A2, what is the tightest recoverability class S satisfies?',
      options: ['Strict', 'Cascadeless', 'Recoverable', 'Irrecoverable'],
      correctIndex: 2,
      explanation: 'T2 read dirty X (not cascadeless/strict), yet did not commit before T1 aborted, so S is recoverable.',
    },
    {
      id: 'db-rec-post-2',
      question: 'During immediate-update crash recovery, in what order are Undo and Redo performed relative to the log?',
      options: [
        'Undo forward, Redo backward',
        'Undo backward, Redo forward',
        'Both forward only',
        'Both backward only',
      ],
      correctIndex: 1,
      explanation: 'Undo walks backward to restore original before-images; Redo walks forward to replay final committed updates.',
    },
    {
      id: 'db-rec-post-3',
      question: 'A transaction T appears in <checkpoint L> and has <T, commit> after the checkpoint before a crash. Under immediate update, recovery must:',
      options: ['Undo T', 'Redo T', 'Both Undo and Redo T', 'Ignore T completely'],
      correctIndex: 1,
      explanation: 'Because T committed after the checkpoint, its updates may not have been flushed before the crash and must be redone.',
    },
    {
      id: 'db-rec-post-4',
      question: 'Which recovery technique eliminates Undo/Redo logging by switching an atomic pointer from a shadow page table to a current page table at commit?',
      options: ['Checkpointing', 'Deferred modification', 'Shadow paging', 'Two-Phase Locking'],
      correctIndex: 2,
      explanation: 'Shadow paging keeps the pre-transaction snapshot intact until commit swaps the root table pointer atomically.',
    },
  ],
};
