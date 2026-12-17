import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { countProjectsUsingSkill } from '../data/skills';
import SkillCard from './SkillCard';

export default function Skills() {
  const { skills, projects } = usePortfolio();

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="text-center mb-14"
      >
        <span className="section-mono-label block mb-3">// core competencies</span>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--sec-text)]">
          My <span className="text-gradient">Skills</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {skills.map((skill, idx) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            index={idx}
            projectCount={countProjectsUsingSkill(skill, projects)}
          />
        ))}
      </div>
    </div>
  );
}
