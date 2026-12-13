import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import portraitLg from '../assets/abdullah-portrait.jpg';
import portraitSm from '../assets/abdullah-portrait-sm.jpg';
import { PERSONAL_INFO } from '../data/portfolioData';

export const PortraitStage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="portrait-stage"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      {/* Soft Ocean Green atmospheric halo behind the portrait */}
      <div className="portrait-stage__halo" aria-hidden="true" />

      {/* Fine orbital rings & decorative geometry strictly outside the portrait frame */}
      <div className="portrait-stage__orbits" aria-hidden="true">
        <svg
          className="portrait-stage__orbit-svg portrait-stage__orbit-svg--outer"
          viewBox="0 0 460 460"
          fill="none"
        >
          <circle
            cx="230"
            cy="230"
            r="214"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="6 10"
            opacity="0.28"
          />
          <circle cx="444" cy="230" r="3.5" fill="#2AA892" />
          <circle cx="80" cy="78" r="2.5" fill="#1B7F6E" opacity="0.7" />
        </svg>

        <svg
          className="portrait-stage__orbit-svg portrait-stage__orbit-svg--inner"
          viewBox="0 0 460 460"
          fill="none"
        >
          <circle
            cx="230"
            cy="230"
            r="192"
            stroke="url(#oceanOrbitGrad)"
            strokeWidth="1.1"
            strokeDasharray="160 70 40 90"
          />
          <circle cx="230" cy="38" r="3" fill="#55CBB6" />
          <defs>
            <linearGradient id="oceanOrbitGrad" x1="0" y1="0" x2="460" y2="460">
              <stop offset="0%" stopColor="#1B7F6E" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#0C0F0E" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#2AA892" stopOpacity="0.42" />
            </linearGradient>
          </defs>
        </svg>

        {/* Fine corner registration hairlines */}
        <span className="portrait-stage__line portrait-stage__line--top" />
        <span className="portrait-stage__line portrait-stage__line--bottom" />

        {/* Subtle outer floating glowing particles */}
        <span className="portrait-stage__particle portrait-stage__particle--1" />
        <span className="portrait-stage__particle portrait-stage__particle--2" />
        <span className="portrait-stage__particle portrait-stage__particle--3" />
        <span className="portrait-stage__particle portrait-stage__particle--4" />
      </div>

      {/* Rounded rectangular portrait frame */}
      <div className="portrait-stage__frame-wrap">
        <div className="portrait-stage__frame">
          <img
            src={portraitLg}
            srcSet={`${portraitSm} 560w, ${portraitLg} 900w`}
            sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 400px"
            alt={PERSONAL_INFO.portraitAlt}
            width={900}
            height={900}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="portrait-stage__img"
          />
        </div>
      </div>
    </motion.div>
  );
};
