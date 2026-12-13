import React from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Reveal } from '../components/MotionPrimitives';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="projects-section zone-dark"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-header-row section-header-row--dark">
            <div>
              <span className="section-eyebrow section-eyebrow--dark">02 / PORTFOLIO</span>
              <h2
                id="projects-heading"
                className="editorial-heading section-title section-title--dark"
              >
                SELECTED PROJECTS
              </h2>
            </div>
            <p className="section-subtitle section-subtitle--dark">
              Featured project titles — detailed case studies, repositories, and previews will be
              added soon.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => {
            const hasDetails = Boolean(
              project.description ||
                project.technologies?.length ||
                project.githubUrl ||
                project.liveUrl ||
                project.screenshotUrl,
            );

            return (
              <Reveal key={project.id} delay={index * 0.08} className="projects-grid__item">
                <article className="project-card" aria-labelledby={`project-${project.id}-title`}>
                  <div className="project-card__glow" aria-hidden="true" />

                  <div className="project-card__visual" aria-hidden={!project.screenshotUrl}>
                    {project.screenshotUrl ? (
                      <img
                        src={project.screenshotUrl}
                        alt={`${project.name} project preview`}
                        className="project-card__image"
                        loading="lazy"
                      />
                    ) : (
                      <div className="project-placeholder">
                        <div className="project-placeholder__grid" />
                        <div className="project-placeholder__corners">
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="project-placeholder__center">
                          <span className="project-placeholder__index">{project.number}</span>
                          <span className="project-placeholder__monogram">{project.name}</span>
                          <span className="project-placeholder__caption">Preview Pending</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="project-card__info">
                    <div className="project-card__meta">
                      <span className="project-card__number">{project.number}</span>
                      <span className="project-card__status">
                        {hasDetails ? 'Case Study' : 'Coming Soon'}
                      </span>
                    </div>

                    <h3
                      id={`project-${project.id}-title`}
                      className="editorial-heading project-card__title"
                    >
                      {project.name}
                    </h3>

                    {project.description ? (
                      <p className="project-card__description">{project.description}</p>
                    ) : (
                      <p className="project-card__placeholder-note">
                        Project details, stack, and repository links will be added soon.
                      </p>
                    )}

                    {project.technologies && project.technologies.length > 0 && (
                      <ul className="project-card__tags" aria-label="Technologies used">
                        {project.technologies.map((tech) => (
                          <li key={tech} className="project-card__tag">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="project-card__links">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card__link"
                          >
                            <FolderGit2 size={15} aria-hidden="true" />
                            <span>Source</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card__link"
                          >
                            <span>Live</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
