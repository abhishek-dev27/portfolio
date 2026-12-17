import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Briefcase } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveResumeLink } from '../utils/resume';
import Section from './Section';

export default function Hero() {
  const { site: siteConfig } = usePortfolio();
  const [cursor, setCursor] = useState({ x: 50, y: 20 });
  const { href: resumeHref, isExternal: isExternalResume } = resolveResumeLink(
    siteConfig.resumePath || siteConfig.resumeUrl
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  const socialItems = [
    siteConfig.socials.github && { label: 'GitHub', href: siteConfig.socials.github, Icon: FiGithub },
    siteConfig.socials.linkedin && { label: 'LinkedIn', href: siteConfig.socials.linkedin, Icon: FiLinkedin },
    siteConfig.socials.fiverr && { label: 'Fiverr', href: siteConfig.socials.fiverr, Icon: Briefcase },
  ].filter(Boolean);

  return (
    <Section tone="midnight" noPadding className="min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10">
      <div onMouseMove={handleMouseMove} className="relative flex-1 flex flex-col justify-between">
        {/* Cyan & Violet Glow Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -right-32 w-[480px] h-[480px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(34, 211, 238, 0.08), rgba(139, 92, 246, 0.04) 45%, transparent 70%)`,
          }}
        />

        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 flex-1 flex items-center relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 items-center w-full py-4 sm:py-8">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] text-xs font-mono-code text-[var(--sec-muted)] mb-5"
              >
                <span role="img" aria-label="waving hand" className="text-base">
                  👋
                </span>
                <span>// hello there — available for SDE roles</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-[42px] sm:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.06] text-[var(--sec-text)] mb-3 sm:mb-4"
              >
                I&apos;m {siteConfig.firstName}{' '}
                <span className="text-gradient">{siteConfig.lastName}</span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="text-xl sm:text-2xl lg:text-[26px] font-medium text-[var(--sec-text)] mb-4 sm:mb-5"
              >
                I am a <span className="text-gradient font-semibold">{siteConfig.role}</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base sm:text-lg text-[var(--sec-muted)] max-w-xl leading-relaxed mb-6 sm:mb-8"
              >
                {siteConfig.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.26 }}
                className="flex flex-wrap items-center gap-3.5"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base btn-gradient"
                >
                  Contact Me <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {resumeHref && (
                  <a
                    href={resumeHref}
                    download={isExternalResume ? undefined : true}
                    target={isExternalResume ? '_blank' : undefined}
                    rel={isExternalResume ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base btn-outline"
                  >
                    Download Resume <Download className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {socialItems.length > 0 && (
                  <div className="flex items-center gap-2 sm:ml-1">
                    {socialItems.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="w-11 h-11 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] flex items-center justify-center text-[var(--sec-text)] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                <a
                  href="#home-about"
                  aria-label="Scroll to About section"
                  className="w-11 h-11 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] flex items-center justify-center text-[var(--sec-text)] hover:border-[#22D3EE] transition-colors"
                >
                  <motion.span
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </motion.span>
                </a>
              </motion.div>
            </div>

            {/* Right Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[400px] h-[340px] sm:h-[450px] lg:h-[500px] glass-card p-2.5 overflow-hidden">
                <img
                  src={siteConfig.portrait}
                  alt={`${siteConfig.firstName} ${siteConfig.lastName} portrait`}
                  width={767}
                  height={901}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top rounded-[14px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none rounded-[20px]"
                  style={{
                    background: 'linear-gradient(180deg, transparent 58%, rgba(7, 11, 23, 0.72) 100%)',
                  }}
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono-code text-white">
                  <span className="px-3 py-1 rounded-full bg-[#070B17]/80 backdrop-blur-md border border-white/15">
                    {siteConfig.location}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#070B17]/80 backdrop-blur-md border border-[#22D3EE]/40 text-[#22D3EE]">
                    SDE Intern
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom 2-Column Info Bar (Email & Address — phone only on Contact page) */}
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 relative z-10 mt-8">
          <div className="glass-card grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--sec-border)]">
            <div className="p-5 sm:px-6">
              <span className="section-mono-label block mb-1">// email</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm sm:text-base font-medium text-[var(--sec-text)] hover:text-[#22D3EE] transition-colors break-all"
              >
                {siteConfig.email}
              </a>
            </div>

            <div className="p-5 sm:px-6">
              <span className="section-mono-label block mb-1">// address</span>
              <p className="text-sm sm:text-base font-medium text-[var(--sec-text)]">
                {siteConfig.location}, {siteConfig.country}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
