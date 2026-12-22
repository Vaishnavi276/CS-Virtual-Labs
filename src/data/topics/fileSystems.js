export const fileSystemsLesson = {
  subjectId: 'operating-systems',
  topicId: 'file-systems',
  meta: {
    level: 'Core',
    estimatedTime: '40 min',
    prerequisites: ['Memory Management and Virtual Memory'],
  },
  introduction: {
    paragraphs: [
      'A file system organizes persistent secondary storage into named files and hierarchical directories. It tracks data block locations (contiguous, linked, or indexed/inode allocation), free disk space, and access permissions.',
    ],
    highlights: [
      { label: 'Allocation', value: 'Contiguous · Linked · Indexed' },
      { label: 'Unix Classic', value: 'Direct + Indirect Inode Pointers' },
      { label: 'Free Space', value: 'Bitmap · Linked List · Grouping' },
    ],
  },
  objectives: [
    'Compare contiguous, linked, and indexed file allocation by random access, growth, and fragmentation.',
    'Calculate maximum file size supported by a Unix-style inode.',
    'Compute disk space required for free-space bitmaps.',
    'Compare single-level, two-level, tree, and acyclic-graph directory structures.',
  ],
  theory: [
    {
      id: 'allocation-methods',
      heading: '1. File Allocation & Unix Inode Structure',
      table: {
        caption: 'Comparison of disk block allocation schemes',
        headers: ['Method', 'Random Access', 'External Frag.', 'File Growth'],
        rows: [
          ['Contiguous', 'O(1) direct offset', 'Yes (severe)', 'Hard (needs shifting)'],
          ['Linked (FAT)', 'O(n) traversal (fast w/ FAT)', 'None', 'Easy (append free block)'],
          ['Indexed (Inode)', 'O(1) / bounded hops', 'None', 'Easy up to max inode ptrs'],
        ],
      },
      bullets: [
        'Classic Unix Inode stores metadata (permissions, owner, size, timestamps) plus 12 direct pointers, 1 single-indirect, 1 double-indirect, and 1 triple-indirect pointer.',
        'If block size is B and block pointer size is P, one index block holds k = B / P pointers.',
        'Free-space bitmap size (in bits) = Total disk blocks = Disk size / Block size.',
      ],
    },
  ],
  definitions: [
    { term: 'Inode (Index Node)', definition: 'On-disk metadata record holding a file’s attributes and block pointers (name lives in the directory entry).' },
    { term: 'Hard Link vs Soft Link', definition: 'A hard link shares the same inode number; a symbolic (soft) link stores a pathname to the target.' },
    { term: 'Bit Vector (Bitmap)', definition: 'Array of 1 bit per disk block marking whether each block is free or allocated.' },
  ],
  keyConcepts: [
    'Deleting a file with 2 hard links only decrements the inode link count; data blocks stay intact until link count hits 0.',
    'Hard links cannot cross filesystem boundaries or link directories (to avoid cycles); symbolic links can.',
    'Directory entries map human-readable filenames to inode numbers.',
  ],
  diagrams: [
    {
      id: 'inode-allocation-diagram',
      title: 'Unix Inode Direct & Indirect Block Pointers',
      caption:
        'Small files fit in the 12 direct pointers with zero extra index reads; larger files scale exponentially through single-, double-, and triple-indirect blocks.',
      takeaway:
        'With k = 1024 pointers/block and 4 KiB blocks, a double-indirect pointer alone addresses 4 GiB!',
    },
  ],
  examples: [
    {
      title: 'Example 1: Unix Inode Max File Size',
      problem: 'Block size = 4 KiB, pointer size = 4 bytes. Inode has 12 direct, 1 single-indirect, and 1 double-indirect pointer. Find max file size.',
      steps: [
        'Pointers per block k = 4096 / 4 = 1024.',
        'Total blocks = 12 + 1024 + 1024² = 12 + 1024 + 1,048,576 = 1,049,612 blocks.',
        'Multiply by 4 KiB ≈ 4.004 GiB.',
      ],
      answer: '1,049,612 blocks (≈ 4.004 GiB).',
    },
    {
      title: 'Example 2: Free-Space Bitmap Size',
      problem: 'A 16 GiB disk uses 4 KiB blocks. How many bytes does its free-space bitmap occupy?',
      steps: [
        'Total blocks = 2³⁴ / 2¹² = 2²² blocks.',
        'Bitmap bits = 2²² bits → bytes = 2²² / 8 = 2¹⁹ bytes = 512 KiB.',
      ],
      answer: '512 KiB.',
    },
    {
      title: 'Example 3: Linked Allocation Disk Reads',
      problem: 'Reading the 50th block of a file in pure linked allocation (without FAT cached) takes how many disk reads?',
      steps: [
        'Pointers are chained inside each data block, starting at block 1.',
        'Must read blocks 1, 2, …, 49 just to locate block 50, then read block 50.',
      ],
      answer: '50 sequential disk reads.',
    },
  ],
  preAssessment: [
    {
      id: 'fs-pre-1',
      question: 'Which file allocation method suffers from external fragmentation?',
      options: ['Linked', 'Indexed', 'Contiguous', 'Inode'],
      correctIndex: 2,
      explanation: 'Contiguous allocation requires consecutive free blocks, creating unusable gaps over time.',
    },
    {
      id: 'fs-pre-2',
      question: 'Where is a file’s human-readable name typically stored in a Unix file system?',
      options: ['Inside the inode', 'Inside the directory entry', 'Inside the data block', 'Inside the bootloader'],
      correctIndex: 1,
      explanation: 'Directory entries map filename strings to inode numbers, enabling multiple hard links.',
    },
    {
      id: 'fs-pre-3',
      question: 'How many bits represent each disk block in a free-space bitmap?',
      options: ['1 bit', '4 bits', '1 byte', '4 bytes'],
      correctIndex: 0,
      explanation: 'A single binary flag marks free vs allocated.',
    },
  ],
  postAssessment: [
    {
      id: 'fs-post-1',
      question: 'With 2 KiB blocks and 4-byte disk block pointers, how many pointers fit inside one single-indirect block?',
      options: ['256', '512', '1024', '2048'],
      correctIndex: 1,
      explanation: '2048 / 4 = 512 pointers per block.',
    },
    {
      id: 'fs-post-2',
      question: 'A 1 GiB disk uses 1 KiB blocks. How large is the free-space bitmap?',
      options: ['16 KiB', '64 KiB', '128 KiB', '1 MiB'],
      correctIndex: 2,
      explanation: 'Blocks = 2³⁰ / 2¹⁰ = 2²⁰. Bytes = 2²⁰ / 8 = 2¹⁷ B = 128 KiB.',
    },
    {
      id: 'fs-post-3',
      question: 'Deleting one of two hard links to a file in Unix causes the file’s data blocks to be:',
      options: [
        'Immediately erased',
        'Preserved because link count drops from 2 to 1',
        'Moved to lost+found',
        'Converted into a symbolic link',
      ],
      correctIndex: 1,
      explanation: 'Blocks are freed only when both link count and open file descriptors reach 0.',
    },
    {
      id: 'fs-post-4',
      question: 'Which directory structure cleanly supports file sharing WITHOUT allowing cycles?',
      options: ['Single-level', 'Two-level', 'Acyclic-graph directory', 'General graph'],
      correctIndex: 2,
      explanation: 'Acyclic graphs allow shared subdirectories/files via links without garbage-collection cycle issues.',
    },
  ],
};
