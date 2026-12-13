import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS_INTRO,
  type SkillCategory,
} from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';
import { SkillIcon } from '../components/SkillIcon';

const CategoryBlock: React.FC<{ category: SkillCategory; isPrimary?: boolean }> = ({
  category,
  isPrimary = false,
}) => {
  return (
    <article
      className={`skill-category ${isPrimary ? 'skill-category--primary' : ''}`}
      aria-labelledby={`skill-cat-${category.code}`}
    >
      <div className="skill-category__header">
        <span className="skill-category__code">{category.code}.</span>
        <h3 id={`skill-cat-${category.code}`} className="skill-category__title">
          {category.title}
        </h3>
      </div>

      <div className={`skill-category__groups ${isPrimary ? 'skill-category__groups--two-col' : ''}`}>
        {category.groups.map((group, idx) => (
          <div key={group.subtitle ?? idx} className="skill-group">
            {group.subtitle && <h4 className="skill-group__subtitle">{group.subtitle}</h4>}
            <ul className="skill-badges" aria-label={group.subtitle ?? category.title}>
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className={`skill-badge ${
                    item.tag === 'practical'
                      ? 'skill-badge--practical'
                      : item.tag === 'learning'
                        ? 'skill-badge--learning'
                        : ''
                  }`}
                >
                  <span className="skill-badge__icon">
                    <SkillIcon iconKey={item.iconKey} size={14} />
                  </span>
                  <span className="skill-badge__name">{item.name}</span>
                  {item.tag === 'practical' && (
                    <span
                      className="skill-badge__tag skill-badge__tag--practical"
                      title="Practically used tool"
                    >
                      Used
                    </span>
                  )}
                  {item.tag === 'learning' && (
                    <span
                      className="skill-badge__tag skill-badge__tag--learning"
                      title="Currently learning"
                    >
                      Learning
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
};

export const SkillsSection: React.FC = () => {
  const [qaCategory, ...otherCategories] = SKILL_CATEGORIES;
  const leftColumnCategories = otherCategories.filter((_, idx) => idx % 2 === 0);
  const rightColumnCategories = otherCategories.filter((_, idx) => idx % 2 === 1);

  return (
    <section id="skills" className="skills-section zone-light" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <div className="skills-header">
            <div>
              <span className="section-eyebrow section-eyebrow--light">04 / CAPABILITIES</span>
              <h2
                id="skills-heading"
                className="editorial-heading section-title section-title--light"
              >
                {SKILLS_INTRO.heading}
              </h2>
            </div>

            <div className="skills-header__aside">
              <p className="section-subtitle section-subtitle--light">
                {SKILLS_INTRO.supportingText}
              </p>

              <div className="skills-distinction" aria-label="Tool familiarity overview">
                <div className="skills-distinction__item">
                  <span className="skills-distinction__label">
                    <Check size={13} strokeWidth={2.3} aria-hidden="true" />
                    <span>Practically Used</span>
                  </span>
                  <span className="skills-distinction__tools">
                    {SKILLS_INTRO.practicalTools.join(' • ')}
                  </span>
                </div>

                <div className="skills-distinction__item">
                  <span className="skills-distinction__label skills-distinction__label--learning">
                    <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Currently Learning</span>
                  </span>
                  <span className="skills-distinction__tools">
                    {SKILLS_INTRO.currentlyLearning.join(' • ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="skills-divider" aria-hidden="true" />

        <Reveal delay={0.08}>
          <CategoryBlock category={qaCategory} isPrimary />
        </Reveal>

        <div className="skills-divider" aria-hidden="true" />

        <div className="skills-two-column">
          <div className="skills-column">
            {leftColumnCategories.map((category, idx) => (
              <Reveal key={category.code} delay={idx * 0.06}>
                <div className="skills-column__block">
                  <CategoryBlock category={category} />
                  {idx < leftColumnCategories.length - 1 && (
                    <div className="skills-divider" aria-hidden="true" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="skills-column">
            {rightColumnCategories.map((category, idx) => (
              <Reveal key={category.code} delay={idx * 0.06 + 0.04}>
                <div className="skills-column__block">
                  <CategoryBlock category={category} />
                  {idx < rightColumnCategories.length - 1 && (
                    <div className="skills-divider" aria-hidden="true" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
