import {
  StudentProfile,
  RoadmapMonth,
  SkillNode,
  ProjectItem,
  ResearchPaper,
  DailyTask,
  PlacementSubject,
  DsaTopic,
  RevisionNote,
  CalendarEvent,
  Habit,
  DsaProblem,
  CareerTrack,
  ProfToolItem,
} from '../types/roadmap';

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: 'Vignesh',
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Artificial Intelligence and Machine Learning (AI/ML)',
  currentYear: '2nd Year (Semester 3)',
  currentDate: '2026-10-19',
  expectedGraduation: '2029-06-30',
  placementSeasonStart: '2028-07-01',
  currentCourse: "Angela Yu's 100 Days of Code: The Complete Python Pro Bootcamp",
  currentCourseTopic: 'Turtle Graphics & GUI Foundations (Days 18-19)',
  primaryLanguage: 'Python (First Priority)',
  secondaryLanguage: 'C++ (DSA & Placement Coding)',
  academicProtectionActive: true,
  examPeriods: [
    {
      id: 'midsem-oct-2026',
      name: 'College Mid-Semester Examinations (Sem 3)',
      startDate: '2026-10-28',
      endDate: '2026-11-03',
      isMidSem: true,
      academicProtectionEnabled: true,
      subjects: [
        'Data Structures & Algorithms in C',
        'Discrete Mathematics',
        'Computer Organization & Architecture',
        'Probability & Statistics for AI',
        'Principles of Artificial Intelligence'
      ]
    },
    {
      id: 'endsem-nov-2026',
      name: 'College End-Semester Examinations (Sem 3) — Tentative',
      startDate: '2026-11-24',
      endDate: '2026-11-24',
      isMidSem: false,
      academicProtectionEnabled: true,
      subjects: [
        'Data Structures & Algorithms in C',
        'Discrete Mathematics',
        'Computer Organization & Architecture',
        'Probability & Statistics for AI',
        'Principles of Artificial Intelligence',
        'DSA Lab & AI Lab Practicals'
      ]
    }
  ]
};

