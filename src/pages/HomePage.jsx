import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, GraduationCap, Award, Briefcase, Layers } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Section from '../components/Section';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import ProjectCard from '../components/ProjectCard';
import Skills from '../components/Skills';
import { usePortfolio } from '../context/PortfolioContext';
import { servicesData } from '../data/services';
import { testimonialsData } from '../data/testimonials';

const courses = ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'];

export default function HomePage() {
  const { projects, about, site } = usePortfolio();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="abhishek.dev — Abhishek Kumar | Full-Stack Developer"
        description="Portfolio of Abhishek Kumar, a Full-Stack Developer in Ranchi, Jharkhand building web apps with Java, Spring Boot, React, and MySQL."
      />

      {/* 1. Hero: midnight */}
      <Hero />

      {/* 2. Tech Marquee: accent */}
      <Marquee />

      {/* 3. About Preview: light */}
      <Section tone="light" dotGrid id="home-about">
        <About preview />
      </Section>

      {/* 4. Services Preview: indigo */}
      <Section tone="indigo" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-mono-label block mb-3">// what i do</span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--sec-text)]">
                Engineering <span className="text-gradient">Services</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm btn-outline self-start sm:self-auto"
            >
              All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesData.slice(0, 4).map((service, idx) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="glass-card p-6 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#22D3EE]">
                      <Layers className="w-4 h-4" />
                    </span>
                    <span className="font-mono-code text-xs text-[var(--sec-muted)]">0{idx + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--sec-text)] mb-2 group-hover:text-[#22D3EE] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[var(--sec-muted)] leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE]">
                  Learn more <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Featured Projects: slate */}
      <Section tone="slate" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-mono-label block mb-3">// selected works</span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--sec-text)]">
                Featured <span className="text-gradient">Projects</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <Link
                to="/projects?status=deployed"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm btn-gradient"
              >
                Deployed Projects <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm btn-outline"
              >
                All Projects <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </div>
      </Section>

      {/* 6. Skills: soft */}
      <Section tone="soft" dotGrid>
        <Skills />
      </Section>

      {/* 7. Experience Timeline: teal */}
      <Section tone="teal" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-mono-label block mb-3">// experience</span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--sec-text)]">
                Work &amp; <span className="text-gradient">Internships</span>
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm btn-outline self-start sm:self-auto"
            >
              Full Timeline <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {about.timeline
              .filter((item) => item.type !== 'Education')
              .map((item) => (
                <div key={item.title} className="glass-card p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 font-mono-code text-xs text-[#22D3EE]">
                      <Briefcase className="w-4 h-4" />
                      {item.type}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--sec-text)] mb-1">{item.title}</h3>
                  <p className="text-sm text-[#99F6E4] mb-4">{item.org}</p>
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

      {/* 8. Education Details: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="section-mono-label block mb-3">// academic background</span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--sec-text)]">
                My <span className="text-gradient">Education</span>
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm btn-outline self-start sm:self-auto"
            >
              Experience &amp; Bio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="w-10 h-10 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2]">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[#0891B2]">
                    2023 – 2027
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-1">
                  B.Tech Computer Science
                </h3>
                <p className="text-sm font-medium text-[#0891B2] mb-5">
                  Amity University Jharkhand
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--sec-border)]">
                {courses.map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-[11px] text-[var(--sec-muted)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="w-10 h-10 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2]">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]">
                    2021 – 2023
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-1">
                  Senior Secondary (XII)
                </h3>
                <p className="text-sm font-medium text-[#0891B2] mb-3">
                  Oxford Public School
                </p>
                <p className="text-sm text-[var(--sec-muted)] leading-relaxed">
                  Completed CBSE Class XII in Physics, Chemistry, and Mathematics (PCM).
                </p>
              </div>
              <div className="pt-4 border-t border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]">
                CBSE · Class XII PCM
              </div>
            </div>

            <div className="glass-card p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="w-10 h-10 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#7C3AED]">
                    <Award className="w-5 h-5" />
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]">
                    Leadership
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[var(--sec-text)] mb-4">
                  Activities &amp; Leadership
                </h3>
                <ul className="space-y-2.5 text-sm text-[var(--sec-muted)] list-disc pl-5">
                  <li>Volunteer &amp; Participant at College TechFest 2026.</li>
                  <li>School Leadership as House Captain and Class Monitor.</li>
                </ul>
              </div>
              <div className="pt-4 border-t border-[var(--sec-border)] font-mono-code text-xs text-[var(--sec-muted)]">
                Campus &amp; Community
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Optional Testimonials & Profiles (renders only if testimonialsData has entries or Fiverr URL is set) */}
      {(testimonialsData.length > 0 || site.socials.fiverr) && (
        <Section tone="soft" dotGrid>
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="section-mono-label block mb-2">// social proof</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)]">
                  Testimonials &amp; <span className="text-gradient">Profiles</span>
                </h2>
              </div>
              {site.socials.fiverr && (
                <a
                  href={site.socials.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline px-6 py-3 text-sm inline-flex items-center gap-2 self-start sm:self-auto"
                >
                  View my Fiverr profile <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>

            {testimonialsData.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonialsData.map((t) => (
                  <div key={t.author} className="glass-card p-6">
                    <p className="text-sm text-[var(--sec-muted)] leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                    <p className="font-bold text-sm text-[var(--sec-text)]">{t.author}</p>
                    <p className="text-xs text-[var(--sec-muted)]">{t.role}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Section>
      )}

      {/* 9. CTA Banner: accent */}
      <Section tone="accent">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <span className="section-mono-label block mb-3">// ready to collaborate</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[var(--sec-text)] mb-4">
            Have a project or <span className="text-gradient">role in mind?</span>
          </h2>
          <p className="text-base text-[var(--sec-muted)] max-w-xl mx-auto mb-8 font-medium">
            I&apos;m open to entry-level SDE roles and freelance full-stack web application builds.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-8 py-3.5 text-sm sm:text-base btn-gradient inline-flex items-center gap-2">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="px-8 py-3.5 text-sm sm:text-base btn-outline">
              Explore Services
            </Link>
          </div>
        </div>
      </Section>
    </motion.main>
  );
}
