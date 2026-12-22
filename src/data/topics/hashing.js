export const hashingLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'hashing',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Arrays, Stacks and Queues', 'Linked Lists'],
  },
  introduction: {
    paragraphs: [
      'Hashing maps keys from a large universe directly into fixed table indices via a hash function h(k), achieving O(1) average-case search, insertion, and deletion. Because distinct keys can map to the same slot (collisions), selecting a sound collision-resolution strategy is critical.',
    ],
    highlights: [
      { label: 'Load Factor', value: 'α = n / m' },
      { label: 'Resolution', value: 'Chaining & Open Addressing' },
      { label: 'Includes Lab', value: 'Interactive Hash Table Lab' },
    ],
  },
  objectives: [
    'Compute bucket indices using division hashing h(k) = k mod m and load factor α.',
    'Compare separate chaining with linear probing, quadratic probing, and double hashing.',
    'Identify primary and secondary clustering causes and mitigation strategies.',
    'Evaluate expected probes for successful and unsuccessful searches under uniform hashing.',
  ],
  theory: [
    {
      id: 'collision-resolution',
      heading: '1. Collision Resolution Strategies',
      table: {
        caption: 'Comparison of collision-resolution techniques (table size m, keys n, α = n/m)',
        headers: ['Strategy', 'Probe Formula', 'Clustering', 'Notes'],
        rows: [
          ['Separate Chaining', 'Linked list at h(k)', 'None', 'α can exceed 1; avg search ≈ 1 + α'],
          ['Linear Probing', '(h(k) + i) mod m', 'Primary clustering', 'Cache friendly; degrades near α → 1'],
          ['Quadratic Probing', '(h(k) + c₁i + c₂i²) mod m', 'Secondary clustering', 'Avoids primary runs'],
          ['Double Hashing', '(h₁(k) + i · h₂(k)) mod m', 'Minimal', 'Best open addressing; h₂(k) ≠ 0'],
        ],
      },
      bullets: [
        'In open addressing, load factor α must satisfy 0 ≤ α ≤ 1.',
        'Deleting a key in open addressing requires a tombstone (deleted marker); clearing the slot to empty breaks later probe chains!',
        'Under simple uniform hashing (chaining): unsuccessful search ≈ 1 + α; successful search ≈ 1 + α/2.',
      ],
    },
  ],
  definitions: [
    { term: 'Load Factor (α)', definition: 'Ratio of stored elements n to total table slots m (α = n / m).' },
    { term: 'Primary Clustering', definition: 'Buildup of long contiguous occupied blocks in linear probing, increasing expected probe lengths.' },
    { term: 'Secondary Clustering', definition: 'Phenomenon where keys sharing the same initial hash value follow the identical probe sequence (seen in quadratic probing).' },
    { term: 'Tombstone', definition: 'Sentinel marker left in a deleted open-addressing slot so searches continue probing past it.' },
  ],
  keyConcepts: [
    'Choosing table size m as a prime number reduces periodic collision patterns for division hashing.',
    'For double hashing to visit every slot, h₂(k) must be coprime to m (automatically true if m is prime and 1 ≤ h₂(k) < m).',
    'Worst-case search time for hashing is O(n) when all keys collide into the same chain or probe run.',
  ],
  diagrams: [],
  examples: [
    {
      title: 'Example 1: Linear Probing Insertion Sequence',
      problem: 'Insert keys 12, 18, 13, 2, 22 into a hash table of size m = 5 using h(k) = k mod 5 and linear probing.',
      steps: [
        '12 mod 5 = 2 → place 12 at slot 2.',
        '18 mod 5 = 3 → place 18 at slot 3.',
        '13 mod 5 = 3 (occupied) → probe slot 4 (empty) → place 13 at slot 4.',
        '2 mod 5 = 2 (occupied) → probe 3 (occ), 4 (occ), 0 (empty) → place 2 at slot 0.',
        '22 mod 5 = 2 (occupied) → probe 3, 4, 0 (occ), 1 (empty) → place 22 at slot 1.',
      ],
      answer: 'Table slots [0..4]: [2, 22, 12, 18, 13].',
    },
  ],
  simulationId: 'hash-table',
  preAssessment: [
    {
      id: 'hs-pre-1',
      question: 'What happens when two distinct keys produce the same hash index?',
      options: ['Overflow', 'Collision', 'Underflow', 'Fragmentation'],
      correctIndex: 1,
      explanation: 'Two keys mapping to the same slot is defined as a hash collision.',
    },
    {
      id: 'hs-pre-2',
      question: 'For a table of size m storing n keys, the load factor α is:',
      options: ['m / n', 'n / m', 'n × m', 'm − n'],
      correctIndex: 1,
      explanation: 'Load factor measures occupancy density: α = n / m.',
    },
    {
      id: 'hs-pre-3',
      question: 'What is the average-case search time in a well-designed hash table?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 0,
      explanation: 'Constant load factor with uniform hashing yields O(1) expected probes.',
    },
  ],
  postAssessment: [
    {
      id: 'hs-post-1',
      question: 'Which collision-resolution method suffers directly from primary clustering?',
      options: ['Separate chaining', 'Linear probing', 'Double hashing', 'Perfect hashing'],
      correctIndex: 1,
      explanation: 'Linear probing steps by +1, merging adjacent occupied runs into longer primary clusters.',
    },
    {
      id: 'hs-post-2',
      question: 'Why must deletion in open addressing use a tombstone marker rather than marking the slot empty?',
      options: [
        'To reduce load factor',
        'To avoid prematurely terminating searches for later keys in the same probe chain',
        'To save memory',
        'To prevent rehashing',
      ],
      correctIndex: 1,
      explanation: 'An empty slot signals key-not-found, breaking lookups for keys inserted beyond the deleted slot.',
    },
    {
      id: 'hs-post-3',
      question: 'In separate chaining with uniform hashing and load factor α = 2, the expected probes for an unsuccessful search is:',
      options: ['1', '2', '3', '4'],
      correctIndex: 2,
      explanation: 'Unsuccessful search inspects the bucket header plus the average chain length α: 1 + 2 = 3.',
    },
    {
      id: 'hs-post-4',
      question: 'Which open-addressing method eliminates both primary and secondary clustering?',
      options: ['Linear probing', 'Quadratic probing', 'Double hashing', 'Static array shift'],
      correctIndex: 2,
      explanation: 'Double hashing computes a key-dependent step size h₂(k), giving distinct probe sequences even for identical h₁(k).',
    },
  ],
};
