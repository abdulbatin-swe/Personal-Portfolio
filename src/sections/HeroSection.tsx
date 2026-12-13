import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PortraitStage } from '../components/PortraitStage';

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section id="home" className="hero-section zone-light" aria-labelledby="hero-name">
      <div className="hero-section__ambient" aria-hidden="true" />

      <div className="container hero-section__grid">
        <motion.div
          className="hero-section__content"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-badge" role="status">
            <span className="hero-badge__dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.availabilityStatus}</span>
          </div>

          <h1 id="hero-name" className="editorial-heading hero-title">
            <span className="hero-title__line">ABDULLAH</span>
            <span className="hero-title__line hero-title__line--accent">
              AL BATIN<span className="hero-title__period" aria-hidden="true">.</span>
            </span>
          </h1>

          <p className="hero-role">{PERSONAL_INFO.professionalTitle}</p>

          <div className="hero-meta">
            <p className="hero-university">{PERSONAL_INFO.universityLine}</p>
            <p className="hero-intro">{PERSONAL_INFO.shortIntro}</p>
          </div>

          <div className="hero-actions">
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, 'projects')}
              className="btn btn--primary"
            >
              <span>Explore My Work</span>
              <ArrowDownRight size={17} strokeWidth={1.85} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn btn--secondary"
            >
              <span>Contact Me</span>
              <ArrowUpRight size={17} strokeWidth={1.85} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-footnote">
            <span className="hero-footnote__item">
              <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
            <span className="hero-footnote__divider" aria-hidden="true" />
            <span className="hero-footnote__item">Software Engineering • Batch 42</span>
          </div>
        </motion.div>

        <div className="hero-section__visual">
          <PortraitStage />
        </div>
      </div>
    </section>
  );
};
