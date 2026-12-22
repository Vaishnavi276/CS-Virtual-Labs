export const searchingAndSortingLesson = {
  subjectId: 'algorithms',
  topicId: 'searching-and-sorting',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Algorithm Analysis', 'Arrays, Stacks and Queues', 'Binary Heaps'],
  },
  introduction: {
    paragraphs: [
      'Searching and sorting underpin databases, indexing, scheduling, and preprocessing for countless algorithms. Choosing between Bubble, Selection, Insertion, Merge, Quick, Heap, and Counting Sort requires weighing worst-case guarantees, stability, auxiliary space, and input structure.',
    ],
    highlights: [
      { label: 'Lower Bound', value: 'Ω(n log n) for comparison sorts' },
      { label: 'Linear Time', value: 'Counting Sort O(n + k)' },
      { label: 'Includes Lab', value: 'Step-by-Step Sorting Visualizer' },
    ],
  },
  objectives: [
    'Compare Linear Search vs Binary Search preconditions and time complexities.',
    'Compare all major sorting algorithms by Best/Average/Worst time, auxiliary space, stability, and in-place status.',
    'Explain why comparison-based sorting cannot beat Ω(n log n) in the worst case.',
    'Trace partitioning, merging, heap extraction, and counting-sort prefix sums.',
  ],
  theory: [
    {
      id: 'sorting-comparison',
      heading: '1. Complete Sorting & Searching Comparison',
      table: {
        caption: 'Complexity, stability, and in-place properties of key algorithms',
        headers: ['Algorithm', 'Best', 'Average', 'Worst', 'Aux Space', 'Stable?', 'In-Place?'],
        rows: [
          ['Linear Search', 'O(1)', 'O(n)', 'O(n)', 'O(1)', '—', 'Yes'],
          ['Binary Search', 'O(1)', 'O(log n)', 'O(log n)', 'O(1) iter', '—', 'Yes'],
          ['Bubble Sort', 'O(n)*', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Yes'],
          ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No', 'Yes'],
          ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes', 'Yes'],
          ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes', 'No'],
          ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n) avg', 'No', 'Yes'],
          ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No', 'Yes'],
          ['Counting Sort', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'Yes', 'No'],
        ],
      },
      bullets: [
        '*Bubble Sort achieves O(n) best case only when an early-exit swapped flag is used.',
        'Selection Sort performs at most n − 1 swaps—the minimum writes among quadratic comparison sorts.',
        'Insertion Sort excels on tiny or nearly sorted arrays (O(n + I) where I is the number of inversions).',
        'Decision-tree lower bound: any comparison sort must distinguish n! permutations, requiring ≥ ⌈log₂(n!)⌉ = Ω(n log n) comparisons in the worst case.',
      ],
    },
  ],
  definitions: [
    { term: 'Stable Sort', definition: 'A sorting algorithm that preserves the relative order of equal keys from the input.' },
    { term: 'In-Place Algorithm', definition: 'Uses only O(1) (or O(log n) recursion stack for Quick Sort) auxiliary memory beyond the input array.' },
    { term: 'Inversion', definition: 'A pair of indices (i, j) with i < j and A[i] > A[j]; a sorted array has 0 inversions.' },
    { term: 'Comparison Sort', definition: 'Determines ordering strictly via pairwise element comparisons (<, ≤, =), bounded below by Ω(n log n).' },
  ],
  keyConcepts: [
    'Counting Sort beats Ω(n log n) because it indexes keys directly instead of comparing elements.',
    'Quick Sort is typically faster than Merge Sort in practice due to cache locality and low constant factors, despite O(n²) worst case.',
    'Using mid = low + Math.floor((high − low) / 2) avoids integer overflow in Binary Search.',
  ],
  diagrams: [
    {
      id: 'sorting-partition-diagram',
      title: 'Quick Sort Lomuto Partitioning Snapshot',
      caption:
        'Partitioning divides the active subarray around a pivot so all elements ≤ pivot lie to the left and > pivot lie to the right.',
      takeaway:
        'After one linear scan, the pivot lands in its final sorted position permanently.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Insertion Sort on Nearly Sorted Array',
      problem: 'Count element comparisons/shifts in Insertion Sort for [1, 2, 4, 3, 5].',
      steps: [
        'i=1 (2): compared with 1 → no shift.',
        'i=2 (4): compared with 2 → no shift.',
        'i=3 (3): compared with 4 (shift right), compared with 2 (stop, place 3).',
        'i=4 (5): compared with 4 → no shift.',
      ],
      answer: '1 shift and 5 comparisons total (nearly linear behavior).',
    },
    {
      title: 'Example 2: Counting Sort Output Placement',
      problem: 'Sort A = [4, 2, 2, 8, 3] with range k = 8 using Counting Sort counts.',
      steps: [
        'Frequency count: count[2]=2, count[3]=1, count[4]=1, count[8]=1.',
        'Prefix sums: cum[2]=2, cum[3]=3, cum[4]=4, cum[8]=5.',
        'Traverse A right-to-left (preserves stability!) placing each key at cum[key] − 1 and decrementing cum[key].',
      ],
      answer: '[2, 2, 3, 4, 8] in O(n + k) time.',
    },
    {
      title: 'Example 3: Worst-Case Quick Sort Pivot',
      problem: 'Why does always picking the last element as pivot degrade Quick Sort on [1, 2, 3, 4, 5]?',
      steps: [
        'Pivot 5 splits the array into sizes 4 and 0.',
        'Next pivot 4 splits into sizes 3 and 0, continuing down to 0.',
        'Recurrence becomes T(n) = T(n − 1) + Θ(n) = Θ(n²).',
      ],
      answer: 'Unbalanced (n − 1, 0) partitions yield Θ(n²) time.',
    },
  ],
  simulationId: 'sorting-visualizer',
  preAssessment: [
    {
      id: 'ss-pre-1',
      question: 'What precondition is required for standard Binary Search to work?',
      options: ['Array has prime length', 'Array is sorted', 'All elements are positive', 'No duplicate values'],
      correctIndex: 1,
      explanation: 'Binary search discards half the search space based on sorted ordering.',
    },
    {
      id: 'ss-pre-2',
      question: 'Which sorting algorithm is ALWAYS O(n log n) in best, average, and worst cases with O(1) auxiliary space?',
      options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Insertion Sort'],
      correctIndex: 2,
      explanation: 'Heap Sort guarantees O(n log n) time in-place using O(1) extra space.',
    },
    {
      id: 'ss-pre-3',
      question: 'Which sorting algorithm uses the fewest swaps in the worst case?',
      options: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Quick Sort'],
      correctIndex: 1,
      explanation: 'Selection Sort performs at most n − 1 swaps across the entire run.',
    },
  ],
  postAssessment: [
    {
      id: 'ss-post-1',
      question: 'Which of the following comparison-based sorts is STABLE in its standard implementation?',
      options: ['Heap Sort', 'Quick Sort', 'Selection Sort', 'Merge Sort'],
      correctIndex: 3,
      explanation: 'Merge Sort preserves input order for equal keys when merging uses ≤ for the left half.',
    },
    {
      id: 'ss-post-2',
      question: 'What is the theoretical worst-case lower bound for sorting n elements using only comparisons?',
      options: ['Ω(n)', 'Ω(n log n)', 'Ω(n²)', 'Ω(log n)'],
      correctIndex: 1,
      explanation: 'A binary decision tree with n! leaves must have height ≥ log₂(n!) = Ω(n log n).',
    },
    {
      id: 'ss-post-3',
      question: 'What is the time complexity of Counting Sort for n integers in range 0..k?',
      options: ['O(n log n)', 'O(n + k)', 'O(n · k)', 'O(k log n)'],
      correctIndex: 1,
      explanation: 'Counting frequencies, prefix sums, and output placement run in O(n + k).',
    },
    {
      id: 'ss-post-4',
      question: 'When is Insertion Sort preferred over Merge Sort?',
      options: [
        'For huge unsorted datasets on disk',
        'For very small or nearly sorted arrays',
        'When guaranteed O(n log n) worst case is mandatory',
        'When keys are uniformly random 64-bit numbers',
      ],
      correctIndex: 1,
      explanation: 'Insertion Sort runs in O(n) on already-sorted input with tiny constant overhead.',
    },
  ],
};
