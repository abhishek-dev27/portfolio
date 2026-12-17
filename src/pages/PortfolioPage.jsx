import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, ArrowRight, Database, Layout, Server, X, ChevronDown } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { usePortfolio } from '../context/PortfolioContext';

const categories = ['All', 'Full-Stack', 'AI & ML', 'Frontend'];

const howIWork = [
  { icon: Database, title: '1. Schema & Contracts', desc: 'Every project starts with normalized tables, clear constraints, and predictable API contracts.' },
  { icon: Server, title: '2. Clean Backend Logic', desc: 'Layered Spring Boot or Node.js services with JWT auth, validation, and auditability.' },
  { icon: Layout, title: '3. Polished UI', desc: 'Responsive React components engineered for speed, accessibility, and daily usability.' },
];

export default function PortfolioPage() {
  const { projects } = usePortfolio();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState(() => searchParams.get('category') || 'All');
  const [onlyDeployed, setOnlyDeployed] = useState(
    () => searchParams.get('status') === 'deployed'
  );
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    setSelected(searchParams.get('category') || 'All');
    setOnlyDeployed(searchParams.get('status') === 'deployed');
  }, [searchParams]);

  const updateFilters = (nextCategory, nextDeployed) => {
    const params = {};
    if (nextCategory && nextCategory !== 'All') params.category = nextCategory;
    if (nextDeployed) params.status = 'deployed';
    setSearchParams(params);
  };

  const handleCategoryClick = (cat) => {
    setSelected(cat);
    updateFilters(cat, onlyDeployed);
  };

  const toggleDeployed = () => {
    const next = !onlyDeployed;
    setOnlyDeployed(next);
    updateFilters(selected, next);
  };

  const clearFilters = () => {
    setSelected('All');
    setOnlyDeployed(false);
    setSearchParams({});
  };

  const hasActiveFilter = selected !== 'All' || onlyDeployed;

  const filtered = projects.filter((p) => {
    const matchesCat = selected === 'All' || p.category === selected;
    const isLive = p.status === 'Live' || p.status === 'Deployed';
    const matchesDeployed = !onlyDeployed || isLive;
    return matchesCat && matchesDeployed;
  });

  const featuredList = hasActiveFilter ? filtered : filtered.filter((p) => p.featured);
  const moreList = hasActiveFilter ? [] : filtered.filter((p) => !p.featured);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="Projects — abhishek.dev | Selected Works"
        description="Explore full-stack, AI/ML, and frontend projects built by Abhishek Kumar using Spring Boot, React, MySQL, and Python."
      />

      {/* 1. Header: midnight */}
      <PageHeader
        tone="midnight"
        label="// projects"
        title="All"
        highlight="Projects"
        subtitle="Full-stack web applications, AI-powered tools, and relational database systems built for real-world scale."
        breadcrumbs={[{ label: 'Projects' }]}
      />

      {/* 2. Filter and Grid: slate */}
      <Section tone="slate" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects by category">
              {categories.map((cat) => {
                const isActive = selected === cat && (!onlyDeployed || cat !== 'All');
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-5 py-2 rounded-full font-mono-code text-xs font-semibold transition-all cursor-pointer ${
                      isActive ? 'btn-gradient' : 'btn-outline'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={toggleDeployed}
                aria-pressed={onlyDeployed}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono-code text-xs font-semibold transition-all cursor-pointer ${
                  onlyDeployed
                    ? 'btn-gradient'
                    : 'border border-[#22D3EE]/50 text-[#22D3EE] hover:bg-[#22D3EE]/10'
                }`}
              >
                <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Deployed Projects</span>
              </button>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full btn-outline font-mono-code text-xs cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" /> Clear filter
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="glass-card p-12 text-center text-[var(--sec-muted)]">
              No projects match this filter.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredList.map((project, idx) => (
                  <ProjectCard key={project.slug} project={project} index={idx} />
                ))}
              </div>

              {moreList.length > 0 && (
                <div className="pt-4 border-t border-[var(--sec-border)]">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <h2 className="text-2xl font-bold text-[var(--sec-text)]">
                      More Projects <span className="font-mono-code text-sm text-[#22D3EE]">({moreList.length})</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowMore((prev) => !prev)}
                      aria-expanded={showMore}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-outline font-mono-code text-xs cursor-pointer"
                    >
                      <span>{showMore ? 'Show less' : 'Show more'}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 transition-transform ${showMore ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>

                  {showMore && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {moreList.map((project, idx) => (
                        <ProjectCard
                          key={project.slug}
                          project={project}
                          index={featuredList.length + idx}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </Section>

      {/* 3. How I Work: soft */}
      <Section tone="soft" dotGrid>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <span className="section-mono-label block mb-3">// process</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-10">
            How I <span className="text-gradient">Work</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howIWork.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-7">
                <span className="w-11 h-11 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2] mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[var(--sec-text)] mb-2">{title}</h3>
                <p className="text-sm text-[var(--sec-muted)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. CTA: accent */}
      <Section tone="accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-[var(--sec-text)] mb-4">
            Have an idea worth <span className="text-gradient">shipping?</span>
          </h2>
          <p className="text-base text-[var(--sec-muted)] mb-8 font-medium">
            Let&apos;s turn your requirements into a fast, reliable web application.
          </p>
          <Link to="/contact" className="btn-gradient px-8 py-3.5 text-sm inline-flex items-center gap-2">
            Start a Project <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </motion.main>
  );
}
