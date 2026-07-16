import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [expandedProjects, setExpandedProjects] = useState({});

  const toggleDetails = (id) => {
    setExpandedProjects(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const projects = [
    {
      id: 1,
      title: 'Auspera ERP',
      description: 'Enterprise Resource Planning (ERP) platform built with React, focusing on custom administrative modules, performance optimization, and seamless business workflows.',
      tech: ['React', 'Redux', 'REST API', 'Zustland', "Typescript"],
      type: 'api',
      github: '#',
      demo: '#',
      problem: 'Enterprise administration required a consolidated system to manage complex business operations, automate workflows, and enforce role-based access control dynamically without workflow friction.',
      solution: 'Developed user-friendly ERP modules, engineered scalable state management, automated role-based access control (RBAC), and optimized rendering performance. Bridged operational workflows seamlessly.',
      insightTech: ['React.js Dashboard Modules', 'Redux State Management', 'Role-Based Access Control', 'API Integration & Workflow Logic'],
      mockupType: 'dashboard'
    },
    {
      id: 2,
      title: 'ERSWT Talent Search Portal',
      description: 'Dynamic React-based talent search scholarship portal and exam result index lookup client built for Education Research and Student Welfare Trust.',
      tech: ['React', 'Zustand', 'SCSS', 'Axios', "JavaScript", "REST API"],
      type: 'api',
      github: '#',
      demo: 'https://erswt.in/',
      screenshot: '/erswt.png',
      problem: 'The trust needed a modernized, responsive portal to coordinate district-wide examinations, host talent search updates, and lookup candidate scores without database lag.',
      solution: 'Developed the new React platform with SCSS layout modules and Zustand state management. Integrated secure API routes with Axios, built custom content blocks (CMS), and added contact inquiries validation.',
      insightTech: ['React.js Core Views', 'Zustand Global State Store', 'Axios API Request Layer', 'SCSS Styling & Layout Modules', 'Authentication & CMS Integrations'],
      mockupType: 'erswt'
    },
    {
      id: 3,
      title: 'Result Viewing Portal (Legacy)',
      description: 'Instant student results search engine allowing students to check, filter, and view exam results lists of their respective study centers.',
      tech: ['HTML', 'CSS', "JavaScript"],
      type: 'api',
      github: '#',
      demo: 'https://weberds.netlify.app',
      screenshot: '/result_portal.png',
      problem: 'Physical list distribution caused significant delays and server crashes when thousands of students attempted to search exam results concurrently.',
      solution: 'Created an optimized search portal with Node.js and MongoDB. Configured MongoDB indexes for query response times under 0.3s and made search layouts responsive.',
      insightTech: ['Node.js & Express REST API', 'MongoDB Query Optimization', 'Dynamic Search Indexes', 'Mobile-Responsive Tables'],
      mockupType: 'weather'
    },
    {
      id: 4,
      title: 'Travel Agency Website',
      description: 'Interactive travel discovery portal allowing tourists to book vacation packages and tours based on price, duration, and preferences.',
      tech: ['React', 'Axios', 'CSS Modules'],
      type: 'frontend',
      github: 'https://github.com/FreelancerArijit/Travel-agency-website-development',
      demo: 'https://travelagencylocally.netlify.app/',
      screenshot: '/travel_agency.png',
      problem: 'Complex booking layouts of traditional agencies made it tedious for users to filter vacation deals within their budget limits.',
      solution: 'Engineered a highly responsive catalog page with dynamic grid filters. Handled async packet queries with Axios and scoped styling with CSS Modules.',
      insightTech: ['React Package Components', 'Axios GET Requests', 'CSS Modules Isolation', 'Dynamic Price Filtering'],
      mockupType: 'portfolio'
    },
    {
      id: 5,
      title: 'AI Startup Landing Page Design',
      description: 'Modern AI startup landing page designed in Figma, featuring a compelling hero section, product highlights, AI-focused branding, clear call-to-actions, responsive layouts, and a clean, conversion-driven user interface.',
      tech: ['Figma', 'UI Design', 'Dashboard Layout'],
      type: 'design',
      github: '#',
      demo: 'https://www.figma.com/design/POt38ede4pVcdwo2qYngvI/Untitled?node-id=0-1&p=f&t=V79rfXDo5GcYo4cH-0',
      problem: 'AI startups need a visually compelling and user-friendly landing page that clearly communicates their value proposition, builds trust, and drives user conversions.',
      solution: 'Designed a modern AI startup landing page in Figma featuring a strong hero section, intuitive content flow, feature highlights, responsive layouts, and conversion-focused call-to-action sections.',
      insightTech: ['Figma Component Libraries', 'Dark Mode Colors Palette', 'Responsive Dashboard Grids'],
      mockupType: 'design_mockup'
    },
    {
      id: 6,
      title: 'ERSWT Result Portal Design',
      description: 'Detailed UI/UX design mockups and wireframes in Figma for the ERSWT Talent Search examination results query portal.',
      tech: ['Figma', 'UI/UX Design', 'Results Portal'],
      type: 'design',
      github: '#',
      demo: 'https://www.figma.com/design/C4dKRVsZLcwdnHehbs8id7/Untitled?t=V79rfXDo5GcYo4cH-0',
      problem: 'The Talent Search trust needed a visual dashboard layout blueprint to structure student score lists, search inputs, and center directories cohesively before coding.',
      solution: 'Designed a clean, tabular result query interface mockup in Figma, implementing district selection workflows, candidate data layouts, and clear typographic highlights.',
      insightTech: ['Figma Component Variants', 'Results Table Layouts', 'District Filtering UI'],
      mockupType: 'design_mockup'
    },
    {
      id: 7,
      title: 'Mobile App Launch Site Design',
      description: 'Modern landing page wireframe designed in Figma to showcase and launch a mobile app, focusing on device frames, features list, and download redirects.',
      tech: ['Figma', 'UI/UX Design', 'App Landing Page'],
      type: 'design',
      github: '#',
      demo: 'https://www.figma.com/design/DYz9jcOta7WYFc0xqEvBAz/Untitled?t=V79rfXDo5GcYo4cH-0',
      problem: 'Mobile app launches require a conversion-focused landing page mockup that highlights the app screens, value propositions, and downloads options.',
      solution: 'Designed an interactive mobile app landing page in Figma with simulated smartphone mockups, product utility grids, and App Store / Google Play redirects.',
      insightTech: ['Figma Smart Animation', 'Smartphone Device Mockups', 'Conversion Landing Pages'],
      mockupType: 'design_mockup'
    },
    {
      id: 8,
      title: 'Doctor Appointment Scheduler',
      description: 'Full-featured doctor appointment scheduler enabling doctors to manage all scheduling dynamically with local persistence.',
      tech: ['React', 'Calendar.js', 'LocalStorage'],
      type: 'frontend',
      github: 'https://github.com/FreelancerArijit/Doctor-appointment',
      demo: 'https://teal-truffle-0e26a3.netlify.app',
      screenshot: '/doctor_appointment.png',
      problem: 'Clinics and doctors struggled with manual, error-prone sheets, leading to scheduling overlapping times and appointment collisions.',
      solution: 'Built an interactive calendar interface using custom date helpers. Engineered slot validation algorithms to eliminate overlapping hours and stored inputs in localStorage.',
      insightTech: ['React State Framework', 'Calendar.js & Date Helpers', 'Offline LocalStorage Cache', 'Collisions Checking Logic'],
      mockupType: 'kanban'
    }
  ];

  const filters = [
    { value: 'all', label: 'All Projects' },
    { value: 'frontend_api', label: 'Frontend & API Integration' },
    { value: 'design', label: 'UI/UX Design' }
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : filter === 'frontend_api'
      ? projects.filter(p => p.type === 'frontend' || p.type === 'api')
      : projects.filter(p => p.type === filter);

  // Render inline CSS/SVG mockups based on type
  const renderMockup = (type) => {
    switch (type) {
      case 'dashboard':
        return (
          <div className="mockup-container">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-address">localhost:3000/dashboard</div>
              <div></div>
            </div>
            <div className="mockup-content mockup-dashboard">
              <div className="mockup-sidebar">
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}></div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', width: '80%' }}></div>
                <div style={{ height: '8px', background: 'var(--electric-indigo)', borderRadius: '2px', width: '90%' }}></div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', width: '70%' }}></div>
              </div>
              <div className="mockup-dash-main">
                <div className="mockup-dash-row">
                  <div className="mockup-dash-card">
                    <span style={{ fontSize: '7px', opacity: 0.5 }}>REVENUE</span>
                    <div style={{ color: 'var(--cyber-lime)', fontWeight: 'bold', fontSize: '10px' }}>$14,240</div>
                  </div>
                  <div className="mockup-dash-card">
                    <span style={{ fontSize: '7px', opacity: 0.5 }}>USERS</span>
                    <div style={{ fontWeight: 'bold', fontSize: '10px' }}>1,840</div>
                  </div>
                  <div className="mockup-dash-card">
                    <span style={{ fontSize: '7px', opacity: 0.5 }}>SALES</span>
                    <div style={{ fontWeight: 'bold', fontSize: '10px' }}>412</div>
                  </div>
                </div>
                <div className="mockup-chart-container">
                  <div className="mockup-chart-bars">
                    <div className="mockup-chart-bar" style={{ height: '30%' }}></div>
                    <div className="mockup-chart-bar" style={{ height: '55%' }}></div>
                    <div className="mockup-chart-bar" style={{ height: '40%' }}></div>
                    <div className="mockup-chart-bar" style={{ height: '85%' }}></div>
                    <div className="mockup-chart-bar" style={{ height: '70%' }}></div>
                    <div className="mockup-chart-bar" style={{ height: '95%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'kanban':
        return (
          <div className="mockup-container">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-address">localhost:3000/kanban</div>
              <div></div>
            </div>
            <div className="mockup-content mockup-kanban">
              <div className="mockup-kanban-col">
                <span className="mockup-kanban-title">To Do</span>
                <div className="mockup-kanban-card">Setup routing</div>
                <div className="mockup-kanban-card" style={{ opacity: 0.6 }}>Write API tests</div>
              </div>
              <div className="mockup-kanban-col">
                <span className="mockup-kanban-title" style={{ color: 'var(--cyber-lime)' }}>Progress</span>
                <div className="mockup-kanban-card" style={{ borderColor: 'var(--electric-indigo)' }}>Redesign layouts</div>
              </div>
              <div className="mockup-kanban-col">
                <span className="mockup-kanban-title">Done</span>
                <div className="mockup-kanban-card" style={{ textDecoration: 'line-through', opacity: 0.5 }}>Init vite project</div>
              </div>
            </div>
          </div>
        );
      case 'weather':
        return (
          <div className="mockup-container">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-address">localhost:3000/weather</div>
              <div></div>
            </div>
            <div className="mockup-content mockup-weather">
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '32px' }}>☀️</span>
                <div className="mockup-weather-temp">24°C</div>
              </div>
              <div style={{ fontSize: '9px', opacity: 0.6 }}>Sunny • Bangalore, India</div>
              <div className="mockup-weather-grid">
                <div className="mockup-weather-day">
                  <span style={{ fontSize: '8px', display: 'block', opacity: 0.5 }}>MON</span>
                  <span>☀️</span>
                </div>
                <div className="mockup-weather-day">
                  <span style={{ fontSize: '8px', display: 'block', opacity: 0.5 }}>TUE</span>
                  <span>⛅</span>
                </div>
                <div className="mockup-weather-day">
                  <span style={{ fontSize: '8px', display: 'block', opacity: 0.5 }}>WED</span>
                  <span>🌧️</span>
                </div>
                <div className="mockup-weather-day">
                  <span style={{ fontSize: '8px', display: 'block', opacity: 0.5 }}>THU</span>
                  <span>☀️</span>
                </div>
                <div className="mockup-weather-day">
                  <span style={{ fontSize: '8px', display: 'block', opacity: 0.5 }}>FRI</span>
                  <span>⛅</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'portfolio':
        return (
          <div className="mockup-container">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-address">localhost:3000/generator</div>
              <div></div>
            </div>
            <div className="mockup-content mockup-portfolio">
              <div className="mockup-port-form">
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '1px', width: '40%' }}></div>
                <div className="mockup-port-input"></div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '1px', width: '60%' }}></div>
                <div className="mockup-port-input" style={{ height: '32px' }}></div>
              </div>
              <div className="mockup-port-preview">
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--electric-indigo)', marginBottom: '8px' }}></div>
                <div style={{ height: '5px', background: 'rgba(255,255,255,0.2)', width: '60%', marginBottom: '4px', borderRadius: '1px' }}></div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', width: '45%', borderRadius: '1px' }}></div>
              </div>
            </div>
          </div>
        );
      case 'erswt':
        return (
          <div className="mockup-container">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-address">erswt.in/results</div>
              <div></div>
            </div>
            <div className="mockup-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--cyber-lime)', fontFamily: 'var(--font-display)' }}>TSSE SCHOLARSHIP PORTAL</span>
              </div>
              <div style={{ width: '100%', maxWidth: '200px', display: 'flex', gap: '4px' }}>
                <div style={{ flex: 1, height: '18px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '2px', padding: '0 4px', fontSize: '8px', display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,0.3)' }}>Roll Number...</div>
                <div style={{ width: '40px', height: '18px', background: 'var(--electric-indigo)', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', color: '#fff', fontWeight: 'bold' }}>FIND</div>
              </div>
              <div style={{ width: '100%', maxWidth: '200px', background: 'var(--surface-charcoal)', border: '1px solid var(--glass-border)', borderRadius: '2px', padding: '6px', fontSize: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span>NAME:</span>
                  <span style={{ color: 'var(--on-surface)' }}>SOUMYA DAS</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>SCHOLARSHIP:</span>
                  <span style={{ color: 'var(--cyber-lime)' }}>ELIGIBLE</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'design_mockup':
        return (
          <div className="mockup-container">
            <div className="mockup-header">
              <div className="mockup-dots">
                <div className="mockup-dot red"></div>
                <div className="mockup-dot yellow"></div>
                <div className="mockup-dot green"></div>
              </div>
              <div className="mockup-address">figma.com/design/arijit</div>
              <div></div>
            </div>
            <div className="mockup-content" style={{ display: 'grid', gridTemplateColumns: '50px 1fr 50px', height: '100%', padding: '0.5rem 0' }}>
              <div style={{ borderRight: '1px solid var(--glass-border)', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '6px', opacity: 0.5, fontSize: '6px' }}>
                <span style={{ color: 'var(--electric-indigo)', fontWeight: 'bold' }}>Layers</span>
                <div># Frame 1</div>
                <div>  ■ Vector</div>
                <div>  T Caption</div>
                <div>  ● Group</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '1px', background: 'rgba(99, 102, 241, 0.15)' }}></div>
                <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: '1px', background: 'rgba(99, 102, 241, 0.15)' }}></div>
                <div style={{ width: '64px', height: '36px', border: '1px solid var(--cyber-lime)', background: 'rgba(217, 255, 0, 0.05)', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <span style={{ fontSize: '6px', color: 'var(--cyber-lime)' }}>Prototype</span>
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--cyber-lime)', position: 'absolute', right: '-2.5px', top: '50%', marginTop: '-2px' }}></div>
                </div>
              </div>
              <div style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '4px', display: 'flex', flexDirection: 'column', gap: '4px', opacity: 0.5, fontSize: '6px' }}>
                <span style={{ color: 'var(--cyber-lime)', fontWeight: 'bold' }}>Inspector</span>
                <div>X: 420</div>
                <div>Y: 280</div>
                <div>W: 1280</div>
                <div>H: 800</div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      className="projects"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="projects-header-row">
        <div>
          <h1 className="section-title">Selected Case Studies</h1>
          <p className="section-desc">A gallery of technical challenges met with architectural precision. Each project represents a unique intersection of code and aesthetics.</p>
        </div>
        <div className="projects-counter">
          01 — 08
        </div>
      </div>

      <div className="projects-filter-bar">
        {filters.map(f => (
          <button
            key={f.value}
            className={`projects-filter-btn ${filter === f.value ? 'active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="projects-list-container">
        {filteredProjects.map((project, index) => {
          const isEven = index % 2 === 0;
          const isExpanded = !!expandedProjects[project.id];

          return (
            <motion.div 
              key={project.id} 
              className="project-case-item"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="project-case-grid">

                {/* Visual Image/Mockup container on left/right based on alternate index */}
                {isEven ? (
                  <>
                    <div className="project-case-visual">
                      {project.screenshot ? (
                        <div style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <img 
                            src={project.screenshot} 
                            alt={project.title} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                            className="project-screenshot-img"
                          />
                        </div>
                      ) : (
                        renderMockup(project.mockupType)
                      )}
                      <div className="project-case-visual-overlay">
                        <button className="resume-btn" onClick={() => toggleDetails(project.id)}>
                          <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
                            {isExpanded ? 'expand_less' : 'expand_more'}
                          </span>
                          Detail Insight
                        </button>
                      </div>
                    </div>
                    <div className="project-case-info">
                      <div className="project-case-meta">
                        <span className="project-case-number">#0{project.id}</span>
                        <span className="project-case-tech-summary">{project.tech.slice(0, 2).join(' & ')}</span>
                      </div>
                      <h3 className="project-case-title">{project.title}</h3>
                      <p className="project-case-desc">{project.description}</p>
                      <div className="project-case-links">
                        {project.figmaLinks ? (
                          project.figmaLinks.map((link, idx) => (
                            <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="project-case-link">
                              {link.name} <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                            </a>
                          ))
                        ) : (
                          <>
                            {project.github !== '#' && (
                              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-case-link">
                                GitHub <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                              </a>
                            )}
                            {project.demo !== '#' && (
                              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-case-link">
                                Live Demo <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="project-case-info" style={{ order: window.innerWidth > 768 ? 1 : 2 }}>
                      <div className="project-case-meta">
                        <span className="project-case-number">#0{project.id}</span>
                        <span className="project-case-tech-summary">{project.tech.slice(0, 2).join(' & ')}</span>
                      </div>
                      <h3 className="project-case-title">{project.title}</h3>
                      <p className="project-case-desc">{project.description}</p>
                      <div className="project-case-links">
                        {project.figmaLinks ? (
                          project.figmaLinks.map((link, idx) => (
                            <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="project-case-link">
                              {link.name} <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                            </a>
                          ))
                        ) : (
                          <>
                            {project.github !== '#' && (
                              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-case-link">
                                GitHub <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                              </a>
                            )}
                            {project.demo !== '#' && (
                              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-case-link">
                                Live Demo <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                    <div className="project-case-visual" style={{ order: window.innerWidth > 768 ? 2 : 1 }}>
                      {project.screenshot ? (
                        <div style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <img 
                            src={project.screenshot} 
                            alt={project.title} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                            className="project-screenshot-img"
                          />
                        </div>
                      ) : (
                        renderMockup(project.mockupType)
                      )}
                      <div className="project-case-visual-overlay">
                        <button className="resume-btn" onClick={() => toggleDetails(project.id)}>
                          <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '4px' }}>
                            {isExpanded ? 'expand_less' : 'expand_more'}
                          </span>
                          Detail Insight
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* Detail expansion insight drawer */}
                {isExpanded && (
                  <div className="project-insight-panel glass-card">
                    <div className="project-insight-grid">
                      <div className="project-insight-col">
                        <h4>Technical Stack</h4>
                        <ul>
                          {project.insightTech.map((item, idx) => (
                            <li key={idx}>— {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="project-insight-col">
                        <h4>The Problem / Why</h4>
                        <p>{project.problem}</p>
                      </div>
                      <div className="project-insight-col">
                        <h4>Solution &amp; Metrics</h4>
                        <p>{project.solution}</p>
                      </div>
                    </div>

                    {project.title === 'Auspera ERP' && (
                      <div className="project-insight-experience" style={{ marginTop: '2rem', paddingTop: '2.5rem', borderTop: '1px solid var(--glass-border)' }}>
                        <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--cyber-lime)', marginBottom: '1.25rem' }}>
                          React Developer ERP Learnings &amp; Focus
                        </h4>
                        <p style={{ fontSize: '14.5px', lineHeight: '1.6', color: 'var(--on-surface-variant)', marginBottom: '1.25rem' }}>
                          Working on this ERP project has been a great learning experience for me as a React Developer. In this project, I was responsible for building and maintaining user-friendly modules, implementing new features, optimizing performance, and collaborating with the backend team to deliver seamless business workflows.
                        </p>
                        <p style={{ fontSize: '14.5px', lineHeight: '1.6', color: 'var(--on-surface-variant)', marginBottom: '1.25rem' }}>
                          Through this journey, I have gained practical experience in:
                        </p>
                        <ul style={{ listStyle: 'none', paddingLeft: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem 2rem', fontSize: '13.5px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-code)', marginBottom: '1.5rem' }}>
                          <li><span style={{ color: 'var(--electric-indigo)' }}>•</span> Building scalable React applications</li>
                          <li><span style={{ color: 'var(--electric-indigo)' }}>•</span> API integration and state management</li>
                          <li><span style={{ color: 'var(--electric-indigo)' }}>•</span> Role-based access control &amp; automation</li>
                          <li><span style={{ color: 'var(--electric-indigo)' }}>•</span> Debugging, code optimization &amp; deployments</li>
                          <li><span style={{ color: 'var(--electric-indigo)' }}>•</span> Understanding real-world enterprise requirements</li>
                        </ul>
                        <p style={{ fontSize: '14.5px', lineHeight: '1.6', color: 'var(--on-surface-variant)' }}>
                          Working on an ERP system has helped me understand how technology solves complex business challenges and has significantly improved my development and problem-solving skills.
                        </p>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="no-projects">
          <p>No projects found in this category.</p>
        </div>
      )}
    </motion.div>
  );
};

export default Projects;