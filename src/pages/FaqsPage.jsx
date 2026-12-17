import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { faqsData } from '../data/faqs';

export default function FaqsPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="FAQs — abhishek.dev"
        description="Frequently asked questions about Abhishek Kumar's availability, tech stack, and freelance services."
      />

      {/* 1. Header: midnight */}
      <PageHeader
        tone="midnight"
        label="// faqs"
        title="Frequently Asked"
        highlight="Questions"
        subtitle="Quick answers about my availability, tech stack, and freelance process."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      {/* 2. Accordion: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-4">
          {faqsData.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q} className="glass-card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left text-base sm:text-lg font-semibold text-[var(--sec-text)] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0891B2] transition-transform shrink-0 ml-4 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-3 text-sm sm:text-base text-[var(--sec-muted)] leading-relaxed border-t border-[var(--sec-border)]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* 3. CTA: accent */}
      <Section tone="accent">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-4">
            Still have a <span className="text-gradient">question?</span>
          </h2>
          <p className="text-base text-[var(--sec-muted)] mb-7 font-medium">
            Feel free to message me directly.
          </p>
          <Link to="/contact" className="btn-gradient px-8 py-3.5 text-sm inline-flex items-center gap-2">
            Contact Me <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>
    </motion.main>
  );
}
