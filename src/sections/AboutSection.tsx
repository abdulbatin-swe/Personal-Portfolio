import React from 'react';
import { ABOUT_INFO } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="about-section zone-dark" aria-labelledby="about-heading">
      <div className="about-section__ambient" aria-hidden="true" />

      <div className="container about-section__grid">
        <div className="about-section__lead">
          <Reveal>
            <span className="section-eyebrow section-eyebrow--dark">01 / INTRODUCTION</span>
            <h2 id="about-heading" className="editorial-heading section-title section-title--dark">
              {ABOUT_INFO.heading}
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <blockquote className="about-philosophy">
              <p>“{ABOUT_INFO.philosophy}”</p>
            </blockquote>
          </Reveal>
        </div>

        <div className="about-section__body">
          <Reveal delay={0.08}>
            <div className="about-prose">
              {ABOUT_INFO.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="focus-areas" aria-labelledby="focus-areas-heading">
              <div className="focus-areas__header">
                <h3 id="focus-areas-heading" className="focus-areas__title">
                  {ABOUT_INFO.focusHeading}
                </h3>
                <span className="focus-areas__note">Core technical direction</span>
              </div>

              <ol className="focus-areas__list">
                {ABOUT_INFO.focusAreas.map((area) => (
                  <li key={area.index} className="focus-area-row">
                    <span className="focus-area-row__index">{area.index}</span>
                    <span className="focus-area-row__dash" aria-hidden="true">
                      —
                    </span>
                    <span className="focus-area-row__name">{area.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
