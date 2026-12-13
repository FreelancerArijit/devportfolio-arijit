import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Layers, Mail, MapPin, Network, Terminal } from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import {
  profileData,
  heroMetrics,
  coreCapabilities,
  skillCategories,
  projectsData,
} from '../data/portfolioData';
import ProjectMockup from '../components/ProjectMockup';

const capabilityIcons = {
  Terminal,
  Network,
  Layers,
};

const Home = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.gsap-hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
      }).from(
        '.gsap-hero-dossier',
        {
          y: 24,
          opacity: 0,
          duration: 0.75,
        },
        '-=0.45'
      );

      gsap.utils.toArray('.gsap-metric-number').forEach((el) => {
        const targetVal = Number(el.dataset.target || 0);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: targetVal,
          duration: 1.35,
          delay: 0.3,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(counter.val);
          },
        });
      });

      gsap.utils.toArray('.gsap-stagger-group').forEach((group) => {
        const cards = group.querySelectorAll('.gsap-stagger-card');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const featuredProjects = projectsData.filter((project) => project.featured);

  return (
    <Motion.div
      ref={pageRef}
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
    >
      {/* Editorial Asymmetric Hero */}
      <section className="editorial-hero">
        <div className="hero-left">
          <div className="hero-edition-row gsap-hero-stagger">
            <span className="hero-status-dot" />
            <span>{profileData.availability}</span>
          </div>

          <h1 className="hero-title gsap-hero-stagger">
            React.js &amp; <em>Frontend</em> Developer building reliable web systems.
          </h1>

          <div className="hero-role-strip gsap-hero-stagger">
            <span>React.js</span>
            <span className="hero-role-sep">•</span>
            <span>TypeScript</span>
            <span className="hero-role-sep">•</span>
            <span>Next.js</span>
            <span className="hero-role-sep">•</span>
            <span>Zustand &amp; Redux Toolkit</span>
            <span className="hero-role-sep">•</span>
            <span>REST APIs</span>
          </div>

          <p className="hero-desc gsap-hero-stagger">
            I&apos;m <span className="hero-highlight">{profileData.name}</span>—a React.js
            Developer with <span className="hero-highlight">1+ years</span> of experience shipping
            responsive web applications and enterprise ERP modules, delivering CRUD &amp; task
            workflows while integrating <span className="hero-highlight">200+ APIs</span>.
          </p>

          <div className="hero-ctas gsap-hero-stagger">
            <Link to="/projects" className="btn-primary">
              Explore Case Studies <ArrowRight size={15} />
            </Link>
            <a href="#contact" className="btn-secondary">
              <Mail size={15} /> Get in Touch
            </a>
          </div>
        </div>

        {/* Right Editorial Dossier Card */}
        <aside className="hero-dossier gsap-hero-dossier">
          <div className="dossier-profile-top">
            <img src="/myPic.png" alt={profileData.name} className="dossier-avatar" />
            <div>
              <div className="dossier-name">{profileData.name}</div>
              <div className="dossier-role">React.js Developer</div>
              <div className="dossier-loc">
                <MapPin size={13} /> {profileData.location}
              </div>
            </div>
          </div>

          <div className="hero-metrics-grid">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="hero-metric-box">
                <div className="hero-metric-value">
                  <span className="gsap-metric-number" data-target={metric.value}>
                    {metric.value}
                  </span>
                  <span className="metric-suffix">{metric.suffix}</span>
                </div>
                <div className="hero-metric-label">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="dossier-footer-note">
            <span>BCA • University of Burdwan</span>
            <span>2022 – 2025</span>
          </div>
        </aside>
      </section>

      {/* Core Engineering Pillars */}
      <section className="home-section">
        <div className="section-header">
          <div className="section-eyebrow">01 / Engineering Practice</div>
          <h2 className="section-title">
            How I architect <em>production</em> interfaces
          </h2>
          <p className="section-desc">
            Combining structured component architecture, disciplined state synchronization, and
            pixel-accurate UI execution from Figma &amp; PSD blueprints.
          </p>
        </div>

        <div className="methodology-grid gsap-stagger-group">
          {coreCapabilities.map((item, idx) => {
            const IconComponent = capabilityIcons[item.iconName] || Terminal;
            return (
              <article key={item.id} className="editorial-card methodology-card gsap-stagger-card">
                <div>
                  <div className="methodology-top-row">
                    <span className="methodology-index">0{idx + 1}</span>
                    <div className="methodology-icon-box">
                      <IconComponent size={20} />
                    </div>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="tech-tags-container">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag-mini">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Technical Stack Matrix */}
      <section className="home-section">
        <div className="section-header">
          <div className="section-eyebrow">02 / Technical Ledger</div>
          <h2 className="section-title">
            Skills &amp; <em>Architecture</em> Stack
          </h2>
          <p className="section-desc">
            Core languages, UI frameworks, state stores, and authentication workflows used in live
            applications.
          </p>
        </div>

        <div className="skills-matrix-grid gsap-stagger-group">
          {skillCategories.map((category) => (
            <div key={category.id} className="editorial-card skill-matrix-card gsap-stagger-card">
              <div className="skill-matrix-header">
                <h4>{category.title}</h4>
                <span className="skill-matrix-badge">{category.skills.length} Skills</span>
              </div>
              <div className="skill-pills-wrap">
                {category.skills.map((skill) => (
                  <Motion.span
                    key={skill}
                    className="skill-pill"
                    whileHover={{ y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  >
                    {skill}
                  </Motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Production Work */}
      <section className="home-section" style={{ marginBottom: '1.5rem' }}>
        <div className="section-header">
          <div className="section-eyebrow">03 / Selected Work</div>
          <h2 className="section-title">
            Featured <em>Production</em> Projects
          </h2>
          <p className="section-desc">
            Enterprise ERP platforms, live trust portals, and responsive web applications shipped
            with modern React architectures.
          </p>
        </div>

        <div className="featured-projects-grid gsap-stagger-group">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="editorial-card featured-project-card gsap-stagger-card"
            >
              <div>
                <div className="featured-visual">
                  {project.screenshot ? (
                    <img src={project.screenshot} alt={project.title} />
                  ) : (
                    <ProjectMockup type={project.mockupType} />
                  )}
                </div>
                <div className="featured-project-subtitle">{project.subtitle}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <div className="tech-tags-container">
                {project.tech.map((tag) => (
                  <span key={tag} className="tech-tag-mini">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
          <Link to="/projects" className="btn-primary">
            View All Case Studies <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </Motion.div>
  );
};

export default Home;
