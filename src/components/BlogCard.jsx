import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Server, Layout } from 'lucide-react';

const categoryIconMap = {
  'Java & DSA': Code2,
  Backend: Server,
  Frontend: Layout,
};

export default function BlogCard({ article, index }) {
  const Icon = categoryIconMap[article.category] || Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="glass-card group p-5 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between text-xs font-mono-code uppercase tracking-wider text-[var(--sec-muted)] mb-4">
          <span>
            BY : <strong className="text-[var(--sec-text)]">{article.author}</strong> · {article.date}
          </span>
          <span className="text-[#0891B2] font-semibold">{article.readTime}</span>
        </div>

        {/* Clean generated gradient + category icon cover */}
        <div
          className="relative h-44 rounded-2xl border border-[var(--sec-border)] overflow-hidden mb-5 p-5 flex flex-col justify-between"
          style={{
            background:
              'linear-gradient(135deg, rgba(34, 211, 238, 0.14), rgba(139, 92, 246, 0.18))',
          }}
        >
          <span className="self-start px-3 py-1 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] font-mono-code text-xs font-semibold uppercase tracking-wider text-[#0891B2]">
            {article.category}
          </span>
          <div className="self-end w-12 h-12 rounded-2xl bg-[var(--sec-surface)] border border-[var(--sec-border)] flex items-center justify-center text-[#22D3EE]">
            <Icon className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-[var(--sec-text)] leading-snug mb-3 group-hover:text-[#0891B2] transition-colors">
          {article.title}
        </h3>
        <p className="text-sm text-[var(--sec-muted)] leading-relaxed mb-6">{article.excerpt}</p>
      </div>

      <Link
        to={`/blog/${article.slug}`}
        className="inline-flex items-center justify-between pt-4 border-t border-[var(--sec-border)] text-sm font-semibold text-[var(--sec-text)] group-hover:text-[#0891B2] transition-colors"
      >
        <span>Read article</span>
        <span className="w-9 h-9 rounded-full border border-[var(--sec-border)] flex items-center justify-center group-hover:border-transparent group-hover:text-[#06101F] group-hover:bg-[linear-gradient(135deg,#22D3EE,#8B5CF6)] transition-all">
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </Link>
    </motion.article>
  );
}
