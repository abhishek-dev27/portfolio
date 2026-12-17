export const skillsData = [
  { name: 'Java', level: 'Proficient', iconKey: 'coffee', matchTags: ['JAVA', 'SPRING BOOT'] },
  { name: 'Spring Boot', level: 'Proficient', iconKey: 'server', matchTags: ['SPRING BOOT'] },
  { name: 'React', level: 'Proficient', iconKey: 'code', matchTags: ['REACT'] },
  { name: 'DSA', level: 'Working knowledge', iconKey: 'cpu', matchTags: ['DSA', 'PYTHON', 'AI'] },
  { name: 'DBMS (MySQL)', level: 'Proficient', iconKey: 'database', matchTags: ['MYSQL', 'SQLITE', 'MONGODB', 'DATABASE DESIGN'] },
  { name: 'Web Development', level: 'Proficient', iconKey: 'globe', matchTags: ['REACT', 'NODE.JS', 'EXPRESS', 'HTML5 CANVAS', 'VANILLA JS', 'WEB APP'] },
];

export const toolsData = [
  { name: 'Java', iconKey: 'java' },
  { name: 'Spring', iconKey: 'spring' },
  { name: 'React', iconKey: 'react' },
  { name: 'Tailwind', iconKey: 'tailwind' },
  { name: 'MySQL', iconKey: 'mysql' },
  { name: 'Git', iconKey: 'git' },
  { name: 'GitHub', iconKey: 'github' },
  { name: 'Postman', iconKey: 'postman' },
  { name: 'VS Code', iconKey: 'vscode' },
];

export const techStackGrid = [
  {
    category: 'Backend & APIs',
    items: ['Java', 'Spring Boot', 'Spring Security', 'Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth'],
  },
  {
    category: 'Frontend & UI',
    items: ['React 19', 'JavaScript (ES6+)', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    category: 'Databases & Core CS',
    items: ['MySQL', 'SQLite', 'MongoDB', 'Data Structures', 'Algorithms', 'OOP', 'DBMS', 'OS & Networks'],
  },
  {
    category: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite', 'Netlify', 'pytest'],
  },
];

export function countProjectsUsingSkill(skill, projects = []) {
  const targets = (skill.matchTags || [skill.name]).map((t) => t.toUpperCase());
  return projects.filter((p) => {
    const all = [...(p.tags || []), ...(p.techStack || [])].map((t) => t.toUpperCase());
    return targets.some((target) => all.some((tag) => tag.includes(target)));
  }).length;
}
