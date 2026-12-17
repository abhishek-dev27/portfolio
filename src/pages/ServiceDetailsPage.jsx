import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { servicesData } from '../data/services';

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <Section tone="midnight" className="min-h-[70vh] flex items-center justify-center text-center">
        <PageMeta title="Service Not Found — abhishek.dev" />
        <div className="px-5">
          <h1 className="text-3xl font-bold text-[var(--sec-text)] mb-4">Service not found</h1>
          <Link to="/services" className="btn-gradient px-6 py-3 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta title={`${service.title} — abhishek.dev`} description={service.shortDesc} />

      <PageHeader
        tone="midnight"
        label="// service details"
        title={service.title}
        subtitle={service.shortDesc}
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      {/* Overview: light */}
      <Section tone="light" dotGrid>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="glass-card p-7 sm:p-9">
            <span className="section-mono-label block mb-2">// overview</span>
            <h2 className="text-2xl font-bold text-[var(--sec-text)] mb-3">What you get</h2>
            <p className="text-base text-[var(--sec-muted)] leading-relaxed mb-6">
              {service.overview}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.included.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl border border-[var(--sec-border)] text-sm text-[var(--sec-text)]"
                >
                  <Check className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Process: indigo */}
      <Section tone="indigo" glow>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <span className="section-mono-label block mb-2">// workflow</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--sec-text)] mb-6">
            How It <span className="text-gradient">Works</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step) => (
              <div key={step.step} className="glass-card p-6">
                <span className="font-mono-code text-xs text-[#22D3EE]">{step.step}</span>
                <h3 className="text-lg font-bold text-[var(--sec-text)] mt-2 mb-2">{step.title}</h3>
                <p className="text-sm text-[var(--sec-muted)]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQs: soft */}
      {service.faqs?.length > 0 && (
        <Section tone="soft" dotGrid>
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <span className="section-mono-label block mb-2">// questions</span>
            <h2 className="text-2xl font-bold text-[var(--sec-text)] mb-6">Service FAQs</h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="glass-card p-6">
                  <h3 className="text-base font-bold text-[var(--sec-text)] mb-2">{faq.q}</h3>
                  <p className="text-sm text-[var(--sec-muted)]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* CTA: accent */}
      <Section tone="accent">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--sec-text)]">
              Interested in {service.title}?
            </h2>
            <p className="text-sm text-[var(--sec-muted)] font-medium mt-1">
              Let&apos;s discuss your requirements and timeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/services" className="btn-outline px-6 py-3 inline-flex items-center gap-2 text-sm">
              <ArrowLeft className="w-4 h-4" /> All Services
            </Link>
            <Link to="/contact" className="btn-gradient px-7 py-3 inline-flex items-center gap-2 text-sm">
              Book This Service <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Section>
    </motion.main>
  );
}