export const INITIAL_ROADMAP_MONTHS: RoadmapMonth[] = [
  {
    id: 'month-2026-10',
    phaseId: 0,
    monthYear: 'October 2026',
    targetDate: '2026-10-01',
    primarySkill: 'College Academic Protection & Python Continuity',
    skillCategory: 'academic',
    mainFocus: 'Mid-sem preparation and examinations towards late October',
    careerActivity: 'Continue Angela Yu Python/Turtle lightly when academic workload permits (max 30m/day)',
    outputGoal: 'No mandatory career project. Maintain academic GPA and sustain Python familiarity.',
    subtopics: [
      'DSA in C mid-sem syllabus revision (Arrays, Stacks, Queues)',
      'Discrete Math logic & graph theory proofs',
      'Python Turtle module practice (drawing shapes, event listeners)',
      'Light maintenance coding: 15-30 mins without burnout'
    ],
    status: 'in-progress',
    progress: 45,
    isExamProtected: true,
    whyLearn: 'College GPA is essential for placement eligibility criteria (typically 7.5+ CGPA required by recruiters).',
    prerequisites: ['High School Mathematics', 'Basic C syntax'],
    unlockedProjects: [],
    jobRoles: ['All Fresher Roles (GPA Eligibility)'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Mid-sem academic study schedule setup & Turtle graphics experiments',
        completed: true,
        tasks: ['Review lecture notes for DSA & Discrete Math', 'Complete Turtle coordinates exercise']
      },
      {
        week: 2,
        title: 'Turtle event listeners & College assignment submissions',
        completed: true,
        tasks: ['Turtle etch-a-sketch mini test', 'Submit College COA Assignment']
      },
      {
        week: 3,
        title: 'Mid-Sem Exam Prep Week (Active Academic Protection Mode)',
        completed: false,
        tasks: ['Mid-sem question papers practice', 'DSA C practical revision', 'Review Python Day 19 Turtle race']
      },
      {
        week: 4,
        title: 'College Mid-Semester Exam Execution',
        completed: false,
        tasks: ['Mid-sem examination papers', 'Light mental recharge & code review']
      }
    ]
  },
  {
    id: 'month-2026-11',
    phaseId: 0,
    monthYear: 'November 2026',
    targetDate: '2026-11-01',
    primarySkill: 'Semester Exam Protection',
    skillCategory: 'academic',
    mainFocus: 'Semester final exams preparation, lab internals, and theory exams',
    careerActivity: 'Python maintenance only if practical; zero pressure on career targets',
    outputGoal: 'Academic excellence; pause all major career deadlines safely',
    subtopics: [
      'Lab exam preparation & record submissions',
      'Previous 5-year college semester question papers solving',
      'Probability & Statistics for AI theory revision',
      'Python light syntax retention (lists, dicts, basic functions)'
    ],
    status: 'not-started',
    progress: 0,
    isExamProtected: true,
    whyLearn: 'Semester 3 marks form a vital part of the cumulative transcript viewed by campus placement cells.',
    prerequisites: ['Mid-sem completion'],
    unlockedProjects: [],
    jobRoles: ['Campus Placement Eligibility'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Semester Lab Internal exams & viva preparation',
        completed: false,
        tasks: ['DSA C lab coding dry-run', 'COA simulation experiments']
      },
      {
        week: 2,
        title: 'Core subject intensive revision cycle',
        completed: false,
        tasks: ['Discrete structures past papers', 'AI search heuristics review']
      },
      {
        week: 3,
        title: 'Pre-exam consolidation week',
        completed: false,
        tasks: ['Formula sheets review', 'Mock exam paper solving']
      },
      {
        week: 4,
        title: 'Semester Final Examinations Week',
        completed: false,
        tasks: ['Attend Semester Final Examinations', 'Wrap up Semester 3 successfully']
      }
    ]
  },
  {
    id: 'month-2026-12',
    phaseId: 1,
    monthYear: 'December 2026',
    targetDate: '2026-12-01',
    primarySkill: 'Python Completion (Angela Yu 100 Days from Turtle)',
    skillCategory: 'must-have',
    mainFocus: 'Resume Angela Yu bootcamp right from Turtle and complete core Python foundation',
    careerActivity: 'Daily 2 hours of focused Python: Files, Directories, Pandas basics, Tkinter GUI, Exception handling',
    outputGoal: 'Comprehensive Python mastery and completed skill checklist without skipping basics',
    subtopics: [
      'Resume Angela Yu Days 19-30: Turtle game project, Snake, Pong, Turtle Crossing',
      'File I/O, CSV parsing, and introduction to Pandas for tabular data',
      'Tkinter GUI, Canvas, kwargs, and event-driven architecture',
      'Exception handling (try/except/raise), JSON data storage, and List/Dict comprehensions'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Python is your primary general-purpose programming language. Complete proficiency is the prerequisite for all personal projects, backend, and future AI.',
    prerequisites: ['Basic programming syntax'],
    unlockedProjects: ['Python Personal Utility Project (Unlocks in Jan 2027)'],
    jobRoles: ['Python Developer', 'Software Engineer Fresher', 'Backend Developer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Turtle game architecture (Snake & Pong mechanics)',
        completed: false,
        tasks: ['Snake game food & collision detection', 'Pong paddle physics & score tracking']
      },
      {
        week: 2,
        title: 'File systems, directories & CSV handling with Pandas',
        completed: false,
        tasks: ['File read/write modes', 'Pandas DataFrame filtering exercises']
      },
      {
        week: 3,
        title: 'Tkinter GUI, event-driven loops & Password Manager',
        completed: false,
        tasks: ['Tkinter grid layouts', 'Password generator & JSON data persistence']
      },
      {
        week: 4,
        title: 'Comprehensive Python checklist validation & project ideation',
        completed: false,
        tasks: ['Error handling & Unit testing with pytest intro', 'Define January Python project scope']
      }
    ]
  },
  {
    id: 'month-2027-01',
    phaseId: 1,
    monthYear: 'January 2027',
    targetDate: '2027-01-01',
    primarySkill: 'Python Personal Project Build',
    skillCategory: 'must-have',
    mainFocus: 'Convert Python knowledge into an independent, well-architected software utility',
    careerActivity: 'Design, code, document, and publish your first personal portfolio project on GitHub',
    outputGoal: 'First personal software project with modular architecture, tests, clean README, and demo',
    subtopics: [
      'Project architecture design (CLI/GUI with modular separation)',
      'Data persistence (JSON/SQLite) and configuration handling',
      'Documentation: Professional GitHub README with badges and architecture diagram',
      'Packaging: Virtual environment setup, requirements.txt, and setup scripts'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Recruiters reject tutorial copiers. Building an independent project proves problem-solving, self-direction, and real programming competence.',
    prerequisites: ['Python Completion (Dec 2026)'],
    unlockedProjects: ['Personal Python Desktop/CLI Utility'],
    jobRoles: ['Python Developer', 'Junior SDE'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Project architecture, repo setup & core logic design',
        completed: false,
        tasks: ['Initialize Git repository with .gitignore', 'Implement core domain logic classes']
      },
      {
        week: 2,
        title: 'Interface implementation & file/data operations',
        completed: false,
        tasks: ['Build interactive CLI or Tkinter GUI', 'Integrate JSON/SQLite storage']
      },
      {
        week: 3,
        title: 'Testing, edge-case hardening & error logging',
        completed: false,
        tasks: ['Write unit tests for core modules', 'Add structured logging']
      },
      {
        week: 4,
        title: 'Documentation, README showcase & GitHub release',
        completed: false,
        tasks: ['Write architecture documentation', 'Record 60s demo GIF', 'Create GitHub v1.0 release']
      }
    ]
  },
  {
    id: 'month-2027-02',
    phaseId: 1,
    monthYear: 'February 2027',
    targetDate: '2027-02-01',
    primarySkill: 'C++ Fundamentals and STL',
    skillCategory: 'must-have',
    mainFocus: 'Consolidate C++ as secondary language specifically for STL, memory awareness, and placement coding',
    careerActivity: 'C++ syntax, references, pointers, vectors, maps, sets, iterators, and custom comparators',
    outputGoal: 'Complete C++ STL fluency and readiness to tackle algorithmic problem solving',
    subtopics: [
      'C++ syntax vs Python, fast I/O, type system, pointers and references',
      'STL Containers: vector, deque, list, stack, queue, priority_queue',
      'Associative Containers: set, multiset, map, unordered_map (hash table mechanics)',
      'STL Algorithms: sort, binary_search, lower_bound, upper_bound, lambda comparators'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'C++ is the industry standard language for online coding tests (OA) and technical placement rounds due to execution speed and rich STL.',
    prerequisites: ['Basic C knowledge from college'],
    unlockedProjects: [],
    jobRoles: ['SDE Fresher', 'Placement Coding Candidate'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Pointers, references, memory layout & fast I/O',
        completed: false,
        tasks: ['Memory addresses and pointer arithmetic', 'Pass by value vs reference']
      },
      {
        week: 2,
        title: 'Sequential STL: vector, pair, stack, queue & priority_queue',
        completed: false,
        tasks: ['Vector capacity & resizing mechanics', 'Min-heap vs Max-heap STL syntax']
      },
      {
        week: 3,
        title: 'Associative STL: set, unordered_set, map, unordered_map',
        completed: false,
        tasks: ['Time complexity of red-black tree vs hash table', 'Frequency counter exercises']
      },
      {
        week: 4,
        title: 'STL Algorithms, iterators, binary_search & custom comparators',
        completed: false,
        tasks: ['Solve 25 warmup STL problems on Codeforces/LeetCode', 'Write custom struct comparators']
      }
    ]
  },
  {
    id: 'month-2027-03',
    phaseId: 2,
    monthYear: 'March 2027',
    targetDate: '2027-03-01',
    primarySkill: 'DSA I — Complexity, Arrays, Strings & Search/Sort',
    skillCategory: 'must-have',
    mainFocus: 'Core algorithmic problem solving fundamentals',
    careerActivity: 'Time/space complexity analysis, array manipulations, two pointers, binary search variants',
    outputGoal: '40+ solved problems across foundational topics with clean code and complexity rationale',
    subtopics: [
      'Asymptotic notation (Big-O, Big-Omega, Big-Theta, recurrence relations)',
      'Array operations: Kadanes algorithm, Dutch National Flag, matrix traversals',
      'String algorithms: anagrams, palindrome verification, string compression',
      'Searching & Sorting: Binary search on sorted arrays, search in rotated sorted array, merge sort'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Arrays and Binary Search constitute over 40% of first-round online coding assessments for tech companies.',
    prerequisites: ['C++ Fundamentals and STL'],
    unlockedProjects: [],
    jobRoles: ['Software Development Engineer (SDE)'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Time & Space complexity rigorous analysis',
        completed: false,
        tasks: ['Analyze nested loops and recursive space stacks', 'Solve 10 warmups']
      },
      {
        week: 2,
        title: 'Array patterns (Kadanes, prefix sums, 2-pointer basics)',
        completed: false,
        tasks: ['Maximum Subarray Sum', 'Two Sum variants', 'Sort Colors']
      },
      {
        week: 3,
        title: 'String manipulation & character frequencies',
        completed: false,
        tasks: ['Valid Anagram', 'Longest Common Prefix', 'Group Anagrams']
      },
      {
        week: 4,
        title: 'Binary Search patterns (Rotated, lower/upper bound, answer spaces)',
        completed: false,
        tasks: ['Search in Rotated Sorted Array', 'Square root via binary search', 'Koko Eating Bananas']
      }
    ]
  },
  {
    id: 'month-2027-04',
    phaseId: 2,
    monthYear: 'April 2027',
    targetDate: '2027-04-01',
    primarySkill: 'DSA II — Lists, Stacks, Queues, Sliding Window & Hashing',
    skillCategory: 'must-have',
    mainFocus: 'Linear data structures and medium-level interview patterns',
    careerActivity: 'Implement linked list operations, monotonic stack, sliding window algorithms',
    outputGoal: '45+ solved problems; mastery of monotonic stack and variable sliding window patterns',
    subtopics: [
      'Singly & Doubly Linked Lists: Reversal, cycle detection (Floyd cycle), merge two sorted lists',
      'Stack & Monotonic Stack: Next Greater Element, Valid Parentheses, Daily Temperatures',
      'Queue & Deque: Sliding Window Maximum, Circular Queue',
      'Sliding Window & Two Pointers: Longest Substring Without Repeating Characters, Minimum Window Substring'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Sliding window and monotonic stacks are tested heavily in screening tests by Tier-1 and Tier-2 product companies.',
    prerequisites: ['DSA I'],
    unlockedProjects: [],
    jobRoles: ['SDE Intern', 'Product Company Candidate'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Linked List mastery: Pointer manipulation without memory leaks',
        completed: false,
        tasks: ['Reverse Linked List', 'Detect & Remove Cycle', 'LRU Cache mechanics']
      },
      {
        week: 2,
        title: 'Stack fundamentals & Monotonic Stack pattern',
        completed: false,
        tasks: ['Valid Parentheses', 'Next Greater Element I & II', 'Daily Temperatures']
      },
      {
        week: 3,
        title: 'Sliding Window: Fixed & dynamic window strategies',
        completed: false,
        tasks: ['Max Sum Subarray of size K', 'Longest Substring Without Repeating Characters']
      },
      {
        week: 4,
        title: 'Prefix Sum + Hashing combinations',
        completed: false,
        tasks: ['Subarray Sum Equals K', 'Contiguous Array', 'Revision checkpoint']
      }
    ]
  },
  {
    id: 'month-2027-05',
    phaseId: 2,
    monthYear: 'May 2027',
    targetDate: '2027-05-01',
    primarySkill: 'DSA III — Trees, Heaps, Graphs & Intro DP',
    skillCategory: 'must-have',
    mainFocus: 'Hierarchical structures, graph traversals, and recursion tree exploration',
    careerActivity: 'Binary trees, BST properties, BFS, DFS, Dijkstra, backtracking, 1D dynamic programming',
    outputGoal: 'Solid algorithmic core; 50+ medium problems solved across trees, graphs, and introductory DP',
    subtopics: [
      'Binary Trees & BST: Traversals (Inorder/Pre/Post/Level-order), Diameter, LCA, Validate BST',
      'Heaps & Priority Queues: Top K Frequent Elements, Merge K Sorted Lists',
      'Graphs: Representation (Adj list), BFS, DFS, Connected Components, Topological Sort (Kahns)',
      'Recursion, Backtracking & 1D DP: Subsets, Permutations, Climbing Stairs, House Robber'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Trees and Graphs are mandatory for clearing technical interview rounds at Microsoft, Amazon, Google, and Indian top unicorns.',
    prerequisites: ['DSA II'],
    unlockedProjects: [],
    jobRoles: ['SDE 1', 'Software Engineer Intern'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Binary Trees & Traversals (Recursive + Iterative)',
        completed: false,
        tasks: ['Maximum Depth', 'Lowest Common Ancestor in Binary Tree', 'Diameter of Tree']
      },
      {
        week: 2,
        title: 'Binary Search Trees & Heaps',
        completed: false,
        tasks: ['Validate BST', 'Kth Smallest Element in BST', 'Top K Frequent Elements']
      },
      {
        week: 3,
        title: 'Graphs: BFS, DFS, Cycle Detection & Topological Sort',
        completed: false,
        tasks: ['Number of Islands', 'Course Schedule (Topological sort)', 'Shortest Path in Unweighted Graph']
      },
      {
        week: 4,
        title: 'Backtracking & Intro to Dynamic Programming (1D memoization/tabulation)',
        completed: false,
        tasks: ['Subsets II', 'Combination Sum', 'Coin Change (1D DP)']
      }
    ]
  },
  {
    id: 'month-2027-06',
    phaseId: 2,
    monthYear: 'June 2027',
    targetDate: '2027-06-01',
    primarySkill: 'Object-Oriented Programming (OOP) in C++ & Python',
    skillCategory: 'must-have',
    mainFocus: 'Core OOP pillars, design patterns, and interview low-level design fundamentals',
    careerActivity: 'Encapsulation, Inheritance, Polymorphism, Abstraction, SOLID principles, and practical class modeling',
    outputGoal: 'Functional OOP application, UML class diagrams, and answers to top 50 OOP interview questions',
    subtopics: [
      'The 4 Pillars: Encapsulation, Abstraction, Inheritance (Diamond problem & Virtual base), Polymorphism (Runtime vs Compile-time)',
      'Constructors, Destructors, Copy vs Move semantics, static keywords, and access specifiers',
      'SOLID principles with practical code examples in C++ and Python',
      'Introductory Low-Level Design (LLD): Parking Lot or Library Management System design'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'OOP is asked in virtually 100% of technical interviews for freshers to evaluate code maintainability and engineering design.',
    prerequisites: ['Python & C++ foundations'],
    unlockedProjects: ['OOP Architecture Blueprint'],
    jobRoles: ['Software Development Engineer', 'Systems Engineer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Encapsulation & Abstraction with deep memory analysis',
        completed: false,
        tasks: ['Classes, getters/setters, const methods', 'Abstract classes & pure virtual functions']
      },
      {
        week: 2,
        title: 'Inheritance & Polymorphism mechanics',
        completed: false,
        tasks: ['Vtable and vptr internals in C++', 'Method overriding vs overloading in Python & C++']
      },
      {
        week: 3,
        title: 'SOLID Principles applied to practical mini-systems',
        completed: false,
        tasks: ['Refactor a messy monolithic class to follow Single Responsibility & Dependency Inversion']
      },
      {
        week: 4,
        title: 'Low-Level Design (LLD) interview practice case',
        completed: false,
        tasks: ['Design an Object-Oriented Parking Lot or Hotel Booking System with UML class diagram']
      }
    ]
  },
  {
    id: 'month-2027-07',
    phaseId: 3,
    monthYear: 'July 2027',
    targetDate: '2027-07-01',
    primarySkill: 'SQL Querying (Foundational to Advanced)',
    skillCategory: 'must-have',
    mainFocus: 'Relational data manipulation, aggregations, joins, subqueries, and window functions',
    careerActivity: 'Daily SQL query solving on LeetCode/HackerRank; create an interactive SQL Query Notebook',
    outputGoal: 'Complete fluency in complex multi-table joins, GROUP BY, HAVING, and window functions',
    subtopics: [
      'DDL and DML: CREATE, ALTER, INSERT, UPDATE, DELETE, constraints (PK, FK, UNIQUE, CHECK)',
      'Filtering & Aggregations: WHERE vs HAVING, GROUP BY, aggregate functions (COUNT, SUM, AVG)',
      'Joins: INNER, LEFT, RIGHT, FULL OUTER, CROSS JOIN, and SELF JOIN',
      'Advanced SQL: Subqueries (correlated vs non-correlated), CTEs (WITH clause), Window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD)'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'SQL is a universal skill required across Backend, Full-Stack, Data Engineering, and Campus Placement technical rounds.',
    prerequisites: ['Basic logical reasoning'],
    unlockedProjects: [],
    jobRoles: ['Backend Engineer', 'Data Analyst', 'Full Stack Developer', 'SDE'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'DDL, DML, constraints, and basic filtering',
        completed: false,
        tasks: ['Create relational schema with foreign key cascades', 'Filtering with LIKE, IN, BETWEEN']
      },
      {
        week: 2,
        title: 'Multi-table Joins & Self-joins',
        completed: false,
        tasks: ['Solve 20 join queries on Employee-Department tables', 'Self-join manager hierarchy queries']
      },
      {
        week: 3,
        title: 'Subqueries & Common Table Expressions (CTEs)',
        completed: false,
        tasks: ['Correlated subqueries for Nth highest salary', 'Recursive CTEs overview']
      },
      {
        week: 4,
        title: 'Window functions & LeetCode SQL 50 completion',
        completed: false,
        tasks: ['Master RANK, DENSE_RANK, and PARTITION BY', 'Complete LeetCode Top 50 SQL Study Plan']
      }
    ]
  },
  {
    id: 'month-2027-08',
    phaseId: 3,
    monthYear: 'August 2027',
    targetDate: '2027-08-01',
    primarySkill: 'Database Management Systems (DBMS) Core',
    skillCategory: 'must-have',
    mainFocus: 'Theoretical DBMS, schema design, normalization, ACID properties, transactions, and indexing',
    careerActivity: 'Design normalized database schemas; study concurrency control and interview theory questions',
    outputGoal: 'A comprehensive DBMS interview revision guide and normalized database schema documentation',
    subtopics: [
      'Relational Model & Relational Algebra, ER diagrams to relational mapping',
      'Functional Dependencies and Normalization: 1NF, 2NF, 3NF, BCNF with decomposition algorithms',
      'Transactions & ACID properties: Serializability, conflict vs view serializability',
      'Concurrency Control: 2-Phase Locking (2PL), deadlocks, timestamp ordering',
      'Indexing: B-Tree and B+ Tree structures, clustered vs non-clustered indexes, hashing'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'DBMS is one of the four non-negotiable CS core subjects tested in technical interviews and college semester exams.',
    prerequisites: ['SQL Querying (July 2027)'],
    unlockedProjects: [],
    jobRoles: ['Backend Engineer', 'Database Administrator', 'SDE'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'ER Modeling, Keys (Candidate, Super, Primary, Foreign) & Relational Algebra',
        completed: false,
        tasks: ['Draw ER diagram for an E-commerce system', 'Relational algebra selection & projection']
      },
      {
        week: 2,
        title: 'Functional Dependencies & Normalization (1NF, 2NF, 3NF, BCNF)',
        completed: false,
        tasks: ['Find candidate keys from functional dependencies', 'Decompose tables into 3NF and BCNF']
      },
      {
        week: 3,
        title: 'Transactions, ACID Properties & Concurrency Control',
        completed: false,
        tasks: ['Test conflict serializability using precedence graph', 'Strict 2PL and deadlock prevention']
      },
      {
        week: 4,
        title: 'Indexing internals (B+ Trees) & Query Optimization',
        completed: false,
        tasks: ['Trace search and insert in a B+ Tree', 'Explain EXPLAIN ANALYZE query plans']
      }
    ]
  },
  {
    id: 'month-2027-09',
    phaseId: 3,
    monthYear: 'September 2027',
    targetDate: '2027-09-01',
    primarySkill: 'Git and GitHub Developer Workflow',
    skillCategory: 'useful',
    mainFocus: 'Professional version control, branching strategies, collaborative workflows, and portfolio presentation',
    careerActivity: 'Configure SSH, use command line Git for branching/rebasing, write professional READMEs and GitHub Actions CI',
    outputGoal: 'Impeccable GitHub profile, verified commits, and a standardized project template repository',
    subtopics: [
      'Git internals: Working tree, staging area, local repository, remote repository, and HEAD',
      'Branching workflows: Feature branches, git merge vs git rebase, resolving merge conflicts cleanly',
      'Remote collaboration: Forks, pull requests, code reviews, issue templates',
      'Professional repo hygiene: .gitignore, README formatting with architecture diagrams and badges'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Version control is required on day 1 of any engineering job. Recruiters inspect GitHub commits to verify authenticity.',
    prerequisites: ['Basic CLI comfort'],
    unlockedProjects: ['All subsequent project repositories'],
    jobRoles: ['Software Engineer', 'Open Source Contributor'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Git architecture, staging, commits, and diff inspection',
        completed: false,
        tasks: ['Master git add, commit, diff, status, log --graph']
      },
      {
        week: 2,
        title: 'Branching, fast-forward vs 3-way merge, conflict resolution',
        completed: false,
        tasks: ['Simulate and resolve complex merge conflicts via CLI']
      },
      {
        week: 3,
        title: 'Rebase, squash, stash, reset vs revert',
        completed: false,
        tasks: ['Interactive rebase git rebase -i to clean commit history']
      },
      {
        week: 4,
        title: 'GitHub profile optimization, README templates, and release tags',
        completed: false,
        tasks: ['Build a standardized README template for future projects']
      }
    ]
  },
  {
    id: 'month-2027-10',
    phaseId: 3,
    monthYear: 'October 2027',
    targetDate: '2027-10-01',
    primarySkill: 'Linux & Command Line Fundamentals',
    skillCategory: 'useful',
    mainFocus: 'Linux filesystem, permissions, process management, bash scripting, and developer environment',
    careerActivity: 'Use WSL2 / Ubuntu terminal; write practical bash scripts for build and backup automation',
    outputGoal: 'Hands-on command line reference and functional automation bash scripts',
    subtopics: [
      'Linux Filesystem Hierarchy (/, /etc, /var, /usr, /home) and navigation (find, grep, xargs)',
      'Permissions & Ownership: chmod, chown, octal notation, umask',
      'Process Management: ps, top, htop, kill, nohup, systemd services basics',
      'Shell Scripting: variables, loops, conditionals, pipes, streams (stdout, stderr, stdin), and cron jobs'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'All production servers and cloud instances run Linux. Command line fluency is indispensable for deployment and backend engineering.',
    prerequisites: ['Basic computer literacy'],
    unlockedProjects: [],
    jobRoles: ['Backend Engineer', 'DevOps Engineer', 'SRE'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Filesystem navigation, searching with grep, find & sed',
        completed: false,
        tasks: ['Search text patterns across nested directory trees']
      },
      {
        week: 2,
        title: 'File permissions, users, groups, and SSH key management',
        completed: false,
        tasks: ['Generate and configure ED25519 SSH keys']
      },
      {
        week: 3,
        title: 'Pipes, redirection, environment variables & processes',
        completed: false,
        tasks: ['Manage background jobs with systemctl and nohup']
      },
      {
        week: 4,
        title: 'Bash scripting for project automation',
        completed: false,
        tasks: ['Write a shell script to automate test running and DB backup']
      }
    ]
  },
  {
    id: 'month-2027-11',
    phaseId: 4,
    monthYear: 'November 2027',
    targetDate: '2027-11-01',
    primarySkill: 'HTTP, Networking Basics & RESTful API Design',
    skillCategory: 'amber' as any, // useful
    mainFocus: 'Client-server architecture, HTTP protocol, REST conventions, JSON, and API testing',
    careerActivity: 'Inspect HTTP network packets; design RESTful resource endpoints; test with Postman/Curl',
    outputGoal: 'Documented REST API specification adhering to industry best practices',
    subtopics: [
      'Client-Server model: Request-Response cycle, headers, status codes (2xx, 3xx, 4xx, 5xx)',
      'HTTP Methods: GET, POST, PUT, PATCH, DELETE, and their idempotency characteristics',
      'RESTful Principles: Resource naming, statelessness, URL design, filtering, pagination',
      'API Testing & Tooling: Postman, cURL, HTTPie, and OpenAPI/Swagger specifications'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Understanding HTTP and REST is the bedrock of modern backend development and system design.',
    prerequisites: ['Python basics'],
    unlockedProjects: [],
    jobRoles: ['Backend Engineer', 'API Developer', 'Full Stack Developer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'HTTP Protocol deep-dive (Headers, Cookies, Session, Status codes)',
        completed: false,
        tasks: ['Inspect HTTP headers in browser DevTools and cURL']
      },
      {
        week: 2,
        title: 'REST Architecture design rules & URL conventions',
        completed: false,
        tasks: ['Design clean REST endpoints for an E-commerce inventory system']
      },
      {
        week: 3,
        title: 'JSON serialization, schema validation principles, and CORS',
        completed: false,
        tasks: ['Understand CORS headers (Access-Control-Allow-Origin) and preflight requests']
      },
      {
        week: 4,
        title: 'Postman collection creation & API automated test scripts',
        completed: false,
        tasks: ['Write test assertions in Postman for status code and payload format']
      }
    ]
  },
  {
    id: 'month-2027-12',
    phaseId: 4,
    monthYear: 'December 2027',
    targetDate: '2027-12-01',
    primarySkill: 'FastAPI Backend Framework',
    skillCategory: 'useful',
    mainFocus: 'Modern high-performance asynchronous Python backend with FastAPI and Pydantic',
    careerActivity: 'Build modular API endpoints, request validation, dependency injection, and JWT authentication',
    outputGoal: 'Production-ready RESTful service with auto-generated Swagger UI and unit tests',
    subtopics: [
      'FastAPI architecture, async/await event loop in Python, Uvicorn ASGI server',
      'Pydantic v2 schemas: Data parsing, validation, serializers, and custom validators',
      'FastAPI Dependency Injection system: Database session injection, security dependencies',
      'Authentication & Authorization: Password hashing with bcrypt, JWT token generation and verification'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'FastAPI is the premier Python backend framework in modern tech companies and AI startups due to speed, typing, and automatic OpenAPI generation.',
    prerequisites: ['Python Completion', 'HTTP & REST (Nov 2027)'],
    unlockedProjects: ['Backend Project: Core Services'],
    jobRoles: ['Backend Engineer', 'Python Backend Developer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'FastAPI setup, routing, path/query parameters, and response models',
        completed: false,
        tasks: ['Build CRUD endpoints with Pydantic request models']
      },
      {
        week: 2,
        title: 'Error handling, custom exception handlers, and middleware',
        completed: false,
        tasks: ['Implement global error handling and request timing middleware']
      },
      {
        week: 3,
        title: 'Dependency injection & JWT token authentication',
        completed: false,
        tasks: ['Build user registration, login, and protected route dependencies']
      },
      {
        week: 4,
        title: 'Testing FastAPI endpoints with Pytest & TestClient',
        completed: false,
        tasks: ['Write integration tests covering all HTTP status codes']
      }
    ]
  },
  {
    id: 'month-2028-01',
    phaseId: 4,
    monthYear: 'January 2028',
    targetDate: '2028-01-01',
    primarySkill: 'PostgreSQL & ORM Integration (SQLAlchemy/Alembic)',
    skillCategory: 'useful',
    mainFocus: 'Production relational database design, indexing, transactions, and migration workflows with FastAPI',
    careerActivity: 'Connect FastAPI to PostgreSQL via SQLAlchemy async session; manage schema migrations with Alembic',
    outputGoal: 'Fully integrated, persistent backend application with relational integrity and automated migrations',
    subtopics: [
      'PostgreSQL installation, psql CLI, data types (UUID, JSONB, Timestamps), and constraints',
      'SQLAlchemy 2.0 ORM: Mapped columns, relationships (one-to-many, many-to-many), cascade deletes',
      'Alembic database migrations: autogenerate migrations, upgrade, downgrade, and version trees',
      'Connection pooling, async database queries, and indexing for fast query execution'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'PostgreSQL is the #1 database choice for modern web backends. Pairing it with FastAPI forms a production-grade tech stack.',
    prerequisites: ['FastAPI (Dec 2027)', 'SQL & DBMS (Jul-Aug 2027)'],
    unlockedProjects: ['Database-Backed Backend Application'],
    jobRoles: ['Backend Engineer', 'Full-Stack Developer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'PostgreSQL schema design & SQLAlchemy 2.0 model declarations',
        completed: false,
        tasks: ['Map complex relationships (User -> Organizations -> Tasks)']
      },
      {
        week: 2,
        title: 'Alembic migration pipeline & database seeding scripts',
        completed: false,
        tasks: ['Setup automated Alembic migrations on model changes']
      },
      {
        week: 3,
        title: 'Async query optimization, joins & pagination in SQLAlchemy',
        completed: false,
        tasks: ['Implement cursor-based and offset-limit pagination']
      },
      {
        week: 4,
        title: 'Transaction rollbacks, ACID verification & integrity testing',
        completed: false,
        tasks: ['Test concurrent write safety and foreign key constraint validations']
      }
    ]
  },
  {
    id: 'month-2028-02',
    phaseId: 4,
    monthYear: 'February 2028',
    targetDate: '2028-02-01',
    primarySkill: 'Docker & Containerization',
    skillCategory: 'useful',
    mainFocus: 'Containerizing backend services, database instances, and multi-service orchestration with Docker Compose',
    careerActivity: 'Write multi-stage Dockerfiles; orchestrate FastAPI and PostgreSQL with Docker Compose',
    outputGoal: 'Containerized application running seamlessly with a single `docker compose up` command',
    subtopics: [
      'Container fundamentals vs Virtual Machines, Docker daemon, images, and containers',
      'Writing efficient Dockerfiles: base images, layer caching, multi-stage builds, non-root users',
      'Docker Compose: services, networks, volumes for data persistence, environment variables',
      'Debugging containers: docker logs, docker exec, container health checks'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Docker guarantees that your project works on interviewers machines without the "works on my machine" excuse.',
    prerequisites: ['Linux fundamentals', 'FastAPI + PostgreSQL'],
    unlockedProjects: ['Production Ready Backend Project'],
    jobRoles: ['Backend Developer', 'DevOps / Cloud Engineer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Docker architecture, CLI commands & running basic containers',
        completed: false,
        tasks: ['Run postgres and redis containers locally via Docker CLI']
      },
      {
        week: 2,
        title: 'Multi-stage Dockerfile for FastAPI (optimizing image size)',
        completed: false,
        tasks: ['Create slim Python image (<150MB) with non-root security']
      },
      {
        week: 3,
        title: 'Docker Compose orchestration (App + Postgres DB + Volume storage)',
        completed: false,
        tasks: ['Configure healthcheck dependencies so app waits for DB readiness']
      },
      {
        week: 4,
        title: 'Production environment separation & container testing',
        completed: false,
        tasks: ['Test isolated integration tests inside docker compose']
      }
    ]
  },
  {
    id: 'month-2028-03',
    phaseId: 4,
    monthYear: 'March 2028',
    targetDate: '2028-03-01',
    primarySkill: 'Cloud Hosting & CI/CD Deployment',
    skillCategory: 'useful',
    mainFocus: 'Deploying containerized backend to cloud platforms, SSL certificates, environment security, and CI/CD',
    careerActivity: 'Deploy backend to a cloud VPS (Render/Railway/AWS/DigitalOcean); configure GitHub Actions for tests',
    outputGoal: 'Publicly live API URL with custom domain/subdomain, HTTPS, Swagger UI, and automated CI/CD pipeline',
    subtopics: [
      'Cloud concepts: Compute instances, managed databases, object storage (S3/Cloudflare R2)',
      'Deploying containers on modern platforms (Render, Railway, or VPS with Caddy reverse proxy)',
      'GitHub Actions CI/CD: Automated linting, test execution on pull requests, auto-deploy',
      'Observability: Structured logging, error alerts (Sentry), uptime monitoring'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'A live project link on your resume creates 5x more interview call-backs than a dead GitHub link.',
    prerequisites: ['Docker & Containerization (Feb 2028)'],
    unlockedProjects: ['Live Cloud Portfolio Application'],
    jobRoles: ['Full Stack Developer', 'Cloud Engineer', 'Backend SDE'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Platform deployment (Render / Railway / VPS configuration)',
        completed: false,
        tasks: ['Deploy containerized FastAPI with managed PostgreSQL database']
      },
      {
        week: 2,
        title: 'HTTPS, domain setup, CORS configuration, and secret management',
        completed: false,
        tasks: ['Configure production environment variables securely without leaks']
      },
      {
        week: 3,
        title: 'GitHub Actions workflow for continuous testing & automated deploy',
        completed: false,
        tasks: ['Setup CI workflow running pytest on every branch push']
      },
      {
        week: 4,
        title: 'Documentation polish: Live API documentation & video demonstration',
        completed: false,
        tasks: ['Record clean walkthrough and link live API in GitHub README']
      }
    ]
  },
  {
    id: 'month-2028-04',
    phaseId: 5,
    monthYear: 'April 2028',
    targetDate: '2028-04-01',
    primarySkill: 'Quantitative & Logical Aptitude for Placements',
    skillCategory: 'must-have',
    mainFocus: 'Timed aptitude tests, logical reasoning, mental math shortcuts, and placement assessment strategies',
    careerActivity: 'Solve 20 aptitude questions daily under timed conditions; practice company online assessment formats',
    outputGoal: 'Passing score (>85%) on mock aptitude tests for top recruiters (TCS Digital, Cognizant, Infosys, Product Co OA)',
    subtopics: [
      'Quantitative Aptitude: Percentages, Profit/Loss, Time & Work, Speed/Distance, Permutation/Combination, Probability',
      'Logical Reasoning: Syllogisms, Blood relations, Seating arrangement, Coding-decoding, Series completion',
      'Verbal Ability: Reading comprehension, sentence correction, spotting errors',
      'Timed assessment tactics: Question filtering, time allocation per section, negative marking strategies'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: '60% of applicants are eliminated in the first round aptitude test before anyone ever views their resume or code.',
    prerequisites: ['Basic high school mathematics'],
    unlockedProjects: [],
    jobRoles: ['Campus Placement Screening Clearing'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Percentages, Ratios, Profit & Loss, Simple/Compound Interest shortcuts',
        completed: false,
        tasks: ['Solve 50 speed math problems']
      },
      {
        week: 2,
        title: 'Time & Work, Pipes & Cisterns, Speed Time & Distance',
        completed: false,
        tasks: ['Master relative speed and efficiency formulas']
      },
      {
        week: 3,
        title: 'Permutations, Combinations, Probability & Statistics questions',
        completed: false,
        tasks: ['Practice deck of cards and dice probability scenarios']
      },
      {
        week: 4,
        title: 'Logical deduction, seating arrangements & full mock assessments',
        completed: false,
        tasks: ['Complete 3 full-length timed placement mock tests']
      }
    ]
  },
  {
    id: 'month-2028-05',
    phaseId: 5,
    monthYear: 'May 2028',
    targetDate: '2028-05-01',
    primarySkill: 'Operating Systems (OS) Core for Interviews',
    skillCategory: 'must-have',
    mainFocus: 'Processes, threads, CPU scheduling, synchronization primitives, deadlocks, and virtual memory',
    careerActivity: 'Study OS interview question banks, simulate synchronization problems (Producer-Consumer, Dining Philosophers)',
    outputGoal: 'Comprehensive Operating Systems interview revision sheets and flawless recall of top 40 OS questions',
    subtopics: [
      'Processes vs Threads: Process states, PCB, Context switching, Multi-threading models',
      'CPU Scheduling: FCFS, SJF, Round Robin, Priority scheduling, Preemptive vs Non-preemptive',
      'Process Synchronization: Race conditions, Critical section, Mutex, Semaphores, Classic IPC problems',
      'Deadlocks: Necessary conditions (Coffmans), Deadlock prevention, avoidance (Bankers algorithm), detection',
      'Memory Management: Paging, Segmentation, TLB, Virtual memory, Page replacement (FIFO, LRU, Optimal)'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'OS is heavily questioned in almost every technical interview round for software engineering roles.',
    prerequisites: ['Linux fundamentals (Oct 2027)'],
    unlockedProjects: [],
    jobRoles: ['Software Development Engineer', 'Systems Programmer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Processes, Threads, Context Switching & Dual-mode CPU operations',
        completed: false,
        tasks: ['Explain kernel vs user mode and system call transitions']
      },
      {
        week: 2,
        title: 'CPU Scheduling Algorithms calculation & Gantt chart problems',
        completed: false,
        tasks: ['Calculate average waiting time for Round Robin and SJF']
      },
      {
        week: 3,
        title: 'Synchronization: Mutex, Semaphores, and IPC classical problems',
        completed: false,
        tasks: ['Write pseudo-code for Producer-Consumer with counting semaphores']
      },
      {
        week: 4,
        title: 'Deadlocks (Bankers Algorithm) and Virtual Memory Paging & LRU',
        completed: false,
        tasks: ['Solve Bankers algorithm safety test numericals and LRU page faults']
      }
    ]
  },
  {
    id: 'month-2028-06',
    phaseId: 5,
    monthYear: 'June 2028',
    targetDate: '2028-06-01',
    primarySkill: 'Computer Networks (CN) Core for Interviews',
    skillCategory: 'must-have',
    mainFocus: 'OSI model, TCP/IP stack, IP addressing, subnetting, TCP 3-way handshake, DNS, and HTTP/HTTPS',
    careerActivity: 'Trace network requests with Wireshark; practice subnetting calculations; master CN interview questions',
    outputGoal: 'Complete Computer Networks interview preparation sheet with detailed answers to top 40 CN questions',
    subtopics: [
      'Network Architecture: OSI 7-Layer model vs TCP/IP 4-Layer model responsibilities',
      'Application Layer: DNS resolution step-by-step, HTTP vs HTTPS (TLS/SSL handshake), FTP, SMTP',
      'Transport Layer: TCP vs UDP, TCP 3-way handshake, connection termination (FIN-ACK), flow control & congestion control',
      'Network Layer: IPv4 vs IPv6, CIDR subnetting, ARP, ICMP, Routing algorithms (Dijkstra link-state, Bellman-Ford)',
      'Security basics: Symmetric vs Asymmetric encryption, digital signatures, firewalls'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'Core CS interviewers probe deep into what happens when you type a URL into a browser and press Enter.',
    prerequisites: ['HTTP & REST (Nov 2027)'],
    unlockedProjects: [],
    jobRoles: ['SDE', 'Backend Engineer', 'Infrastructure Engineer'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'OSI vs TCP/IP model layer-by-layer protocols and encapsulation',
        completed: false,
        tasks: ['Diagram packet encapsulation from Application to Physical layer']
      },
      {
        week: 2,
        title: 'DNS resolution flow & "What happens when you type google.com"',
        completed: false,
        tasks: ['Memorize and articulate the complete 12-step browser navigation flow']
      },
      {
        week: 3,
        title: 'TCP internals: 3-Way Handshake, Sliding Window, Congestion control',
        completed: false,
        tasks: ['Draw state transition diagram for TCP connection establishment & teardown']
      },
      {
        week: 4,
        title: 'IPv4 Subnetting calculations, NAT, ARP, and Network Security (TLS)',
        completed: false,
        tasks: ['Solve 10 CIDR subnet mask calculation numericals']
      }
    ]
  },
  {
    id: 'month-2028-07',
    phaseId: 5,
    monthYear: 'July 2028',
    targetDate: '2028-07-01',
    primarySkill: 'Placement Intensive DSA & Interview Mock Sprints',
    skillCategory: 'must-have',
    mainFocus: 'High-frequency coding interview patterns, timed problem solving, mock interviews, and resume lock',
    careerActivity: 'Timed LeetCode contests, mock peer interviews, Blind 75 / Striver SDE Sheet revision',
    outputGoal: 'Placement-ready: 250+ solved DSA problems, polished ATS-friendly resume, and confident interview articulation',
    subtopics: [
      'Top Coding Patterns: Two pointers, Sliding window, Fast & Slow pointers, Merge intervals, Top K, Monotonic stack',
      'Advanced DSA Refinement: Graph shortest paths, Dynamic Programming memoization revision, Trie prefix trees',
      'Timed Online Assessment (OA) simulation: 2 problems in 60 minutes with strict edge case checking',
      'Behavioral & HR Prep: STAR technique for project stories, strengths, weaknesses, situational questions'
    ],
    status: 'not-started',
    progress: 0,
    whyLearn: 'July 2028 marks the kickoff of 3rd-year placement recruitment season. Flawless execution here secures your job offer.',
    prerequisites: ['DSA I, II, III', 'C++ STL', 'Projects completed'],
    unlockedProjects: ['Placement Ready Profile'],
    jobRoles: ['Software Development Engineer Fresher (Product & Services Tier 1/2)'],
    weeklyMilestones: [
      {
        week: 1,
        title: 'Blind 75 / Top 100 Liked high-frequency problems rapid revision',
        completed: false,
        tasks: ['Solve 20 high-frequency medium interview problems']
      },
      {
        week: 2,
        title: 'Online Assessment (OA) timed mocks & tricky edge cases',
        completed: false,
        tasks: ['Simulate 3 OA tests under strict 60-minute time limits']
      },
      {
        week: 3,
        title: 'Core CS rapid-fire mock interviews (OS, DBMS, CN, OOP)',
        completed: false,
        tasks: ['Conduct mock technical interview with peer or mentor']
      },
      {
        week: 4,
        title: 'Resume final lock, STAR project pitch rehearsals & recruiter applications',
        completed: false,
        tasks: ['Run resume through ATS checker', 'Rehearse 2-minute project pitch']
      }
    ]
  }
];

