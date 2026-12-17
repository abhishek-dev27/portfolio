import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

export default function ProjectCard({ project, index }) {
  const chipText = project.statusChip || project.status;
  const isLive = chipText === 'Live' || chipText === 'Live in production' || chipText === 'Deployed';
  const isDev = chipText === 'In development' || chipText === 'In Progress';

  return (
    <article className="glass-card p-6 sm:p-8 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-[11px] font-medium text-[var(--sec-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono-code text-xs text-[#22D3EE]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Visual Architecture Mockup Banner */}
        <div className="rounded-2xl border border-[var(--sec-border)] p-4 mb-5 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-25"
            style={{ background: 'var(--gradient)' }}
          />
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-code text-[var(--sec-muted)] mb-3 relative z-10">
            <span>{project.category}</span>
            <span
              className={`px-2.5 py-0.5 rounded-full border font-semibold ${
                isLive
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                  : isDev
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-500'
                  : 'border-[var(--sec-border)] text-[var(--sec-text)]'
              }`}
            >
              {chipText}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 relative z-10">
            {project.metrics.map((m) => (
              <span
                key={m}
                className="text-xs px-2.5 py-1 rounded-lg border border-[var(--sec-border)] text-[var(--sec-text)]"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <h3 className="text-2xl font-bold text-[var(--sec-text)] tracking-tight mb-1.5">
          {project.title}
        </h3>
        <p className="font-mono-code text-xs text-[#22D3EE] mb-3">{project.subtitle}</p>
        <p className="text-sm text-[var(--sec-muted)] leading-relaxed mb-6">{project.description}</p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-4 border-t border-[var(--sec-border)]">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gradient hover:opacity-85 transition-opacity"
        >
          View Details <ArrowUpRight className="w-4 h-4 text-[#22D3EE]" />
        </Link>
        <div className="flex items-center gap-2">
          {project.isPrivate ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-[11px] text-[var(--sec-muted)]">
              <Lock className="w-3 h-3 text-[#22D3EE]" /> Private / Client Project
            </span>
          ) : (
            <>
              {project.live && project.live !== '#' && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo for ${project.title}`}
                  className="w-9 h-9 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-[#22D3EE] hover:border-[#22D3EE] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                  className="w-9 h-9 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[var(--sec-muted)] hover:text-[#22D3EE] hover:border-[#22D3EE] transition-colors"
                >
                  <FiGithub className="w-4 h-4" />
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
