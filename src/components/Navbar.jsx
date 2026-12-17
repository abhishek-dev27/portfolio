import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Terminal, Sun, Moon } from 'lucide-react';
import { navLinks, siteConfig } from '../data/siteConfig';
import { usePortfolio } from '../context/PortfolioContext';

export default function Navbar({ theme, toggleTheme }) {
  const { blog } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const drawerRef = useRef(null);
  const location = useLocation();

  const showBlog = blog.filter((p) => p.published).length >= 3;
  const visibleNavLinks = navLinks.filter((item) => !item.requiresPublishedBlog || showBlog);

  useEffect(() => {
    setMobileOpen(false);
    setPagesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPagesOpen(false);
        setMobileOpen(false);
      }
      if (mobileOpen && e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll('a, button');
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setPagesOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileOpen]);

  const isLight = theme === 'light';

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-colors py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded ${
      isActive
        ? isLight
          ? 'text-[#0B1220] font-semibold'
          : 'text-white font-semibold'
        : isLight
        ? 'text-[#475569] hover:text-[#0B1220]'
        : 'text-[#94A3C4] hover:text-white'
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#22D3EE] focus:text-[#06101F] focus:font-bold focus:text-xs"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b py-3.5 backdrop-blur-xl transition-colors duration-300 ${
          isLight ? 'border-slate-900/10' : 'border-white/[0.1]'
        }`}
        style={{
          backgroundColor: isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(7, 11, 23, 0.78)',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-full"
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#06101F] shadow-lg group-hover:scale-105 transition-transform"
              style={{ background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)' }}
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className={`font-heading font-bold text-lg tracking-tight ${isLight ? 'text-[#0B1220]' : 'text-white'}`}>
              {siteConfig.brand}
            </span>
          </Link>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {visibleNavLinks.map((item) => {
              if (item.dropdown) {
                const isChildActive = item.dropdown.some((sub) => location.pathname === sub.to);
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setPagesOpen(true)}
                    onMouseLeave={() => setPagesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={pagesOpen}
                      aria-haspopup="menu"
                      onClick={() => setPagesOpen((prev) => !prev)}
                      className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded ${
                        isChildActive
                          ? 'text-[#0891B2] font-semibold'
                          : isLight
                          ? 'text-[#475569] hover:text-[#0B1220]'
                          : 'text-[#94A3C4] hover:text-white'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          pagesOpen ? 'rotate-180 text-[#22D3EE]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {pagesOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-2 w-44"
                        >
                          <div
                            className={`rounded-2xl border p-2 shadow-2xl ${
                              isLight
                                ? 'bg-white border-slate-900/10'
                                : 'bg-[#0E1426] border-white/[0.12]'
                            }`}
                          >
                            {item.dropdown.map((sub) => (
                              <NavLink
                                key={sub.to}
                                to={sub.to}
                                role="menuitem"
                                className={({ isActive }) =>
                                  `block px-3.5 py-2.5 text-sm rounded-xl transition-colors ${
                                    isActive
                                      ? 'text-[#0891B2] bg-[#22D3EE]/10 font-semibold'
                                      : isLight
                                      ? 'text-[#475569] hover:text-[#0B1220] hover:bg-slate-100'
                                      : 'text-[#94A3C4] hover:text-white hover:bg-white/[0.06]'
                                  }`
                                }
                              >
                                {sub.label}
                              </NavLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        className={`absolute left-0 bottom-0 h-[2px] rounded-full transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                        style={{ background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)' }}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isLight
                  ? 'border-slate-900/20 bg-slate-100 text-[#0B1220] hover:border-[#0891B2]'
                  : 'border-white/[0.16] bg-white/[0.08] text-white hover:border-[#22D3EE]'
              }`}
            >
              {isLight ? (
                <Moon className="w-4 h-4 text-[#4F46E5]" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold rounded-full text-[#06101F] shadow-lg hover:brightness-110 transition-all"
              style={{ background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)' }}
            >
              Hire me
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer ${
                isLight
                  ? 'border-slate-900/20 bg-slate-100 text-[#0B1220]'
                  : 'border-white/[0.16] bg-white/[0.08] text-white'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 z-40 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between lg:hidden overflow-y-auto ${
              isLight ? 'bg-white/95 text-[#0B1220]' : 'bg-[#070B17]/95 text-white'
            }`}
          >
            <div className="flex flex-col gap-3">
              {visibleNavLinks.map((item) =>
                item.dropdown ? (
                  <div key={item.label} className="border-b border-current/10 pb-3">
                    <span className="block text-xs font-mono-code uppercase text-[#0891B2] mb-2">
                      {item.label}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {item.dropdown.map((sub) => (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          className="text-sm px-3.5 py-1.5 rounded-full border border-current/15 opacity-85 hover:opacity-100"
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block text-2xl font-heading font-bold border-b border-current/10 pb-3 ${
                        isActive ? 'text-[#0891B2]' : ''
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </div>

            <Link
              to="/contact"
              className="mt-6 w-full py-3.5 text-center rounded-full font-bold text-[#06101F]"
              style={{ background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)' }}
            >
              Hire me
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
