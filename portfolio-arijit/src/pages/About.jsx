import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const experiences = [
    { year: '2024', title: 'Junior Frontend Developer', company: 'Current Role' },
    { year: '2023', title: 'React Intern', company: 'Previous Experience' },
  ];

  return (
    <motion.div 
      className="about"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <h1 className="section-title" style={{ fontSize: '48px' }}>About Me</h1>
        <div className="section-line" style={{ margin: '1.5rem auto' }}></div>
        <p className="section-desc" style={{ margin: '0 auto' }}>Get to know the developer behind the code, specializing in high-fidelity interfaces.</p>
      </div>

      {/* Profile/Values Grid */}
      <div className="about-grid">
        <div className="glass-card about-card">
          <div className="about-icon">👨‍💻</div>
          <h3>My Journey</h3>
          <p>
            I'm a passionate frontend developer who transitioned into tech with a strong focus on building real-world applications. My expertise lies in React.js, modern state management, and solving complex user interface challenges.
          </p>
        </div>

        <div className="glass-card about-card">
          <div className="about-icon">🎯</div>
          <h3>What Drives Me</h3>
          <p>
            I thrive on debugging complex issues, integrating APIs, and managing dynamic rendering states. Every bug is a learning opportunity, and every feature is a chance to build something scalable and impactful.
          </p>
        </div>

        <div className="glass-card about-card">
          <div className="about-icon">🛠️</div>
          <h3>Technical Focus</h3>
          <p>
            Formik for custom forms, Yup schemas for validators, and TypeScript for compile-time safety. I design responsive, accessible applications that load instantly and work flawlessly across devices.
          </p>
        </div>
      </div>

      {/* Experience Timeline Section */}
      <motion.section 
        className="experience-timeline-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-header" style={{ marginBottom: '3.5rem' }}>
          <h2 className="section-title">Experience Timeline</h2>
          <div className="section-line"></div>
        </div>

        <div className="timeline-list">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-year">{exp.year}</div>
              <div className="timeline-content">
                <h4>{exp.title}</h4>
                <p>{exp.company}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Featured ERP Experience */}
      <motion.section 
        className="glass-card" 
        style={{ padding: '3rem', marginBottom: 'var(--section-gap)' }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Enterprise ERP Work Focus</h2>
        <div className="section-line"></div>
        <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'var(--on-surface-variant)', marginBottom: '1.5rem' }}>
          Working on enterprise-level ERP systems has been a major cornerstone of my growth as a React Developer. I have been responsible for designing, building, and maintaining high-performance modules that handle complex business flows and user actions.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          <div>
            <h4 style={{ color: 'var(--electric-indigo)', fontSize: '15px', marginBottom: '0.75rem', fontFamily: 'var(--font-code)' }}>Core Work Responsibilities</h4>
            <p style={{ fontSize: '14px', lineHeight: '1.5', color: 'var(--on-surface-variant)' }}>
              Building and maintaining user-friendly modules, optimizing frontend speed, implementing complex business logic, and collaborating closely with backend engineers.
            </p>
          </div>
          <div>
            <h4 style={{ color: 'var(--cyber-lime)', fontSize: '15px', marginBottom: '0.75rem', fontFamily: 'var(--font-code)' }}>Key Practical Learnings</h4>
            <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '13.5px', color: 'var(--on-surface-variant)', lineHeight: '1.6' }}>
              <li>— Designing scalable client architectures</li>
              <li>— Structured state &amp; API synchronization</li>
              <li>— Advanced Role-Based Access Control (RBAC)</li>
              <li>— Production optimizations and deployments</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Debugging Philosophy Section */}
      <motion.section 
        className="debugging-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Debugging Philosophy</h2>
        <div className="section-line"></div>
        
        <div className="debugging-grid">
          <div className="debugging-tip-card">
            <span className="debugging-number">01</span>
            <p>Reproduce the issue consistently before changing code.</p>
          </div>
          <div className="debugging-tip-card">
            <span className="debugging-number">02</span>
            <p>Check network payloads and data flow between client & backend.</p>
          </div>
          <div className="debugging-tip-card">
            <span className="debugging-number">03</span>
            <p>Use console logs strategically, then remove them immediately.</p>
          </div>
          <div className="debugging-tip-card">
            <span className="debugging-number">04</span>
            <p>Write tests or local guards to prevent regressions.</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default About;