import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import AnimatedCounter from './AnimatedCounter';

export default function About({ preview = false }) {
  const { about: aboutData, site: siteConfig, stats } = usePortfolio();

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        {/* Left Column: Tall Arch Frame + Orbiting Tech Badges */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 flex justify-center relative py-6"
        >
          <div className="relative w-[290px] sm:w-[340px] h-[390px] sm:h-[440px] flex items-center justify-center">
            <div
              aria-hidden="true"
              className="orbit-ring-spin absolute w-[330px] sm:w-[390px] h-[330px] sm:h-[390px] rounded-full border border-[var(--sec-border)] pointer-events-none"
            >
              {aboutData.orbitTech.map((tech, idx) => {
                const angle = (idx / aboutData.orbitTech.length) * 360;
                return (
                  <div
                    key={tech.name}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ transform: `rotate(${angle}deg) translateY(-165px)` }}
                  >
                    <div
                      className="orbit-item-counter w-11 h-11 rounded-full bg-[var(--sec-surface)] border border-[var(--sec-border)] shadow-lg flex items-center justify-center text-xs font-mono-code font-bold text-[#0891B2]"
                      title={tech.name}
                    >
                      {tech.short}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative z-10 w-[250px] sm:w-[285px] h-[350px] sm:h-[395px] rounded-t-full rounded-b-[40px] overflow-hidden glass-card p-2">
              <img
                src={siteConfig.portrait}
                alt={`${siteConfig.firstName} ${siteConfig.lastName}`}
                className="w-full h-full object-cover object-top rounded-t-full rounded-b-[32px]"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <span className="section-mono-label block mb-4">{aboutData.label}</span>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-[var(--sec-text)] font-medium mb-6">
            {aboutData.headingPrefix}
            <span className="text-gradient font-bold">{aboutData.headingHighlight}</span>
            {aboutData.headingSuffix}
          </h2>

          <p className="text-base sm:text-lg text-[var(--sec-muted)] leading-relaxed mb-8">
            {preview ? aboutData.shortBio : aboutData.fullBio}
          </p>

          {preview && (
            <div className="mb-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm btn-outline"
              >
                Read Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          <div className="border-t border-[var(--sec-border)] pt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stats.map((stat, idx) => (
              <Link
                key={stat.label}
                to={stat.to || '/projects'}
                className="glass-card group relative p-6 block hover:-translate-y-1"
              >
                <ArrowUpRight className="w-5 h-5 text-[#22D3EE] absolute top-5 right-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                <div className="text-4xl sm:text-5xl font-heading font-bold text-[var(--sec-text)] tracking-tight mb-1.5">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} duration={1.1} />
                </div>
                <p className="text-sm text-[var(--sec-muted)] group-hover:text-[var(--sec-text)] font-medium transition-colors">
                  {stat.label}
                </p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
