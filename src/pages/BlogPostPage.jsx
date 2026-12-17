import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { usePortfolio } from '../context/PortfolioContext';

export default function BlogPostPage() {
  const { blog: blogPosts, site } = usePortfolio();
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const [subEmail, setSubEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!post) {
    return (
      <Section tone="midnight" className="min-h-[70vh] flex items-center justify-center text-center">
        <PageMeta title="Article Not Found — abhishek.dev" />
        <div className="px-5">
          <h1 className="text-3xl font-bold text-[var(--sec-text)] mb-4">Article not found</h1>
          <Link to="/blog" className="btn-gradient px-6 py-3 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Blog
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
      <PageMeta title={`${post.title} — abhishek.dev`} description={post.excerpt} />

      <PageHeader
        tone="midnight"
        label={`// ${post.category}`}
        title={post.title}
        subtitle={`${post.date} · ${post.readTime} · By ${post.author}`}
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: post.category },
        ]}
      />

      <Section tone="light" dotGrid>
        <article className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="glass-card p-7 sm:p-10 space-y-6">
            <p className="text-lg font-medium text-[var(--sec-text)] leading-relaxed">
              {post.excerpt}
            </p>
            {post.content.map((para) => (
              <p key={para} className="text-base text-[var(--sec-muted)] leading-relaxed">
                {para}
              </p>
            ))}

            {post.codeBlock && (
              <div className="rounded-2xl overflow-hidden border border-[var(--sec-border)] bg-[#070B17] text-[#F1F5FF]">
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between font-mono-code text-xs text-[#94A3C4]">
                  <span>{post.codeTitle}</span>
                  <span className="text-[#22D3EE]">code</span>
                </div>
                <pre className="p-5 overflow-x-auto font-mono-code text-xs sm:text-sm leading-relaxed">
                  <code>{post.codeBlock}</code>
                </pre>
              </div>
            )}
          </div>

          <Link to="/blog" className="btn-outline px-6 py-3 inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to All Articles
          </Link>
        </article>
      </Section>

      {site.newsletterEndpoint && (
        <Section tone="indigo" glow>
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <span className="section-mono-label block mb-2">// newsletter</span>
            <h2 className="text-3xl font-bold text-[var(--sec-text)] mb-3">
              Get future notes <span className="text-gradient">in your inbox</span>
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!subEmail.includes('@')) return;
                await fetch(site.newsletterEndpoint, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                  body: JSON.stringify({ email: subEmail }),
                });
                setSubscribed(true);
                setSubEmail('');
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-6"
            >
              <input
                type="email"
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder={subscribed ? 'Subscribed!' : 'Enter your email'}
                className="flex-1 px-5 py-3 rounded-full bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)] placeholder:text-[var(--sec-muted)] focus:outline-none focus:border-[#22D3EE]"
              />
              <button type="submit" className="btn-gradient px-6 py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
                Subscribe <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </Section>
      )}
    </motion.main>
  );
}
