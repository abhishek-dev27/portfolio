import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, ArrowUpRight, ArrowRight, ShieldCheck, Zap, Code2 } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import About from '../components/About';
import AnimatedCounter from '../components/AnimatedCounter';
import { usePortfolio } from '../context/PortfolioContext';
import { techStackGrid } from '../data/skills';
import { resolveResumeLink } from '../utils/resume';

const values = [
  {
    icon: ShieldCheck,
    title: 'Data Integrity First',
    desc: 'Normalized schemas, ACID transactions, and strict validation before writing UI code.',
  },
  {
    icon: Zap,
    title: 'Production Speed',
    desc: 'Lean bundles, indexed SQL queries, and responsive interfaces built for daily real-world users.',
  },
  {
    icon: Code2,
    title: 'Clean Maintainability',
    desc: 'Modular Spring Boot services and reusable React components any team can scale.',
  },
];

export default function AboutPage() {
  const { about: aboutData, site: siteConfig, stats } = usePortfolio();
  const { href: resumeHref, isExternal: isExternalResume } = resolveResumeLink(
    siteConfig.resumePath || siteConfig.resumeUrl
  );

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="About — abhishek.dev | Abhishek Kumar"
        description="Learn more about Abhishek Kumar: B.Tech CS student at Amity University Jharkhand, Software Engineer Intern, and Full-Stack Developer."
      />

      {/* 1. Header: midnight */}
      <PageHeader
        tone="midnight"
        label="// about me"
        title="Developer"
        highlight="& Builder"
        subtitle="My background, education, internship journey, and the technologies I use to ship production software."
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* 2. Bio: light */}
      <Section tone="light" dotGrid>
        <About />
      </Section>

      {/* 3. Stats & Resume: indigo */}
      <Section tone="indigo" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat) => (
              <Link
                key={stat.label}
                to={stat.to || '/projects'}
                className="glass-card p-7 relative block hover:-translate-y-1"
              >
                <ArrowUpRight className="w-5 h-5 text-[#22D3EE] absolute top-5 right-5" aria-hidden="true" />
                <div className="text-4xl sm:text-5xl font-heading font-bold text-[var(--sec-text)] mb-1">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} duration={1.1} />
                </div>
                <p className="text-sm text-[var(--sec-muted)]">{stat.label}</p>
              </Link>
            ))}

            <div className="glass-card p-7 flex flex-col justify-between">
              <div>
                <span className="section-mono-label block mb-1">// curriculum vitae</span>
                <h3 className="text-xl font-bold text-[var(--sec-text)]">Download Resume</h3>
              </div>
              {resumeHref && (
                <a
                  href={resumeHref}
                  download={isExternalResume ? undefined : true}
                  target={isExternalResume ? '_blank' : undefined}
                  rel={isExternalResume ? 'noopener noreferrer' : undefined}
                  className="mt-4 inline-flex items-center gap-2 px-6 py-3 text-sm btn-gradient self-start"
                >
                  Download PDF <Download className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Values: soft */}
      <Section tone="soft" dotGrid>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <span className="section-mono-label block mb-3">// engineering values</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-10">
            How I <span className="text-gradient">Build Software</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card p-7">
                <span className="w-11 h-11 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2] mb-5">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-2">{title}</h3>
                <p className="text-sm text-[var(--sec-muted)] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Timeline: slate */}
      <Section tone="slate" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <span className="section-mono-label block mb-3">// journey</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-10">
            Experience &amp; <span className="text-gradient">Education</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aboutData.timeline.map((item) => (
              <div key={item.title} className="glass-card p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono-code text-xs text-[#22D3EE]">
                    {item.type === 'Education' ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : (
                      <Briefcase className="w-4 h-4" />
                    )}
                    {item.type}
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]">
                    {item.period}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-1">{item.title}</h3>
                <p className="text-sm text-[#22D3EE] mb-4">{item.org}</p>
                <ul className="space-y-2 text-sm text-[var(--sec-muted)] list-disc pl-5">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. Tech Stack: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <span className="section-mono-label block mb-3">// tech stack</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-10">
            Tools &amp; <span className="text-gradient">Technologies</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStackGrid.map((group) => (
              <div key={group.category} className="glass-card p-6">
                <h3 className="text-lg font-bold text-[var(--sec-text)] mb-4 pb-3 border-b border-[var(--sec-border)]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. CTA: accent */}
      <Section tone="accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-[var(--sec-text)] mb-4">
            Want to build something <span className="text-gradient">together?</span>
          </h2>
          <p className="text-base text-[var(--sec-muted)] mb-8 font-medium">
            Explore my projects or reach out directly to discuss an opportunity.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gradient px-8 py-3.5 text-sm inline-flex items-center gap-2">
              Contact Me <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/projects" className="btn-outline px-8 py-3.5 text-sm">
              View Projects
            </Link>
          </div>
        </div>
      </Section>
    </motion.main>
  );
}
