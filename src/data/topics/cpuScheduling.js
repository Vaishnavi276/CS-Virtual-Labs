export const cpuSchedulingLesson = {
  subjectId: 'operating-systems',
  topicId: 'cpu-scheduling',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Process Management and Threads'],
  },
  introduction: {
    paragraphs: [
      'CPU scheduling selects which Ready process runs next to maximize utilization and throughput while minimizing waiting, turnaround, and response times. GATE CS heavily tests constructing Gantt charts and computing exact averages across FCFS, SJF, SRTF, Priority, and Round Robin.',
    ],
    highlights: [
      { label: 'Core Formulas', value: 'TAT = CT − AT · WT = TAT − BT' },
      { label: 'Optimal Avg WT', value: 'SRTF (Preemptive SJF)' },
      { label: 'Includes Lab', value: 'Gantt Chart Scheduling Lab' },
    ],
  },
  objectives: [
    'Compute Completion (CT), Turnaround (TAT), Waiting (WT), and Response Time (RT) from Gantt charts.',
    'Compare FCFS, SJF, SRTF, Priority, Round Robin, MLQ, and MLFQ algorithms.',
    'Identify convoy effect (FCFS), starvation (SJF/Priority), and aging solutions.',
    'Analyze Round Robin time-quantum extremes (q → 0 vs q → ∞).',
  ],
  theory: [
    {
      id: 'scheduling-algorithms',
      heading: '1. CPU Scheduling Formulas & Algorithm Comparison',
      table: {
        caption: 'Key properties of classic CPU scheduling algorithms',
        headers: ['Algorithm', 'Preemptive?', 'Starvation?', 'Key Trade-Off'],
        rows: [
          ['FCFS', 'No', 'No', 'Simple; suffers convoy effect'],
          ['SJF', 'No', 'Yes (long jobs)', 'Optimal avg WT among non-preemptive'],
          ['SRTF', 'Yes', 'Yes (long jobs)', 'Provably minimal avg WT overall'],
          ['Priority', 'Either', 'Yes (low prio)', 'Fixed via aging (boost priority over time)'],
          ['Round Robin (q)', 'Yes', 'No', 'Best response time; high ctx switch if q tiny'],
          ['MLQ / MLFQ', 'Yes', 'Mitigated in MLFQ', 'Interactive jobs stay in high-priority queues'],
        ],
      },
      bullets: [
        'Turnaround Time: TAT = CT − AT (total time spent in system from arrival to finish).',
        'Waiting Time: WT = TAT − BT (time spent waiting in Ready queue).',
        'Response Time: RT = First CPU Start Time − AT.',
        'In Round Robin: as q → ∞, RR degenerates to FCFS; as q → 0, RR approximates ideal processor sharing (with extreme context-switch overhead).',
      ],
    },
  ],
  definitions: [
    { term: 'Convoy Effect', definition: 'In FCFS, short I/O-bound processes get stuck behind one long CPU-bound process, hurting average waiting time.' },
    { term: 'Starvation', definition: 'Indefinite postponement of low-priority or long-burst processes in Priority/SJF/SRTF.' },
    { term: 'Aging', definition: 'Gradually increasing a waiting process’s priority over time to guarantee eventual execution and prevent starvation.' },
  ],
  keyConcepts: [
    'SJF/SRTF require knowing (or predicting via exponential averaging) the next CPU burst length.',
    'For non-preemptive algorithms, Response Time ALWAYS equals Waiting Time.',
    'Average turnaround time equals average waiting time plus average burst time.',
  ],
  diagrams: [
    {
      id: 'gantt-scheduling-diagram',
      title: 'Sample Gantt Chart Comparing FCFS vs SJF',
      caption:
        'Processes P1(BT=8), P2(BT=4), P3(BT=2) all arriving at t=0: SJF runs shortest jobs first, cutting average waiting time from 6.67 to 2.67.',
      takeaway:
        'Scheduling order does not change total finish time (14), yet drastically cuts average waiting time.',
    },
  ],
  examples: [
    {
      title: 'Example 1: FCFS vs SJF Average Waiting Time',
      problem: 'At t=0, P1(BT=8), P2(BT=4), P3(BT=2) arrive. Compute avg WT for FCFS and SJF.',
      steps: [
        'FCFS order P1→P2→P3: WT = [0, 8, 12] → avg = 20/3 = 6.67.',
        'SJF order P3→P2→P1: WT = [6, 2, 0] → avg = 8/3 = 2.67.',
      ],
      answer: 'FCFS avg WT = 6.67; SJF avg WT = 2.67.',
    },
    {
      title: 'Example 2: SRTF with Staggered Arrivals',
      problem: 'P1(AT=0, BT=7), P2(AT=2, BT=4), P3(AT=4, BT=1). Find completion times under SRTF.',
      steps: [
        '0→2: P1 runs (rem=5). At t=2, P2(4) < P1(5) → preempt to P2.',
        '2→4: P2 runs (rem=2). At t=4, P3(1) < P2(2) → preempt to P3.',
        '4→5: P3 completes (CT=5). 5→7: P2 completes (CT=7). 7→12: P1 completes (CT=12).',
      ],
      answer: 'CT: P1=12, P2=7, P3=5; avg TAT = (12 + 5 + 1)/3 = 6.0.',
    },
    {
      title: 'Example 3: Round Robin (q = 2)',
      problem: 'At t=0, P1(5), P2(3), P3(2) arrive. Find waiting times under RR with q = 2.',
      steps: [
        'Gantt: [0–2 P1], [2–4 P2], [4–6 P3 done], [6–8 P1], [8–9 P2 done], [9–10 P1 done].',
        'CT: P1=10, P2=9, P3=6. WT = TAT − BT = [5, 6, 4].',
      ],
      answer: 'WT: P1=5, P2=6, P3=4; avg WT = 5.0.',
    },
  ],
  simulationId: 'cpu-scheduling-sim',
  preAssessment: [
    {
      id: 'cs-pre-1',
      question: 'Turnaround Time (TAT) is defined as:',
      options: ['CT − BT', 'CT − AT', 'BT − WT', 'AT + BT'],
      correctIndex: 1,
      explanation: 'TAT = Completion Time − Arrival Time.',
    },
    {
      id: 'cs-pre-2',
      question: 'Which scheduling algorithm gives the provably minimum average waiting time for any process set?',
      options: ['FCFS', 'Round Robin', 'SRTF (Preemptive SJF)', 'Static Priority'],
      correctIndex: 2,
      explanation: 'Always running the job with the smallest remaining burst minimizes average WT.',
    },
    {
      id: 'cs-pre-3',
      question: 'Which scheduling algorithm suffers from the convoy effect?',
      options: ['FCFS', 'Round Robin', 'SRTF', 'MLFQ'],
      correctIndex: 0,
      explanation: 'In FCFS, short jobs pile up behind a long CPU-bound job.',
    },
  ],
  postAssessment: [
    {
      id: 'cs-post-1',
      question: 'As the time quantum q in Round Robin becomes very large (q → ∞), RR behaves identically to:',
      options: ['SJF', 'FCFS', 'SRTF', 'LIFO'],
      correctIndex: 1,
      explanation: 'No process is ever preempted before finishing, matching First-Come First-Served.',
    },
    {
      id: 'cs-post-2',
      question: 'Which technique directly prevents starvation in priority scheduling?',
      options: ['Larger quantum', 'Aging', 'Convoy scheduling', 'Disabling interrupts'],
      correctIndex: 1,
      explanation: 'Aging periodically raises priority of waiting processes so every job eventually runs.',
    },
    {
      id: 'cs-post-3',
      question: 'A process has AT = 2, BT = 5, and finishes at CT = 11. What is its Waiting Time?',
      options: ['2', '4', '6', '9'],
      correctIndex: 1,
      explanation: 'TAT = 11 − 2 = 9; WT = TAT − BT = 9 − 5 = 4.',
    },
    {
      id: 'cs-post-4',
      question: 'For all non-preemptive scheduling algorithms, Response Time (RT) always equals:',
      options: ['Turnaround Time', 'Completion Time', 'Waiting Time', 'Burst Time'],
      correctIndex: 2,
      explanation: 'Once dispatched, a non-preemptive job runs to completion without waiting again.',
    },
  ],
};
