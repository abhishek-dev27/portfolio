import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiTailwindcss,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { toolsData } from '../data/skills';

const toolIconMap = {
  java: SiOpenjdk,
  spring: SiSpringboot,
  react: SiReact,
  tailwind: SiTailwindcss,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vscode: VscVscode,
};

function ScrollWord({ word, bold, progress, range }) {
  const opacity = useTransform(progress, range, [0.4, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${bold ? 'font-bold text-gradient' : 'font-normal text-[var(--sec-text)]'}`}
    >
      {word}
    </motion.span>
  );
}

const headlineWords = [
  { text: 'I', bold: false },
  { text: 'build', bold: false },
  { text: 'with', bold: false },
  { text: 'a', bold: false },
  { text: 'modern,', bold: true },
  { text: 'reliable', bold: true },
  { text: 'tech', bold: false },
  { text: 'stack.', bold: false },
];

export default function ToolsSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'center 0.45'],
  });

  return (
    <div ref={containerRef} className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
      <span className="inline-block px-4 py-1.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] section-mono-label mb-7">
        // tools i use every day
      </span>

      <h2 className="text-3xl sm:text-5xl lg:text-[50px] leading-[1.18] tracking-tight mb-14">
        {headlineWords.map((item, idx) => {
          const start = idx / headlineWords.length;
          const end = Math.min(start + 1 / headlineWords.length + 0.12, 1);
          return (
            <ScrollWord
              key={`${item.text}-${idx}`}
              word={item.text}
              bold={item.bold}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-4 sm:gap-5"
      >
        {toolsData.map((tool) => {
          const Icon = toolIconMap[tool.iconKey] || SiReact;
          return (
            <div key={tool.name} className="group flex flex-col items-center gap-2">
              <div
                aria-label={tool.name}
                title={tool.name}
                className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full glass-card flex items-center justify-center text-[var(--sec-text)] group-hover:border-[#22D3EE] group-hover:text-[#22D3EE] group-hover:-translate-y-1 transition-all duration-200"
              >
                <Icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-[var(--sec-muted)] group-hover:text-[var(--sec-text)] transition-colors">
                {tool.name}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
