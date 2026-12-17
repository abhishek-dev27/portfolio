import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, Lock, Briefcase, Calendar, Building2 } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { usePortfolio } from '../context/PortfolioContext';
import { getProjectDetailView } from '../data/projects';

export default function ProjectDetailsPage() {
  const { projects } = usePortfolio();
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const rawProject = idx >= 0 ? projects[idx] : null;
  const project = getProjectDetailView(rawProject);

  if (!project) {
    return (
      <Section tone="midnight" className="min-h-[70vh] flex items-center justify-center text-center">
        <PageMeta title="Project Not Found — abhishek.dev" />
        <div className="px-5">
          <h1 className="text-3xl font-bold text-[var(--sec-text)] mb-4">Project not found</h1>
          <Link to="/projects" className="btn-gradient px-6 py-3 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Projects
          </Link>
        </div>
      </Section>
    );
  }

  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];
  const isLive = project.status === 'Live' || project.status === 'Deployed';
  const isDev = project.status === 'In Development';

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title={`${project.title} — abhishek.dev`}
        description={project.overview || project.description}
      />

      {/* 1. Header: midnight */}
      <PageHeader
        tone="midnight"
        label={`// ${project.category}`}
        title={project.title}
        subtitle={project.description}
        breadcrumbs={[
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      {/* 2. Overview: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="glass-card p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[#0891B2]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span
                className={`px-3.5 py-1 rounded-full border font-mono-code text-xs font-semibold ${
                  isLive
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700'
                    : isDev
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-700'
                    : 'border-[var(--sec-border)] text-[var(--sec-text)]'
                }`}
              >
                {project.status}
              </span>
            </div>

            {(project.role || project.timeline || project.clientLabel) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {project.clientLabel && (
                  <div className="p-4 rounded-2xl border border-[var(--sec-border)] flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-mono-code text-xs uppercase text-[var(--sec-muted)] block">Client</span>
                      <span className="text-sm font-medium text-[var(--sec-text)]">{project.clientLabel}</span>
                    </div>
                  </div>
                )}
                {project.role && (
                  <div className="p-4 rounded-2xl border border-[var(--sec-border)] flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-mono-code text-xs uppercase text-[var(--sec-muted)] block">Role</span>
                      <span className="text-sm font-medium text-[var(--sec-text)]">{project.role}</span>
                    </div>
                  </div>
                )}
                {project.timeline && (
                  <div className="p-4 rounded-2xl border border-[var(--sec-border)] flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-mono-code text-xs uppercase text-[var(--sec-muted)] block">Timeline</span>
                      <span className="text-sm font-medium text-[var(--sec-text)]">
                        {project.timeline} · {project.status}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {project.internshipNote && (
              <div className="mb-6 px-4 py-2 rounded-xl border border-[#0891B2]/30 bg-[#0891B2]/10 font-mono-code text-xs text-[#0891B2] inline-block">
                ✦ {project.internshipNote}
              </div>
            )}

            <span className="section-mono-label block mb-2">// overview</span>
            <h2 className="text-2xl font-bold text-[var(--sec-text)] mb-3">Architecture &amp; Context</h2>
            <p className="text-base text-[var(--sec-muted)] leading-relaxed mb-6">{project.overview}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics.map((metric) => (
                <div key={metric} className="p-4 rounded-2xl border border-[var(--sec-border)] text-center">
                  <span className="font-heading font-bold text-base text-[var(--sec-text)]">{metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Features & Tech Stack: indigo */}
      <Section tone="indigo" glow>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 glass-card p-7">
            <span className="section-mono-label block mb-2">// highlights</span>
            <h2 className="text-2xl font-bold text-[var(--sec-text)] mb-4">Key Features</h2>
            <ul className="space-y-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--sec-muted)]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 glass-card p-7 flex flex-col justify-between">
            <div>
              <span className="section-mono-label block mb-2">// stack & links</span>
              <h3 className="text-xl font-bold text-[var(--sec-text)] mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {(project.techStack || project.tags).map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-text)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--sec-border)]">
              {project.isPrivate ? (
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-text)]">
                  <Lock className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" /> Private / Client Project
                </span>
              ) : (
                <>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient px-6 py-2.5 inline-flex items-center gap-2 text-xs"
                    >
                      <FiGithub className="w-4 h-4" aria-hidden="true" /> GitHub
                    </a>
                  )}
                  {project.live && project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline px-6 py-2.5 inline-flex items-center gap-2 text-xs"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" /> Live Demo
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Screenshots: slate */}
      {project.screenshots && project.screenshots.length > 0 && (
        <Section tone="slate" glow>
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <span className="section-mono-label block mb-2">// previews</span>
            <h2 className="text-2xl font-bold text-[var(--sec-text)] mb-6">Interface Previews</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.screenshots.map((shot) => (
                <div key={shot.title} className="glass-card p-5">
                  <div
                    role="img"
                    aria-label={`${project.title} — ${shot.title} placeholder preview`}
                    className="h-44 rounded-xl border border-[var(--sec-border)] p-4 flex flex-col justify-between relative overflow-hidden mb-3"
                  >
                    <div className="space-y-2 blur-[3px] select-none opacity-60 pointer-events-none">
                      <div className="h-3 w-1/3 rounded bg-[#22D3EE]/40" />
                      <div className="h-6 w-2/3 rounded bg-white/20" />
                      <div className="grid grid-cols-3 gap-2 pt-2">
                        <div className="h-14 rounded bg-white/10" />
                        <div className="h-14 rounded bg-white/10" />
                        <div className="h-14 rounded bg-white/10" />
                      </div>
                    </div>
                    <span className="self-start px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[#22D3EE] relative z-10">
                      Placeholder · Dummy Data
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[var(--sec-text)]">{shot.title}</h4>
                  <p className="text-xs text-[var(--sec-muted)]">{shot.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* 5. Challenges (Problem & Solution): soft */}
      {(project.problem || project.solution) && (
        <Section tone="soft" dotGrid>
          <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.problem && (
              <div className="glass-card p-7">
                <span className="section-mono-label block mb-2">// problem</span>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-2">Challenge</h3>
                <p className="text-sm sm:text-base text-[var(--sec-muted)] leading-relaxed">{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div className="glass-card p-7">
                <span className="section-mono-label block mb-2">// solution</span>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-2">Engineering Solution</h3>
                <p className="text-sm sm:text-base text-[var(--sec-muted)] leading-relaxed">{project.solution}</p>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* 6. Next / Previous Project: teal */}
      <Section tone="teal" glow>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to={`/projects/${prevProject.slug}`} className="glass-card p-5 flex items-center gap-4">
            <ArrowLeft className="w-5 h-5 text-[#22D3EE] shrink-0" aria-hidden="true" />
            <div>
              <span className="font-mono-code text-xs text-[var(--sec-muted)] block">Previous Project</span>
              <span className="font-bold text-[var(--sec-text)]">{prevProject.title}</span>
            </div>
          </Link>

          <Link to={`/projects/${nextProject.slug}`} className="glass-card p-5 flex items-center justify-end gap-4 text-right">
            <div>
              <span className="font-mono-code text-xs text-[var(--sec-muted)] block">Next Project</span>
              <span className="font-bold text-[var(--sec-text)]">{nextProject.title}</span>
            </div>
            <ArrowRight className="w-5 h-5 text-[#22D3EE] shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </motion.main>
  );
}