export const INITIAL_SKILL_NODES: SkillNode[] = [
  {
    id: 'skill-python',
    name: 'Python (Primary Language)',
    category: 'must-have',
    status: 'in-progress',
    progress: 35,
    phaseId: 0,
    month: 'Dec 2026',
    description: 'Angela Yu 100 Days of Code: Turtle, OOP, GUI, Files, Data Processing, Pytest',
    whyLearn: 'Primary general purpose programming language; foundational for projects, backend APIs, and eventual AI/ML.',
    prerequisites: [],
    unlocks: ['skill-python-project', 'skill-fastapi', 'skill-aiml'],
    targetProjects: ['proj-1-python-utility'],
    jobRoles: ['Python Developer', 'Software Engineer', 'Backend SDE'],
    subtopics: [
      { id: 'py-1', title: 'Python Syntax, Conditionals & Loops (Completed)', completed: true },
      { id: 'py-2', title: 'Functions, Scopes & Dictionaries (Completed)', completed: true },
      { id: 'py-3', title: 'Turtle Graphics & GUI coordinate system', completed: false },
      { id: 'py-4', title: 'Event Listeners & Higher-order functions', completed: false },
      { id: 'py-5', title: 'File I/O, Directories & CSV reading with Pandas', completed: false },
      { id: 'py-6', title: 'Tkinter GUI layouts & Canvas operations', completed: false },
      { id: 'py-7', title: 'Exception handling (try/except) & JSON persistence', completed: false }
    ],
    resources: [
      { title: 'Angela Yu 100 Days of Code (Udemy)', url: 'https://www.udemy.com', type: 'course' },
      { title: 'Python Official Docs - Turtle Module', url: 'https://docs.python.org/3/library/turtle.html', type: 'doc' },
      { title: 'Pytest Documentation', url: 'https://docs.pytest.org', type: 'doc' }
    ]
  },
  {
    id: 'skill-python-project',
    name: 'Python Personal Project',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 1,
    month: 'Jan 2027',
    description: 'Independent software utility built with modular architecture, clean documentation, and tests.',
    whyLearn: 'Proves independent coding capability beyond tutorial following to recruiters.',
    prerequisites: ['skill-python'],
    unlocks: ['skill-cpp'],
    targetProjects: ['proj-1-python-utility'],
    jobRoles: ['Software Engineer Fresher'],
    subtopics: [
      { id: 'pyp-1', title: 'System architecture design & scope definition', completed: false },
      { id: 'pyp-2', title: 'Core business logic & modular class hierarchy', completed: false },
      { id: 'pyp-3', title: 'Interface (CLI / Tkinter) and persistence', completed: false },
      { id: 'pyp-4', title: 'Unit testing with pytest', completed: false },
      { id: 'pyp-5', title: 'Documentation, README & GitHub publication', completed: false }
    ],
    resources: [
      { title: 'How to write a killer GitHub README', url: 'https://github.com', type: 'doc' }
    ]
  },
  {
    id: 'skill-cpp',
    name: 'C++ & Standard Template Library (STL)',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 1,
    month: 'Feb 2027',
    description: 'C++ fast I/O, memory awareness, pointers, references, and complete STL mastery.',
    whyLearn: 'Secondary programming language; the standard weapon for online coding assessments and DSA tests.',
    prerequisites: ['skill-python-project'],
    unlocks: ['skill-dsa-1', 'skill-oop'],
    targetProjects: [],
    jobRoles: ['Placement Coding Candidate', 'C++ Developer'],
    subtopics: [
      { id: 'cpp-1', title: 'C++ Syntax, Fast I/O, references and memory pointers', completed: false },
      { id: 'cpp-2', title: 'Vectors, Pairs, Deques, Stacks, Queues', completed: false },
      { id: 'cpp-3', title: 'Priority Queue (Heaps) and custom comparators', completed: false },
      { id: 'cpp-4', title: 'Sets, Maps, Unordered Set/Map complexity trade-offs', completed: false },
      { id: 'cpp-5', title: 'STL Algorithms (sort, binary_search, lower_bound)', completed: false }
    ],
    resources: [
      { title: 'Learn C++ - Modern C++ Tutorial', url: 'https://www.learncpp.com', type: 'doc' },
      { title: 'C++ STL by Striver / takeUforward', url: 'https://takeuforward.org', type: 'course' }
    ]
  },
  {
    id: 'skill-dsa-1',
    name: 'DSA I — Arrays, Strings & Search/Sort',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 2,
    month: 'Mar 2027',
    description: 'Time/space complexity, arrays, Kadanes algorithm, strings, two pointers, binary search.',
    whyLearn: 'Core foundational data structures asked in 40%+ of initial technical screening rounds.',
    prerequisites: ['skill-cpp'],
    unlocks: ['skill-dsa-2'],
    targetProjects: [],
    jobRoles: ['SDE Intern', 'Software Engineer'],
    subtopics: [
      { id: 'dsa1-1', title: 'Asymptotic notation (Big O analysis)', completed: false },
      { id: 'dsa1-2', title: 'Array operations, Kadanes algorithm, Dutch National Flag', completed: false },
      { id: 'dsa1-3', title: 'String manipulation & anagrams', completed: false },
      { id: 'dsa1-4', title: 'Binary search patterns and rotated array searches', completed: false }
    ],
    resources: [
      { title: 'LeetCode Problem Set', url: 'https://leetcode.com', type: 'practice' },
      { title: 'Strivers A2Z DSA Course', url: 'https://takeuforward.org', type: 'course' }
    ]
  },
  {
    id: 'skill-dsa-2',
    name: 'DSA II — Lists, Stacks, Queues & Sliding Window',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 2,
    month: 'Apr 2027',
    description: 'Linked lists, Floyd cycle, Monotonic stacks, sliding window patterns, prefix sums.',
    whyLearn: 'Essential medium-level patterns tested by product tier companies.',
    prerequisites: ['skill-dsa-1'],
    unlocks: ['skill-dsa-3'],
    targetProjects: [],
    jobRoles: ['SDE Intern', 'Product Company Candidate'],
    subtopics: [
      { id: 'dsa2-1', title: 'Linked list manipulation & cycle detection', completed: false },
      { id: 'dsa2-2', title: 'Monotonic stack (Next Greater Element)', completed: false },
      { id: 'dsa2-3', title: 'Sliding window (Fixed & Dynamic sizes)', completed: false },
      { id: 'dsa2-4', title: 'Prefix sum + hash map patterns', completed: false }
    ],
    resources: [
      { title: 'NeetCode 150 Roadmap', url: 'https://neetcode.io', type: 'course' }
    ]
  },
  {
    id: 'skill-dsa-3',
    name: 'DSA III — Trees, Heaps, Graphs & Intro DP',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 2,
    month: 'May 2027',
    description: 'Binary trees, BST, BFS/DFS, topological sort, backtracking, and 1D dynamic programming.',
    whyLearn: 'The differentiator that gets you into Tier-1 product tech companies and high CTC brackets.',
    prerequisites: ['skill-dsa-2'],
    unlocks: ['skill-placement-dsa'],
    targetProjects: [],
    jobRoles: ['SDE 1', 'Software Development Engineer'],
    subtopics: [
      { id: 'dsa3-1', title: 'Binary tree traversals & Lowest Common Ancestor', completed: false },
      { id: 'dsa3-2', title: 'BST validation and search operations', completed: false },
      { id: 'dsa3-3', title: 'Graph BFS, DFS, and Topological Sort', completed: false },
      { id: 'dsa3-4', title: 'Backtracking & 1D Dynamic Programming', completed: false }
    ],
    resources: [
      { title: 'Graph Series by Striver', url: 'https://takeuforward.org', type: 'course' }
    ]
  },
  {
    id: 'skill-oop',
    name: 'Object-Oriented Programming & SOLID',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 2,
    month: 'Jun 2027',
    description: 'Classes, encapsulation, inheritance, polymorphism, abstraction, and SOLID design principles.',
    whyLearn: 'Asked in almost 100% of technical interviews to assess code structure, cleanliness, and maintainability.',
    prerequisites: ['skill-cpp', 'skill-python'],
    unlocks: ['skill-fastapi'],
    targetProjects: [],
    jobRoles: ['Software Engineer', 'Low-Level Design Candidate'],
    subtopics: [
      { id: 'oop-1', title: 'The 4 OOP Pillars in depth', completed: false },
      { id: 'oop-2', title: 'Virtual functions, vtable & runtime polymorphism', completed: false },
      { id: 'oop-3', title: 'SOLID principles with practical refactoring', completed: false },
      { id: 'oop-4', title: 'Introductory Low Level Design (Parking Lot / Library)', completed: false }
    ],
    resources: [
      { title: 'Refactoring Guru - Design Patterns & SOLID', url: 'https://refactoring.guru', type: 'doc' }
    ]
  },
  {
    id: 'skill-sql',
    name: 'SQL (Structured Query Language)',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 3,
    month: 'Jul 2027',
    description: 'DDL, DML, multi-table joins, aggregations, subqueries, CTEs, and window functions.',
    whyLearn: 'Universally required skill across backend, data, and placement interviews.',
    prerequisites: [],
    unlocks: ['skill-dbms', 'skill-postgres'],
    targetProjects: [],
    jobRoles: ['Backend Engineer', 'Data Engineer', 'SDE'],
    subtopics: [
      { id: 'sql-1', title: 'DDL, DML, constraints (PK, FK, UNIQUE)', completed: false },
      { id: 'sql-2', title: 'Joins: INNER, LEFT, RIGHT, FULL, SELF', completed: false },
      { id: 'sql-3', title: 'Subqueries and CTEs (WITH clause)', completed: false },
      { id: 'sql-4', title: 'Window functions (RANK, DENSE_RANK, ROW_NUMBER)', completed: false }
    ],
    resources: [
      { title: 'LeetCode SQL 50 Study Plan', url: 'https://leetcode.com', type: 'practice' }
    ]
  },
  {
    id: 'skill-dbms',
    name: 'Database Management Systems (DBMS)',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 3,
    month: 'Aug 2027',
    description: 'Relational model, ER design, normalization (1NF-BCNF), ACID properties, transactions, B+ trees.',
    whyLearn: 'Fundamental CS core subject tested in all campus recruitment technical rounds.',
    prerequisites: ['skill-sql'],
    unlocks: ['skill-postgres'],
    targetProjects: [],
    jobRoles: ['SDE', 'Backend Engineer'],
    subtopics: [
      { id: 'dbms-1', title: 'ER Modeling and Schema Design', completed: false },
      { id: 'dbms-2', title: 'Functional Dependencies & Normalization (1NF-BCNF)', completed: false },
      { id: 'dbms-3', title: 'Transactions, ACID Properties & Serializability', completed: false },
      { id: 'dbms-4', title: 'Concurrency Control (2PL) & B+ Tree Indexing', completed: false }
    ],
    resources: [
      { title: 'Gate Smashers DBMS Playlist', url: 'https://youtube.com', type: 'course' }
    ]
  },
  {
    id: 'skill-git',
    name: 'Git & GitHub Developer Workflow',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 3,
    month: 'Sep 2027',
    description: 'Version control, branching, clean commits, PR workflows, merge conflict resolution, repo README.',
    whyLearn: 'Essential professional workflow for collaborating on software teams.',
    prerequisites: [],
    unlocks: ['skill-linux'],
    targetProjects: [],
    jobRoles: ['Software Engineer'],
    subtopics: [
      { id: 'git-1', title: 'Git Staging, commits, and diff inspection', completed: false },
      { id: 'git-2', title: 'Branching, merging & resolving conflicts', completed: false },
      { id: 'git-3', title: 'Interactive rebase & commit history cleaning', completed: false },
      { id: 'git-4', title: 'GitHub PR workflows and README design', completed: false }
    ],
    resources: [
      { title: 'Pro Git Book (Free)', url: 'https://git-scm.com/book', type: 'doc' }
    ]
  },
  {
    id: 'skill-linux',
    name: 'Linux & Command Line Fundamentals',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 3,
    month: 'Oct 2027',
    description: 'Filesystem hierarchy, permissions, processes, environment variables, bash scripting, SSH.',
    whyLearn: 'Servers run on Linux; CLI proficiency makes server management and deployment intuitive.',
    prerequisites: ['skill-git'],
    unlocks: ['skill-docker'],
    targetProjects: [],
    jobRoles: ['Backend Engineer', 'DevOps / SRE'],
    subtopics: [
      { id: 'lin-1', title: 'Filesystem navigation and searching (grep, find)', completed: false },
      { id: 'lin-2', title: 'Permissions (chmod, chown) and SSH keys', completed: false },
      { id: 'lin-3', title: 'Process management (ps, kill, systemd, top)', completed: false },
      { id: 'lin-4', title: 'Shell scripting and cron jobs', completed: false }
    ],
    resources: [
      { title: 'Linux Journey Tutorial', url: 'https://linuxjourney.com', type: 'doc' }
    ]
  },
  {
    id: 'skill-http',
    name: 'HTTP, REST & Web Architecture',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 4,
    month: 'Nov 2027',
    description: 'HTTP protocol, headers, status codes, RESTful API design rules, JSON, and Postman testing.',
    whyLearn: 'The architectural foundation for every web and API service.',
    prerequisites: [],
    unlocks: ['skill-fastapi', 'skill-cn'],
    targetProjects: [],
    jobRoles: ['API Engineer', 'Backend Developer'],
    subtopics: [
      { id: 'http-1', title: 'HTTP Request-Response cycle, headers & status codes', completed: false },
      { id: 'http-2', title: 'RESTful API principles and resource naming', completed: false },
      { id: 'http-3', title: 'JSON parsing, serialization, and CORS security', completed: false },
      { id: 'http-4', title: 'API automated testing with Postman collections', completed: false }
    ],
    resources: [
      { title: 'MDN Web Docs - HTTP', url: 'https://developer.mozilla.org', type: 'doc' }
    ]
  },
  {
    id: 'skill-fastapi',
    name: 'FastAPI Backend Framework',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 4,
    month: 'Dec 2027',
    description: 'High-speed async Python backend framework with Pydantic validation, dependency injection, and JWT auth.',
    whyLearn: 'Modern Python backend framework with immense industry adoption in web APIs and AI microservices.',
    prerequisites: ['skill-python', 'skill-http'],
    unlocks: ['skill-postgres', 'proj-2-backend-db'],
    targetProjects: ['proj-2-backend-db'],
    jobRoles: ['Python Backend Engineer', 'Full Stack Developer'],
    subtopics: [
      { id: 'fa-1', title: 'FastAPI routing, path/query params & response models', completed: false },
      { id: 'fa-2', title: 'Pydantic v2 schemas and validation', completed: false },
      { id: 'fa-3', title: 'Dependency injection & JWT authentication', completed: false },
      { id: 'fa-4', title: 'Automated testing with Pytest and TestClient', completed: false }
    ],
    resources: [
      { title: 'FastAPI Official Documentation', url: 'https://fastapi.tiangolo.com', type: 'doc' }
    ]
  },
  {
    id: 'skill-postgres',
    name: 'PostgreSQL & ORM Integration',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 4,
    month: 'Jan 2028',
    description: 'Production relational database, UUID keys, JSONB, SQLAlchemy 2.0 ORM, and Alembic migrations.',
    whyLearn: 'Standard production database for serious backend applications.',
    prerequisites: ['skill-fastapi', 'skill-sql', 'skill-dbms'],
    unlocks: ['skill-docker', 'proj-2-backend-db'],
    targetProjects: ['proj-2-backend-db'],
    jobRoles: ['Backend Engineer', 'Database Specialist'],
    subtopics: [
      { id: 'pg-1', title: 'PostgreSQL schema setup & relational modeling', completed: false },
      { id: 'pg-2', title: 'SQLAlchemy 2.0 async ORM declarations', completed: false },
      { id: 'pg-3', title: 'Alembic schema migrations', completed: false },
      { id: 'pg-4', title: 'Async query optimization and indexing', completed: false }
    ],
    resources: [
      { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com', type: 'doc' }
    ]
  },
  {
    id: 'skill-docker',
    name: 'Docker & Containerization',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 4,
    month: 'Feb 2028',
    description: 'Dockerfiles, multi-stage builds, Docker Compose orchestration for backend + database.',
    whyLearn: 'Ensures reproducible builds and smooth deployment across dev, staging, and production.',
    prerequisites: ['skill-linux', 'skill-postgres'],
    unlocks: ['skill-cloud', 'proj-3-production-cloud'],
    targetProjects: ['proj-2-backend-db', 'proj-3-production-cloud'],
    jobRoles: ['Backend Engineer', 'DevOps Specialist'],
    subtopics: [
      { id: 'doc-1', title: 'Container fundamentals vs virtual machines', completed: false },
      { id: 'doc-2', title: 'Writing optimized multi-stage Dockerfiles', completed: false },
      { id: 'doc-3', title: 'Docker Compose orchestration (FastAPI + Postgres)', completed: false },
      { id: 'doc-4', title: 'Container volumes, networks, and health checks', completed: false }
    ],
    resources: [
      { title: 'Docker Docs Getting Started', url: 'https://docs.docker.com', type: 'doc' }
    ]
  },
  {
    id: 'skill-cloud',
    name: 'Cloud Hosting & CI/CD Deployment',
    category: 'useful',
    status: 'not-started',
    progress: 0,
    phaseId: 4,
    month: 'Mar 2028',
    description: 'Deploying containers, SSL, secrets management, reverse proxy, GitHub Actions CI/CD.',
    whyLearn: 'Having live URLs with working APIs on your resume elevates your profile above 90% of candidates.',
    prerequisites: ['skill-docker'],
    unlocks: ['proj-3-production-cloud'],
    targetProjects: ['proj-3-production-cloud'],
    jobRoles: ['Full Stack SDE', 'Cloud Engineer'],
    subtopics: [
      { id: 'cld-1', title: 'Cloud platforms setup (Render / Railway / VPS)', completed: false },
      { id: 'cld-2', title: 'SSL, reverse proxy (Caddy/Nginx) & secrets', completed: false },
      { id: 'cld-3', title: 'GitHub Actions continuous integration workflow', completed: false },
      { id: 'cld-4', title: 'Application monitoring, logs & uptime checks', completed: false }
    ],
    resources: [
      { title: 'GitHub Actions Documentation', url: 'https://docs.github.com/actions', type: 'doc' }
    ]
  },
  {
    id: 'skill-aptitude',
    name: 'Quantitative & Logical Aptitude',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 5,
    month: 'Apr 2028',
    description: 'Speed math, percentages, permutations, logical reasoning, syllabus for placement screening tests.',
    whyLearn: 'Non-negotiable filter: you must pass the aptitude round to be considered for technical rounds.',
    prerequisites: [],
    unlocks: ['skill-placement-dsa'],
    targetProjects: [],
    jobRoles: ['Campus Placement Candidate'],
    subtopics: [
      { id: 'apt-1', title: 'Quantitative Aptitude (Time & Work, Speed, Profit/Loss)', completed: false },
      { id: 'apt-2', title: 'Permutations, Combinations & Probability', completed: false },
      { id: 'apt-3', title: 'Logical Reasoning (Deductions, Arrangements)', completed: false },
      { id: 'apt-4', title: 'Timed Mock Assessment Strategy', completed: false }
    ],
    resources: [
      { title: 'IndiaBIX Aptitude Practice', url: 'https://www.indiabix.com', type: 'practice' }
    ]
  },
  {
    id: 'skill-os',
    name: 'Operating Systems Core',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 5,
    month: 'May 2028',
    description: 'Processes, threads, CPU scheduling, synchronization, deadlocks, paging, virtual memory.',
    whyLearn: 'Foundational CS subject asked in almost every technical interview round.',
    prerequisites: ['skill-linux'],
    unlocks: ['skill-placement-dsa'],
    targetProjects: [],
    jobRoles: ['Software Engineer', 'Systems SDE'],
    subtopics: [
      { id: 'os-1', title: 'Process vs Thread, Context Switch, States', completed: false },
      { id: 'os-2', title: 'CPU Scheduling Algorithms calculation', completed: false },
      { id: 'os-3', title: 'Synchronization: Mutex, Semaphores, Classic IPC', completed: false },
      { id: 'os-4', title: 'Deadlocks (Bankers) & Virtual Memory Paging', completed: false }
    ],
    resources: [
      { title: 'Nptel Operating Systems Course', url: 'https://nptel.ac.in', type: 'course' }
    ]
  },
  {
    id: 'skill-cn',
    name: 'Computer Networks Core',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 5,
    month: 'Jun 2028',
    description: 'OSI 7 layers, TCP/IP, IP subnetting, TCP 3-way handshake, DNS, HTTP/HTTPS security.',
    whyLearn: 'Core CS interview question topic: explains the entire mechanics of internet communications.',
    prerequisites: ['skill-http'],
    unlocks: ['skill-placement-dsa'],
    targetProjects: [],
    jobRoles: ['Software Engineer', 'Backend SDE'],
    subtopics: [
      { id: 'cn-1', title: 'OSI 7-Layer model & encapsulation', completed: false },
      { id: 'cn-2', title: 'DNS resolution flow step-by-step', completed: false },
      { id: 'cn-3', title: 'TCP 3-way handshake & congestion control', completed: false },
      { id: 'cn-4', title: 'IPv4 CIDR subnetting & network security', completed: false }
    ],
    resources: [
      { title: 'Computer Networking: A Top-Down Approach', url: 'https://kurose-ross.com', type: 'doc' }
    ]
  },
  {
    id: 'skill-placement-dsa',
    name: 'Placement DSA & Mock Sprints',
    category: 'must-have',
    status: 'not-started',
    progress: 0,
    phaseId: 5,
    month: 'Jul 2028',
    description: 'High-frequency coding interview patterns, timed mock assessments, STAR project pitches.',
    whyLearn: 'Final polish and execution to convert recruitment rounds into job offers.',
    prerequisites: ['skill-dsa-3', 'skill-os', 'skill-cn', 'skill-dbms', 'skill-oop'],
    unlocks: [],
    targetProjects: [],
    jobRoles: ['Fresher Software Engineer', 'SDE Tier-1 / Tier-2'],
    subtopics: [
      { id: 'pdsa-1', title: 'High-frequency LeetCode Medium/Hard patterns revision', completed: false },
      { id: 'pdsa-2', title: 'Timed Online Assessment (OA) simulations', completed: false },
      { id: 'pdsa-3', title: 'Core CS rapid-fire mock interviews', completed: false },
      { id: 'pdsa-4', title: 'Resume ATS check & STAR behavioral pitch', completed: false }
    ],
    resources: [
      { title: 'Strivers SDE Sheet', url: 'https://takeuforward.org', type: 'course' },
      { title: 'Blind 75 Curated List', url: 'https://leetcode.com', type: 'practice' }
    ]
  },
  {
    id: 'skill-aiml',
    name: 'Optional AI/ML Specialization Track',
    category: 'optional',
    status: 'not-started',
    progress: 0,
    phaseId: 6,
    month: 'Post-Core',
    description: 'Data analysis (Numpy/Pandas), Scikit-Learn, Deep Learning, PyTorch, Transformers, LLMs.',
    whyLearn: 'Allows deep specialization in student AI/ML degree without putting general SDE placement at risk.',
    prerequisites: ['skill-python', 'skill-fastapi', 'skill-placement-dsa'],
    unlocks: [],
    targetProjects: ['proj-4-optional-aiml'],
    jobRoles: ['Machine Learning Engineer', 'AI Systems Developer', 'Data Scientist'],
    subtopics: [
      { id: 'ai-1', title: 'NumPy, Pandas & Matplotlib for data processing', completed: false },
      { id: 'ai-2', title: 'Classical ML: Linear/Logistic regression, Trees, Random Forests, XGBoost', completed: false },
      { id: 'ai-3', title: 'Deep Learning with PyTorch: Tensors, Autograd, CNNs, Transformers', completed: false },
      { id: 'ai-4', title: 'LLM Engineering: Prompt chaining, RAG systems, Vector databases, API deployment', completed: false }
    ],
    resources: [
      { title: 'Fast.ai Practical Deep Learning', url: 'https://fast.ai', type: 'course' },
      { title: 'DeepLearning.AI Short Courses', url: 'https://deeplearning.ai', type: 'course' }
    ]
  }
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1-python-utility',
    title: 'Personal Python Utility / Application',
    tagline: 'Independent desktop / CLI software utility with clean architecture, tests & packaging',
    description: 'A modular, well-tested Python software application built to solve an actual automation or workflow challenge. Demonstrates independent problem solving, error handling, file persistence, and professional repository hygiene without tutorial copying.',
    category: 'core',
    status: 'locked',
    prerequisiteSkills: ['Python Completion (Dec 2026)'],
    techStack: ['Python 3.12', 'Tkinter / Click CLI', 'Pandas / JSON Storage', 'Pytest', 'Virtualenv'],
    githubUrl: 'https://github.com/vignesh/python-personal-utility',
    targetMonth: 'January 2027',
    documentationChecklist: [
      { id: 'doc-1', label: 'Clear README with installation & usage guide', completed: false },
      { id: 'doc-2', label: 'Architecture diagram showing module dependencies', completed: false },
      { id: 'doc-3', label: 'Unit test suite with 80%+ test coverage', completed: false },
      { id: 'doc-4', label: 'Interactive demo GIF or video walkthrough', completed: false },
      { id: 'doc-5', label: 'Requirements.txt & reproducible environment config', completed: false }
    ],
    features: [
      'Modular object-oriented architecture separating core logic from interface',
      'Configurable user preferences with JSON/SQLite persistence',
      'Defensive programming with comprehensive exception handling',
      'Automated test suite verifying critical edge cases with pytest'
    ]
  },
  {
    id: 'proj-2-backend-db',
    title: 'Database-Backed RESTful Service',
    tagline: 'Scalable backend API with PostgreSQL, SQLAlchemy ORM, Alembic migrations & JWT Auth',
    description: 'A production-grade backend service built with FastAPI and PostgreSQL. Implements full CRUD operations, relational schema with cascade constraints, JWT authentication, and Docker containerization.',
    category: 'backend',
    status: 'locked',
    prerequisiteSkills: ['FastAPI (Dec 2027)', 'PostgreSQL & ORM (Jan 2028)', 'Docker (Feb 2028)'],
    techStack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy 2.0', 'Alembic', 'Docker Compose', 'Pydantic v2', 'Pytest'],
    githubUrl: 'https://github.com/vignesh/backend-db-service',
    targetMonth: 'February 2028',
    documentationChecklist: [
      { id: 'doc-1', label: 'Interactive Swagger UI & ReDoc API documentation', completed: false },
      { id: 'doc-2', label: 'ER diagram showing database relations and indexes', completed: false },
      { id: 'doc-3', label: 'Docker Compose one-command startup verification', completed: false },
      { id: 'doc-4', label: 'Integration test suite with test database fixture', completed: false }
    ],
    features: [
      'Asynchronous database queries with connection pooling',
      'JWT token authentication with refresh tokens and role-based permissions',
      'Automated schema migration pipeline with Alembic',
      'Multi-container setup with Docker Compose'
    ]
  },
  {
    id: 'proj-3-production-cloud',
    title: 'Production-Deployed Cloud Application',
    tagline: 'Live cloud-deployed full-stack / backend system with CI/CD and observability',
    description: 'A complete, deployed application accessible via public HTTPS URL. Features automated CI/CD pipeline via GitHub Actions, structured logging, health checks, and responsive user interface.',
    category: 'fullstack',
    status: 'locked',
    prerequisiteSkills: ['Docker (Feb 2028)', 'Cloud & CI/CD (Mar 2028)'],
    techStack: ['FastAPI', 'PostgreSQL', 'Docker', 'GitHub Actions CI/CD', 'Cloud VPS / Render', 'Caddy / HTTPS'],
    githubUrl: 'https://github.com/vignesh/cloud-production-app',
    liveUrl: 'https://levelup-production-api.dev',
    targetMonth: 'March - April 2028',
    documentationChecklist: [
      { id: 'doc-1', label: 'Live public demo URL with active SSL certificate', completed: false },
      { id: 'doc-2', label: 'GitHub Actions passing build and test badge', completed: false },
      { id: 'doc-3', label: 'Production architecture and security documentation', completed: false },
      { id: 'doc-4', label: '60-second video demo showing end-to-end user workflow', completed: false }
    ],
    features: [
      'Automated CI/CD: code tested and deployed on every main branch merge',
      'HTTPS with automatic SSL certificate management',
      'Structured application logging and error alerting',
      'Optimized production Docker image footprint'
    ]
  },
  {
    id: 'proj-4-optional-aiml',
    title: 'Post-Placement: End-to-End AI Engineering System',
    tagline: 'Optional post-core specialization project: RAG / LLM Agent with evaluation & serving',
    description: 'An advanced AI system demonstrating PyTorch model fine-tuning or Retrieval-Augmented Generation (RAG) with vector databases, semantic caching, and FastAPI inference serving. Undertaken after core placement foundation is locked.',
    category: 'ai-optional',
    status: 'locked',
    prerequisiteSkills: ['Placement DSA (Jul 2028)', 'Optional AI/ML Track'],
    techStack: ['Python', 'PyTorch / HuggingFace', 'FastAPI', 'Qdrant / ChromaDB', 'LangChain / LlamaIndex'],
    githubUrl: 'https://github.com/vignesh/ai-engineering-system',
    targetMonth: 'Post-Placement (Phase 8)',
    documentationChecklist: [
      { id: 'doc-1', label: 'Model evaluation benchmark results & metrics', completed: false },
      { id: 'doc-2', label: 'Vector retrieval architecture and latency benchmarks', completed: false },
      { id: 'doc-3', label: 'Interactive demo web UI', completed: false }
    ],
    features: [
      'Vector semantic search with hybrid keyword retrieval',
      'Chunking and embedding pipeline with caching',
      'Asynchronous inference serving with streaming responses'
    ]
  }
];

