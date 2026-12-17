import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import Contact from '../components/Contact';
import { usePortfolio } from '../context/PortfolioContext';
import { faqsData } from '../data/faqs';

export default function ContactPage() {
  const { site: siteConfig } = usePortfolio();

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="Contact — abhishek.dev | Get in Touch"
        description="Contact Abhishek Kumar for SDE roles or full-stack freelance projects."
      />

      {/* 1. Header: midnight */}
      <PageHeader
        tone="midnight"
        label="// contact"
        title="Let's"
        highlight="Connect"
        subtitle="Reach out for software engineering opportunities or freelance full-stack builds."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* 2. Contact info & form: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="section-mono-label block mb-1">// email</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-xs sm:text-[13px] xl:text-sm font-semibold text-[var(--sec-text)] hover:text-[#0891B2] block sm:whitespace-nowrap break-words"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="section-mono-label block mb-1">// phone</span>
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`} className="text-sm font-semibold text-[var(--sec-text)] hover:text-[#0891B2]">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-full border border-[var(--sec-border)] flex items-center justify-center text-[#0891B2] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="section-mono-label block mb-1">// location</span>
                <p className="text-sm font-semibold text-[var(--sec-text)]">
                  {siteConfig.location}, {siteConfig.country}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Contact />
          </div>
        </div>
      </Section>

      {/* 3. Map / Location & Availability: indigo */}
      <Section tone="indigo" glow>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <span className="section-mono-label block mb-2">// based in</span>
            <h2 className="text-3xl font-bold text-[var(--sec-text)] mb-3">
              Ranchi, <span className="text-gradient">Jharkhand</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--sec-muted)] leading-relaxed mb-4">
              Working on-site at STPI Ranchi, open to on-site opportunities across India, and collaborating remotely with teams globally.
            </p>
            <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[#22D3EE]">
              <Clock className="w-4 h-4" /> IST (UTC +5:30) · Typically replies within 24h
            </div>
          </div>
          <div className="glass-card p-8 text-center">
            <MapPin className="w-8 h-8 text-[#22D3EE] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[var(--sec-text)]">Ranchi · On-site Across India · Remote</h3>
            <p className="text-xs font-mono-code text-[var(--sec-muted)] mt-1">
              Available for Relocation &amp; Remote Roles
            </p>
          </div>
        </div>
      </Section>

      {/* 4. FAQ Teaser: soft */}
      <Section tone="soft" dotGrid>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
            <div>
              <span className="section-mono-label block mb-2">// quick answers</span>
              <h2 className="text-3xl font-bold text-[var(--sec-text)]">Before You Reach Out</h2>
            </div>
            <Link to="/faqs" className="btn-outline px-5 py-2.5 text-xs inline-flex items-center gap-1.5">
              All FAQs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqsData.slice(0, 2).map((faq) => (
              <div key={faq.q} className="glass-card p-6">
                <h3 className="text-base font-bold text-[var(--sec-text)] mb-2">{faq.q}</h3>
                <p className="text-sm text-[var(--sec-muted)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </motion.main>
  );
}
