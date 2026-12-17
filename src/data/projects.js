// Allowed statuses: 'Live' | 'Deployed' | 'In Development' | 'Completed' | 'Flagship'

export const projectsData = [
  {
    slug: 'inventory-management-system',
    title: 'InventoryPro — Inventory Management System',
    subtitle: 'Multi-City Store & Godown Management Dashboard',
    category: 'Full-Stack',
    tags: ['React', 'Node.js', 'MySQL', 'Google Cloud'],
    featured: true,
    status: 'Live',
    // TODO(abhishek): confirm my employer allows sharing the 100+ users / 5 cities figures
    role: 'Full-Stack Developer (Software Engineering Intern, Sologix Energy)',
    detailRole: 'Full-Stack Developer (Software Engineering Intern)',
    detailCompanyLabel: 'a renewable energy company',
    detailClientLabel: 'Renewable energy company (private)',
    timeline: '2026 – present',
    internshipNote: 'Built during my internship at Sologix Energy',
    detailInternshipNote: 'Built during my software engineering internship',
    isPrivate: true,
    description:
      'A multi-location inventory and store management dashboard used daily by 100+ people across 5 cities (Ranchi, Jamshedpur, Patna, Hazaribagh, Daltonganj).',
    overview:
      'Built end-to-end during my Software Engineering Internship at Sologix Energy Private Limited, InventoryPro is a centralized web dashboard for managing product stock across multiple godowns (warehouses) and store locations.',
    detailOverview:
      'Built end-to-end during my software engineering internship for a renewable energy company, this centralized web dashboard manages product stock across multiple godowns (warehouses) and locations. It replaces manual stock tracking with a single source of truth—from catalog and role-based analytics to delivery challan paperwork.',
    problem:
      'Stock was tracked manually across several locations, which made it hard to know what was available, where it was, and who moved it.',
    solution:
      'Built a centralized system with a product catalog, godown-wise stock, serial-number tracking on every stock in and out, role-based operational analytics, automatic delivery challan generation, and a full audit trail.',
    features: [
      'Product catalog with SKUs and branch-level stock visibility',
      'Multi-godown stock management and real-time inventory updates',
      'Stock in / stock out with serial number tracking',
      'Role-based user access and operational analytics dashboard',
      'Delivery challan PDF generation',
      'Audit ledger and activity logs for accountability',
      'Automated nightly database backups to Google Drive (7-day retention)',
      'In active use by 100+ people across Ranchi, Jamshedpur, Patna, Hazaribagh and Daltonganj',
    ],
    techStack: [
      'React 18',
      'Vite',
      'Node.js',
      'Express',
      'Sequelize',
      'MySQL',
      'PM2',
      'Nginx',
      'Google Cloud VM',
      'rclone',
    ],
    metrics: ['100+ Daily Users', '5 Cities Live', 'Sologix Energy'],
    detailMetrics: ['100+ Daily Users', '5 Cities Live', 'Private Client'],
    screenshots: [
      { title: 'Multi-Godown Stock Overview', caption: 'Dummy data preview — warehouse stock matrix' },
      { title: 'Delivery Challan & Audit Ledger', caption: 'Dummy data preview — PDF generation & logs' },
    ],
    github: '',
    live: '',
  },
  {
    slug: 'lead-manager-crm',
    title: 'Lead Manager CRM',
    subtitle: 'Full-Stack / Web App',
    category: 'Full-Stack',
    tags: ['CRM', 'Database Design', 'Full-Stack'],
    featured: true,
    status: 'Live',
    role: 'Full-Stack Developer (Software Engineering Intern, Sologix Energy)',
    detailRole: 'Full-Stack Developer (Software Engineering Intern)',
    detailCompanyLabel: 'a renewable energy company',
    detailClientLabel: 'Renewable energy company (private)',
    timeline: '2026 – present',
    internshipNote: 'Built during my internship at Sologix Energy',
    detailInternshipNote: 'Built during my software engineering internship',
    isPrivate: true,
    description:
      'A live, fully developed CRM in active use for tracking leads, proposals, follow-ups and conversions, with a dedicated reseller proposal and invoicing flow.',
    overview:
      'Built and deployed during my Software Engineering Internship at Sologix Energy, Lead Manager CRM is live in production and follows a customer from first enquiry through proposal and follow-up to final conversion, with role-based access for the sales team.',
    detailOverview:
      'Built and deployed during my software engineering internship for a renewable energy company, this live lead management system follows a customer from first enquiry through proposal and follow-up to final conversion, with role-based access for the sales team.',
    problem:
      'Leads, customers and proposals were spread across spreadsheets and ledgers, so follow-ups were missed and there was no clear view of the sales pipeline.',
    solution:
      'Designed a normalized 8-table database (user, user_permission, customer, product, proposal, followup, conversion, notification) and built complete workflows on top of it. Existing customer, project and pipeline data from Excel and CSV files has been imported into the live production system.',
    features: [
      'Role-based user permissions',
      'Lead, customer and product management',
      'Proposal creation and tracking',
      'Follow-up scheduling with notifications',
      'Conversion tracking across the pipeline',
      'Reseller proposal flow: a separate proposal type for resellers, with its own item table (item code, price, quantity), 4 items added at a time, auto-filled product details and an auto-calculated total',
      'Invoice generation from reseller proposals',
      'Bulk import of existing customer and pipeline data from Excel / CSV',
    ],
    // TODO(abhishek): confirm exact techStack for Lead Manager CRM
    techStack: ['React', 'Node.js', 'Express', 'MySQL'],
    metrics: ['8-Table Schema', 'Reseller Flow', 'Excel/CSV Import'],
    screenshots: [
      { title: 'Sales Pipeline & Follow-Ups', caption: 'Dummy data preview — lead conversion stages' },
      { title: 'Reseller Proposal & Invoice Builder', caption: 'Dummy data preview — 4-row auto-calculated item table' },
    ],
    github: '',
    live: '',
  },
  {
    slug: 'railconnect',
    title: 'RailConnect',
    subtitle: 'Full-Stack Railway Booking Platform (Flagship)',
    category: 'Full-Stack',
    tags: ['SPRING BOOT', 'REACT', 'MYSQL'],
    featured: true,
    status: 'Flagship',
    description:
      'High-concurrency railway reservation platform featuring live seat availability, dynamic fare calculation, PNR generation, and role-based admin route management.',
    overview:
      'RailConnect was engineered to handle concurrent ticket bookings without race conditions. Using Spring Boot transactional boundaries and pessimistic locking in MySQL, passengers can search routes, inspect coach layouts, book seats, and download PNR tickets in real time.',
    features: [
      'Real-time train search, coach-wise seat matrix, and dynamic fare engine',
      'ACID-compliant booking transactions preventing double-booking under concurrency',
      'JWT authentication with separate Passenger and Admin dashboards',
      'Automated PNR generation, cancellation refunds, and booking history',
    ],
    metrics: ['ACID Transactions', 'JWT Auth', 'Live Seat Map'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'online-general-store',
    title: 'Online General Store',
    subtitle: 'Full-Stack E-Commerce & POS Platform',
    category: 'Full-Stack',
    tags: ['SPRING BOOT', 'REACT', 'UPI / COD'],
    featured: true,
    status: 'Deployed',
    description:
      'Complete retail and e-commerce solution with an inventory POS dashboard, live customer chat, coupon engine, order tracking, returns, and UPI + COD checkout.',
    overview:
      'Built to bridge local retail stores with online ordering, Online General Store combines a customer storefront with a staff Point-of-Sale (POS) and inventory management backend powered by Spring Boot and MySQL.',
    features: [
      'POS billing dashboard with barcode/SKU quick-search and stock alerts',
      'UPI and Cash on Delivery (COD) checkout with coupon validation',
      'Live customer support chat, order status timeline, and return requests',
      'Product recommendations and sales analytics charts for store admins',
    ],
    metrics: ['12+ Retail Modules', 'Admin Analytics', 'UPI Checkout'],
    github: 'https://github.com/abhishek-dev27/online-general-store',
    live: '',
  },
  {
    slug: 'nexus-board',
    title: 'NEXUS BOARD',
    subtitle: 'AI-Powered Kanban Workspace',
    category: 'AI & ML',
    tags: ['REACT', 'GEMINI API', 'DRAG & DROP'],
    featured: true,
    status: 'Completed',
    description:
      'Intelligent Kanban workspace where autonomous AI agents scan sprint backlogs, prioritize tickets, summarize blockers, and stream reasoning logs inside task cards.',
    overview:
      'NEXUS BOARD reimagines sprint planning by embedding AI triage directly into the Kanban board. Teams can drop tasks across columns while an integrated Gemini API agent evaluates priority, suggests subtasks, and logs its reasoning transparently.',
    features: [
      'Interactive Kanban columns with smooth drag-and-drop and keyboard shortcuts',
      'Autonomous backlog scanner powered by Gemini API streaming responses',
      'Automated blocker detection and sprint workload balancing',
      'Real-time reasoning trace drawer inside each task card',
    ],
    metrics: ['AI Backlog Triage', 'Streaming Logs', 'Keyboard-First'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'job-scam-detector',
    title: 'Job Scam Detector',
    subtitle: 'ML Fraudulent Posting Classifier',
    category: 'AI & ML',
    tags: ['PYTHON', 'SCIKIT-LEARN', 'FASTAPI'],
    featured: true,
    status: 'In Development',
    description:
      'Machine learning pipeline trained on the EMSCAD dataset using TF-IDF vectorization and Logistic Regression to flag fraudulent job listings with high precision.',
    overview:
      'Job seekers frequently encounter deceptive postings. Job Scam Detector analyzes job descriptions, salary anomalies, and company metadata using NLP feature extraction and classification to return a confidence score and risk explanation.',
    features: [
      'Text preprocessing and TF-IDF n-gram extraction pipeline',
      'Logistic Regression classifier trained and evaluated on EMSCAD',
      'Full pytest unit and integration test suite for model reliability',
      'FastAPI inference endpoint ready for Spring Boot / React integration',
    ],
    metrics: ['TF-IDF + LogReg', 'EMSCAD Dataset', 'pytest Suite'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'examguard-ai',
    title: 'ExamGuard AI',
    subtitle: 'AI-Powered Remote Exam Proctoring',
    category: 'AI & ML',
    tags: ['AI', 'NODE.JS', 'TENSORFLOW.JS'],
    featured: false,
    status: 'Completed',
    description:
      'Secure online testing platform engineered with Node.js, TensorFlow.js, and face-api.js for real-time AI webcam proctoring and automated grading.',
    overview:
      'ExamGuard AI prevents cheating during remote examinations by monitoring webcam feeds in real time using TensorFlow.js and face-api.js while automatically grading objective assessments.',
    features: [
      'Real-time AI webcam proctoring with face-api.js and TensorFlow.js',
      'Automated test evaluation and integrity event logging',
      'Secure Node.js backend architecture for remote exam sessions',
    ],
    metrics: ['TensorFlow.js', 'Face Detection', 'Auto Grading'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'shopverse-ecommerce',
    title: 'ShopVerse E-Commerce',
    subtitle: 'MERN Stack Shopping Platform',
    category: 'Full-Stack',
    tags: ['REACT', 'EXPRESS', 'MONGODB'],
    featured: false,
    status: 'Completed',
    description:
      'Full-stack e-commerce platform built with React, Vite, Express, and MongoDB featuring JWT authentication, product search, cart, checkout, and admin dashboard.',
    overview:
      'ShopVerse delivers a complete online shopping experience with customer authentication, responsive catalog search, persistent cart state, and an admin panel for inventory and order tracking.',
    features: [
      'JWT-based user authentication and protected checkout flow',
      'Dynamic product search, category filtering, and shopping cart',
      'Admin dashboard for product CRUD and order management',
    ],
    metrics: ['JWT Auth', 'MongoDB', 'Admin Dashboard'],
    github: 'https://github.com/abhishek-dev27/shopverse-ecommerce',
    live: '',
  },
  {
    slug: 'taskflow-management-system',
    title: 'TaskFlow Management System',
    subtitle: 'Kanban, Pomodoro & Analytics Suite',
    category: 'Frontend',
    tags: ['REACT', 'VITE', 'KANBAN'],
    featured: false,
    status: 'Completed',
    description:
      'Task management system featuring a Kanban board, Analytics dashboard, Calendar view, Pomodoro productivity timer, and dynamic task categorization.',
    overview:
      'Built with React and Vite for fast, responsive productivity workflows, TaskFlow combines visual Kanban task boards with time-tracking and analytical charts.',
    features: [
      'Interactive Kanban board with dynamic task categorization',
      'Built-in Pomodoro timer and Calendar schedule view',
      'Productivity analytics dashboard for completed tasks',
    ],
    metrics: ['Kanban Board', 'Pomodoro Timer', 'Analytics'],
    github: 'https://github.com/abhishek-dev27/TaskFlow-Task-Management-System',
    live: '',
  },
  {
    slug: 'blog-platform-with-comments',
    title: 'Blog Platform with Comments',
    subtitle: 'Full-Stack Publishing & Discussion App',
    category: 'Full-Stack',
    tags: ['EXPRESS', 'REACT', 'SQLITE'],
    featured: false,
    status: 'Completed',
    description:
      'Full-stack blog platform built with Express, React, and SQLite featuring JWT authentication and full CRUD operations for posts and nested comments.',
    overview:
      'A clean publishing platform allowing authors to write, edit, and manage articles while authenticated readers engage through real-time comment threads.',
    features: [
      'JWT authentication for authors and readers',
      'Full CRUD APIs for blog posts and comments backed by SQLite',
      'Responsive reading experience',
    ],
    metrics: ['JWT Auth', 'SQLite CRUD', 'Comments'],
    github: 'https://github.com/abhishek-dev27/Blog-Platform-with-Comments',
    live: '',
  },
  {
    slug: 'tutorhub-dashboard',
    title: 'TutorHub Dashboard',
    subtitle: 'Educator Operations & Student Analytics',
    category: 'Full-Stack',
    tags: ['REACT', 'EXPRESS', 'RECHARTS'],
    featured: false,
    status: 'Completed',
    description:
      'React and Express dashboard built to streamline educator operations, manage student/parent data, and visualize progress with Recharts and Helmet security.',
    overview:
      'TutorHub centralizes student attendance, progress metrics, and parent communication inside a secure Express and React web application.',
    features: [
      'Dynamic student progress visualization using Recharts',
      'Express API routes hardened with Helmet security headers',
      'Centralized student and parent record management',
    ],
    metrics: ['Recharts UI', 'Helmet Security', 'REST API'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'nextrack-indian-railways',
    title: 'NexTrack | Indian Railways',
    subtitle: 'Live Train Tracking Dashboard',
    category: 'Frontend',
    tags: ['VANILLA JS', 'DOM', 'UI/UX'],
    featured: false,
    status: 'Completed',
    description:
      'Live-tracking railway dashboard built with Vanilla JS, DOM manipulation, and a glassmorphism UI rendering realistic train routes, schedules, and coach positions.',
    overview:
      'NexTrack simulates live Indian Railways tracking with a dynamic mock data generator for route timelines, station halts, and coach position layouts.',
    features: [
      'Dynamic mock data generator for live train routes and schedules',
      'Interactive coach position and station halt visualizer',
      'Zero-dependency Vanilla JS and CSS glassmorphism interface',
    ],
    metrics: ['Vanilla JS', 'Live Schedules', 'Coach Map'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'attendance-nexus',
    title: 'Attendance Nexus',
    subtitle: 'Smart Student Attendance Calculator',
    category: 'Frontend',
    tags: ['WEB APP', 'RESPONSIVE UI', 'JAVASCRIPT'],
    featured: false,
    status: 'Completed',
    description:
      'Responsive web app helping students calculate the exact number of classes needed to reach their target attendance percentage instantaneously as they type.',
    overview:
      'Designed for college students to track subject-wise attendance and plan leaves without falling below minimum percentage requirements.',
    features: [
      'Instant real-time calculation as you type attended/total classes',
      'Clear mobile-first responsive UI for quick daily checks',
      'Target percentage threshold planner',
    ],
    metrics: ['Instant Calc', 'Mobile-First', 'Zero Latency'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
  {
    slug: 'oxford-public-school',
    title: 'Oxford Public School',
    subtitle: 'SEO-Optimized Interactive Landing Page',
    category: 'Frontend',
    tags: ['HTML5 CANVAS', 'ANIMATIONS', 'SEO'],
    featured: false,
    status: 'Completed',
    description:
      'SEO-optimized school landing page featuring custom HTML5 Canvas particle systems and magnetic button physics.',
    overview:
      'Crafted an engaging web presence for Oxford Public School combining fast-loading semantic markup with custom interactive Canvas effects.',
    features: [
      'Custom HTML5 Canvas particle system and smooth scroll animations',
      'Magnetic button physics and responsive mobile navigation',
      'SEO metadata and accessible semantic structure',
    ],
    metrics: ['HTML5 Canvas', 'SEO Optimized', '60fps Motion'],
    github: 'https://github.com/abhishek-dev27',
    live: '',
  },
];

export function getProjectDetailView(project) {
  if (!project) return null;
  return {
    ...project,
    role: project.detailRole || project.role,
    internshipNote: project.detailInternshipNote || project.internshipNote,
    clientLabel: project.detailClientLabel || null,
    overview: project.detailOverview || project.overview,
    problem: project.detailProblem || project.problem,
    solution: project.detailSolution || project.solution,
    features: project.detailFeatures || project.features,
    metrics: project.detailMetrics || project.metrics,
  };
}
