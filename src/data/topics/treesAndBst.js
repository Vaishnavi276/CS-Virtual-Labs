export const treesAndBstLesson = {
  subjectId: 'programming-and-data-structures',
  topicId: 'trees-and-bst',
  meta: {
    level: 'Core',
    estimatedTime: '50 min',
    prerequisites: ['Recursion', 'Linked Lists'],
  },
  introduction: {
    paragraphs: [
      'Trees organize hierarchical data with O(log n) balanced search, insert, and delete. Binary Search Trees (BSTs) enforce a strict ordering invariant that turns inorder traversal into sorted output, while self-balancing AVL trees guarantee logarithmic height.',
    ],
    highlights: [
      { label: 'Traversals', value: 'Inorder, Preorder, Postorder, BFS' },
      { label: 'BST Invariant', value: 'Left < Root < Right' },
      { label: 'Includes Lab', value: 'Interactive Tree Traversal Lab' },
    ],
  },
  objectives: [
    'Use binary tree bounds relating nodes, leaves, degree-2 nodes, and height.',
    'Perform inorder, preorder, postorder, and level-order traversals and reconstruct unique trees.',
    'Trace BST insertion, search, and all three deletion cases.',
    'Compute AVL balance factors and identify LL, RR, LR, and RL rotations.',
  ],
  theory: [
    {
      id: 'binary-tree-props',
      heading: '1. Binary Tree Properties & Reconstruction',
      bullets: [
        'In any non-empty binary tree: number of leaf nodes L = n₂ + 1 (where n₂ is nodes with 2 children).',
        'In a strict/full binary tree (0 or 2 children only): total nodes n = 2L − 1.',
        'Minimum height with n nodes is ⌊log₂ n⌋ (edges); maximum height is n − 1 (skewed tree).',
        'Uniquely reconstructing a binary tree requires Inorder PLUS either Preorder OR Postorder (Preorder + Postorder alone is NOT unique in general, except for strict binary trees).',
      ],
    },
    {
      id: 'bst-avl',
      heading: '2. Binary Search Trees & AVL Balancing',
      bullets: [
        'Inorder traversal of a BST ALWAYS produces keys in strictly sorted ascending order.',
        'BST deletion with 2 children: replace the node with its inorder successor (min of right subtree) or inorder predecessor (max of left subtree).',
        'AVL Balance Factor: BF = height(left) − height(right) ∈ {−1, 0, +1}.',
        'AVL rotations: LL (single right), RR (single left), LR (left then right), RL (right then left).',
        'Minimum nodes in an AVL tree of height h (edges): N(h) = N(h−1) + N(h−2) + 1, with N(0)=1, N(1)=2.',
      ],
    },
  ],
  definitions: [
    { term: 'Complete Binary Tree', definition: 'Every level except possibly the last is fully filled, and the last level is filled strictly from left to right.' },
    { term: 'Balance Factor (AVL)', definition: 'Difference between left subtree height and right subtree height; must stay in {−1, 0, +1} at every node.' },
    { term: 'Inorder Successor', definition: 'The smallest key in a node’s right subtree (or lowest ancestor whose left subtree contains the node).' },
    { term: 'Catalan Count of BSTs', definition: 'With n distinct keys, there are Cₙ = C(2n, n)/(n + 1) structurally distinct BSTs.' },
  ],
  keyConcepts: [
    'Preorder of a BST uniquely reconstructs the BST because sorting it automatically gives the Inorder sequence!',
    'Worst-case BST height is O(n) (sorted insertion); AVL keeps worst-case height ≤ 1.44 log₂(n + 2).',
    'Number of NULL pointers in an n-node binary tree is always n + 1.',
  ],
  diagrams: [
    {
      id: 'bst-example-diagram',
      title: 'Binary Search Tree Example',
      caption:
        'Root 50 separates smaller keys (left subtree) from larger keys (right subtree). Inorder traversal visits 20, 30, 40, 50, 60, 70, 80.',
      takeaway:
        'Every subtree independently satisfies the BST ordering property.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Reconstructing a Tree from Preorder & Inorder',
      problem: 'Given Preorder = [A, B, D, E, C] and Inorder = [D, B, E, A, C], find the Postorder traversal.',
      steps: [
        'Root is first element of Preorder: A.',
        'In Inorder, left of A is [D, B, E] (left subtree) and right of A is [C] (right subtree).',
        'Preorder next for left subtree is [B, D, E] → root B, left child D, right child E.',
        'Postorder (Left → Right → Root): [D, E, B, C, A].',
      ],
      answer: 'D, E, B, C, A',
    },
  ],
  simulationId: 'tree-traversal',
  preAssessment: [
    {
      id: 'tb-pre-1',
      question: 'Which traversal of a Binary Search Tree yields its keys in sorted ascending order?',
      options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
      correctIndex: 1,
      explanation: 'Inorder visits Left → Root → Right, which respects Left < Root < Right.',
    },
    {
      id: 'tb-pre-2',
      question: 'How many NULL child pointers exist in a linked binary tree of n nodes?',
      options: ['n − 1', 'n', 'n + 1', '2n'],
      correctIndex: 2,
      explanation: 'Total child pointers = 2n; used edges = n − 1; remaining NULL pointers = 2n − (n − 1) = n + 1.',
    },
    {
      id: 'tb-pre-3',
      question: 'What is the worst-case time complexity of searching an unbalanced BST with n nodes?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 2,
      explanation: 'Inserting sorted keys skews a BST into a linked list of height n − 1.',
    },
  ],
  postAssessment: [
    {
      id: 'tb-post-1',
      question: 'If a binary tree has 10 nodes of degree 2, how many leaf nodes (degree 0) does it have?',
      options: ['9', '10', '11', '21'],
      correctIndex: 2,
      explanation: 'In any binary tree, L = n₂ + 1 = 10 + 1 = 11.',
    },
    {
      id: 'tb-post-2',
      question: 'Which traversal pair is ALWAYS sufficient to uniquely reconstruct a general binary tree (distinct keys)?',
      options: [
        'Preorder and Postorder',
        'Inorder and Preorder',
        'Level-order and Preorder',
        'Two copies of Inorder',
      ],
      correctIndex: 1,
      explanation: 'Inorder splits left and right subtrees while Preorder (or Postorder) identifies each subtree root.',
    },
    {
      id: 'tb-post-3',
      question: 'What is the minimum number of nodes in an AVL tree of height 3 (counting edges, where single node has height 0)?',
      options: ['4', '6', '7', '12'],
      correctIndex: 2,
      explanation: 'N(0)=1, N(1)=2, N(2)=2+1+1=4, N(3)=4+2+1=7.',
    },
    {
      id: 'tb-post-4',
      question: 'Which AVL rotation fixes an insertion into the RIGHT child of the LEFT child of an unbalanced node?',
      options: ['Single Left (RR)', 'Single Right (LL)', 'Left-Right (LR)', 'Right-Left (RL)'],
      correctIndex: 2,
      explanation: 'An LR imbalance requires a left rotation on the left child followed by a right rotation on the unbalanced node.',
    },
  ],
};
