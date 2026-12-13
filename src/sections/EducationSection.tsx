import React from 'react';
import { GraduationCap, Compass } from 'lucide-react';
import { EDUCATION_AND_EXPERIENCE } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';

export const EducationSection: React.FC = () => {
  const { education, experience } = EDUCATION_AND_EXPERIENCE;

  return (
    <section
      id="education"
      className="education-section zone-dark"
      aria-labelledby="education-heading"
    >
      <div className="education-section__ambient" aria-hidden="true" />

      <div className="container">
        <Reveal>
          <div className="section-header-row section-header-row--dark">
            <div>
              <span className="section-eyebrow section-eyebrow--dark">03 / BACKGROUND</span>
              <h2
                id="education-heading"
                className="editorial-heading section-title section-title--dark"
              >
                {EDUCATION_AND_EXPERIENCE.heading}
              </h2>
            </div>
            <p className="section-subtitle section-subtitle--dark">
              Academic foundation in Software Engineering and current learning trajectory.
            </p>
          </div>
        </Reveal>

        <div className="education-grid">
          <Reveal delay={0.08}>
            <article className="dossier-card dossier-card--education" aria-label="Education">
              <div className="dossier-card__timeline" aria-hidden="true">
                <span className="dossier-card__node" />
                <span className="dossier-card__stem" />
              </div>

              <div className="dossier-card__body">
                <div className="dossier-card__top">
                  <span className="dossier-card__label">
                    <GraduationCap size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>Education</span>
                  </span>
                  <span className="dossier-card__badge">Ongoing</span>
                </div>

                <h3 className="editorial-heading dossier-card__heading">
                  {education.institution}
                </h3>
                <p className="dossier-card__location">{education.location}</p>

                <dl className="dossier-specs">
                  {education.fields.map((field) => (
                    <div key={field.label} className="dossier-specs__row">
                      <dt>{field.label}</dt>
                      <dd>{field.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.16}>
            <article className="dossier-card dossier-card--experience" aria-label="Experience">
              <div className="dossier-card__body">
                <div className="dossier-card__top">
                  <span className="dossier-card__label">
                    <Compass size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>{experience.heading}</span>
                  </span>
                  <span className="dossier-card__badge dossier-card__badge--muted">
                    Aspiring QA &amp; Developer
                  </span>
                </div>

                <h3 className="editorial-heading dossier-card__heading">
                  {experience.statusLabel}
                </h3>

                <p className="dossier-card__statement">{experience.statement}</p>

                <div className="dossier-card__footer-line">
                  <span className="dossier-card__dot" aria-hidden="true" />
                  <span>Open to Internship Opportunities</span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
