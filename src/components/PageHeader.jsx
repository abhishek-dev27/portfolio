import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Section from './Section';

export default function PageHeader({ label, title, highlight, subtitle, breadcrumbs = [], tone = 'midnight' }) {
  return (
    <Section tone={tone} noPadding className="border-b border-[var(--sec-border)]">
      <div className="relative overflow-hidden">
        {/* Subtle decorative grid + corner glow on right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(rgba(34, 211, 238, 0.22) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            maskImage: 'linear-gradient(to left, #000, transparent)',
            WebkitMaskImage: 'linear-gradient(to left, #000, transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 w-[340px] h-[340px] rounded-full blur-[110px] opacity-25"
          style={{
            background: 'radial-gradient(circle, #22D3EE 0%, #8B5CF6 55%, transparent 75%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-8 md:pt-28 md:pb-10 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono-code text-[var(--sec-muted)] mb-3.5 flex-wrap">
            <Link to="/" className="hover:text-[#22D3EE] transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-[#22D3EE] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[var(--sec-text)]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {label && <span className="section-mono-label block mb-2">{label}</span>}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--sec-text)] mb-2.5">
              {title} {highlight && <span className="text-gradient">{highlight}</span>}
            </h1>
            {subtitle && (
              <p className="text-sm sm:text-base text-[var(--sec-muted)] max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
