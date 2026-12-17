import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Terminal, Briefcase } from 'lucide-react';
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter } from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { site: siteConfig, blog } = usePortfolio();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const publishedBlogCount = blog.filter((p) => p.published).length;
  const showBlog = publishedBlogCount >= 3;
  const hasNewsletter = Boolean(siteConfig.newsletterEndpoint);

  const socialItems = [
    siteConfig.socials.github && { Icon: FiGithub, href: siteConfig.socials.github, label: 'GitHub' },
    siteConfig.socials.linkedin && { Icon: FiLinkedin, href: siteConfig.socials.linkedin, label: 'LinkedIn' },
    siteConfig.socials.fiverr && { Icon: Briefcase, href: siteConfig.socials.fiverr, label: 'Fiverr' },
    siteConfig.socials.instagram && { Icon: FiInstagram, href: siteConfig.socials.instagram, label: 'Instagram' },
    siteConfig.socials.x && { Icon: FiTwitter, href: siteConfig.socials.x, label: 'X' },
  ].filter(Boolean);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@') || !hasNewsletter) return;
    try {
      await fetch(siteConfig.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      setSubscribed(true);
      setNewsletterEmail('');
    } catch {
      // fallback silently or handle error
    }
  };

  return (
    <footer
      data-tone="deep"
      className="relative z-10 border-t border-[var(--sec-border)] pt-16 pb-10 overflow-hidden"
      style={{ background: 'var(--sec-bg)', color: 'var(--sec-text)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Brand Row */}
        <div className="mb-10">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#06101F]"
              style={{ background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)' }}
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-heading font-bold text-xl tracking-tight text-[var(--sec-text)]">
              {siteConfig.brand}
            </span>
          </Link>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[var(--sec-border)]">
          {/* CONTACT (No phone in footer) */}
          <div>
            <h4 className="section-mono-label mb-5">// contact</h4>
            <p className="text-sm text-[var(--sec-muted)] mb-3">
              {siteConfig.location}, {siteConfig.country}
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="block text-base font-bold text-[var(--sec-text)] hover:text-[#22D3EE] transition-colors mb-2 break-all"
            >
              {siteConfig.email}
            </a>
            <Link
              to="/contact"
              className="inline-block text-sm font-semibold underline underline-offset-4 text-[#22D3EE] hover:opacity-80 transition-opacity"
            >
              Send a message →
            </Link>
          </div>

          {/* USEFUL LINKS */}
          <div>
            <h4 className="section-mono-label mb-5">// useful links</h4>
            <ul className="space-y-3 text-sm text-[var(--sec-muted)]">
              <li>
                <Link to="/about" className="hover:text-[var(--sec-text)] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[var(--sec-text)] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[var(--sec-text)] transition-colors">
                  Projects
                </Link>
              </li>
              {showBlog && (
                <li>
                  <Link to="/blog" className="hover:text-[var(--sec-text)] transition-colors">
                    Blog
                  </Link>
                </li>
              )}
              <li>
                <Link to="/faqs" className="hover:text-[var(--sec-text)] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--sec-text)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* SOCIALS + OPTIONAL NEWSLETTER */}
          <div>
            {hasNewsletter && (
              <>
                <h4 className="section-mono-label mb-5">// newsletter</h4>
                <form onSubmit={handleSubscribe} className="relative mb-6">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={subscribed ? 'Subscribed! Thank you.' : 'Enter your email'}
                    aria-label="Newsletter email"
                    className="w-full bg-transparent border-b border-[var(--sec-border)] pb-3 pr-10 text-sm text-[var(--sec-text)] placeholder:text-[var(--sec-muted)] focus:outline-none focus:border-[#22D3EE] transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-0 bottom-2.5 text-[var(--sec-text)] hover:text-[#22D3EE] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </form>
              </>
            )}

            <h4 className="section-mono-label mb-4">// connect</h4>
            <div className="flex items-center gap-3 flex-wrap">
              {socialItems.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[var(--sec-border)] bg-[var(--sec-surface)] flex items-center justify-center text-[var(--sec-muted)] hover:text-[var(--sec-text)] hover:border-[#22D3EE] transition-all duration-200"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 text-center text-xs text-[var(--sec-muted)]">
          &copy; {new Date().getFullYear()} {siteConfig.firstName} {siteConfig.lastName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
