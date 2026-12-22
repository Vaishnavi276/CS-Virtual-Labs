export const lexicalAnalysisLesson = {
  subjectId: 'compiler-design',
  topicId: 'lexical-analysis',
  meta: {
    level: 'Foundational',
    estimatedTime: '40 min',
    prerequisites: ['Finite Automata', 'Regular Expressions and Regular Languages'],
  },
  introduction: {
    paragraphs: [
      'A compiler translates high-level source programs into semantically equivalent target code across two major halves: Analysis (front end: lexical, syntax, semantic analysis, IR generation) and Synthesis (back end: optimization and target code generation).',
      'Lexical Analysis is the very first phase—reading raw character streams, stripping whitespace and comments, inserting identifiers into the symbol table, and emitting a stream of tokens to the parser using regular expressions implemented as DFAs.',
    ],
    highlights: [
      { label: 'Core Trio', value: 'Token, Pattern, Lexeme' },
      { label: 'Conflict Rules', value: 'Maximal Munch + Rule Priority' },
      { label: 'Includes Lab', value: 'Interactive Lexical Analyzer' },
    ],
  },
  objectives: [
    'Trace the six phases of a compiler and distinguish analysis from synthesis.',
    'Differentiate tokens, patterns, and lexemes precisely.',
    'Apply maximal munch (longest match) and rule priority during tokenization.',
    'Describe symbol tables, input buffering with sentinels, and lexical error recovery.',
  ],
  theory: [
    {
      id: 'tokens-buffering',
      heading: '1. Compiler Phases, Tokens & Scanner Rules',
      table: {
        caption: 'Distinction between Token, Pattern, and Lexeme',
        headers: ['Concept', 'Definition', 'Example'],
        rows: [
          ['Token', 'Abstract category name (with optional attribute)', 'IDENTIFIER, NUMBER, KEYWORD'],
          ['Pattern', 'Regular expression describing valid strings', '[a-zA-Z_][a-zA-Z0-9_]*'],
          ['Lexeme', 'Actual character sequence matched in source', 'count, 42, while'],
        ],
      },
      bullets: [
        'Maximal Munch (Longest Match): always match the longest prefix conforming to any token pattern (e.g., ">=" yields GE, not ">" followed by "=").',
        'Rule Priority (Tie-Break): if two patterns match the same longest prefix, pick the rule listed first (keywords appear before identifiers so "if" is KEYWORD, not ID).',
        'Two-buffer scheme with EOF sentinels eliminates end-of-buffer boundary checks on every character read.',
        'Panic-mode lexical error recovery discards characters until a valid token start is reached; other fixes include deleting, inserting, replacing, or transposing one character.',
      ],
    },
  ],
  definitions: [
    { term: 'Symbol Table', definition: 'Compiler-wide data structure recording identifier attributes (type, scope, memory offset, line numbers) across all phases.' },
    { term: 'Maximal Munch', definition: 'Greedy scanning policy selecting the longest possible prefix of remaining input that matches a valid token pattern.' },
    { term: 'Sentinel Character', definition: 'Special EOF marker placed at the end of each input buffer half so scanners perform one check instead of two per character.' },
  ],
  keyConcepts: [
    'Lexical analysis recognizes Regular Languages via DFAs; nested constructs like balanced parentheses belong to Syntax Analysis (CFGs).',
    'White space, comments, and preprocessor directives are handled before or during scanning and normally produce no parser tokens.',
    'Counting tokens in a C snippet is a frequent GATE CS question—remember string literals count as a single token and comments as zero.',
  ],
  diagrams: [
    {
      id: 'compiler-phases-diagram',
      title: 'Phases of a Compiler (Analysis & Synthesis Pipeline)',
      caption:
        'Source flows sequentially from Lexical Analyzer through Code Generator while Symbol Table and Error Handler interact with every phase.',
      takeaway:
        'Front-end phases depend on the source language; back-end phases depend on the target machine architecture.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Counting Tokens in a C Statement',
      problem: 'Count the tokens in: int max = a + 10;',
      steps: [
        'Tokenize left to right: int (keyword), max (id), = (assign), a (id), + (plus), 10 (number), ; (semicolon).',
      ],
      answer: '7 tokens total.',
    },
    {
      title: 'Example 2: Maximal Munch vs Rule Priority',
      problem: 'Given keywords before identifiers, how does a lexer tokenize "iffy >= 20"?',
      steps: [
        'For "iffy": longest match is 4 chars ("iffy"), matching IDENTIFIER (NOT keyword "if" + "fy").',
        'For ">=": longest match is 2 chars (">="), matching GE operator (NOT ">" then "=").',
        'For "20": longest match is 2 chars, matching NUMBER.',
      ],
      answer: '3 tokens: ID("iffy"), GE(">="), NUM("20").',
    },
    {
      title: 'Example 3: Identifying Lexer vs Parser Errors',
      problem: 'Classify (a) "int 9abc = 1;" and (b) "if (a > b { }".',
      steps: [
        '(a) "9abc" cannot match either NUMBER or IDENTIFIER validly (or splits into NUM 9 + ID abc, triggering a syntax error depending on spec; invalid character "$" would be strictly lexical).',
        '(b) Every token is valid lexically, yet the missing ")" violates CFG syntax rules.',
      ],
      answer: '(b) is strictly a syntax error; illegal characters like "@" or unterminated literals are lexical errors.',
    },
  ],
  simulationId: 'lexical-analyzer',
  preAssessment: [
    {
      id: 'la1-pre-1',
      question: 'Which compiler phase groups characters into tokens?',
      options: ['Syntax analysis', 'Lexical analysis', 'Semantic analysis', 'Code generation'],
      correctIndex: 1,
      explanation: 'The lexical analyzer (scanner) converts raw characters into token streams.',
    },
    {
      id: 'la1-pre-2',
      question: 'Which data structure is shared across nearly all compiler phases to store identifier attributes?',
      options: ['Call stack', 'Symbol table', 'Parse tree', 'Activation record'],
      correctIndex: 1,
      explanation: 'The symbol table tracks identifier names, types, scopes, and storage offsets throughout compilation.',
    },
    {
      id: 'la1-pre-3',
      question: 'Which formal model powers lexical analyzers?',
      options: ['Turing Machines', 'Pushdown Automata', 'Finite Automata / Regular Expressions', 'LR(1) Parsers'],
      correctIndex: 2,
      explanation: 'Token patterns are regular languages recognized efficiently in linear time by DFAs.',
    },
  ],
  postAssessment: [
    {
      id: 'la1-post-1',
      question: 'How many tokens are in the C statement: printf("a = %d", x + 1);',
      options: ['6', '8', '9', '11'],
      correctIndex: 2,
      explanation: 'printf, (, "a = %d", ,, x, +, 1, ), ; → 9 tokens total (string literal is 1 token).',
    },
    {
      id: 'la1-post-2',
      question: 'When a scanner reads "else1", why is it tokenized as a single IDENTIFIER rather than keyword "else" followed by "1"?',
      options: ['Rule priority', 'Maximal munch (longest match)', 'Sentinel buffering', 'Error recovery'],
      correctIndex: 1,
      explanation: 'Longest match chooses the 5-character identifier over the 4-character keyword prefix.',
    },
    {
      id: 'la1-post-3',
      question: 'Which phase detects a missing semicolon at the end of a C statement?',
      options: ['Lexical analysis', 'Syntax analysis', 'Code optimization', 'Register allocation'],
      correctIndex: 1,
      explanation: 'All surrounding tokens are lexically valid; grammar structure checks missing delimiters.',
    },
    {
      id: 'la1-post-4',
      question: 'In a two-buffer scanning scheme, why are EOF sentinel characters placed at the end of each half-buffer?',
      options: [
        'To encrypt the source code',
        'To reduce two boundary tests per character to one',
        'To store comments',
        'To implement dynamic scoping',
      ],
      correctIndex: 1,
      explanation: 'One sentinel check handles both normal buffer end and actual end-of-file.',
    },
  ],
};
