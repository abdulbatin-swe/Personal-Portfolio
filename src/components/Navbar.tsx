import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { CV_CONFIG, NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [activeZone, setActiveZone] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const probeY = y + 120;
      let currentId = NAV_ITEMS[0].id;
      let currentZone: 'light' | 'dark' = NAV_ITEMS[0].zone;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (probeY >= el.offsetTop) {
          currentId = item.id;
          currentZone = item.zone;
        }
      }

      setActiveId(currentId);
      setActiveZone(currentZone);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace('#', '');
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      setMobileOpen(false);
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header
      className={`site-nav site-nav--${activeZone} ${scrolled ? 'site-nav--scrolled' : ''}`}
    >
      <div className="container site-nav__inner">
        <a
          href="#home"
          className="site-nav__brand"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label={`${PERSONAL_INFO.fullName} — back to Home`}
        >
          <span className="site-nav__brand-dot" aria-hidden="true" />
          <span className="site-nav__brand-text">{PERSONAL_INFO.fullName}</span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`site-nav__link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="site-nav__active-dot"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}

          {CV_CONFIG.available && CV_CONFIG.url && (
            <a
              href={CV_CONFIG.url}
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav__cv-link"
            >
              {CV_CONFIG.label}
            </a>
          )}
        </nav>

        <button
          type="button"
          className="site-nav__menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            className={`mobile-drawer mobile-drawer--${activeZone}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container mobile-drawer__nav" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`mobile-drawer__link ${activeId === item.id ? 'is-active' : ''}`}
                >
                  <span className="mobile-drawer__index">0{idx + 1}</span>
                  <span className="mobile-drawer__label">{item.label}</span>
                </a>
              ))}

              {CV_CONFIG.available && CV_CONFIG.url && (
                <a
                  href={CV_CONFIG.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-drawer__link"
                >
                  <span className="mobile-drawer__index">CV</span>
                  <span className="mobile-drawer__label">{CV_CONFIG.label}</span>
                </a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
