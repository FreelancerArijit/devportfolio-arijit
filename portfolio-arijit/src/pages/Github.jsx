import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Github = () => {
  const [username, setUsername] = useState('FreelancerArijit');
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchPerformed, setSearchPerformed] = useState(false);

  useEffect(() => {
    fetchGithubData('FreelancerArijit');
  }, []);

  const fetchGithubData = async (usernameInput) => {
    const trimmedUser = usernameInput.trim();
    if (!trimmedUser) return;

    setLoading(true);
    setError('');
    setSearchPerformed(true);
    setUserData(null);
    setRepos([]);

    try {
      // Fetch user profile info
      const userResponse = await fetch(`https://api.github.com/users/${trimmedUser}`);
      if (!userResponse.ok) {
        throw new Error('GitHub profile not found. Please try another username.');
      }
      const user = await userResponse.json();
      setUserData(user);

      // Fetch top 6 recently updated repositories
      const reposResponse = await fetch(`https://api.github.com/users/${trimmedUser}/repos?sort=updated&per_page=6`);
      const reposData = await reposResponse.json();
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    fetchGithubData(username);
  };

  const featuredDevelopers = [
    { username: 'facebook', name: 'Facebook' },
    { username: 'vercel', name: 'Vercel' },
    { username: 'tailwindlabs', name: 'Tailwind Labs' },
  ];

  const loadFeatured = (featuredUsername) => {
    setUsername(featuredUsername);
    fetchGithubData(featuredUsername);
  };

  return (
    <motion.div 
      className="github"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h1 className="section-title" style={{ fontSize: '48px' }}>GitHub Portfolio</h1>
        <div className="section-line" style={{ margin: '1.5rem auto' }}></div>
        <p className="section-desc" style={{ margin: '0 auto' }}>Search for any GitHub user and explore their repositories in real-time.</p>
      </div>

      {/* GitHub search form box */}
      <div className="github-search-container">
        <form onSubmit={handleFormSubmit} className="github-search-form">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username (e.g., facebook, vercel)"
            className="github-search-input"
            required
          />
          <button type="submit" className="github-search-btn" disabled={loading}>
            {loading ? 'Searching...' : 'Search GitHub'}
          </button>
        </form>

        <div className="github-quick-links">
          <span>Try: </span>
          {featuredDevelopers.map(dev => (
            <button
              key={dev.username}
              onClick={() => loadFeatured(dev.username)}
              className="github-quick-btn"
            >
              {dev.name}
            </button>
          ))}
        </div>
      </div>

      {/* States: Loading, Error, Success Profile Output */}
      {loading && (
        <div className="github-loading-box">
          <div className="github-spinner"></div>
          <p style={{ fontFamily: 'var(--font-code)', fontSize: '13px' }}>Connecting to API...</p>
        </div>
      )}

      {error && (
        <div className="github-error-box">
          <span style={{ fontSize: '20px' }}>⚠️</span>
          <p style={{ margin: 0, fontSize: '14px', fontWeight: 500 }}>{error}</p>
        </div>
      )}

      {userData && !loading && (
        <>
          {/* GitHub Section */}
          <motion.div 
            className="github-profile-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Left panel: profile metadata */}
            <div className="github-profile-card glass-card">
              <img src={userData.avatar_url} alt={userData.login} className="github-avatar" />
              <h2 className="github-profile-name">{userData.name || userData.login}</h2>
              <p className="github-profile-bio">{userData.bio || 'No profile bio provided.'}</p>
              
              <div className="github-stats-row">
                <div className="github-stat-node">
                  <span className="github-stat-val">{userData.public_repos}</span>
                  <span className="github-stat-lbl">Repos</span>
                </div>
                <div className="github-stat-node">
                  <span className="github-stat-val">{userData.followers}</span>
                  <span className="github-stat-lbl">Followers</span>
                </div>
                <div className="github-stat-node">
                  <span className="github-stat-val">{userData.following}</span>
                  <span className="github-stat-lbl">Following</span>
                </div>
              </div>

              <a href={userData.html_url} target="_blank" rel="noopener noreferrer" className="github-profile-link">
                View GitHub <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
              </a>
            </div>

            {/* Right panel: repositories list */}
            <div className="github-repos-section">
              <h3>Recent Repositories</h3>
              <div className="github-repos-grid">
                {repos.map(repo => (
                  <div key={repo.id} className="github-repo-card glass-card">
                    <div>
                      <h4>{repo.name}</h4>
                      <p>{repo.description || 'No description available for this repository.'}</p>
                    </div>
                    <div>
                      <div className="github-repo-meta">
                        {repo.language && <span style={{ color: 'var(--electric-indigo)' }}>{repo.language}</span>}
                        <span>⭐ {repo.stargazers_count}</span>
                        <span>🍴 {repo.forks_count}</span>
                      </div>
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="github-repo-link">
                        View Repository →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Symmetrical LinkedIn Section */}
          <motion.div 
            className="github-profile-section" 
            style={{ borderTop: '1px solid var(--glass-border)', marginTop: '4rem', paddingTop: '4rem' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Left panel: LinkedIn Profile Card */}
            <div className="github-profile-card glass-card">
              <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 1.5rem', borderRadius: '50%', background: 'linear-gradient(135deg, var(--electric-indigo), var(--cyber-lime))', padding: '3px', overflow: 'hidden' }}>
                <img src="/myPic.png" alt="Arijit Chattopadhyay" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              </div>
              <h2 className="github-profile-name" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', flexWrap: 'wrap' }}>
                Arijit Chattopadhyay
                <span className="material-symbols-outlined" style={{ fontSize: '16px', color: 'var(--cyber-lime)' }}>verified</span>
                <span style={{ fontSize: '11px', color: 'var(--on-surface-variant)', fontWeight: 'normal' }}>(He/Him)</span>
              </h2>
              <p className="github-profile-bio" style={{ fontSize: '12px', lineHeight: '1.4', margin: '0.75rem 0', textAlign: 'center' }}>
                React Developer @Dishashree Softtech | React | Next | JavaScript | Typescript | API Integration | Enterprises Software | Web Application
              </p>
              <p style={{ fontSize: '11px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-code)', margin: '0.5rem 0 1.25rem', textAlign: 'center' }}>
                📍 Kolkata, West Bengal, India
              </p>
              
              <div className="github-stats-row">
                <div className="github-stat-node">
                  <span className="github-stat-val">38</span>
                  <span className="github-stat-lbl">Followers</span>
                </div>
                <div className="github-stat-node">
                  <span className="github-stat-val">32</span>
                  <span className="github-stat-lbl">Connections</span>
                </div>
                <div className="github-stat-node" style={{ maxWidth: '80px' }}>
                  <span className="github-stat-val" style={{ fontSize: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>Dishashree</span>
                  <span className="github-stat-lbl">Softtech</span>
                </div>
              </div>

              <a href="https://www.linkedin.com/in/arijit-chattopadhyay-52088b27b/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="github-profile-link" style={{ background: 'var(--electric-indigo)', borderColor: 'var(--electric-indigo)', marginTop: '1.25rem' }}>
                View LinkedIn <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
              </a>
            </div>

            {/* Right panel: LinkedIn Highlights Grid */}
            <div className="github-repos-section">
              <h3>Professional Focus &amp; Impact</h3>
              <div className="github-repos-grid">
                <div className="github-repo-card glass-card">
                  <div>
                    <h4 style={{ color: 'var(--cyber-lime)' }}>Auspera ERP Development</h4>
                    <p style={{ marginTop: '0.5rem' }}>Designed modular interfaces, optimized render speeds, and automated role-based access controllers (RBAC) to handle complex processes smoothly.</p>
                  </div>
                  <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', fontSize: '11px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-code)' }}>
                    Focus: Enterprise Modules &amp; Performance
                  </div>
                </div>

                <div className="github-repo-card glass-card">
                  <div>
                    <h4 style={{ color: 'var(--cyber-lime)' }}>ERSWT Results Integration</h4>
                    <p style={{ marginTop: '0.5rem' }}>Created secure client examination results lookups using React and Zustand store architectures, and built custom SCSS styles.</p>
                  </div>
                  <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', fontSize: '11px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-code)' }}>
                    Focus: Zustand Stores &amp; Axios Syncs
                  </div>
                </div>

                <div className="github-repo-card glass-card">
                  <div>
                    <h4 style={{ color: 'var(--cyber-lime)' }}>Figma Blueprint Wireframing</h4>
                    <p style={{ marginTop: '0.5rem' }}>Crafted high-fidelity custom design systems in Figma, wireframing dashboards, landing pages, and interactive layouts.</p>
                  </div>
                  <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem', fontSize: '11px', color: 'var(--on-surface-variant)', fontFamily: 'var(--font-code)' }}>
                    Focus: Component Variants &amp; Layout Spacings
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {searchPerformed && !userData && !loading && !error && (
        <div className="github-empty-box">
          <span>🐙</span>
          <h3>No Data Fetched</h3>
          <p>Please type a user above and trigger search.</p>
        </div>
      )}
    </motion.div>
  );
};

export default Github;