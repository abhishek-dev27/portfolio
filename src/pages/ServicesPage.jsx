import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import ToolsSection from '../components/ToolsSection';
import { servicesData } from '../data/services';
import { faqsData } from '../data/faqs';

const processSteps = [
  { step: '01', title: 'Discovery & Schema', desc: 'Clarify requirements, user roles, and normalized data models.' },
  { step: '02', title: 'API & Architecture', desc: 'Build secure Spring Boot or Node.js REST endpoints with validation.' },
  { step: '03', title: 'Frontend Craft', desc: 'Implement responsive React + Tailwind interfaces with smooth feedback.' },
  { step: '04', title: 'Deploy & Monitor', desc: 'Ship to cloud/Vercel with backups, Nginx/SSL, and reliability checks.' },
];

export default function ServicesPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="Services — abhishek.dev | Full-Stack Engineering"
        description="Full-Stack Development, Spring Boot APIs, React Frontend, and Database Design services by Abhishek Kumar."
      />

      {/* 1. Header: midnight */}
      <PageHeader
        tone="midnight"
        label="// services"
        title="Engineering"
        highlight="Services"
        subtitle="From relational database modeling and Spring Boot REST APIs to responsive React frontends."
        breadcrumbs={[{ label: 'Services' }]}
      />

      {/* 2. Service cards: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((service, idx) => (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="glass-card p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-code text-xs text-[#0891B2]">0{idx + 1}</span>
                    {service.timeline && (
                      <span className="font-mono-code text-xs text-[var(--sec-muted)]">
                        {service.timeline}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-[var(--sec-text)] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[var(--sec-muted)] leading-relaxed mb-5">
                    {service.shortDesc}
                  </p>
                  <span className="block font-mono-code text-xs uppercase tracking-wider text-[var(--sec-muted)] mb-2">
                    What you get
                  </span>
                  <ul className="space-y-2 mb-7">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--sec-text)]">
                        <Check className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 pt-4 border-t border-[var(--sec-border)]">
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="w-full py-2.5 px-4 text-xs btn-gradient inline-flex items-center justify-center gap-1.5"
                  >
                    Start this project <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold text-[var(--sec-muted)] hover:text-[#0891B2]"
                  >
                    <span>View full scope</span>
                    <ArrowUpRight className="w-4 h-4 text-[#0891B2]" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Process (4 steps): indigo */}
      <Section tone="indigo" glow>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <span className="section-mono-label block mb-3">// workflow</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-10">
            Delivery <span className="text-gradient">Process</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => (
              <div key={item.step} className="glass-card p-6">
                <span className="font-mono-code text-xs text-[#22D3EE]">{item.step}</span>
                <h3 className="text-lg font-bold text-[var(--sec-text)] mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-[var(--sec-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Tools: slate */}
      <Section tone="slate" glow>
        <ToolsSection />
      </Section>

      {/* 5. FAQs: soft */}
      <Section tone="soft" dotGrid>
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
            <div>
              <span className="section-mono-label block mb-2">// quick answers</span>
              <h2 className="text-3xl font-bold text-[var(--sec-text)]">Common Questions</h2>
            </div>
            <Link to="/faqs" className="btn-outline px-5 py-2.5 text-xs">
              View All FAQs
            </Link>
          </div>
          <div className="space-y-4">
            {faqsData.slice(0, 3).map((faq) => (
              <div key={faq.q} className="glass-card p-6">
                <h3 className="text-base font-bold text-[var(--sec-text)] mb-1.5">{faq.q}</h3>
                <p className="text-sm text-[var(--sec-muted)]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. CTA: accent */}
      <Section tone="accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-[var(--sec-text)] mb-4">
            Ready to start your <span className="text-gradient">project?</span>
          </h2>
          <p className="text-base text-[var(--sec-muted)] mb-8 font-medium">
            Tell me what you need built and I&apos;ll reply with a clear plan and timeline.
          </p>
          <Link to="/contact" className="btn-gradient px-8 py-3.5 text-sm inline-flex items-center gap-2">
            Start a Conversation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>
    </motion.main>
  );
}
