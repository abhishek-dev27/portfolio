import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import BlogCard from '../components/BlogCard';
import { usePortfolio } from '../context/PortfolioContext';

const categories = ['All', 'Java & DSA', 'Backend', 'Frontend'];

export default function BlogPage() {
  const { blog: blogPosts, site } = usePortfolio();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [subEmail, setSubEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const publishedPosts = blogPosts.filter((p) => p.published);
  const filtered = publishedPosts.filter((post) => {
    const matchesCat = category === 'All' || post.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <PageMeta
        title="Blog — abhishek.dev | Engineering Notes"
        description="Articles on Java, Data Structures & Algorithms, Spring Boot REST APIs, and scalable React architecture."
      />

      <PageHeader
        tone="midnight"
        label="// learning notes"
        title="Blog &"
        highlight="Articles"
        subtitle="Practical notes on Java, DSA patterns, Spring Boot architecture, and frontend craft."
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <Section tone="light" dotGrid>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-12">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[var(--sec-muted)] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[var(--sec-surface)] border border-[var(--sec-border)] text-sm text-[var(--sec-text)] placeholder:text-[var(--sec-muted)] focus:outline-none focus:border-[#22D3EE]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full font-mono-code text-xs font-semibold cursor-pointer ${
                    category === cat ? 'btn-gradient' : 'btn-outline'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="glass-card p-12 text-center text-[var(--sec-muted)]">
              Articles are coming soon. Stay tuned!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filtered.map((article, idx) => (
                <BlogCard key={article.slug} article={article} index={idx} />
              ))}
            </div>
          )}
        </div>
      </Section>

      {site.newsletterEndpoint && (
        <Section tone="indigo" glow>
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <span className="section-mono-label block mb-2">// stay updated</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--sec-text)] mb-3">
              Engineering <span className="text-gradient">Newsletter</span>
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
