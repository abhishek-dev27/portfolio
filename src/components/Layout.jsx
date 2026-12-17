import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function Layout({ theme, toggleTheme }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      {/* Top brand gradient scroll-progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] z-[60] pointer-events-none transition-[width] duration-75"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(135deg, #22D3EE, #8B5CF6)',
        }}
      />

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div id="main-content" className="flex-1">
        <Outlet />
      </div>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
