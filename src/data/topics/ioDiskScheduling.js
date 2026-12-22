export const ioDiskSchedulingLesson = {
  subjectId: 'operating-systems',
  topicId: 'io-disk-scheduling',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['OS Fundamentals and System Calls', 'Input/Output Organization'],
  },
  introduction: {
    paragraphs: [
      'Mechanical hard disks dominate I/O latency because moving the read/write head (seek time) and spinning the platter (rotational latency) take milliseconds—orders of magnitude slower than RAM. Disk scheduling reorders pending cylinder requests to slash total head movement.',
    ],
    highlights: [
      { label: 'Access Time', value: 'Seek + Avg Rotation + Transfer' },
      { label: 'Algorithms', value: 'FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK' },
      { label: 'Includes Lab', value: 'Disk Head Seek Visualizer' },
    ],
  },
  objectives: [
    'Compute disk capacity, average rotational latency (0.5 / RPM), and total access time.',
    'Trace FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK head movements precisely.',
    'Compare fairness, starvation risk, and seek totals across all six algorithms.',
  ],
  theory: [
    {
      id: 'disk-algorithms',
      heading: '1. Disk Scheduling Algorithm Comparison',
      table: {
        caption: 'Behavior and trade-offs of classic disk scheduling policies',
        headers: ['Algorithm', 'Movement Rule', 'Starvation?', 'Key Note'],
        rows: [
          ['FCFS', 'Service in arrival order', 'No', 'Fair; often highest seek distance'],
          ['SSTF', 'Nearest pending cylinder next', 'Yes (far tracks)', 'Greedy; minimizes local seek'],
          ['SCAN (Elevator)', 'Sweep to disk end (0 or max), reverse', 'No', 'Reaches physical boundary'],
          ['C-SCAN', 'Sweep to end, jump to 0, repeat one way', 'No', 'More uniform wait time'],
          ['LOOK', 'Sweep to last request, reverse', 'No', 'Avoids wasted travel to ends'],
          ['C-LOOK', 'Sweep to last request, jump to lowest req', 'No', 'Lowest wasted circular travel'],
        ],
      },
      bullets: [
        'Average rotational latency = ½ × (60 / RPM) seconds.',
        'Total disk access time = Seek time + Rotational latency + Data transfer time (+ controller overhead).',
      ],
    },
  ],
  definitions: [
    { term: 'Seek Time', definition: 'Time required for the disk arm to move the read/write head to the target cylinder.' },
    { term: 'Rotational Latency', definition: 'Delay waiting for the target sector to spin under the head (average = half a full rotation).' },
    { term: 'Transfer Time', definition: 'Time to stream the requested bytes once the head is over the sector (bytes / transferRate).' },
  ],
  keyConcepts: [
    'In SCAN/C-SCAN, ALWAYS check the initial head direction specified in the question!',
    'C-SCAN counts the full return jump to cylinder 0 when measuring total head movement unless stated otherwise.',
    'A disk of 7200 RPM completes 120 rotations/sec → full rotation = 8.33 ms → avg rotational latency = 4.17 ms.',
  ],
  diagrams: [
    {
      id: 'disk-structure-diagram',
      title: 'Hard Disk Platter Geometry (Tracks, Sectors & Cylinders)',
      caption:
        'A cylinder groups tracks at the exact same radius across all stacked platters so no arm movement is needed within a cylinder.',
      takeaway:
        'Disk scheduling operates directly on cylinder numbers to minimize mechanical arm travel.',
    },
  ],
  examples: [
    {
      title: 'Example 1: FCFS vs SSTF Total Head Movement',
      problem: 'Requests [98, 183, 37, 122, 14, 124, 65, 67], head at 53 (cylinders 0–199). Compute FCFS and SSTF.',
      steps: [
        'FCFS: |53−98|+|98−183|+|183−37|+|37−122|+|122−14|+|14−124|+|124−65|+|65−67| = 45+85+146+85+108+110+59+2 = 640.',
        'SSTF: 53→65(12)→67(2)→37(30)→14(23)→98(84)→122(24)→124(2)→183(59) = 236.',
      ],
      answer: 'FCFS = 640 cylinders; SSTF = 236 cylinders.',
    },
    {
      title: 'Example 2: SCAN vs LOOK (Moving Right)',
      problem: 'Using the same queue [98,183,37,122,14,124,65,67], head at 53 moving toward 199.',
      steps: [
        'SCAN touches end 199: (199 − 53) + (199 − 14) = 146 + 185 = 331.',
        'LOOK reverses at max request 183: (183 − 53) + (183 − 14) = 130 + 169 = 299.',
      ],
      answer: 'SCAN = 331 cylinders; LOOK = 299 cylinders.',
    },
    {
      title: 'Example 3: Average Rotational Latency',
      problem: 'Compute average rotational latency for a 6000 RPM hard drive.',
      steps: [
        'Rotations per second = 6000 / 60 = 100 RPS.',
        'Full rotation time = 1 / 100 s = 10 ms.',
        'Average rotational latency = 10 / 2 = 5 ms.',
      ],
      answer: '5 ms.',
    },
  ],
  simulationId: 'disk-scheduling',
  preAssessment: [
    {
      id: 'io2-pre-1',
      question: 'Which component of mechanical hard-disk access time is typically the largest?',
      options: ['Transfer time', 'Seek time', 'Controller decode', 'Bus latch delay'],
      correctIndex: 1,
      explanation: 'Physically moving the read/write arm across cylinders dominates latency.',
    },
    {
      id: 'io2-pre-2',
      question: 'Average rotational latency of a spinning disk equals:',
      options: ['One full rotation', 'Half a full rotation', 'Quarter rotation', 'Zero'],
      correctIndex: 1,
      explanation: 'On average, the desired sector sits halfway around the track.',
    },
    {
      id: 'io2-pre-3',
      question: 'Which disk scheduling algorithm is known as the Elevator algorithm?',
      options: ['FCFS', 'SSTF', 'SCAN', 'Random'],
      correctIndex: 2,
      explanation: 'SCAN sweeps back and forth from one end of the disk to the other like an elevator.',
    },
  ],
  postAssessment: [
    {
      id: 'io2-post-1',
      question: 'Which disk scheduling algorithm can cause starvation for requests on distant cylinders?',
      options: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN'],
      correctIndex: 1,
      explanation: 'A continuous stream of nearby requests can starve SSTF requests on outer/inner edges.',
    },
    {
      id: 'io2-post-2',
      question: 'How does LOOK differ from SCAN?',
      options: [
        'LOOK visits only even cylinders',
        'LOOK reverses direction at the farthest pending request instead of going to the physical disk end',
        'LOOK ignores head direction',
        'LOOK serves requests FIFO',
      ],
      correctIndex: 1,
      explanation: 'Skipping empty end cylinders trims unnecessary head travel.',
    },
    {
      id: 'io2-post-3',
      question: 'For a 12,000 RPM disk, what is the average rotational latency?',
      options: ['2.5 ms', '5 ms', '10 ms', '12 ms'],
      correctIndex: 0,
      explanation: '12000/60 = 200 RPS → 5 ms full rotation → avg 2.5 ms.',
    },
    {
      id: 'io2-post-4',
      question: 'Which disk scheduling policy provides the most uniform waiting time across all cylinders?',
      options: ['FCFS', 'SSTF', 'C-SCAN', 'Priority'],
      correctIndex: 2,
      explanation: 'C-SCAN sweeps strictly in one direction, treating inner and outer cylinders equally.',
    },
  ],
};
