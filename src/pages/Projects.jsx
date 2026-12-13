import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, ExternalLink, Layers } from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import { projectsData } from '../data/portfolioData';
import ProjectMockup from '../components/ProjectMockup';

const filters = [
  { value: 'all', label: 'All Projects' },
  { value: 'api', label: 'API & Platform Integration' },
  { value: 'frontend', label: 'Frontend & UI Builds' },
];

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [expandedProjects, setExpandedProjects] = useState({});
  const projectsRef = useRef(null);

  const toggleDetails = (id) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProjects =
    filter === 'all' ? projectsData : projectsData.filter((p) => p.type === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-projects-header', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  return (
    <Motion.div
      ref={projectsRef}
      className="projects"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
    >
      <div className="projects-header-row gsap-projects-header">
        <div>
          <div className="section-eyebrow">Case Studies</div>
          <h1 className="section-title">
            Selected <em>Engineering</em> &amp; Design Work
          </h1>
          <p className="section-desc">
            Production React applications, enterprise ERP modules, REST API integrations, and Figma
            UI blueprints built for reliability and clarity.
          </p>
        </div>
        <div className="projects-counter">
          01 — {String(filteredProjects.length).padStart(2, '0')}
        </div>
      </div>

      <div className="projects-filter-bar">
        {filters.map((f) => {
          const isActive = filter === f.value;
          return (
            <button
              key={f.value}
              type="button"
              className={`projects-filter-btn ${isActive ? 'active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {isActive && (
                <Motion.span
                  layoutId="project-filter-pill"
                  className="projects-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="projects-filter-label">{f.label}</span>
            </button>
          );
        })}
      </div>

      <Motion.div layout className="projects-list-container">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 !== 0;
            const isExpanded = !!expandedProjects[project.id];

            return (
              <Motion.article
                layout
                key={project.id}
                className="project-case-item"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.38 }}
              >
                <div
                  className={`project-case-grid ${isReversed ? 'project-case-grid--reversed' : ''}`}
                >
                  <div className="project-case-visual">
                    {project.screenshot ? (
                      <img
                        src={project.screenshot}
                        alt={project.title}
                        className="project-screenshot-img"
                      />
                    ) : (
                      <ProjectMockup type={project.mockupType} />
                    )}
                    <div className="project-case-visual-overlay">
                      <button
                        type="button"
                        className="resume-btn"
                        onClick={() => toggleDetails(project.id)}
                      >
                        {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        {isExpanded ? 'Hide Insight' : 'Detail Insight'}
                      </button>
                    </div>
                  </div>

                  <div className="project-case-info">
                    <div className="project-case-meta">
                      <span className="project-case-number">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="project-case-tech-summary">
                        {project.tech.slice(0, 3).join(' • ')}
                      </span>
                    </div>

                    {project.subtitle && (
                      <div className="project-case-subtitle">{project.subtitle}</div>
                    )}

                    <h2 className="project-case-title">{project.title}</h2>
                    <p className="project-case-desc">{project.description}</p>

                    <div className="project-case-tags">
                      {project.tech.map((tag) => (
                        <span key={tag} className="tech-tag-mini">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="project-case-links">
                      <button
                        type="button"
                        className="project-case-link"
                        onClick={() => toggleDetails(project.id)}
                      >
                        <Layers size={14} />
                        {isExpanded ? 'Hide Architecture' : 'Architecture & Impact'}
                      </button>

                      {project.github !== '#' && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-case-link"
                        >
                          GitHub <ExternalLink size={13} />
                        </a>
                      )}

                      {project.demo !== '#' && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-case-link"
                        >
                          {project.type === 'design' ? 'Figma File' : 'Live Demo'}{' '}
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <Motion.div
                        className="project-insight-panel"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="project-insight-grid">
                          <div className="project-insight-col">
                            <h4>Technical Highlights</h4>
                            <ul>
                              {project.insightTech.map((item) => (
                                <li key={item}>— {item}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="project-insight-col">
                            <h4>The Challenge</h4>
                            <p>{project.problem}</p>
                          </div>
                          <div className="project-insight-col">
                            <h4>Solution &amp; Delivery</h4>
                            <p>{project.solution}</p>
                          </div>
                        </div>

                        {project.isErpHighlight && (
                          <div
                            style={{
                              marginTop: '1.5rem',
                              paddingTop: '1.5rem',
                              borderTop: '1px solid var(--rule-hairline)',
                            }}
                          >
                            <h4
                              style={{
                                fontFamily: 'var(--font-code)',
                                fontSize: '0.73rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                color: 'var(--accent-cobalt)',
                                marginBottom: '0.65rem',
                              }}
                            >
                              Dishashree Softtech ERP — Production Scope
                            </h4>
                            <p
                              style={{
                                fontSize: '0.92rem',
                                lineHeight: 1.65,
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              Built and maintained core ERP modules including Customer Management,
                              Product SKU Management, Design Management, cross-department Task
                              Assignment &amp; Management, and Sales &amp; Purchase workflows while
                              integrating 50+ RESTful APIs with backend teams.
                            </p>
                          </div>
                        )}
                      </Motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Motion.article>
            );
          })}
        </AnimatePresence>
      </Motion.div>
    </Motion.div>
  );
};

export default Projects;
