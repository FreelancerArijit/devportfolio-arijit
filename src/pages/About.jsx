import React, { useEffect, useRef } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import {
  profileData,
  workExperience,
  educationList,
  certifications,
} from '../data/portfolioData';

const debuggingPrinciples = [
  {
    num: '01',
    text: 'Reproduce the defect consistently and isolate state mutations before touching production code.',
  },
  {
    num: '02',
    text: 'Inspect REST network payloads, JWT headers, and backend contracts end-to-end.',
  },
  {
    num: '03',
    text: 'Validate TypeScript types and Zustand/Redux store transitions to eliminate silent drift.',
  },
  {
    num: '04',
    text: 'Add defensive guards and clean edge-case checks so regressions stay closed.',
  },
];

const About = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-about-header', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.gsap-about-card', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.fromTo(
        '.timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrapper',
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.gsap-timeline-item', {
        x: -22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-wrapper',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.gsap-edu-card', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.edu-cert-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <Motion.div
      ref={aboutRef}
      className="about"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
    >
      <div className="section-header centered gsap-about-header">
        <div className="section-eyebrow">Profile &amp; Trajectory</div>
        <h1 className="section-title">
          About <em>{profileData.name}</em>
        </h1>
        <p className="section-desc">
          {profileData.role} focused on enterprise ERP interfaces, scalable React architectures, and
          dependable REST API integrations.
        </p>
      </div>

      {/* Professional Summary + Contact Metadata */}
      <section className="about-summary-banner">
        <div className="about-summary-text">
          <h2>Professional Summary</h2>
          <p>{profileData.summary}</p>
        </div>
        <div className="about-meta-list">
          <div className="about-meta-row">
            <MapPin size={16} />
            <span>
              {profileData.location} ({profileData.availability})
            </span>
          </div>
          <div className="about-meta-row">
            <Mail size={16} />
            <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
          </div>
          <div className="about-meta-row">
            <Phone size={16} />
            <a href={`tel:${profileData.phone}`}>{profileData.phone}</a>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <div className="about-grid">
        <div className="editorial-card about-card gsap-about-card">
          <div className="about-icon-wrap">
            <Code2 size={21} />
          </div>
          <h3>Engineering Craft</h3>
          <p>
            Building maintainable React.js and Next.js applications backed by TypeScript, modular
            SCSS, Tailwind CSS, and Material UI component systems.
          </p>
        </div>

        <div className="editorial-card about-card gsap-about-card">
          <div className="about-icon-wrap">
            <Briefcase size={21} />
          </div>
          <h3>Enterprise ERP Delivery</h3>
          <p>
            Hands-on ownership of Customer, Product SKU, Design, Task Assignment, Sales, and
            Purchase ERP modules—bridging frontend usability with complex business rules.
          </p>
        </div>

        <div className="editorial-card about-card gsap-about-card">
          <div className="about-icon-wrap">
            <Cpu size={21} />
          </div>
          <h3>API &amp; State Discipline</h3>
          <p>
            Integrated 200+ RESTful APIs using Axios, Zustand, Redux Toolkit, and JWT
            authentication while preserving predictable client state and fast load times.
          </p>
        </div>
      </div>

      {/* Work Experience Timeline */}
      <section className="experience-timeline-container">
        <div className="section-header">
          <div className="section-eyebrow">Career History</div>
          <h2 className="section-title">
            Work <em>Experience</em>
          </h2>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-track" />
          <div className="timeline-progress-line" />

          {workExperience.map((exp, idx) => (
            <div key={idx} className="timeline-item gsap-timeline-item">
              <div className="timeline-dot" />
              <div className="editorial-card timeline-card">
                <div className="timeline-card-top">
                  <span className="timeline-period">{exp.period}</span>
                  <span className="timeline-badge">{exp.type}</span>
                </div>
                <h3>{exp.role}</h3>
                <div className="timeline-company">{exp.company}</div>
                <ul className="timeline-bullets">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
                <div className="tech-tags-container">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="tech-tag-mini">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="edu-cert-grid">
        <div className="editorial-card edu-card gsap-edu-card">
          <div className="section-eyebrow">
            <GraduationCap size={14} /> Academic Background
          </div>
          <h2 className="section-title" style={{ fontSize: '1.7rem', marginBottom: '1.5rem' }}>
            Education
          </h2>
          <div className="edu-list">
            {educationList.map((edu) => (
              <div key={edu.degree} className="edu-item">
                <div>
                  <h4>{edu.degree}</h4>
                  <p>{edu.institution}</p>
                </div>
                <span className="edu-period">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="editorial-card cert-card gsap-edu-card">
          <div className="section-eyebrow">
            <Award size={14} /> Credentials
          </div>
          <h2 className="section-title" style={{ fontSize: '1.7rem', marginBottom: '1.5rem' }}>
            Certifications
          </h2>
          <div className="edu-list">
            {certifications.map((cert) => (
              <div key={cert.title} className="cert-item">
                <Award size={22} className="cert-icon" />
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{cert.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {cert.issuer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Debugging Philosophy */}
      <section className="debugging-section">
        <div className="section-eyebrow">Quality &amp; Reliability</div>
        <h2 className="section-title">
          Debugging <em>Philosophy</em>
        </h2>

        <div className="debugging-grid">
          {debuggingPrinciples.map((tip) => (
            <div key={tip.num} className="debugging-tip-card">
              <span className="debugging-number">STEP // {tip.num}</span>
              <p>{tip.text}</p>
            </div>
          ))}
        </div>
      </section>
    </Motion.div>
  );
};

export default About;