export const INITIAL_RESEARCH_PAPER: ResearchPaper = {
  id: 'research-crop-disease',
  title: 'Automated Crop Disease Detection and Leaf Pathology Classification using Deep Vision Architectures',
  field: 'Computer Vision & Agricultural Informatics (Academic Research Responsibility)',
  advisor: 'Dr. Academic Supervisor, Dept. of CSE',
  abstract: 'Research focusing on lightweight convolutional neural networks (CNNs) and Vision Transformers (ViT) for early-stage identification and multi-class classification of foliar diseases in agricultural crops under non-uniform illumination and field conditions.',
  status: 'Literature Review',
  targetVenue: 'IEEE International Conference on Image Processing / Springer Agri-Informatics',
  submissionDeadline: '2027-04-15',
  stages: [
    {
      name: 'Stage 1: Literature Review & Problem Formulation',
      status: 'in-progress',
      dueDate: '2026-11-15',
      notes: 'Review 25 papers on PlantVillage dataset benchmarks and lightweight MobileNet/ViT models.'
    },
    {
      name: 'Stage 2: Dataset Collection & Augmentation Pipeline',
      status: 'pending',
      dueDate: '2026-12-30',
      notes: 'Gather segmented crop leaves, synthesize field noise, normalize lighting variations.'
    },
    {
      name: 'Stage 3: Deep Vision Model Experimentation & Ablation',
      status: 'pending',
      dueDate: '2027-02-15',
      notes: 'Train baseline ResNet50, MobileNetV3, and Vision Transformer models. Compare F1-scores.'
    },
    {
      name: 'Stage 4: Results Analysis, ROC Curves & Confusion Matrix',
      status: 'pending',
      dueDate: '2027-03-10',
      notes: 'Generate Grad-CAM heatmaps to visualize disease localization attention.'
    },
    {
      name: 'Stage 5: Paper Manuscript Drafting in LaTeX (Overleaf)',
      status: 'pending',
      dueDate: '2027-03-31',
      notes: 'Draft IEEE two-column paper with Methodology, Results, and Discussion.'
    },
    {
      name: 'Stage 6: Advisor Review, Revisions & Final Submission',
      status: 'pending',
      dueDate: '2027-04-15',
      notes: 'Incorporate supervisor feedback, finalize camera-ready manuscript, and submit.'
    }
  ],
  notes: [
    {
      id: 'rn-1',
      date: '2026-10-15',
      content: 'Met advisor: agreed to focus on lightweight model architectures that can run on edge mobile devices for farmers.'
    },
    {
      id: 'rn-2',
      date: '2026-10-18',
      content: 'Collected 15 reference papers from IEEE Xplore. Noted that background noise in real field images causes false positives in standard ResNets.'
    }
  ],
  referencesCount: 18
};

