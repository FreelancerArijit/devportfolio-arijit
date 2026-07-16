import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl;
    try {
      gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    } catch (e) {
      console.error("WebGL context not supported", e);
      return;
    }

    if (!gl) return;

    // WebGL size sync
    const syncSize = () => {
      const w = canvas.clientWidth || 800;
      const h = canvas.clientHeight || 600;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    
    // Resize Observer for responsive canvas
    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas);
    }
    syncSize();

    // Vertex Shader code
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader code
    const fsSource = `
      precision highp float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      varying vec2 v_texCoord;

      void main() {
        vec2 uv = v_texCoord;
        vec2 mouse = u_mouse / u_resolution;
        
        // Distort UV based on time and mouse distance
        float dist = distance(uv, mouse);
        float strength = 0.04 / (dist + 0.45);
        
        vec2 distortedUv = uv + strength * sin(u_time * 0.4);
        
        // Soft noise pattern
        float noise = sin(distortedUv.x * 8.0 + u_time) * cos(distortedUv.y * 8.0 + u_time);
        
        vec3 color1 = vec3(0.02, 0.08, 0.14); // Deep Navy
        vec3 color2 = vec3(0.388, 0.400, 0.945); // Electric Indigo (#6366F1)
        
        vec3 finalColor = mix(color1, color2, noise * 0.18 + 0.09);
        finalColor += strength * 0.08;
        
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    const createShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Error compiling shader:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const program = gl.createProgram();
    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Shader linking failed');
      return;
    }

    gl.useProgram(program);

    // Create fullscreen quad buffer
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
         1.0,  1.0,
      ]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;
    const render = (time) => {
      if (!resizeObserver) syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, time * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return (
    <motion.div 
      className="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="hero-wrapper">
        <canvas ref={canvasRef} className="hero-canvas"></canvas>
        <div className="hero-container">
          <p className="hero-badge">Developer Arijit Portfolio</p>
          <h1 className="hero-title">
            Architecting Premium <br />
            <span className="hero-title-gradient">Digital Experiences.</span>
          </h1>
          <p className="hero-desc">
            Bridging the gap between complex logic and refined visual systems. Specializing in high-performance web applications with <span className="hero-highlight">React.js Expert</span> precision.
          </p>
          <div className="hero-ctas">
            <Link to="/projects" className="btn-primary">
              View My Work <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <a href="#contact" className="btn-secondary">
              Start a Conversation
            </a>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <span className="material-symbols-outlined">keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Value Propositions / Features */}
      <motion.section 
        className="features-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-header">
          <h2 className="section-title">The Methodology</h2>
          <div className="section-line"></div>
          <p className="section-desc">
            An engineered approach combining rigorous computer science logic with high-fidelity visual aesthetics.
          </p>
        </div>

        <div className="methodology-grid">
          {/* Card 1: Frontend */}
          <div className="glass-card methodology-card frontend">
            <div className="methodology-icon-box">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
            </div>
            <h3>Frontend Engineering</h3>
            <p>
              Specializing in React.js, Next.js, and TypeScript. Building scalable, accessible, and performant architectures that handle complexity with ease.
            </p>
            <div className="tech-tags-container">
              <span className="tech-tag-mini">React</span>
              <span className="tech-tag-mini">Next.js</span>
              <span className="tech-tag-mini">TypeScript</span>
            </div>
          </div>

          {/* Card 2: UI/UX */}
          <div className="glass-card methodology-card design">
            <div className="methodology-icon-box">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>architecture</span>
            </div>
            <h3>Modern UI/UX</h3>
            <p>
              Crafting bespoke visual identities and intuitive user flows. My design philosophy is rooted in technical minimalism and intentional negative space.
            </p>
            <div className="tech-tags-container">
              <span className="tech-tag-mini">Figma</span>
              <span className="tech-tag-mini">Motion</span>
              <span className="tech-tag-mini">Prototyping</span>
            </div>
          </div>

          {/* Card 3: Strategic Narrative */}
          <div className="glass-card methodology-card strategy">
            <div className="methodology-icon-box">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>history_edu</span>
            </div>
            <h3>Strategic Narrative</h3>
            <p>
              Bridging the communication gap. Translating technical concepts into strategic business value through precise technical writing and storytelling.
            </p>
            <div className="tech-tags-container">
              <span className="tech-tag-mini">Technical Docs</span>
              <span className="tech-tag-mini">SEO</span>
              <span className="tech-tag-mini">Strategy</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* What I Do Best Section */}
      <section className="skills-block">
        <div className="section-header">
          <h2 className="section-title">What I Do Best</h2>
          <div className="section-line"></div>
          <p className="section-desc">
            Core strengths refined through hands-on project creation, focused form workflows, and troubleshooting.
          </p>
        </div>

        <div className="skills-grid">
          <div className="glass-card skill-box-card">
            <div className="skill-box-icon">⚛️</div>
            <h4>React Development</h4>
            <p>Building reusable components, managing state, and optimizing browser performance.</p>
          </div>
          <div className="glass-card skill-box-card">
            <div className="skill-box-icon">📝</div>
            <h4>Form Management</h4>
            <p>Expert with Formik, Yup validation schemas, and complex dynamic calculation fields.</p>
          </div>
          <div className="glass-card skill-box-card">
            <div className="skill-box-icon">🔌</div>
            <h4>API Integration</h4>
            <p>Integrating RESTful endpoints, implementing robust error handling, and state synchronization.</p>
          </div>
          <div className="glass-card skill-box-card">
            <div className="skill-box-icon">🐛</div>
            <h4>Debugging Skills</h4>
            <p>Production issue resolution, state tracking, and typing safety with TypeScript compile-checks.</p>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-section-gap" style={{ borderTop: '1px solid var(--glass-border)', marginTop: '2rem' }}>
        <div className="section-header">
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-line"></div>
          <p className="section-desc">
            A curated selection of applications built with high-fidelity design layouts and API integrations.
          </p>
        </div>

        <div className="methodology-grid" style={{ marginTop: '3rem' }}>
          {featuredProjects.map((project, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
              <div>
                <div style={{ aspectRatio: '16/10', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)', overflow: 'hidden', background: 'var(--surface-lowest)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }} className="project-case-visual">
                  {project.screenshot ? (
                    <img 
                      src={project.screenshot} 
                      alt={project.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                      className="project-screenshot-img"
                    />
                  ) : (
                    /* Custom inline mock drawing for dashboard */
                    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '1rem', gap: '8px' }}>
                      <div style={{ display: 'flex', gap: '6px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '6px' }}>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#ff5f56' }}></div>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#27c93f' }}></div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', flex: 1, gap: '8px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '2px' }}></div>
                        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '2px', display: 'flex', flexDirection: 'column', gap: '6px', padding: '6px' }}>
                          <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', width: '60%' }}></div>
                          <div style={{ height: '18px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <h3 style={{ fontSize: '20px', fontFamily: 'var(--font-display)', color: 'var(--on-surface)', marginBottom: '0.75rem', fontWeight: 700 }}>{project.title}</h3>
                <p style={{ fontSize: '14.5px', lineHeight: '1.5', color: 'var(--on-surface-variant)', marginBottom: '1.5rem', fontFamily: 'var(--font-body)' }}>{project.description}</p>
              </div>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '0.5rem' }}>
                  {project.tech.map((tag, i) => (
                    <span key={i} style={{ fontSize: '10px', padding: '2px 8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '100px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-code)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3.5rem' }}>
          <Link to="/projects" className="btn-primary" style={{ padding: '0.75rem 2.5rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            View More Projects <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

// Define featured projects array outside component
const featuredProjects = [
  {
    title: 'Auspera ERP',
    description: 'Enterprise Resource Planning (ERP) platform built with React, focusing on custom administrative modules, performance optimization, and seamless business workflows.',
    tech: ['React', 'Redux', 'Zustand', 'TypeScript'],
    screenshot: null,
    mockupType: 'dashboard'
  },
  {
    title: 'ERSWT Talent Search Portal',
    description: 'Dynamic React-based talent search scholarship portal and exam result index lookup client built for Education Research and Student Welfare Trust.',
    tech: ['React', 'Zustand', 'SCSS', 'Axios'],
    screenshot: '/erswt.png',
    mockupType: 'erswt'
  },
  {
    title: 'Travel Agency Website',
    description: 'Interactive travel discovery portal allowing tourists to book vacation packages and tours based on price, duration, and preferences.',
    tech: ['React', 'Axios', 'CSS Modules'],
    screenshot: '/travel_agency.png',
    mockupType: 'portfolio'
  }
];

export default Home;