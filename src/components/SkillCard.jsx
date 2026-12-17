import { motion } from 'framer-motion';
import { Coffee, Server, Code2, Cpu, Database, Globe } from 'lucide-react';

const iconMap = {
  coffee: Coffee,
  server: Server,
  code: Code2,
  cpu: Cpu,
  database: Database,
  globe: Globe,
};

export default function SkillCard({ skill, index, projectCount = 0 }) {
  const Icon = iconMap[skill.iconKey] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="glass-card group flex flex-col items-center justify-between py-7 px-4 rounded-full min-h-[245px] hover:-translate-y-1.5 text-center"
    >
      <div className="w-14 h-14 rounded-full border border-[var(--sec-border)] group-hover:border-[#22D3EE] flex items-center justify-center text-[#0891B2] transition-colors">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>

      <div className="my-3 space-y-1">
        <span className="block text-sm font-bold text-[var(--sec-text)]">
          {skill.level || 'Proficient'}
        </span>
        <span className="block font-mono-code text-xs text-[#0891B2]">
          Used in {projectCount} {projectCount === 1 ? 'project' : 'projects'}
        </span>
      </div>

      <span className="text-xs sm:text-sm font-semibold text-[var(--sec-muted)] group-hover:text-[var(--sec-text)] leading-tight px-2 transition-colors">
        {skill.name}
      </span>
    </motion.div>
  );
}