export const INITIAL_DAILY_TASKS: DailyTask[] = [
  {
    id: 'dt-1',
    date: '2026-10-19',
    title: 'Mid-Sem Revision: DSA in C — Stacks & Queues Array vs Pointer implementation',
    category: 'academic',
    estimatedMinutes: 60,
    completed: true,
    isExamTask: true,
    notes: 'Reviewed circular queue pointer arithmetic.'
  },
  {
    id: 'dt-2',
    date: '2026-10-19',
    title: 'Discrete Math: Practice Graph isomorphism & Tree properties proofs',
    category: 'academic',
    estimatedMinutes: 45,
    completed: false,
    isExamTask: true,
    notes: 'High probability topic in upcoming mid-sem.'
  },
  {
    id: 'dt-3',
    date: '2026-10-19',
    title: 'Light Python Maintenance: Turtle race animation experiment (Angela Yu Day 19)',
    category: 'must-have',
    estimatedMinutes: 30,
    completed: false,
    isExamTask: false,
    notes: 'Keep Python continuity without academic overload.'
  },
  {
    id: 'dt-4',
    date: '2026-10-19',
    title: 'Research Paper: Read 1 paper on Attention mechanisms in plant disease classification',
    category: 'optional',
    estimatedMinutes: 30,
    completed: false,
    isExamTask: false,
    notes: 'Annotate key accuracy metrics in notes.'
  }
];

export const INITIAL_PLACEMENT_SUBJECTS: PlacementSubject[] = [
  {
    id: 'subj-dsa',
    name: 'Data Structures & Algorithms',
    category: 'DSA',
    readinessPercentage: 15,
    topicsCount: 16,
    completedTopicsCount: 2,
    subtopics: [
      { id: 'ps-dsa-1', title: 'Complexity & Big-O Notation', completed: true, importantFor: 'All Technical Rounds' },
      { id: 'ps-dsa-2', title: 'C++ STL Usage & Custom Comparators', completed: false, importantFor: 'Coding OA & Interviews' },
      { id: 'ps-dsa-3', title: 'Arrays & Kadanes Algorithm', completed: false, importantFor: 'Top OA Filter' },
      { id: 'ps-dsa-4', title: 'Two Pointers & Sliding Window', completed: false, importantFor: 'Medium LeetCode Questions' },
      { id: 'ps-dsa-5', title: 'Binary Search on Answer Space', completed: false, importantFor: 'Tier-1 OA Rounds' },
      { id: 'ps-dsa-6', title: 'Linked Lists & Floyd Cycle Detection', completed: false, importantFor: 'Round 1 Interviews' },
      { id: 'ps-dsa-7', title: 'Monotonic Stack & Queue', completed: false, importantFor: 'Hard Coding Tests' },
      { id: 'ps-dsa-8', title: 'Binary Trees & Lowest Common Ancestor', completed: false, importantFor: 'Amazon / Microsoft / Google' },
      { id: 'ps-dsa-9', title: 'Binary Search Trees (BST)', completed: false, importantFor: 'Tree Verification Rounds' },
      { id: 'ps-dsa-10', title: 'Heaps & Top-K Frequent Elements', completed: false, importantFor: 'Priority Queue Problems' },
      { id: 'ps-dsa-11', title: 'Graphs BFS, DFS & Number of Islands', completed: false, importantFor: 'Product Company Must-Have' },
      { id: 'ps-dsa-12', title: 'Topological Sort & Cycle Detection', completed: false, importantFor: 'Dependency Resolution Questions' },
      { id: 'ps-dsa-13', title: 'Dijkstra Shortest Path Algorithm', completed: false, importantFor: 'Advanced Graph Tests' },
      { id: 'ps-dsa-14', title: 'Backtracking (Subsets & N-Queens)', completed: false, importantFor: 'Combinatorial Problems' },
      { id: 'ps-dsa-15', title: '1D Dynamic Programming (House Robber)', completed: false, importantFor: 'Interview Rounds' },
      { id: 'ps-dsa-16', title: '2D Dynamic Programming (Knapsack & LCS)', completed: false, importantFor: 'High CTC Compensation Tiers' }
    ]
  },
  {
    id: 'subj-os',
    name: 'Operating Systems',
    category: 'CS-Core',
    readinessPercentage: 10,
    topicsCount: 8,
    completedTopicsCount: 1,
    subtopics: [
      { id: 'ps-os-1', title: 'Processes, Threads & Context Switching', completed: true, importantFor: 'Core CS Interviews' },
      { id: 'ps-os-2', title: 'CPU Scheduling Algorithms calculation', completed: false, importantFor: 'Technical Viva' },
      { id: 'ps-os-3', title: 'Process Synchronization & Race Conditions', completed: false, importantFor: 'Senior Tech Interviewer Favorite' },
      { id: 'ps-os-4', title: 'Semaphores & Mutex Locks', completed: false, importantFor: 'Concurrency Questions' },
      { id: 'ps-os-5', title: 'Deadlock Conditions & Bankers Algorithm', completed: false, importantFor: 'Standard Placement Question' },
      { id: 'ps-os-6', title: 'Memory Management & Paging', completed: false, importantFor: 'Virtual Memory Questions' },
      { id: 'ps-os-7', title: 'Page Replacement Algorithms (LRU, FIFO)', completed: false, importantFor: 'Numerical Questions' },
      { id: 'ps-os-8', title: 'File Systems & Inodes', completed: false, importantFor: 'Linux Internals' }
    ]
  },
  {
    id: 'subj-dbms',
    name: 'Database Management Systems',
    category: 'CS-Core',
    readinessPercentage: 12,
    topicsCount: 8,
    completedTopicsCount: 1,
    subtopics: [
      { id: 'ps-dbms-1', title: 'ER Diagrams & Relational Model', completed: true, importantFor: 'Schema Design Rounds' },
      { id: 'ps-dbms-2', title: 'Keys: Super, Candidate, Primary, Foreign', completed: false, importantFor: 'Interview Questions' },
      { id: 'ps-dbms-3', title: 'Functional Dependencies & Normalization (1NF-BCNF)', completed: false, importantFor: 'Highest Frequency Theory Question' },
      { id: 'ps-dbms-4', title: 'Transactions & ACID Properties', completed: false, importantFor: 'Backend & Placement Rounds' },
      { id: 'ps-dbms-5', title: 'Conflict & View Serializability', completed: false, importantFor: 'Gate & Placement Exams' },
      { id: 'ps-dbms-6', title: 'Two-Phase Locking (2PL) Protocol', completed: false, importantFor: 'Concurrency Control' },
      { id: 'ps-dbms-7', title: 'B+ Tree Indexing Internals', completed: false, importantFor: 'Query Performance Questions' },
      { id: 'ps-dbms-8', title: 'SQL Joins, Subqueries & Window Functions', completed: false, importantFor: 'Live SQL Querying Assessment' }
    ]
  },
  {
    id: 'subj-cn',
    name: 'Computer Networks',
    category: 'CS-Core',
    readinessPercentage: 5,
    topicsCount: 6,
    completedTopicsCount: 0,
    subtopics: [
      { id: 'ps-cn-1', title: 'OSI 7-Layer vs TCP/IP Stack', completed: false, importantFor: 'Interview Must-Know' },
      { id: 'ps-cn-2', title: 'What happens when you type a URL in browser', completed: false, importantFor: 'Universal Software Interview Question' },
      { id: 'ps-cn-3', title: 'TCP 3-Way Handshake & Teardown', completed: false, importantFor: 'Protocol Deep-Dive' },
      { id: 'ps-cn-4', title: 'TCP vs UDP difference & use cases', completed: false, importantFor: 'Standard Question' },
      { id: 'ps-cn-5', title: 'IPv4 CIDR Subnetting Calculations', completed: false, importantFor: 'Online Assessment Numericals' },
      { id: 'ps-cn-6', title: 'DNS, HTTP, HTTPS, TLS & SSL', completed: false, importantFor: 'Web Security Questions' }
    ]
  },
  {
    id: 'subj-oop',
    name: 'Object-Oriented Programming & LLD',
    category: 'CS-Core',
    readinessPercentage: 20,
    topicsCount: 5,
    completedTopicsCount: 1,
    subtopics: [
      { id: 'ps-oop-1', title: 'The 4 Pillars (Encapsulation, Abstraction, Inheritance, Polymorphism)', completed: true, importantFor: 'Every Fresher Interview' },
      { id: 'ps-oop-2', title: 'Runtime vs Compile-time Polymorphism & Vtables', completed: false, importantFor: 'C++ Technical Rounds' },
      { id: 'ps-oop-3', title: 'SOLID Principles with practical code refactoring', completed: false, importantFor: 'Code Quality Evaluation' },
      { id: 'ps-oop-4', title: 'Design Patterns: Singleton, Factory, Observer', completed: false, importantFor: 'Software Engineering Interviews' },
      { id: 'ps-oop-5', title: 'Low-Level Design (LLD): Parking Lot / Elevator', completed: false, importantFor: 'Tier-1 Machine Coding Rounds' }
    ]
  },
  {
    id: 'subj-aptitude',
    name: 'Aptitude & Logical Reasoning',
    category: 'Aptitude',
    readinessPercentage: 10,
    topicsCount: 6,
    completedTopicsCount: 1,
    subtopics: [
      { id: 'ps-apt-1', title: 'Percentages, Ratios & Proportions', completed: true, importantFor: 'Round 1 Eliminator Test' },
      { id: 'ps-apt-2', title: 'Time, Speed & Distance / Work', completed: false, importantFor: 'OA Numericals' },
      { id: 'ps-apt-3', title: 'Permutations, Combinations & Probability', completed: false, importantFor: 'Quantitative Ability' },
      { id: 'ps-apt-4', title: 'Data Interpretation (Charts & Tables)', completed: false, importantFor: 'Assessment Speed Test' },
      { id: 'ps-apt-5', title: 'Logical Deductions & Syllogisms', completed: false, importantFor: 'Reasoning Section' },
      { id: 'ps-apt-6', title: 'Seating Arrangements & Blood Relations', completed: false, importantFor: 'Puzzles & Logic' }
    ]
  }
];

export const INITIAL_DSA_TOPICS: DsaTopic[] = [
  { id: 'dsa-top-arrays', name: 'Arrays & Two Pointers', solvedCount: 14, targetCount: 40, difficulty: 'Easy', commonPatterns: ['Kadane', 'Two Pointers', 'Prefix Sum', 'Dutch Flag'] },
  { id: 'dsa-top-strings', name: 'Strings & HashMaps', solvedCount: 8, targetCount: 30, difficulty: 'Easy', commonPatterns: ['Frequency Count', 'Sliding Window', 'Anagrams'] },
  { id: 'dsa-top-bs', name: 'Binary Search', solvedCount: 4, targetCount: 25, difficulty: 'Medium', commonPatterns: ['Rotated Array', 'Answer Space', 'Lower/Upper Bound'] },
  { id: 'dsa-top-ll', name: 'Linked Lists', solvedCount: 5, targetCount: 20, difficulty: 'Medium', commonPatterns: ['Reverse', 'Fast & Slow', 'Merge Sorted'] },
  { id: 'dsa-top-stack', name: 'Stack & Monotonic Stack', solvedCount: 3, targetCount: 25, difficulty: 'Medium', commonPatterns: ['Parentheses', 'Next Greater', 'Histogram'] },
  { id: 'dsa-top-trees', name: 'Binary Trees & BST', solvedCount: 2, targetCount: 40, difficulty: 'Medium', commonPatterns: ['Traversals', 'LCA', 'Diameter', 'BST Validate'] },
  { id: 'dsa-top-graphs', name: 'Graphs', solvedCount: 0, targetCount: 35, difficulty: 'Hard', commonPatterns: ['BFS/DFS', 'Topological Sort', 'Dijkstra', 'Disjoint Set'] },
  { id: 'dsa-top-dp', name: 'Dynamic Programming', solvedCount: 0, targetCount: 45, difficulty: 'Hard', commonPatterns: ['1D Memoization', '0/1 Knapsack', 'LCS', 'LIS'] }
];

export const INITIAL_REVISION_NOTES: RevisionNote[] = [
  {
    id: 'note-1',
    title: 'Turtle Coordinate System & Event Listeners',
    skillId: 'skill-python',
    content: `Turtle screen coordinates center at (0, 0).
- \`turtle.listen()\` instructs the screen to collect keypresses.
- \`screen.onkey(fun, "w")\` binds a function to a key.
- Important: Pass function references without parentheses \`screen.onkey(move_forward, "Up")\` rather than calling them immediately!
- Turtle tracer: \`screen.tracer(0)\` turns off automatic screen updates; call \`screen.update()\` manually inside a \`while\` loop to eliminate flickering in game loops.`,
    tags: ['Python', 'Turtle', 'GUI', 'Event-Loop'],
    lastRevised: '2026-10-17',
    nextRevision: '2026-10-24',
    intervalDays: 7,
    masteryLevel: 4
  },
  {
    id: 'note-2',
    title: 'Time & Space Complexity Rules of Thumb',
    skillId: 'skill-dsa-1',
    content: `Constraints guide algorithm choices:
- N <= 10^8: O(N) or O(log N)
- N <= 10^5: O(N log N) or O(N)
- N <= 10^3: O(N^2) acceptable
- N <= 20: O(2^N) backtracking/bitmask DP
Remember that recursion depth consumes O(H) stack space even if no explicit auxiliary data structure is allocated.`,
    tags: ['DSA', 'Big-O', 'Interviews'],
    lastRevised: '2026-10-15',
    nextRevision: '2026-10-22',
    intervalDays: 7,
    masteryLevel: 3
  },
  {
    id: 'note-3',
    title: 'C++ Fast I/O & Memory References',
    skillId: 'skill-cpp',
    content: `Always include in competitive programming templates:
\`ios_base::sync_with_stdio(false); cin.tie(NULL);\`
Pointers store memory addresses (\`int* p = &a\`).
References are aliases (\`int& ref = a\`).
Pass vectors by \`const vector<int>& v\` in functions to prevent costly O(N) copy overhead!`,
    tags: ['C++', 'STL', 'Performance'],
    lastRevised: '2026-10-10',
    nextRevision: '2026-10-25',
    intervalDays: 14,
    masteryLevel: 3
  }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Mid-Semester Exam Period Begins (Oct 28)',
    date: '2026-10-28',
    endDate: '2026-10-28',
    type: 'exam',
    category: 'academic',
    description: 'Mid-semester written examination on Stacks, Queues, and Arrays.',
    completed: false
  },
  {
    id: 'evt-2',
    title: 'College Mid-Sem Exam: Discrete Mathematics',
    date: '2026-10-29',
    endDate: '2026-10-29',
    type: 'exam',
    category: 'academic',
    description: 'Proof techniques, recurrence relations, graph theory.',
    completed: false
  },
  {
    id: 'evt-3',
    title: 'College Mid-Sem Exam: Computer Organization',
    date: '2026-10-31',
    endDate: '2026-10-31',
    type: 'exam',
    category: 'academic',
    description: 'Instruction sets, pipelining, and cache memory hierarchy.',
    completed: false
  },
  {
    id: 'evt-4',
    title: 'Semester Examinations Start (Tentative)',
    date: '2026-11-24',
    endDate: '2026-11-24',
    type: 'exam',
    category: 'academic',
    description: 'Tentative start of semester end-examinations. No confirmed end date yet. Academic protection active.',
    completed: false
  },
  {
    id: 'evt-5',
    title: 'Resume Python Intensive: Snake Game Build',
    date: '2026-12-01',
    type: 'career-milestone',
    category: 'must-have',
    description: 'Kickoff of Phase 1: Angela Yu Days 20-22 Snake Game implementation.',
    completed: false
  },
  {
    id: 'evt-6',
    title: 'Milestone: Python Core Mastery Checklist Complete',
    date: '2026-12-31',
    type: 'career-milestone',
    category: 'must-have',
    description: 'Validate complete Python skill checklist before building personal project.',
    completed: false
  },
  {
    id: 'evt-7',
    title: 'Unlock & Begin Project 1 (Personal Python Utility)',
    date: '2027-01-01',
    type: 'project-deadline',
    category: 'must-have',
    description: 'Kick off independent software application build on GitHub.',
    completed: false
  },
  {
    id: 'evt-8',
    title: 'Research Paper: Literature Review Deadline',
    date: '2026-11-15',
    type: 'research',
    category: 'optional',
    description: 'Synthesize 25 leaf disease classification papers for advisor check-in.',
    completed: false
  }
];
export const INITIAL_HABITS: Habit[] = [
  {
    id: 'habit-python',
    name: 'Daily Python Practice',
    icon: '🐍',
    category: 'coding',
    frequency: 'daily',
    targetValue: 30,
    unit: 'mins',
    streak: 0,
    longestStreak: 0,
    totalCompletedDays: 0,
    logs: [],
    createdDate: '2026-10-19',
    isActive: true
  },
  {
    id: 'habit-gym',
    name: 'Gym / Workout',
    icon: '💪',
    category: 'fitness',
    frequency: 'custom',
    targetDays: [1, 2, 4, 5, 6],
    streak: 0,
    longestStreak: 0,
    totalCompletedDays: 0,
    logs: [],
    createdDate: '2026-10-19',
    isActive: true
  },
  {
    id: 'habit-protein',
    name: 'Protein Intake',
    icon: '🥩',
    category: 'health',
    frequency: 'daily',
    targetValue: 100,
    unit: 'g',
    streak: 0,
    longestStreak: 0,
    totalCompletedDays: 0,
    logs: [],
    createdDate: '2026-10-19',
    isActive: true
  },
  {
    id: 'habit-sleep',
    name: 'Sleep by 11:30 PM',
    icon: '😴',
    category: 'health',
    frequency: 'daily',
    streak: 0,
    longestStreak: 0,
    totalCompletedDays: 0,
    logs: [],
    createdDate: '2026-10-19',
    isActive: true
  },
  {
    id: 'habit-dsa',
    name: 'DSA Problem Daily',
    icon: '🧩',
    category: 'coding',
    frequency: 'daily',
    targetValue: 1,
    unit: 'problems',
    streak: 0,
    longestStreak: 0,
    totalCompletedDays: 0,
    logs: [],
    createdDate: '2026-10-19',
    isActive: true
  }
];

