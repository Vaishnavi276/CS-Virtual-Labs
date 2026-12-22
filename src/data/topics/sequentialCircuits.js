export const sequentialCircuitsLesson = {
  subjectId: 'digital-logic',
  topicId: 'sequential-circuits',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Logic Gates', 'Combinational Circuits'],
  },
  introduction: {
    paragraphs: [
      'Sequential circuits combine combinational logic with memory elements (latches and flip-flops) so that outputs depend on both present inputs and past history. They enable registers, counters, timers, and finite state machines (FSMs) inside every digital processor.',
      'In GATE CS, high-frequency questions cover flip-flop characteristic and excitation tables, converting one flip-flop to another, Mod-N ripple/synchronous counters, shift register sequences, and maximum operating clock frequency.',
    ],
    highlights: [
      { label: 'Storage Elements', value: 'SR, JK, D & T Flip-Flops' },
      { label: 'Key Blocks', value: 'Counters & Shift Registers' },
      { label: 'Timing Metric', value: 'f_max = 1 / (t_cq + t_comb + t_setup)' },
    ],
  },
  objectives: [
    'Distinguish level-triggered latches from edge-triggered flip-flops.',
    'Write characteristic equations and excitation tables for SR, JK, D, and T flip-flops.',
    'Convert between flip-flop types using excitation tables and K-map simplification.',
    'Design and analyze Mod-N ripple and synchronous counters, and calculate frequency division.',
    'Compare Mealy and Moore finite state machines and compute maximum clock frequency.',
  ],
  theory: [
    {
      id: 'flip-flops',
      heading: '1. Flip-Flop Characteristic Equations & Excitation Tables',
      paragraphs: [
        'A latch is level-sensitive (transparent whenever its enable is active), while a flip-flop is edge-triggered (captures inputs only on a rising or falling clock edge). Master-slave or edge-triggered JK flip-flops eliminate the invalid SR state and race-around issues.',
      ],
      table: {
        caption: 'Characteristic equations of the four standard flip-flops',
        headers: ['Flip-Flop', 'Characteristic Equation (Q⁺)', 'Special Behavior / Constraint'],
        rows: [
          ['SR', 'Q⁺ = S + R′Q', 'Invalid/forbidden when S = 1, R = 1 (SR = 0)'],
          ['JK', 'Q⁺ = JQ′ + K′Q', 'Toggles when J = 1, K = 1'],
          ['D', 'Q⁺ = D', 'Delay/data follower; ideal for registers'],
          ['T', 'Q⁺ = T ⊕ Q = TQ′ + T′Q', 'Toggles when T = 1; ideal for counters'],
        ],
      },
    },
    {
      id: 'excitation-table',
      heading: '2. Excitation Summary for Flip-Flop Conversions',
      paragraphs: [
        'An excitation table specifies the required inputs to drive a flip-flop from present state Q to desired next state Q⁺. Use it directly when converting one flip-flop type into another.',
      ],
      table: {
        caption: 'Excitation requirements (× denotes don’t care)',
        headers: ['Transition (Q → Q⁺)', 'S, R', 'J, K', 'D', 'T'],
        rows: [
          ['0 → 0', '0, ×', '0, ×', '0', '0'],
          ['0 → 1', '1, 0', '1, ×', '1', '1'],
          ['1 → 0', '0, 1', '×, 1', '0', '1'],
          ['1 → 1', '×, 0', '×, 0', '1', '0'],
        ],
      },
    },
    {
      id: 'counters-fsm',
      heading: '3. Counters, Shift Registers & Timing Analysis',
      paragraphs: [
        'A Mod-N counter cycles through N distinct states and divides the input clock frequency by N. It requires at least ⌈log₂ N⌉ flip-flops, leaving 2ⁿ − N unused states.',
      ],
      bullets: [
        'Ripple (asynchronous) counters feed one flip-flop’s output to the next clock input, causing cumulative propagation delay n · t_pd.',
        'Synchronous counters clock every flip-flop simultaneously, avoiding cumulative skew and enabling higher clock speeds.',
        'An n-bit Ring counter has n states (frequency ÷ n); a Johnson (twisted-ring) counter has 2n states (frequency ÷ 2n).',
        'Moore FSM outputs depend only on the current state; Mealy FSM outputs depend on both current state and present input (often needing fewer states).',
        'Setup timing constraint: T_clk ≥ t_cq + t_comb(max) + t_setup (ignoring clock skew), giving f_max = 1 / T_min.',
      ],
    },
  ],
  definitions: [
    {
      term: 'Race-Around Condition',
      definition:
        'Unwanted multiple toggling in a level-triggered JK flip-flop when J = K = 1 and the clock pulse width exceeds the flip-flop propagation delay.',
    },
    {
      term: 'Setup Time (t_setup)',
      definition:
        'The minimum time before the active clock edge during which the data input must remain stable for reliable sampling.',
    },
    {
      term: 'Hold Time (t_hold)',
      definition:
        'The minimum time after the active clock edge during which the data input must remain unchanged.',
    },
    {
      term: 'Modulus (Mod-N)',
      definition:
        'The number of unique states a counter visits before repeating its sequence. Requires ⌈log₂ N⌉ flip-flops.',
    },
    {
      term: 'Mealy Machine',
      definition:
        'A finite state machine whose output is a function of both the current state and the current external input.',
    },
    {
      term: 'Moore Machine',
      definition:
        'A finite state machine whose output depends solely on the current state.',
    },
  ],
  keyConcepts: [
    'Tie J and K together (J = K = T) to turn a JK flip-flop into a T flip-flop.',
    'Connect D = Q′ to make a D flip-flop divide the clock frequency by 2.',
    'A sequence detector for an overlapping pattern generally requires one fewer state in a Mealy machine than in a Moore machine.',
    'In a Mod-N ripple counter, output glitches (decoding spikes) occur during transitions because flip-flops update sequentially.',
  ],
  diagrams: [
    {
      id: 'mod4-ripple-diagram',
      title: '2-Bit Asynchronous (Mod-4) Ripple Counter',
      caption:
        'Two negative-edge-triggered T flip-flops with T = 1. Q₀ clocks FF1, dividing the input clock by 2 at Q₀ and by 4 at Q₁.',
      takeaway:
        'Total propagation delay grows linearly with bit count because FF1 must wait for Q₀ to settle.',
    },
    {
      id: 'fsm-comparison-diagram',
      title: 'Moore vs Mealy Finite State Machine Architecture',
      caption:
        'Moore machines drive outputs solely from the state register; Mealy machines also include a direct path from inputs to output logic.',
      takeaway:
        'Mealy outputs react within the same clock cycle as input changes, whereas Moore outputs stay synchronized to state transitions.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Maximum Clock Frequency Calculation',
      problem:
        'A synchronous sequential circuit has flip-flop clock-to-Q delay t_cq = 4 ns, worst-case combinational delay t_comb = 11 ns, and setup time t_setup = 5 ns. Find f_max.',
      steps: [
        'Compute minimum clock period: T_min = t_cq + t_comb + t_setup.',
        'Substitute values: T_min = 4 + 11 + 5 = 20 ns.',
        'Compute maximum clock frequency: f_max = 1 / T_min = 1 / (20 × 10⁻⁹ s) = 50 MHz.',
      ],
      answer: 'f_max = 50 MHz',
    },
    {
      title: 'Example 2: Converting a D Flip-Flop to a T Flip-Flop',
      problem:
        'Express the required D input in terms of T and present state Q so that a D flip-flop behaves like a T flip-flop.',
      steps: [
        'Write the characteristic equation of the target (T flip-flop): Q⁺ = T ⊕ Q.',
        'Write the characteristic equation of the available (D flip-flop): Q⁺ = D.',
        'Equate both expressions: D = T ⊕ Q.',
      ],
      answer: 'Connect an XOR gate feeding D = T ⊕ Q.',
    },
    {
      title: 'Example 3: Ring vs Johnson Counter States',
      problem:
        'A 4-bit shift register receives a 16 MHz clock. Compare the number of states and output frequency for a Ring counter versus a Johnson counter.',
      steps: [
        'Ring counter (n = 4): states = n = 4. Output frequency = 16 MHz / 4 = 4 MHz.',
        'Johnson counter (n = 4): states = 2n = 8. Output frequency = 16 MHz / 8 = 2 MHz.',
      ],
      answer: 'Ring: 4 states (4 MHz); Johnson: 8 states (2 MHz).',
    },
  ],
  preAssessment: [
    {
      id: 'sc-pre-1',
      question: 'Which input combination is invalid in an active-HIGH SR latch/flip-flop?',
      options: ['S = 0, R = 0', 'S = 0, R = 1', 'S = 1, R = 0', 'S = 1, R = 1'],
      correctIndex: 3,
      explanation:
        'Asserting both S = 1 and R = 1 forces contradictory Set and Reset actions, leading to an invalid/indeterminate state.',
    },
    {
      id: 'sc-pre-2',
      question:
        'How many flip-flops are required at minimum to build a Mod-10 (decade) counter?',
      options: ['3', '4', '5', '10'],
      correctIndex: 1,
      explanation: '⌈log₂ 10⌉ = ⌈3.32⌉ = 4 flip-flops (giving 16 total states, using 10).',
    },
    {
      id: 'sc-pre-3',
      question: 'What is the characteristic equation of a D flip-flop?',
      options: ['Q⁺ = D′', 'Q⁺ = D', 'Q⁺ = D ⊕ Q', 'Q⁺ = DQ′'],
      correctIndex: 1,
      explanation: 'A D (delay/data) flip-flop transfers the input D straight to Q on the active clock edge: Q⁺ = D.',
    },
  ],
  postAssessment: [
    {
      id: 'sc-post-1',
      question:
        'A sequential circuit has t_cq = 3 ns, t_comb = 12 ns, and t_setup = 5 ns. Ignoring clock skew, what is its maximum clock frequency?',
      options: ['40 MHz', '50 MHz', '66.7 MHz', '80 MHz'],
      correctIndex: 1,
      explanation:
        'T_min = 3 + 12 + 5 = 20 ns, so f_max = 1 / 20 ns = 50 MHz.',
    },
    {
      id: 'sc-post-2',
      question:
        'How many unique states does a 5-bit Johnson (twisted-ring) counter cycle through?',
      options: ['5', '10', '16', '32'],
      correctIndex: 1,
      explanation: 'An n-bit Johnson counter produces 2n unique states. For n = 5: 2 × 5 = 10 states.',
    },
    {
      id: 'sc-post-3',
      question:
        'In a Moore finite state machine, the output depends on:',
      options: [
        'Only the current input',
        'Only the current state',
        'Both current state and current input',
        'Only the previous output',
      ],
      correctIndex: 1,
      explanation:
        'By definition, Moore machine outputs are determined exclusively by the present state.',
    },
    {
      id: 'sc-post-4',
      question:
        'What logic drives input D to convert a D flip-flop into a T flip-flop?',
      options: ['D = T · Q', 'D = T + Q', 'D = T ⊕ Q', 'D = T ⊙ Q'],
      correctIndex: 2,
      explanation:
        'Setting Q⁺ = D equal to the T flip-flop characteristic equation Q⁺ = T ⊕ Q gives D = T ⊕ Q.',
    },
  ],
};
