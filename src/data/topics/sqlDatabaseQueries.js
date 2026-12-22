export const sqlDatabaseQueriesLesson = {
  subjectId: 'databases',
  topicId: 'sql-database-queries',
  meta: {
    level: 'Core',
    estimatedTime: '45 min',
    prerequisites: ['Relational Model and Relational Algebra'],
  },
  introduction: {
    paragraphs: [
      'Structured Query Language (SQL) is the standard declarative language for defining schemas, modifying data, controlling access, and expressing complex analytical queries across relational databases.',
    ],
    highlights: [
      { label: 'Sublanguages', value: 'DDL · DML · DCL · TCL' },
      { label: 'Eval Order', value: 'FROM → WHERE → GROUP → HAVING → SELECT' },
      { label: 'Includes Lab', value: 'In-Browser SQL Playground' },
    ],
  },
  objectives: [
    'Classify DDL, DML, DCL, and TCL SQL commands.',
    'Trace exact logical evaluation order of SELECT / WHERE / GROUP BY / HAVING / ORDER BY.',
    'Handle NULL three-valued logic and aggregate functions accurately (COUNT(*) vs COUNT(col)).',
    'Write joins, views, constraints, and nested/correlated subqueries.',
  ],
  theory: [
    {
      id: 'sql-categories',
      heading: '1. SQL Sublanguages & Execution Semantics',
      table: {
        caption: 'Classification of core SQL statements',
        headers: ['Category', 'Meaning', 'Examples'],
        rows: [
          ['DDL', 'Data Definition Language (schema)', 'CREATE, ALTER, DROP, TRUNCATE'],
          ['DML', 'Data Manipulation Language (rows)', 'SELECT, INSERT, UPDATE, DELETE'],
          ['DCL', 'Data Control Language (privileges)', 'GRANT, REVOKE'],
          ['TCL', 'Transaction Control Language', 'COMMIT, ROLLBACK, SAVEPOINT'],
        ],
      },
      bullets: [
        'Logical execution order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
        'WHERE filters individual rows BEFORE grouping (cannot use aggregates); HAVING filters groups AFTER aggregation.',
        'COUNT(*) counts ALL rows including NULLs; COUNT(col), SUM(col), AVG(col) ignore NULL values.',
        'NULL traps: NULL = NULL evaluates to UNKNOWN (use IS NULL / IS NOT NULL). NOT IN fails silently (returns 0 rows) if the subquery contains ANY NULL!',
      ],
    },
  ],
  definitions: [
    { term: 'Correlated Subquery', definition: 'An inner query that references a column from the outer query, re-evaluated per candidate outer row.' },
    { term: 'View', definition: 'Virtual table defined by a saved SELECT query; simplifies access and hides sensitive columns.' },
    { term: 'Three-Valued Logic', definition: 'SQL predicates evaluate to TRUE, FALSE, or UNKNOWN (whenever NULL participates in comparisons).' },
  ],
  keyConcepts: [
    'Every non-aggregated column in SELECT must appear in the GROUP BY clause.',
    'DELETE removes rows selectively (logged, rollbackable, keeps schema); DROP deletes table structure completely.',
    'A UNIQUE constraint typically allows NULLs (multiple NULLs in standard SQL), whereas PRIMARY KEY forbids NULLs.',
  ],
  diagrams: [
    {
      id: 'dbms-three-schema-diagram',
      title: 'Three-Schema DBMS Architecture',
      caption:
        'External views shield applications, Conceptual schema defines tables/constraints, and Internal schema manages indexes and disk storage.',
      takeaway:
        'Separating levels enables both logical and physical data independence.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Counting Rows with NULLs',
      problem: 'Table Scores has 5 rows with column marks = [80, NULL, 90, NULL, 70]. Compare COUNT(*), COUNT(marks), and AVG(marks).',
      steps: [
        'COUNT(*) counts all 5 rows → 5.',
        'COUNT(marks) ignores NULLs → 3.',
        'AVG(marks) divides sum by non-NULL count: (80 + 90 + 70) / 3 = 80.',
      ],
      answer: 'COUNT(*) = 5, COUNT(marks) = 3, AVG(marks) = 80.',
    },
    {
      title: 'Example 2: Second-Highest Salary Query',
      problem: 'Write SQL returning the second highest distinct salary from Emp(id, salary).',
      steps: [
        'Find the maximum salary strictly less than the global maximum:',
        'SELECT MAX(salary) FROM Emp WHERE salary < (SELECT MAX(salary) FROM Emp);',
      ],
      answer: 'Handles duplicate top salaries cleanly without vendor-specific LIMIT syntax.',
    },
    {
      title: 'Example 3: WHERE vs HAVING Filtering',
      problem: 'Find departments with average salary > 60000 considering only active employees.',
      steps: [
        'Filter active rows first: WHERE status = \'active\'.',
        'Group rows: GROUP BY dept.',
        'Filter group aggregates: HAVING AVG(salary) > 60000.',
      ],
      answer: 'SELECT dept FROM Emp WHERE status = \'active\' GROUP BY dept HAVING AVG(salary) > 60000;',
    },
  ],
  simulationId: 'sql-playground',
  preAssessment: [
    {
      id: 'sql-pre-1',
      question: 'Which SQL clause filters groups AFTER aggregation?',
      options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
      correctIndex: 2,
      explanation: 'HAVING filters grouped results based on aggregate conditions.',
    },
    {
      id: 'sql-pre-2',
      question: 'Which command belongs to DDL (Data Definition Language)?',
      options: ['INSERT', 'UPDATE', 'ALTER', 'GRANT'],
      correctIndex: 2,
      explanation: 'ALTER modifies schema definitions (DDL).',
    },
    {
      id: 'sql-pre-3',
      question: 'How do you correctly test whether column bonus is NULL in SQL?',
      options: ['bonus = NULL', 'bonus == NULL', 'bonus IS NULL', 'bonus != 0'],
      correctIndex: 2,
      explanation: 'Comparing anything to NULL with = yields UNKNOWN; always use IS NULL.',
    },
  ],
  postAssessment: [
    {
      id: 'sql-post-1',
      question: 'Table T has values [10, NULL, 20, NULL] in column x. What does SELECT AVG(x) FROM T return?',
      options: ['7.5', '10', '15', 'NULL'],
      correctIndex: 2,
      explanation: 'AVG ignores NULLs: (10 + 20) / 2 = 15.',
    },
    {
      id: 'sql-post-2',
      question: 'What does x NOT IN (1, 2, NULL) return for ANY non-null value x?',
      options: ['TRUE', 'FALSE or UNKNOWN (effectively 0 rows returned)', 'Syntax error', 'Returns all rows'],
      correctIndex: 1,
      explanation: 'x != NULL evaluates to UNKNOWN, making the entire AND chain non-TRUE so no rows pass WHERE.',
    },
    {
      id: 'sql-post-3',
      question: 'Which statement deletes all rows quickly without removing the table schema definition?',
      options: ['DROP TABLE', 'TRUNCATE TABLE', 'REVOKE TABLE', 'ALTER DROP'],
      correctIndex: 1,
      explanation: 'TRUNCATE empties the table while keeping its structure, columns, and constraints intact.',
    },
    {
      id: 'sql-post-4',
      question: 'Which command belongs to TCL (Transaction Control Language)?',
      options: ['REVOKE', 'ROLLBACK', 'CREATE VIEW', 'DELETE'],
      correctIndex: 1,
      explanation: 'COMMIT, ROLLBACK, and SAVEPOINT govern transaction boundaries.',
    },
  ],
};