export const INITIAL_DSA_PROBLEMS: DsaProblem[] = [];


// ═══════════════════════════════════════════════════════════════════════════
// MASTER 5-TRACK CAREER ROADMAP DATA
// ═══════════════════════════════════════════════════════════════════════════

export const INITIAL_CAREER_TRACKS: CareerTrack[] = [
  // ── TRACK 1: Programming Foundation ─────────────────────────────────────
  {
    id: 'track1-python',
    name: 'Programming Foundation & First Project',
    shortName: 'Python & Project',
    description: 'Complete Python mastery via Angela Yu\'s 100 Days of Code, then build a real portfolio project.',
    color: '#3b82f6',
    isOptional: false,
    milestones: [
      {
        id: 'py-nov-2026',
        trackId: 'track1-python',
        title: 'Python Course — Turtle to OOP',
        targetMonth: 'Nov 2026',
        targetDate: '2026-11-30',
        status: 'ongoing',
        progress: 25,
        description: 'Continue Angela Yu\'s 100 Days of Code from Turtle Graphics (Days 18–19). Complete GUI foundations, functions, modules, file handling, OOP, error handling.',
        whyLearn: 'Python is the primary language for backend development, AI/ML, scripting, and automation. Completing the course builds real coding fluency, not surface knowledge.',
        prerequisites: [],
        unlocksProjectIds: [],
        topics: [
          { id: 'py-n1', title: 'Turtle Graphics — drawing, events, movement (Days 18–20)', completed: false },
          { id: 'py-n2', title: 'Snake Game — OOP design, game loop (Days 20–21)', completed: false },
          { id: 'py-n3', title: 'Pong Game — class design (Days 22–23)', completed: false },
          { id: 'py-n4', title: 'Functions: args, kwargs, scope, closures', completed: false },
          { id: 'py-n5', title: 'Modules and packages: import system', completed: false },
          { id: 'py-n6', title: 'File I/O: read, write, paths, context managers', completed: false },
          { id: 'py-n7', title: 'Exam period — maintain light Python practice only', completed: false },
        ],
        resources: [
          { title: "Angela Yu's 100 Days of Code (Udemy)", url: 'https://www.udemy.com/course/100-days-of-code/', type: 'course' },
        ],
        deliverable: 'Complete Days 18–~50 of the course; have 3+ mini-projects running locally.',
        estimatedHours: 40,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        notes: 'Semester exams around Nov 24 — keep career learning light in exam weeks. Do not skip ahead.',
      },
      {
        id: 'py-dec-2026',
        trackId: 'track1-python',
        title: 'Python Course Completion',
        targetMonth: 'Dec 2026',
        targetDate: '2026-12-31',
        status: 'upcoming',
        progress: 0,
        description: 'Finish the remaining Angela Yu Python course curriculum. Master OOP, APIs, testing, virtual environments, and project organization.',
        whyLearn: 'A complete Python course gives structured knowledge. Incomplete courses leave gaps in production-grade coding skills.',
        prerequisites: ['py-nov-2026'],
        unlocksProjectIds: ['proj-1-python'],
        topics: [
          { id: 'py-d1', title: 'Python OOP — classes, inheritance, polymorphism, dunder methods', completed: false },
          { id: 'py-d2', title: 'Error handling — try/except, custom exceptions, context managers', completed: false },
          { id: 'py-d3', title: 'Working with APIs — requests library, JSON parsing', completed: false },
          { id: 'py-d4', title: 'File formats — CSV, JSON, SQLite with Python', completed: false },
          { id: 'py-d5', title: 'Virtual environments — venv, pip, requirements.txt', completed: false },
          { id: 'py-d6', title: 'Python testing basics — unittest or pytest', completed: false },
          { id: 'py-d7', title: 'Project structure — modules, packages, __init__.py', completed: false },
          { id: 'py-d8', title: 'Debugging — pdb, logging, print debugging', completed: false },
          { id: 'py-d9', title: 'Course completion: Days 50–100', completed: false },
        ],
        resources: [
          { title: "Angela Yu's 100 Days of Code (Udemy)", url: 'https://www.udemy.com/course/100-days-of-code/', type: 'course' },
          { title: 'Python Official Docs', url: 'https://docs.python.org/3/', type: 'doc' },
        ],
        deliverable: 'Course 100% complete. All Angela Yu projects built and pushed to GitHub.',
        estimatedHours: 60,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
      },
      {
        id: 'proj1-jan-2027',
        trackId: 'track1-python',
        title: 'Project 1 — Python Portfolio Application',
        targetMonth: 'Jan 2027',
        targetDate: '2027-01-31',
        status: 'upcoming',
        progress: 0,
        description: 'Build one meaningful, independent Python application. Define the problem, design the architecture, implement with OOP, add persistence, testing, and deploy/document on GitHub.',
        whyLearn: 'Employers need to see real projects, not just course completions. A well-documented, self-chosen project demonstrates genuine engineering ability.',
        prerequisites: ['py-dec-2026'],
        unlocksProjectIds: ['proj-1-python'],
        topics: [
          { id: 'p1-1', title: 'Define problem statement and requirements', completed: false },
          { id: 'p1-2', title: 'Design application architecture and module structure', completed: false },
          { id: 'p1-3', title: 'Implement core features with Python OOP', completed: false },
          { id: 'p1-4', title: 'Add file/database persistence', completed: false },
          { id: 'p1-5', title: 'Write error handling and input validation', completed: false },
          { id: 'p1-6', title: 'Write unit tests with pytest', completed: false },
          { id: 'p1-7', title: 'Build CLI or simple GUI interface', completed: false },
          { id: 'p1-8', title: 'Write README, docstrings, and documentation', completed: false },
          { id: 'p1-9', title: 'Push to GitHub with meaningful commit history', completed: false },
        ],
        resources: [
          { title: 'Real Python — Project Ideas', url: 'https://realpython.com/', type: 'doc' },
          { title: 'Python Packaging Guide', url: 'https://packaging.python.org/', type: 'doc' },
        ],
        deliverable: 'Public GitHub repository with working Python app, README, tests, and documentation.',
        estimatedHours: 40,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'First portfolio project. Demonstrates real coding ability beyond course tutorials.',
      },
    ],
  },

  // ── TRACK 2: C++ and DSA ─────────────────────────────────────────────────
  {
    id: 'track2-cpp-dsa',
    name: 'C++ and Data Structures & Algorithms',
    shortName: 'C++ & DSA',
    description: 'Learn C++ and STL, then systematically master DSA patterns needed for placement coding interviews.',
    color: '#f59e0b',
    isOptional: false,
    milestones: [
      {
        id: 'cpp-feb-2027',
        trackId: 'track2-cpp-dsa',
        title: 'C++ Fundamentals and STL',
        targetMonth: 'Feb 2027',
        targetDate: '2027-02-28',
        status: 'upcoming',
        progress: 0,
        description: 'Learn C++ from ground up: syntax, pointers, classes, memory, and the STL containers used in competitive programming and interviews.',
        whyLearn: 'C++ is the dominant language for placement coding rounds. STL provides ready-made data structures that save time in timed assessments.',
        prerequisites: ['py-dec-2026'],
        unlocksProjectIds: [],
        topics: [
          { id: 'cpp-1', title: 'C++ syntax, data types, operators, control flow', completed: false },
          { id: 'cpp-2', title: 'Functions, default args, function overloading', completed: false },
          { id: 'cpp-3', title: 'Arrays, strings, multi-dimensional arrays', completed: false },
          { id: 'cpp-4', title: 'Pointers and references', completed: false },
          { id: 'cpp-5', title: 'Classes, objects, constructors, destructors', completed: false },
          { id: 'cpp-6', title: 'Inheritance and basic polymorphism in C++', completed: false },
          { id: 'cpp-7', title: 'Memory management: heap vs stack, new/delete', completed: false },
          { id: 'cpp-8', title: 'STL: vector, string, stack, queue, deque', completed: false },
          { id: 'cpp-9', title: 'STL: map, unordered_map, set, unordered_set, pair', completed: false },
          { id: 'cpp-10', title: 'Iterators, range-based for loops', completed: false },
          { id: 'cpp-11', title: 'STL algorithms: sort, lower_bound, upper_bound', completed: false },
          { id: 'cpp-12', title: 'Custom comparators for sort and priority_queue', completed: false },
          { id: 'cpp-13', title: 'Fast I/O: ios_base::sync_with_stdio(false)', completed: false },
        ],
        resources: [
          { title: 'C++ Primer or Learncpp.com', url: 'https://www.learncpp.com/', type: 'doc' },
          { title: 'cppreference.com — STL', url: 'https://cppreference.com/', type: 'doc' },
        ],
        deliverable: '30+ C++ programs. Comfortable writing STL code from memory.',
        estimatedHours: 50,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'C++ with STL is required for placement coding assessments at most companies.',
      },
      {
        id: 'dsa1-mar-2027',
        trackId: 'track2-cpp-dsa',
        title: 'DSA I — Arrays, Strings, Sorting, Hashing',
        targetMonth: 'Mar 2027',
        targetDate: '2027-03-31',
        status: 'upcoming',
        progress: 0,
        description: 'Systematic DSA: complexity analysis, arrays, strings, searching, sorting, hashing, prefix sums, two pointers, sliding window, Kadane\'s, and basic recursion.',
        whyLearn: 'These are the most frequently tested patterns in placement coding rounds. Every interview tests arrays and strings.',
        prerequisites: ['cpp-feb-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'd1-1', title: 'Time and space complexity: Big-O, O, Ω, Θ', completed: false },
          { id: 'd1-2', title: 'Arrays: traversal, rotation, Dutch national flag', completed: false },
          { id: 'd1-3', title: 'Strings: reversal, palindrome, anagram, sliding window', completed: false },
          { id: 'd1-4', title: 'Searching: linear, binary search, and variations', completed: false },
          { id: 'd1-5', title: 'Sorting: bubble, selection, insertion, merge, quick, counting', completed: false },
          { id: 'd1-6', title: 'Hashing: frequency maps, two-sum, subarray problems', completed: false },
          { id: 'd1-7', title: 'Prefix sums and difference arrays', completed: false },
          { id: 'd1-8', title: 'Two pointer technique', completed: false },
          { id: 'd1-9', title: 'Sliding window (fixed and variable)', completed: false },
          { id: 'd1-10', title: "Kadane's algorithm — max subarray sum", completed: false },
          { id: 'd1-11', title: 'Basic recursion: factorial, Fibonacci, power', completed: false },
        ],
        resources: [
          { title: 'Striver\'s A2Z DSA Sheet', url: 'https://takeuforward.org/strivers-a2z-dsa-course/', type: 'practice' },
          { title: 'LeetCode — Arrays topic', url: 'https://leetcode.com/tag/array/', type: 'practice' },
        ],
        deliverable: '40+ LeetCode problems solved (easy to medium). Solid complexity analysis ability.',
        estimatedHours: 55,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'Arrays, strings, and sorting are tested in 90%+ of placement coding rounds.',
      },
      {
        id: 'dsa2-apr-2027',
        trackId: 'track2-cpp-dsa',
        title: 'DSA II — Linked Lists, Trees, Heaps, Binary Search',
        targetMonth: 'Apr 2027',
        targetDate: '2027-04-30',
        status: 'upcoming',
        progress: 0,
        description: 'Linked lists, stacks, queues, monotonic stack, binary search patterns, trees, BSTs, tree traversal, heaps, and priority queues.',
        whyLearn: 'Trees and linked lists are the second-most tested category after arrays. Heaps are used in median, top-k, and scheduling problems.',
        prerequisites: ['dsa1-mar-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'd2-1', title: 'Linked list: singly, doubly, circular, reversal, cycle detection', completed: false },
          { id: 'd2-2', title: 'Stack implementation and application problems', completed: false },
          { id: 'd2-3', title: 'Queue, deque, circular queue', completed: false },
          { id: 'd2-4', title: 'Monotonic stack: next greater element, histograms', completed: false },
          { id: 'd2-5', title: 'Binary search: standard + variations (first/last occurrence, peak)', completed: false },
          { id: 'd2-6', title: 'Binary trees: traversal (inorder, preorder, postorder, level-order)', completed: false },
          { id: 'd2-7', title: 'BST: insert, delete, search, validate, LCA', completed: false },
          { id: 'd2-8', title: 'Tree diameter, height, balanced check', completed: false },
          { id: 'd2-9', title: 'Heaps: min-heap, max-heap, heapify', completed: false },
          { id: 'd2-10', title: 'Priority queue problems: top-k, k-th largest, merge k lists', completed: false },
        ],
        resources: [
          { title: 'Striver\'s Tree Series', url: 'https://takeuforward.org/', type: 'practice' },
          { title: 'NeetCode.io — Trees', url: 'https://neetcode.io/', type: 'practice' },
        ],
        deliverable: '50+ problems. Comfortable with tree traversal, linked list manipulations, and heap usage.',
        estimatedHours: 60,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'Trees and linked lists appear in 70%+ of technical interview rounds at product companies.',
      },
      {
        id: 'dsa3-may-2027',
        trackId: 'track2-cpp-dsa',
        title: 'DSA III — Graphs, DP, Backtracking, Greedy',
        targetMonth: 'May 2027',
        targetDate: '2027-05-31',
        status: 'upcoming',
        progress: 0,
        description: 'Graphs (BFS, DFS, topological sort, shortest paths), backtracking, greedy algorithms, and dynamic programming fundamentals and patterns.',
        whyLearn: 'Graphs and DP are the most differentiated topics — candidates who master them stand out. DP is heavily tested at product companies.',
        prerequisites: ['dsa2-apr-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'd3-1', title: 'Graph representation: adjacency list, matrix', completed: false },
          { id: 'd3-2', title: 'BFS: level-order traversal, shortest path in unweighted graph', completed: false },
          { id: 'd3-3', title: 'DFS: connected components, path finding', completed: false },
          { id: 'd3-4', title: 'Topological sort: Kahn\'s algorithm and DFS-based', completed: false },
          { id: 'd3-5', title: 'Cycle detection: directed and undirected', completed: false },
          { id: 'd3-6', title: 'Shortest paths: Dijkstra, Bellman-Ford basics', completed: false },
          { id: 'd3-7', title: 'Backtracking: N-queens, sudoku, permutations, subsets', completed: false },
          { id: 'd3-8', title: 'Greedy: activity selection, fractional knapsack, interval problems', completed: false },
          { id: 'd3-9', title: 'DP fundamentals: memoization vs tabulation', completed: false },
          { id: 'd3-10', title: 'DP patterns: 0/1 knapsack, LCS, LIS, coin change, house robber', completed: false },
          { id: 'd3-11', title: 'Common DP interview patterns and optimization tricks', completed: false },
        ],
        resources: [
          { title: 'Striver\'s Graph Series', url: 'https://takeuforward.org/', type: 'practice' },
          { title: 'NeetCode.io — Dynamic Programming', url: 'https://neetcode.io/', type: 'practice' },
          { title: 'LeetCode DP problems', url: 'https://leetcode.com/tag/dynamic-programming/', type: 'practice' },
        ],
        deliverable: '60+ problems including 15+ DP and 10+ graph problems. Can explain approach clearly.',
        estimatedHours: 70,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'DP and graphs are the hardest placement topics. Mastering them separates top candidates.',
      },
    ],
  },

  // ── TRACK 3: Core CS & Placement Fundamentals ────────────────────────────
  {
    id: 'track3-core-cs',
    name: 'Core CS & Placement Fundamentals',
    shortName: 'Core CS',
    description: 'OOP, SQL, DBMS, OS, and Computer Networks — the CS theory foundations tested in every technical interview.',
    color: '#10b981',
    isOptional: false,
    milestones: [
      {
        id: 'oop-jun-2027',
        trackId: 'track3-core-cs',
        title: 'Object-Oriented Programming & SOLID',
        targetMonth: 'Jun 2027',
        targetDate: '2027-06-30',
        status: 'upcoming',
        progress: 0,
        description: 'Master the four OOP pillars deeply. Learn SOLID principles with real examples in Python and C++. Understand composition vs inheritance, interfaces, and design thinking.',
        whyLearn: 'OOP is tested in every technical interview — theoretical questions, code design rounds, and system design basics all require it.',
        prerequisites: ['dsa3-may-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'oop-1', title: 'Encapsulation: access modifiers, getters/setters, data hiding', completed: false },
          { id: 'oop-2', title: 'Abstraction: abstract classes, interfaces, hiding complexity', completed: false },
          { id: 'oop-3', title: 'Inheritance: single, multiple, multilevel, method resolution', completed: false },
          { id: 'oop-4', title: 'Polymorphism: compile-time (overloading) and runtime (overriding)', completed: false },
          { id: 'oop-5', title: 'Composition vs inheritance — design principles', completed: false },
          { id: 'oop-6', title: 'SOLID: Single Responsibility Principle', completed: false },
          { id: 'oop-7', title: 'SOLID: Open/Closed, Liskov Substitution, Interface Segregation, DIP', completed: false },
          { id: 'oop-8', title: 'Common design patterns: Singleton, Factory, Observer, Strategy', completed: false },
          { id: 'oop-9', title: 'OOP examples in Python: dunder methods, ABC, dataclasses', completed: false },
          { id: 'oop-10', title: 'OOP examples in C++: vtables, virtual functions, pure virtual', completed: false },
        ],
        resources: [
          { title: 'Head First Design Patterns', url: 'https://www.oreilly.com/library/view/head-first-design/0596007124/', type: 'book' },
          { title: 'Refactoring Guru — SOLID', url: 'https://refactoring.guru/design-patterns', type: 'doc' },
        ],
        deliverable: 'Can explain any OOP concept with code examples. Can answer SOLID interview questions confidently.',
        estimatedHours: 30,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'OOP questions appear in 80%+ of technical interview rounds. Critical for job applications.',
      },
      {
        id: 'sql-jul-2027',
        trackId: 'track3-core-cs',
        title: 'SQL Mastery',
        targetMonth: 'Jul 2027',
        targetDate: '2027-07-31',
        status: 'upcoming',
        progress: 0,
        description: 'Write production-quality SQL: JOINs, aggregation, subqueries, CTEs, window functions, indexes, and query optimization.',
        whyLearn: 'SQL is tested in almost every company\'s technical interview. Backend, data, and full-stack roles require strong SQL skills.',
        prerequisites: ['oop-jun-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'sql-1', title: 'Relational database concepts, tables, keys, constraints', completed: false },
          { id: 'sql-2', title: 'SELECT, WHERE, ORDER BY, LIMIT, DISTINCT', completed: false },
          { id: 'sql-3', title: 'INNER, LEFT, RIGHT, FULL OUTER JOIN', completed: false },
          { id: 'sql-4', title: 'GROUP BY, HAVING, aggregate functions (COUNT, SUM, AVG)', completed: false },
          { id: 'sql-5', title: 'Subqueries (correlated and non-correlated)', completed: false },
          { id: 'sql-6', title: 'CTEs (Common Table Expressions) with WITH clause', completed: false },
          { id: 'sql-7', title: 'Window functions: ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD', completed: false },
          { id: 'sql-8', title: 'Indexes: clustered, non-clustered, composite', completed: false },
          { id: 'sql-9', title: 'EXPLAIN and query optimization basics', completed: false },
          { id: 'sql-10', title: '50+ SQL practice problems on LeetCode / HackerRank', completed: false },
        ],
        resources: [
          { title: 'LeetCode SQL problems', url: 'https://leetcode.com/studyplan/top-sql-50/', type: 'practice' },
          { title: 'SQLZoo.net', url: 'https://sqlzoo.net/', type: 'practice' },
          { title: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/', type: 'doc' },
        ],
        deliverable: '50+ SQL problems solved. Can write complex analytical queries from scratch.',
        estimatedHours: 35,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'SQL is tested in 70%+ of backend, data, and full-stack interviews.',
      },
      {
        id: 'dbms-aug-2027',
        trackId: 'track3-core-cs',
        title: 'DBMS Theory',
        targetMonth: 'Aug 2027',
        targetDate: '2027-08-31',
        status: 'upcoming',
        progress: 0,
        description: 'Core DBMS concepts: ER model, relational model, normalization, transactions, ACID properties, concurrency, indexing, and query processing.',
        whyLearn: 'DBMS theory is heavily tested in CS placements — normalization, transactions, and ACID are standard interview questions.',
        prerequisites: ['sql-jul-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'dbms-1', title: 'ER model: entities, attributes, relationships, cardinality', completed: false },
          { id: 'dbms-2', title: 'Relational model: tuples, schema, keys (primary, foreign, candidate)', completed: false },
          { id: 'dbms-3', title: 'Functional dependencies and Armstrong\'s axioms', completed: false },
          { id: 'dbms-4', title: 'Normalization: 1NF, 2NF, 3NF, BCNF', completed: false },
          { id: 'dbms-5', title: 'Transactions: atomicity, consistency, isolation, durability (ACID)', completed: false },
          { id: 'dbms-6', title: 'Concurrency control: locks, 2-phase locking, deadlocks', completed: false },
          { id: 'dbms-7', title: 'Indexing: B-tree, B+ tree, hash indexing', completed: false },
          { id: 'dbms-8', title: 'Query processing: relational algebra, query optimization', completed: false },
          { id: 'dbms-9', title: 'Recovery: log-based, checkpoints, ARIES protocol basics', completed: false },
        ],
        resources: [
          { title: 'Navathe — Fundamentals of Database Systems', url: '', type: 'book' },
          { title: 'Gate Smashers DBMS (YouTube)', url: 'https://www.youtube.com/c/GateSmashers', type: 'course' },
        ],
        deliverable: 'Can answer any DBMS interview question. Understands normalization through BCNF.',
        estimatedHours: 40,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'DBMS theory is core CS placement knowledge tested at almost every company.',
      },
      {
        id: 'os-sep-2027',
        trackId: 'track3-core-cs',
        title: 'Operating Systems',
        targetMonth: 'Sep 2027',
        targetDate: '2027-09-30',
        status: 'upcoming',
        progress: 0,
        description: 'Processes, threads, CPU scheduling, synchronization, deadlocks, memory management, paging, virtual memory, and file systems.',
        whyLearn: 'OS is core CS theory tested in technical interviews and essential for understanding system design, concurrency, and backend engineering.',
        prerequisites: ['dbms-aug-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'os-1', title: 'Processes and threads: creation, states, context switching', completed: false },
          { id: 'os-2', title: 'CPU scheduling: FCFS, SJF, Round Robin, Priority', completed: false },
          { id: 'os-3', title: 'Process synchronization: race conditions, critical section', completed: false },
          { id: 'os-4', title: 'Semaphores, mutexes, monitors', completed: false },
          { id: 'os-5', title: 'Deadlocks: conditions, prevention, avoidance (Banker\'s algorithm)', completed: false },
          { id: 'os-6', title: 'Memory management: contiguous allocation, fragmentation', completed: false },
          { id: 'os-7', title: 'Paging, segmentation, page tables', completed: false },
          { id: 'os-8', title: 'Virtual memory, demand paging, page replacement algorithms', completed: false },
          { id: 'os-9', title: 'File systems: FAT, inode, directory structure', completed: false },
        ],
        resources: [
          { title: 'Operating Systems: Three Easy Pieces (OSTEP)', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'doc' },
          { title: 'Gate Smashers OS (YouTube)', url: 'https://www.youtube.com/', type: 'course' },
        ],
        deliverable: 'Can answer OS interview questions. Understands scheduling, memory, and synchronization deeply.',
        estimatedHours: 40,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'OS is tested in technical interviews, especially at systems and backend companies.',
      },
      {
        id: 'cn-oct-2027',
        trackId: 'track3-core-cs',
        title: 'Computer Networks',
        targetMonth: 'Oct 2027',
        targetDate: '2027-10-31',
        status: 'upcoming',
        progress: 0,
        description: 'OSI and TCP/IP stack, IP addressing, subnetting, routing, TCP/UDP, DNS, HTTP/HTTPS, and network security fundamentals.',
        whyLearn: 'Networking knowledge is essential for backend roles, system design, and web development interviews.',
        prerequisites: ['os-sep-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'cn-1', title: 'OSI model: 7 layers, responsibilities, protocols at each layer', completed: false },
          { id: 'cn-2', title: 'TCP/IP model and comparison with OSI', completed: false },
          { id: 'cn-3', title: 'IP addressing: IPv4, subnetting, CIDR, NAT', completed: false },
          { id: 'cn-4', title: 'Routing: static, dynamic, distance vector, link state', completed: false },
          { id: 'cn-5', title: 'TCP: 3-way handshake, flow control, congestion control', completed: false },
          { id: 'cn-6', title: 'UDP: use cases, vs TCP tradeoffs', completed: false },
          { id: 'cn-7', title: 'DNS: resolution process, record types', completed: false },
          { id: 'cn-8', title: 'HTTP/HTTPS: methods, status codes, headers, cookies, sessions', completed: false },
          { id: 'cn-9', title: 'Network security: TLS, firewalls, basic cryptography concepts', completed: false },
        ],
        resources: [
          { title: 'Computer Networks — Tanenbaum (reference)', url: '', type: 'book' },
          { title: 'Gate Smashers CN (YouTube)', url: 'https://www.youtube.com/', type: 'course' },
        ],
        deliverable: 'Can explain TCP/IP stack, HTTP flow, and DNS resolution clearly in an interview.',
        estimatedHours: 35,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'CN is tested in web, backend, and systems interviews. HTTP/DNS/TCP questions are common.',
      },
      {
        id: 'cs-revise-nov-2027',
        trackId: 'track3-core-cs',
        title: 'Core CS Interview Consolidation & Mock Interviews',
        targetMonth: 'Nov 2027',
        targetDate: '2027-11-30',
        status: 'upcoming',
        progress: 0,
        description: 'Revise all five core CS subjects. Solve interview-style theory questions. Conduct mock technical interviews. Identify weak areas and schedule additional revision.',
        whyLearn: 'Revision and practice are what convert knowledge into interview-ready performance. Mock interviews expose gaps before real interviews.',
        prerequisites: ['cn-oct-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'rev-1', title: 'OOP revision: 50 common interview questions with answers', completed: false },
          { id: 'rev-2', title: 'SQL revision: complex query practice', completed: false },
          { id: 'rev-3', title: 'DBMS revision: normalization and transaction scenarios', completed: false },
          { id: 'rev-4', title: 'OS revision: scheduling and deadlock problems', completed: false },
          { id: 'rev-5', title: 'CN revision: end-to-end scenario questions', completed: false },
          { id: 'rev-6', title: '3 mock technical interviews (peer or online platform)', completed: false },
          { id: 'rev-7', title: 'Identify and close 2–3 weak subjects', completed: false },
          { id: 'rev-8', title: 'Prepare concise 2-minute explanations for each subject', completed: false },
        ],
        resources: [
          { title: 'InterviewBit — Core CS Practice', url: 'https://www.interviewbit.com/', type: 'practice' },
          { title: 'GeeksForGeeks — CS Subjects', url: 'https://www.geeksforgeeks.org/', type: 'doc' },
        ],
        deliverable: 'Can answer any core CS interview question confidently. Mock interview scores improving.',
        estimatedHours: 45,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'Consolidation month. This is when placement readiness is confirmed and gaps are closed.',
      },
    ],
  },

  // ── TRACK 4: Engineering Tools & Professional Skills ─────────────────────
  {
    id: 'track4-eng-tools',
    name: 'Engineering Tools & Professional Skills',
    shortName: 'Eng Tools',
    description: 'Git, Linux, APIs, FastAPI, PostgreSQL, Docker, deployment, testing, and professional portfolio — the tools that make programming knowledge employable.',
    color: '#8b5cf6',
    isOptional: false,
    milestones: [
      {
        id: 'git-jan-2027',
        trackId: 'track4-eng-tools',
        title: 'Git & GitHub Fundamentals',
        targetMonth: 'Jan 2027',
        targetDate: '2027-01-15',
        status: 'upcoming',
        progress: 0,
        description: 'Learn Git version control and GitHub collaboration. Set up a professional GitHub profile with meaningful commit history.',
        whyLearn: 'Every software engineering job requires Git. GitHub is your public engineering portfolio — recruiters look at it.',
        prerequisites: [],
        unlocksProjectIds: ['proj-1-python'],
        topics: [
          { id: 'git-1', title: 'Git init, add, commit, status, log', completed: false },
          { id: 'git-2', title: 'Branching: create, switch, merge, rebase basics', completed: false },
          { id: 'git-3', title: 'Remote repositories: push, pull, fetch, clone', completed: false },
          { id: 'git-4', title: 'Pull requests and code review workflow', completed: false },
          { id: 'git-5', title: 'Conflict resolution', completed: false },
          { id: 'git-6', title: 'GitHub: profile, README, pinned repos, contributions', completed: false },
          { id: 'git-7', title: '.gitignore, GitHub Issues, Projects board', completed: false },
        ],
        resources: [
          { title: 'Pro Git book (free)', url: 'https://git-scm.com/book/en/v2', type: 'book' },
          { title: 'GitHub Docs', url: 'https://docs.github.com/', type: 'doc' },
        ],
        deliverable: 'Configured GitHub profile. All projects pushed with proper commit history.',
        estimatedHours: 12,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: true,
        placementRelevance: 'GitHub profile is reviewed in every hiring process. Essential professional skill.',
      },
      {
        id: 'linux-mar-2027',
        trackId: 'track4-eng-tools',
        title: 'Linux & Terminal Workflow',
        targetMonth: 'Mar 2027',
        targetDate: '2027-03-15',
        status: 'upcoming',
        progress: 0,
        description: 'Linux filesystem, terminal commands, permissions, processes, shell basics, package management, and environment variables for a productive development workflow.',
        whyLearn: 'Professional development happens on Linux. Servers run Linux. Knowing the terminal is non-negotiable.',
        prerequisites: ['git-jan-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'linux-1', title: 'Linux filesystem hierarchy: /, /home, /etc, /var, /usr', completed: false },
          { id: 'linux-2', title: 'Essential commands: ls, cd, cp, mv, rm, mkdir, cat, grep, find', completed: false },
          { id: 'linux-3', title: 'File permissions: chmod, chown, rwx notation', completed: false },
          { id: 'linux-4', title: 'Processes: ps, top, kill, background/foreground jobs', completed: false },
          { id: 'linux-5', title: 'Package management: apt / dnf basics', completed: false },
          { id: 'linux-6', title: 'Environment variables: export, PATH, .bashrc/.zshrc', completed: false },
          { id: 'linux-7', title: 'Shell scripting basics: variables, loops, conditions', completed: false },
          { id: 'linux-8', title: 'SSH, scp for remote access basics', completed: false },
        ],
        resources: [
          { title: 'The Linux Command Line (book, free PDF)', url: 'https://linuxcommand.org/tlcl.php', type: 'book' },
          { title: 'OverTheWire: Bandit (hands-on)', url: 'https://overthewire.org/wargames/bandit/', type: 'practice' },
        ],
        deliverable: 'Comfortable navigating Linux terminal. Can set up a dev environment from scratch.',
        estimatedHours: 15,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: false,
      },
      {
        id: 'api-may-2027',
        trackId: 'track4-eng-tools',
        title: 'Web & REST API Foundations',
        targetMonth: 'May 2027',
        targetDate: '2027-05-15',
        status: 'upcoming',
        progress: 0,
        description: 'HTTP protocol, REST architecture, JSON, status codes, authentication fundamentals, and API testing with Postman.',
        whyLearn: 'All modern software communicates over APIs. Understanding HTTP and REST is fundamental for backend and full-stack work.',
        prerequisites: ['linux-mar-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'api-1', title: 'HTTP: request/response cycle, headers, body, cookies', completed: false },
          { id: 'api-2', title: 'HTTP methods: GET, POST, PUT, PATCH, DELETE', completed: false },
          { id: 'api-3', title: 'HTTP status codes: 2xx, 3xx, 4xx, 5xx', completed: false },
          { id: 'api-4', title: 'REST architecture: statelessness, resources, endpoints', completed: false },
          { id: 'api-5', title: 'JSON: parsing, serialization, data types', completed: false },
          { id: 'api-6', title: 'Authentication: API keys, Basic auth, JWT overview', completed: false },
          { id: 'api-7', title: 'Postman: sending requests, testing APIs, environment variables', completed: false },
          { id: 'api-8', title: 'Consuming APIs with Python: requests library', completed: false },
        ],
        resources: [
          { title: 'MDN Web Docs — HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP', type: 'doc' },
          { title: 'Postman Learning Center', url: 'https://learning.postman.com/', type: 'doc' },
        ],
        deliverable: 'Can design a REST API on paper. Proficient with Postman. Understands auth flows.',
        estimatedHours: 15,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: false,
      },
      {
        id: 'fastapi-jul-2027',
        trackId: 'track4-eng-tools',
        title: 'FastAPI Backend Engineering',
        targetMonth: 'Jul 2027',
        targetDate: '2027-07-31',
        status: 'upcoming',
        progress: 0,
        description: 'Build real REST APIs with FastAPI: routing, request validation with Pydantic, error handling, middleware, authentication, testing, and auto-documentation.',
        whyLearn: 'FastAPI is modern Python backend. Building real APIs demonstrates backend engineering ability to employers.',
        prerequisites: ['api-may-2027', 'py-dec-2026'],
        unlocksProjectIds: ['proj-2-backend'],
        topics: [
          { id: 'fapi-1', title: 'FastAPI project setup, uvicorn, project structure', completed: false },
          { id: 'fapi-2', title: 'Path operations, route parameters, query parameters', completed: false },
          { id: 'fapi-3', title: 'Request body validation with Pydantic models', completed: false },
          { id: 'fapi-4', title: 'Response models, status codes, error handling', completed: false },
          { id: 'fapi-5', title: 'Dependency injection pattern in FastAPI', completed: false },
          { id: 'fapi-6', title: 'Authentication: OAuth2, JWT with FastAPI', completed: false },
          { id: 'fapi-7', title: 'API testing with pytest and httpx', completed: false },
          { id: 'fapi-8', title: 'Auto-documentation: Swagger UI, ReDoc', completed: false },
          { id: 'fapi-9', title: 'Background tasks and middleware', completed: false },
        ],
        resources: [
          { title: 'FastAPI Official Docs (excellent tutorial)', url: 'https://fastapi.tiangolo.com/', type: 'doc' },
          { title: 'Full Stack FastAPI Template', url: 'https://github.com/fastapi/full-stack-fastapi-template', type: 'doc' },
        ],
        deliverable: 'Working FastAPI project with auth, CRUD, testing, and documentation.',
        estimatedHours: 30,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: false,
        placementRelevance: 'Backend API skills are required for software development roles at tech companies.',
      },
      {
        id: 'postgres-aug-2027',
        trackId: 'track4-eng-tools',
        title: 'PostgreSQL & Database Integration',
        targetMonth: 'Aug 2027',
        targetDate: '2027-08-31',
        status: 'upcoming',
        progress: 0,
        description: 'PostgreSQL: schemas, relationships, indexes, transactions. SQLAlchemy ORM: models, relationships, migrations, queries, and database-backed applications.',
        whyLearn: 'PostgreSQL is the production-grade database of choice. ORM knowledge is required for real backend development.',
        prerequisites: ['fastapi-jul-2027', 'sql-jul-2027'],
        unlocksProjectIds: ['proj-2-backend'],
        topics: [
          { id: 'pg-1', title: 'PostgreSQL setup, psql CLI, pgAdmin basics', completed: false },
          { id: 'pg-2', title: 'Schema design: tables, constraints, data types', completed: false },
          { id: 'pg-3', title: 'Relationships: foreign keys, one-to-many, many-to-many', completed: false },
          { id: 'pg-4', title: 'Indexes: creating, analyzing with EXPLAIN ANALYZE', completed: false },
          { id: 'pg-5', title: 'Transactions in PostgreSQL: BEGIN, COMMIT, ROLLBACK', completed: false },
          { id: 'pg-6', title: 'SQLAlchemy Core and ORM: models, sessions, queries', completed: false },
          { id: 'pg-7', title: 'Alembic migrations: creating and applying schema changes', completed: false },
          { id: 'pg-8', title: 'Integrating PostgreSQL with FastAPI', completed: false },
        ],
        resources: [
          { title: 'PostgreSQL Official Docs', url: 'https://www.postgresql.org/docs/', type: 'doc' },
          { title: 'SQLAlchemy 2.0 Docs', url: 'https://docs.sqlalchemy.org/', type: 'doc' },
        ],
        deliverable: 'Database-backed FastAPI application with migrations, relationships, and transactions.',
        estimatedHours: 30,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: false,
      },
      {
        id: 'docker-sep-2027',
        trackId: 'track4-eng-tools',
        title: 'Docker & Deployment',
        targetMonth: 'Sep 2027',
        targetDate: '2027-09-30',
        status: 'upcoming',
        progress: 0,
        description: 'Docker containers, Dockerfiles, Docker Compose for multi-service apps, environment configuration, and basic cloud deployment.',
        whyLearn: 'Docker is the industry standard for packaging and deploying applications. Knowing it is expected in backend and DevOps roles.',
        prerequisites: ['postgres-aug-2027'],
        unlocksProjectIds: ['proj-2-backend'],
        topics: [
          { id: 'dock-1', title: 'Docker concepts: images, containers, layers', completed: false },
          { id: 'dock-2', title: 'Writing Dockerfiles: FROM, RUN, COPY, CMD, EXPOSE', completed: false },
          { id: 'dock-3', title: 'Docker Compose: multi-service setup (app + database)', completed: false },
          { id: 'dock-4', title: 'Environment variables and .env file management', completed: false },
          { id: 'dock-5', title: 'Docker volumes for persistent data', completed: false },
          { id: 'dock-6', title: 'Basic CI/CD: GitHub Actions for automated tests and build', completed: false },
          { id: 'dock-7', title: 'Cloud deployment: Railway, Render, or Fly.io (one platform)', completed: false },
          { id: 'dock-8', title: 'Application logging and basic monitoring', completed: false },
        ],
        resources: [
          { title: 'Docker Official Docs', url: 'https://docs.docker.com/', type: 'doc' },
          { title: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions', type: 'doc' },
        ],
        deliverable: 'Application containerized with Docker Compose, deployed to cloud, with CI/CD pipeline.',
        estimatedHours: 25,
        category: 'must-have',
        isOptional: false,
        isCriticalPath: false,
        placementRelevance: 'Docker knowledge is expected at backend and DevOps roles. Deployment shows engineering maturity.',
      },
    ],
  },

  // ── TRACK 5: Optional AI/ML Specialization ───────────────────────────────
  {
    id: 'track5-aiml',
    name: 'AI/ML Specialization (Optional)',
    shortName: 'AI/ML',
    description: 'Mathematics, data analysis, classical ML, deep learning, and advanced AI engineering. Start after placement fundamentals are secure.',
    color: '#ec4899',
    isOptional: true,
    milestones: [
      {
        id: 'ml-math-2028',
        trackId: 'track5-aiml',
        title: 'Mathematics for Machine Learning',
        targetMonth: 'Jan 2028',
        targetDate: '2028-01-31',
        status: 'upcoming',
        progress: 0,
        description: 'Linear algebra, probability, statistics, calculus, and optimization — the mathematical foundations of machine learning.',
        whyLearn: 'Understanding the math behind ML algorithms allows you to debug models, choose appropriate methods, and explain results to interviewers.',
        prerequisites: ['cs-revise-nov-2027'],
        unlocksProjectIds: [],
        topics: [
          { id: 'ml-m1', title: 'Linear algebra: vectors, matrices, operations, eigenvalues', completed: false },
          { id: 'ml-m2', title: 'Probability: distributions, Bayes theorem, conditional probability', completed: false },
          { id: 'ml-m3', title: 'Statistics: mean, variance, hypothesis testing, confidence intervals', completed: false },
          { id: 'ml-m4', title: 'Calculus: derivatives, gradients, chain rule for backpropagation', completed: false },
          { id: 'ml-m5', title: 'Optimization: gradient descent variants, convexity', completed: false },
        ],
        resources: [
          { title: 'Mathematics for Machine Learning (Deisenroth — free PDF)', url: 'https://mml-book.github.io/', type: 'book' },
          { title: '3Blue1Brown — Linear Algebra & Calculus (YouTube)', url: 'https://www.3blue1brown.com/', type: 'course' },
        ],
        deliverable: 'Can derive gradient descent. Understands matrix operations. Comfortable with probability.',
        estimatedHours: 60,
        category: 'optional',
        isOptional: true,
        isCriticalPath: false,
        placementRelevance: 'Required for ML/AI engineer roles. Not needed for general software engineering.',
      },
      {
        id: 'ml-data-2028',
        trackId: 'track5-aiml',
        title: 'Data Analysis & NumPy/Pandas',
        targetMonth: 'Feb 2028',
        targetDate: '2028-02-29',
        status: 'upcoming',
        progress: 0,
        description: 'NumPy arrays, Pandas DataFrames, data cleaning, exploratory data analysis, and Matplotlib visualization.',
        whyLearn: 'Data analysis is the first practical step in any ML project. Real datasets need cleaning and exploration before modeling.',
        prerequisites: ['ml-math-2028'],
        unlocksProjectIds: [],
        topics: [
          { id: 'ml-d1', title: 'NumPy: arrays, broadcasting, vectorized operations', completed: false },
          { id: 'ml-d2', title: 'Pandas: Series, DataFrame, indexing, merging, groupby', completed: false },
          { id: 'ml-d3', title: 'Data cleaning: missing values, duplicates, outliers, type conversion', completed: false },
          { id: 'ml-d4', title: 'Matplotlib and Seaborn: charts, distributions, heatmaps', completed: false },
          { id: 'ml-d5', title: 'Exploratory data analysis on a real dataset (Kaggle/UCI)', completed: false },
        ],
        resources: [
          { title: 'Kaggle — Pandas Course (free)', url: 'https://www.kaggle.com/learn/pandas', type: 'course' },
          { title: 'Python Data Science Handbook (Jake VanderPlas)', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/', type: 'book' },
        ],
        deliverable: 'Complete EDA project on a real dataset. Jupyter notebook with visualizations on GitHub.',
        estimatedHours: 30,
        category: 'optional',
        isOptional: true,
        isCriticalPath: false,
      },
      {
        id: 'ml-classical-2028',
        trackId: 'track5-aiml',
        title: 'Classical Machine Learning',
        targetMonth: 'Mar–Apr 2028',
        targetDate: '2028-04-30',
        status: 'upcoming',
        progress: 0,
        description: 'Supervised and unsupervised learning: regression, classification, clustering, feature engineering, model evaluation, and scikit-learn.',
        whyLearn: 'Classical ML is still used in industry. Understanding it deeply makes deep learning more understandable.',
        prerequisites: ['ml-data-2028'],
        unlocksProjectIds: [],
        topics: [
          { id: 'ml-c1', title: 'Linear regression, logistic regression', completed: false },
          { id: 'ml-c2', title: 'Decision trees, random forests, gradient boosting', completed: false },
          { id: 'ml-c3', title: 'K-means, DBSCAN, hierarchical clustering', completed: false },
          { id: 'ml-c4', title: 'Feature engineering, scaling, encoding', completed: false },
          { id: 'ml-c5', title: 'Model evaluation: accuracy, F1, ROC-AUC, cross-validation', completed: false },
          { id: 'ml-c6', title: 'Bias-variance tradeoff, overfitting, regularization', completed: false },
          { id: 'ml-c7', title: 'Scikit-learn pipeline and model selection', completed: false },
          { id: 'ml-c8', title: 'ML project end-to-end on a real dataset', completed: false },
        ],
        resources: [
          { title: 'Hands-On Machine Learning (Géron)', url: '', type: 'book' },
          { title: 'Kaggle ML courses', url: 'https://www.kaggle.com/learn', type: 'course' },
        ],
        deliverable: 'End-to-end ML project with preprocessing, model comparison, and evaluation on GitHub.',
        estimatedHours: 70,
        category: 'optional',
        isOptional: true,
        isCriticalPath: false,
      },
      {
        id: 'ml-deep-2028',
        trackId: 'track5-aiml',
        title: 'Deep Learning — Neural Networks & PyTorch',
        targetMonth: 'May–Jun 2028',
        targetDate: '2028-06-30',
        status: 'upcoming',
        progress: 0,
        description: 'Neural networks, backpropagation, optimizers, PyTorch fundamentals, CNNs, and sequence models.',
        whyLearn: 'Deep learning is the foundation of modern AI/ML. PyTorch is the industry-standard framework for research and production.',
        prerequisites: ['ml-classical-2028'],
        unlocksProjectIds: ['proj-3-specialization'],
        topics: [
          { id: 'ml-dl1', title: 'Perceptrons, activation functions, feedforward networks', completed: false },
          { id: 'ml-dl2', title: 'Backpropagation and gradient descent in neural networks', completed: false },
          { id: 'ml-dl3', title: 'PyTorch: tensors, autograd, nn.Module', completed: false },
          { id: 'ml-dl4', title: 'Training loop: forward pass, loss, optimizer, backward pass', completed: false },
          { id: 'ml-dl5', title: 'CNNs: convolution, pooling, classification tasks', completed: false },
          { id: 'ml-dl6', title: 'Transfer learning: using pretrained models', completed: false },
          { id: 'ml-dl7', title: 'Sequence models: RNNs, LSTMs, GRUs (overview)', completed: false },
          { id: 'ml-dl8', title: 'Regularization: dropout, batch norm, data augmentation', completed: false },
        ],
        resources: [
          { title: 'fast.ai Practical Deep Learning (free)', url: 'https://course.fast.ai/', type: 'course' },
          { title: 'PyTorch Official Tutorials', url: 'https://pytorch.org/tutorials/', type: 'doc' },
        ],
        deliverable: 'Image classification or text classification project with PyTorch, deployed or demonstrated.',
        estimatedHours: 80,
        category: 'optional',
        isOptional: true,
        isCriticalPath: false,
      },
      {
        id: 'ml-advanced-2028',
        trackId: 'track5-aiml',
        title: 'Advanced AI Engineering — Transformers & LLMs',
        targetMonth: 'Jul–Aug 2028',
        targetDate: '2028-08-31',
        status: 'upcoming',
        progress: 0,
        description: 'Transformers, attention mechanisms, LLMs, fine-tuning, RAG systems, and LLM application architecture.',
        whyLearn: 'LLMs and transformer-based AI are defining the next decade of software. Understanding and building with them opens AI engineer roles.',
        prerequisites: ['ml-deep-2028'],
        unlocksProjectIds: ['proj-3-specialization'],
        topics: [
          { id: 'ml-a1', title: 'Attention mechanism: self-attention, multi-head attention', completed: false },
          { id: 'ml-a2', title: 'Transformer architecture: encoder, decoder, BERT vs GPT', completed: false },
          { id: 'ml-a3', title: 'Hugging Face: transformers library, datasets, tokenizers', completed: false },
          { id: 'ml-a4', title: 'Fine-tuning pre-trained models for custom tasks', completed: false },
          { id: 'ml-a5', title: 'RAG: retrieval-augmented generation architecture', completed: false },
          { id: 'ml-a6', title: 'LLM application development with LangChain or LlamaIndex', completed: false },
          { id: 'ml-a7', title: 'LLM evaluation: benchmarks, metrics, prompt engineering', completed: false },
          { id: 'ml-a8', title: 'LLM inference optimization and deployment basics', completed: false },
        ],
        resources: [
          { title: 'Andrej Karpathy — Neural Networks Zero to Hero (YouTube)', url: 'https://youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ', type: 'course' },
          { title: 'Hugging Face Course (free)', url: 'https://huggingface.co/learn/nlp-course/', type: 'course' },
        ],
        deliverable: 'RAG system or fine-tuned model project with documentation. Advanced: deploy as a live demo.',
        estimatedHours: 80,
        category: 'optional',
        isOptional: true,
        isCriticalPath: false,
        notes: 'CUDA, distributed training, and Kubernetes are advanced optional topics beyond this milestone.',
      },
    ],
  },
];

// ── Professional Tools Checklist ──────────────────────────────────────────

export const INITIAL_PROF_TOOLS: ProfToolItem[] = [
  { id: 'tool-git', name: 'Git', category: 'vcs', whyItMatters: 'Version control — used in every software job', targetMonth: 'Jan 2027', targetDate: '2027-01-15', status: 'upcoming', progress: 0, prerequisiteIds: [], learningResources: ['Pro Git (free book)', 'GitHub Docs'], practicalExercise: 'Push all projects with proper commit history and branching', completionCriteria: 'Comfortable with branching, PRs, conflict resolution', estimatedHours: 8, isToolNotCourse: true },
  { id: 'tool-github', name: 'GitHub', category: 'vcs', whyItMatters: 'Public engineering portfolio. Recruiters check it.', targetMonth: 'Jan 2027', targetDate: '2027-01-20', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-git'], learningResources: ['GitHub Docs', 'GitHub Skills'], practicalExercise: 'Polished profile: bio, pinned repos, contribution graph', completionCriteria: 'Professional GitHub profile with 3+ repos and meaningful contributions', estimatedHours: 4, isToolNotCourse: false },
  { id: 'tool-vscode', name: 'VS Code & IDE Workflow', category: 'ide', whyItMatters: 'Productive development environment', targetMonth: 'Nov 2026', targetDate: '2026-11-30', status: 'ongoing', progress: 60, prerequisiteIds: [], learningResources: ['VS Code Docs', 'VS Code tips videos'], practicalExercise: 'Configure extensions: Python, Pylance, GitLens, Prettier', completionCriteria: 'Efficient: debugging, extensions, shortcuts, integrated terminal', estimatedHours: 4, isToolNotCourse: true },
  { id: 'tool-linux', name: 'Linux & Terminal', category: 'os-tools', whyItMatters: 'Servers run Linux. Professional dev environment.', targetMonth: 'Mar 2027', targetDate: '2027-03-15', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-git'], learningResources: ['The Linux Command Line (free book)', 'OverTheWire Bandit'], practicalExercise: 'Set up WSL2 or dual-boot. Navigate, script, manage permissions.', completionCriteria: 'Comfortable in terminal for all dev tasks. No need for GUI file manager.', estimatedHours: 12, isToolNotCourse: true },
  { id: 'tool-debugging', name: 'Debugging', category: 'ide', whyItMatters: 'Most engineering time is spent debugging. Critical skill.', targetMonth: 'Feb 2027', targetDate: '2027-02-28', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-vscode'], learningResources: ['Python debugger (pdb)', 'VS Code debugger docs'], practicalExercise: 'Debug 5 real bugs using breakpoints, watch variables, call stack', completionCriteria: 'Can systematically locate and fix bugs without random print statements', estimatedHours: 6, isToolNotCourse: true },
  { id: 'tool-testing', name: 'Unit & Integration Testing', category: 'ide', whyItMatters: 'Software quality. Interviewers value test-aware engineers.', targetMonth: 'Apr 2027', targetDate: '2027-04-30', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-debugging'], learningResources: ['pytest docs', 'Python unittest docs'], practicalExercise: 'Write tests for Project 1. Achieve >80% coverage on core logic.', completionCriteria: 'Can write meaningful unit tests. Uses fixtures, mocking, parametrize.', estimatedHours: 10, isToolNotCourse: true },
  { id: 'tool-postman', name: 'Postman & API Testing', category: 'web-api', whyItMatters: 'API testing tool used in every backend engineering role', targetMonth: 'May 2027', targetDate: '2027-05-15', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-linux'], learningResources: ['Postman Learning Center'], practicalExercise: 'Create a Postman collection for a public API. Test all endpoints.', completionCriteria: 'Can test any REST API, set environment variables, and write basic tests', estimatedHours: 4, isToolNotCourse: true },
  { id: 'tool-fastapi', name: 'FastAPI', category: 'backend', whyItMatters: 'Modern Python backend framework. Production-grade.', targetMonth: 'Jul 2027', targetDate: '2027-07-31', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-postman'], learningResources: ['FastAPI Official Docs (excellent)'], practicalExercise: 'Build a REST API with auth, CRUD, validation, and auto-docs', completionCriteria: 'Working FastAPI project with JWT auth, Pydantic models, and pytest tests', estimatedHours: 25, isToolNotCourse: false },
  { id: 'tool-postgres', name: 'PostgreSQL', category: 'database', whyItMatters: 'Production-grade relational database. Industry standard.', targetMonth: 'Aug 2027', targetDate: '2027-08-31', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-fastapi'], learningResources: ['PostgreSQL Docs', 'SQLAlchemy Docs'], practicalExercise: 'Design and implement a database schema for Project 2', completionCriteria: 'Database-backed FastAPI app with migrations, foreign keys, and indexes', estimatedHours: 20, isToolNotCourse: false },
  { id: 'tool-docker', name: 'Docker', category: 'devops', whyItMatters: 'Container standard for packaging and deploying apps', targetMonth: 'Sep 2027', targetDate: '2027-09-30', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-postgres'], learningResources: ['Docker Official Docs', 'Docker Curriculum'], practicalExercise: 'Containerize Project 2 with Docker Compose (app + DB)', completionCriteria: 'App runs in Docker. Docker Compose file written. Can explain images vs containers.', estimatedHours: 15, isToolNotCourse: false },
  { id: 'tool-cicd', name: 'CI/CD (GitHub Actions)', category: 'devops', whyItMatters: 'Automated testing and deployment pipeline', targetMonth: 'Sep 2027', targetDate: '2027-09-30', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-docker'], learningResources: ['GitHub Actions Docs'], practicalExercise: 'Set up GitHub Actions: run tests on push, build Docker image on merge', completionCriteria: 'Automated test + build pipeline in at least one project', estimatedHours: 8, isToolNotCourse: true },
  { id: 'tool-cloud', name: 'Cloud Hosting & Deployment', category: 'devops', whyItMatters: 'Shows ability to ship software, not just write it', targetMonth: 'Oct 2027', targetDate: '2027-10-15', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-cicd'], learningResources: ['Railway.app', 'Render.com', 'Fly.io docs'], practicalExercise: 'Deploy Project 2 to cloud with env vars, persistent DB, and live URL', completionCriteria: 'Publicly accessible application URL. Deployment automated through CI/CD.', estimatedHours: 8, isToolNotCourse: true },
  { id: 'tool-portfolio', name: 'Developer Portfolio Website', category: 'professional', whyItMatters: 'Central presentation of your engineering work to recruiters', targetMonth: 'Nov 2027', targetDate: '2027-11-30', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-cloud'], learningResources: ['GitHub Pages', 'Vercel + Next.js basics'], practicalExercise: 'Build and deploy personal portfolio with About, Projects, GitHub links', completionCriteria: 'Live portfolio website. Professional design. Links to all projects.', estimatedHours: 20, isToolNotCourse: false },
  { id: 'tool-resume', name: 'Resume', category: 'professional', whyItMatters: 'Your single-page engineering pitch. Must be recruiter-ready.', targetMonth: 'Nov 2027', targetDate: '2027-11-30', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-portfolio'], learningResources: ["Jake's Resume Template (LaTeX)", 'Resume.io'], practicalExercise: 'Write and iterate resume. Get peer review. Apply ATS checklist.', completionCriteria: "Single-page ATS-friendly resume. 2–3 projects with impact metrics. CGPA included.", estimatedHours: 8, isToolNotCourse: false },
  { id: 'tool-linkedin', name: 'LinkedIn Profile', category: 'professional', whyItMatters: 'Recruiters find candidates on LinkedIn. Active presence matters.', targetMonth: 'Dec 2027', targetDate: '2027-12-15', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-resume'], learningResources: ['LinkedIn career help resources'], practicalExercise: 'Complete LinkedIn profile. Connect with professors, peers, and alumni.', completionCriteria: 'Complete profile with all sections. Actively connected network.', estimatedHours: 4, isToolNotCourse: false },
  { id: 'tool-leetcode', name: 'LeetCode Practice Schedule', category: 'professional', whyItMatters: 'Placement coding assessment platform. Must be practiced.', targetMonth: 'Jun 2027', targetDate: '2027-06-30', status: 'upcoming', progress: 0, prerequisiteIds: [], learningResources: ['LeetCode.com', 'NeetCode 150'], practicalExercise: 'Solve 3 problems per week consistently after DSA milestones begin', completionCriteria: '150+ problems solved. Consistent weekly practice. Timed assessments completed.', estimatedHours: 100, isToolNotCourse: false },
  { id: 'tool-sysdesign', name: 'System Design Fundamentals', category: 'professional', whyItMatters: 'System design rounds at product companies for fresher+', targetMonth: 'Dec 2027', targetDate: '2027-12-31', status: 'upcoming', progress: 0, prerequisiteIds: ['tool-cloud', 'tool-postgres'], learningResources: ['System Design Primer (GitHub)', 'ByteByteGo YouTube'], practicalExercise: 'Design 5 systems on paper: URL shortener, chat, rate limiter, etc.', completionCriteria: 'Can walk through a system design in 30 minutes. Knows CAP theorem and tradeoffs.', estimatedHours: 30, isToolNotCourse: false },
];
