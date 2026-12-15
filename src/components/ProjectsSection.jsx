import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import SilhouetteArchitecture from './SilhouetteArchitecture';
import Accordion from './Accordion';

function BrowserMockup({ src, alt, loading = 'lazy', fit }) {
  return (
    <div className="mockup-stage">
      <div className="mockup-window">
        <div className="mockup-bar" aria-hidden="true">
          <span className="mockup-dot" />
          <span className="mockup-dot" />
          <span className="mockup-dot" />
        </div>
        <div className="mockup-screen">
          <img
            src={src}
            alt={alt}
            loading={loading}
            className={fit === 'contain' ? 'mockup-img-contain' : undefined}
          />
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="giant-heading-wrap">
          <span className="section-eyebrow">SELECTED WORKS</span>
          <h2 id="projects-heading" className="giant-display display-kinetic" data-direction="left">
            Projects<span className="accent-dot">.</span>
          </h2>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project) => {
            const mediaList = project.images?.length
              ? project.images
              : [{ src: project.image, alt: project.imageAlt }];

            return (
              <article className="project-card reveal-up" key={project.id}>
                <div className="project-card-top">
                  <div className="project-media">
                    {mediaList.map((media, idx) => (
                      <figure className="project-media-item" key={media.src}>
                        <BrowserMockup
                          src={media.src}
                          alt={media.alt}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          fit={media.fit}
                        />
                        {media.caption && (
                          <figcaption className="project-media-caption">
                            <span className="project-media-num">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{media.caption}</span>
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>

                <div className="project-overview">
                  <div className="project-meta-row">
                    <span className="project-index">{project.index}</span>
                    <span className="project-period">{project.period}</span>
                  </div>

                  <h3 className="project-title">
                    {project.title}{' '}
                    <span className="project-subtitle-ko">{project.subtitleKo}</span>
                  </h3>
                  <p className="project-summary">{project.summary}</p>

                  <Accordion
                    id={`stack-${project.id}`}
                    title="Tech Stack"
                    countLabel={`${project.techStack.length} ${
                      project.techStack.length === 1 ? 'item' : 'items'
                    }`}
                    className="accordion-compact"
                  >
                    <ul className="project-tech-list" aria-label="사용 기술">
                      {project.techStack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </Accordion>

                  <div className="project-block">
                    <h4 className="project-block-label">MY ROLE</h4>
                    <ul className="project-role-list">
                      {project.roles.map((role) => (
                        <li key={role.title}>
                          <strong>{role.title}</strong> — {role.detail}{' '}
                          {role.note && <span className="placeholder-note">{role.note}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-link${link.primary ? ' btn-link-primary' : ''}`}
                      >
                        <span>{link.label}</span>
                        <span className="btn-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {project.hasArchitecture && <SilhouetteArchitecture />}

              <Accordion
                id={`ts-${project.id}`}
                title="Troubleshooting"
                countLabel={`${project.troubleshooting.length} ${
                  project.troubleshooting.length === 1 ? 'case' : 'cases'
                }`}
              >
                {project.troubleshooting.map((item) => (
                  <div className="trouble-item" key={item.heading}>
                    <h5 className="trouble-heading">{item.heading}</h5>
                    <div className="trouble-grid">
                      <div className="trouble-step">
                        <span className="step-badge step-problem">문제</span>
                        <p>{item.problem}</p>
                      </div>
                      <div className="trouble-step">
                        <span className="step-badge step-cause">원인</span>
                        <p>{item.cause}</p>
                      </div>
                      <div className="trouble-step">
                        <span className="step-badge step-solution">해결</span>
                        <p>{item.solution}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </Accordion>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
