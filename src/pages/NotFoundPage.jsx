import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Section from '../components/Section';

export default function NotFoundPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta title="404 — Page Not Found | abhishek.dev" description="The requested page could not be found." />

      <Section tone="midnight" glow className="min-h-[82vh] flex items-center justify-center text-center">
        <div className="max-w-lg mx-auto px-5">
          <div className="glass-card p-10">
            <span className="section-mono-label block mb-3">// error 404</span>
            <div className="text-7xl font-heading font-bold text-gradient mb-4">404</div>
            <h1 className="text-2xl font-bold text-[var(--sec-text)] mb-2">Page Not Found</h1>
            <p className="text-sm sm:text-base text-[var(--sec-muted)] mb-8">
              Let&apos;s get you back to the home page or explore my projects.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/" className="btn-gradient px-7 py-3 inline-flex items-center gap-2 text-sm">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Link>
              <Link to="/projects" className="btn-outline px-7 py-3 text-sm">
                View Projects
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </motion.main>
  );
}
