import profileImg from '../assets/profile.jpg';

export const siteConfig = {
  brand: 'abhishek.dev',
  firstName: 'Abhishek',
  lastName: 'Kumar',
  role: 'Full-Stack Developer',
  tagline:
    'I build fast, scalable web applications with Java, Spring Boot and React, from database design to polished interfaces.',
  location: 'Ranchi, Jharkhand',
  country: 'India',
  // TODO(abhishek): use the same professional email as my resume and LinkedIn
  email: 'abhishekkumar190205@gmail.com',
  // TODO(abhishek): confirm phone number for Contact page
  phone: '+91 6209794249',
  resumePath: 'https://drive.google.com/file/d/1uQq5Zp-CEjRXrezdy96wZxU3zUzBRkq7/view?usp=sharing',
  siteUrl: 'https://abhishek-dev27-portfolio.netlify.app',
  // TODO(abhishek): set newsletterEndpoint (e.g. Formspree/ConvertKit URL) to enable newsletter forms
  newsletterEndpoint: '',
  portrait: profileImg,
  socials: {
    // TODO(abhishek): verify GitHub URL
    github: 'https://github.com/abhishek-dev27',
    // TODO(abhishek): verify LinkedIn URL
    linkedin: 'https://www.linkedin.com/in/abhishek-kumar-8746a1321/',
    // TODO(abhishek): add Fiverr profile URL or leave empty to hide
    fiverr: '',
    // TODO(abhishek): add Instagram URL or leave empty to hide
    instagram: '',
    // TODO(abhishek): add X/Twitter URL or leave empty to hide
    x: '',
  },
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog', requiresPublishedBlog: true },
  { label: 'Contact', to: '/contact' },
  {
    label: 'Pages',
    dropdown: [
      { label: 'FAQs', to: '/faqs' },
    ],
  },
];

export const marqueeWords = [
  { text: 'Full-Stack Development', solid: true },
  { text: 'Spring Boot', solid: false },
  { text: 'React', solid: true },
  { text: 'REST APIs', solid: false },
  { text: 'Database Design', solid: true },
  { text: 'DSA', solid: false },
  { text: 'System Design', solid: true },
];

export const aboutData = {
  label: '// about me',
  headingPrefix: "I'm a ",
  headingHighlight: 'Full-Stack Developer',
  headingSuffix: ' and CS student from Ranchi, building scalable web apps',
  shortBio:
    'Pursuing B.Tech in Computer Science at Amity University Jharkhand (2027), shipping full-stack products with Java Spring Boot, React, and MySQL while freelancing and interning.',
  fullBio:
    'Currently pursuing my B.Tech in Computer Science at Amity University Jharkhand (Class of 2027), I combine strong computer science fundamentals with hands-on software engineering. From delivering full-stack client builds as a freelancer on Fiverr to building production applications used by 100+ users across 5 cities during my Software Engineer Internship at Sologix Energy, I enjoy turning complex relational schemas and backend APIs into fast, intuitive user experiences.',
  orbitTech: [
    { name: 'Java', short: 'Jv' },
    { name: 'Spring', short: 'Sp' },
    { name: 'React', short: 'Re' },
    { name: 'MySQL', short: 'SQL' },
    { name: 'Git', short: 'Git' },
  ],
  timeline: [
    {
      type: 'Work',
      period: 'Aug 2026 – Present',
      title: 'Software Engineer Intern',
      org: 'Sologix Energy Private Limited · STPI Ranchi (On-site)',
      points: [
        'Built and deployed InventoryPro, a full-stack store management dashboard used by 100+ active users across 5 cities.',
        'Built and deployed Lead Manager CRM with an 8-table normalized MySQL schema covering leads, proposals, follow-ups, conversions, and reseller invoicing.',
      ],
    },
    {
      type: 'Freelance',
      period: '2024 – Present',
      title: 'Full-Stack Freelance Developer',
      org: 'Fiverr & Independent Clients',
      points: [
        'Delivered custom React, Spring Boot, and Node.js web applications for small businesses and student founders.',
      ],
    },
    {
      type: 'Education',
      period: '2023 – 2027',
      title: 'B.Tech in Computer Science & Engineering',
      org: 'Amity University Jharkhand',
      points: ['Core Coursework: DSA, OOP, DBMS, Operating Systems, Computer Networks.'],
    },
    {
      type: 'Education',
      period: '2021 – 2023',
      title: 'Senior Secondary (Class XII PCM)',
      org: 'Oxford Public School (CBSE)',
      points: ['House Captain and Class Monitor; active in tech & leadership clubs.'],
    },
  ],
};
