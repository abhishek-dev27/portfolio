export const servicesData = [
  {
    slug: 'full-stack-development',
    title: 'Full-Stack Development',
    // TODO(abhishek): confirm typical project timeline
    timeline: '2–4 weeks',
    shortDesc:
      'End-to-end web applications built with Java Spring Boot, React, and MySQL—from schema design to responsive deployment.',
    overview:
      'Whether you are launching an internal operations dashboard or a customer-facing SaaS platform, I architect and ship complete full-stack applications built for speed, security, and maintainability.',
    included: [
      'System architecture & normalized MySQL database design',
      'Secure Spring Boot or Node.js REST APIs with JWT/RBAC',
      'Responsive React + Tailwind CSS frontend with smooth animations',
      'Deployment setup on Vercel, Railway, or cloud VMs',
    ],
    process: [
      { step: '01', title: 'Discovery & Schema', desc: 'Define user flows, API contracts, and ER diagrams.' },
      { step: '02', title: 'Backend & APIs', desc: 'Implement core business logic, auth, and database migrations.' },
      { step: '03', title: 'Frontend & Polish', desc: 'Build accessible UI components, state flows, and responsive views.' },
      { step: '04', title: 'Testing & Launch', desc: 'End-to-end QA, performance tuning, and production deployment.' },
    ],
    faqs: [
      {
        q: 'How long does a typical full-stack MVP take?',
        a: 'Most MVPs take 2 to 4 weeks depending on authentication complexity, payment integrations, and admin dashboard scope.',
      },
      {
        q: 'Will I get full source code ownership?',
        a: 'Yes, all code is delivered via a clean GitHub repository with setup documentation.',
      },
    ],
  },
  {
    slug: 'spring-boot-apis',
    title: 'Spring Boot APIs',
    // TODO(abhishek): confirm typical API timeline
    timeline: '1–2 weeks',
    shortDesc:
      'Production-grade RESTful backends with Spring Security, JPA/Hibernate, validation, and clean layered architecture.',
    overview:
      'I build modular, testable Java Spring Boot microservices and monolithic APIs designed for transactional integrity and predictable performance.',
    included: [
      'Clean Controller → Service → Repository layered architecture',
      'JWT authentication, refresh tokens, and role-based authorization',
      'DTO mapping, Bean Validation, and global exception handling',
      'OpenAPI / Swagger documentation and Postman collections',
    ],
    process: [
      { step: '01', title: 'API Contract', desc: 'Design REST endpoints, status codes, and DTO schemas.' },
      { step: '02', title: 'Security & Data', desc: 'Configure Spring Security filters and JPA repositories.' },
      { step: '03', title: 'Validation & Docs', desc: 'Add edge-case handling, pagination, and Swagger docs.' },
    ],
    faqs: [
      {
        q: 'Can you integrate with an existing React or mobile frontend?',
        a: 'Yes, I configure CORS, standard JSON envelopes, and OpenAPI specs so any frontend consumes the API smoothly.',
      },
    ],
  },
  {
    slug: 'react-frontend',
    title: 'React Frontend',
    // TODO(abhishek): confirm typical frontend timeline
    timeline: '1–2 weeks',
    shortDesc:
      'Modern, high-contrast React interfaces with Tailwind CSS, Framer Motion, accessible navigation, and fast load times.',
    overview:
      'Great software feels effortless to use. I craft responsive React interfaces with clean component hierarchies, dark/light themes, and purposeful motion.',
    included: [
      'Component-driven React architecture with React Router',
      'Tailwind CSS design tokens and responsive mobile drawers',
      'Framer Motion scroll reveals and page transitions',
      'Lighthouse-friendly performance and semantic HTML',
    ],
    process: [
      { step: '01', title: 'Wireframe & Tokens', desc: 'Establish typography, spacing, and theme variables.' },
      { step: '02', title: 'Component Build', desc: 'Create reusable cards, forms, and interactive states.' },
      { step: '03', title: 'Motion & QA', desc: 'Fine-tune transitions, keyboard navigation, and mobile breakpoints.' },
    ],
    faqs: [
      {
        q: 'Do you support both dark and light themes?',
        a: 'Yes, I implement CSS-variable-driven themes with localStorage persistence and system preference detection.',
      },
    ],
  },
  {
    slug: 'database-design',
    title: 'Database Design',
    // TODO(abhishek): confirm typical database design timeline
    timeline: '3–7 days',
    shortDesc:
      'Normalized MySQL & SQLite schemas, indexing strategies, and query optimization for data-intensive applications.',
    overview:
      'A reliable application starts with a sound relational data model. I design normalized schemas that prevent data anomalies and scale cleanly as your user base grows.',
    included: [
      'ER modeling and 3NF relational schema design',
      'Foreign-key constraints, composite indexes, and audit columns',
      'Query profiling and N+1 elimination in JPA/SQL',
      'Seed scripts and schema migration planning',
    ],
    process: [
      { step: '01', title: 'Entity Modeling', desc: 'Map business entities, cardinalities, and constraints.' },
      { step: '02', title: 'Indexing & Tuning', desc: 'Optimize frequent read/write paths and joins.' },
      { step: '03', title: 'Verification', desc: 'Validate integrity rules and sample analytical queries.' },
    ],
    faqs: [
      {
        q: 'Can you audit and optimize an existing slow MySQL database?',
        a: 'Yes, I inspect slow queries, missing indexes, and join patterns to cut response times.',
      },
    ],
  },
];
