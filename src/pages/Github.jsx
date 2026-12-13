import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  AlertCircle,
  BadgeCheck,
  ExternalLink,
  FolderGit2,
  GitFork,
  MapPin,
  Search,
  Star,
} from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import { profileData } from '../data/portfolioData';

const featuredDevelopers = [
  { username: 'FreelancerArijit', label: 'Arijit' },
  { username: 'facebook', label: 'Facebook' },
  { username: 'vercel', label: 'Vercel' },
  { username: 'tailwindlabs', label: 'Tailwind Labs' },
];

const Github = () => {
  const [username, setUsername] = useState(profileData.githubUsername);
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchPerformed, setSearchPerformed] = useState(false);
  const pageRef = useRef(null);

  const fetchGithubData = async (usernameInput) => {
    const trimmedUser = usernameInput.trim();
    if (!trimmedUser) return;

    setLoading(true);
    setError('');
    setSearchPerformed(true);
    setUserData(null);
    setRepos([]);

    try {
      const userResponse = await fetch(`https://api.github.com/users/${trimmedUser}`);
      if (!userResponse.ok) {
        throw new Error('GitHub profile not found. Please try another username.');
      }
      const user = await userResponse.json();
      setUserData(user);

      const reposResponse = await fetch(
        `https://api.github.com/users/${trimmedUser}/repos?sort=updated&per_page=6`
      );
      const reposData = await reposResponse.json();
      setRepos(Array.isArray(reposData) ? reposData : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubData(profileData.githubUsername);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-github-header', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    fetchGithubData(username);
  };

  const loadFeatured = (featuredUsername) => {
    setUsername(featuredUsername);
    fetchGithubData(featuredUsername);
  };

  return (
    <Motion.div
      ref={pageRef}
      className="github"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35 }}
    >
      <div className="section-header centered gsap-github-header">
        <div className="section-eyebrow">Open Source &amp; Network</div>
        <h1 className="section-title">
          GitHub &amp; <em>Developer</em> Profile
        </h1>
        <p className="section-desc">
          Inspect live GitHub repositories or search any developer handle in real time.
        </p>
      </div>

      {/* GitHub Search */}
      <div className="github-search-container">
        <form onSubmit={handleFormSubmit} className="github-search-form">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username (e.g., FreelancerArijit, vercel)"
            className="github-search-input"
            required
          />
          <button type="submit" className="github-search-btn" disabled={loading}>
            <Search size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        <div className="github-quick-links">
          <span>Quick switch:</span>
          {featuredDevelopers.map((dev) => (
            <button
              key={dev.username}
              type="button"
              onClick={() => loadFeatured(dev.username)}
              className="github-quick-btn"
            >
              {dev.label}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="github-loading-box">
          <div className="github-spinner" />
          <p style={{ fontFamily: 'var(--font-code)', fontSize: '0.82rem' }}>
            Fetching GitHub telemetry...
          </p>
        </div>
      )}

      {error && (
        <div className="github-error-box">
          <AlertCircle size={20} />
          <p style={{ margin: 0, fontSize: '0.9rem' }}>{error}</p>
        </div>
      )}

      {userData && !loading && (
        <>
          <Motion.div
            className="github-profile-section"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="github-profile-card editorial-card">
              <img src={userData.avatar_url} alt={userData.login} className="github-avatar" />
              <h2 className="github-profile-name">{userData.name || userData.login}</h2>
              <p className="github-profile-bio">
                {userData.bio || 'Frontend & React.js Developer building web applications.'}
              </p>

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

              <a
                href={userData.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="github-profile-link"
              >
                View GitHub <ExternalLink size={14} />
              </a>
            </div>

            <div className="github-repos-section">
              <h3>Recently Updated Repositories</h3>
              <div className="github-repos-grid">
                {repos.map((repo) => (
                  <div key={repo.id} className="github-repo-card editorial-card">
                    <div>
                      <h4>{repo.name}</h4>
                      <p>{repo.description || 'No description available for this repository.'}</p>
                    </div>
                    <div>
                      <div className="github-repo-meta">
                        {repo.language && (
                          <span style={{ color: 'var(--accent-cobalt)', fontWeight: 600 }}>
                            {repo.language}
                          </span>
                        )}
                        <span>
                          <Star size={13} /> {repo.stargazers_count}
                        </span>
                        <span>
                          <GitFork size={13} /> {repo.forks_count}
                        </span>
                      </div>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="github-repo-link"
                      >
                        View Repository <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Motion.div>

          {/* Verified Developer Dossier */}
          <Motion.div
            className="github-profile-section"
            style={{
              borderTop: '1px solid var(--rule-hairline)',
              paddingTop: '3.5rem',
              marginBottom: 0,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <div className="github-profile-card editorial-card">
              <img
                src="/myPic.png"
                alt={profileData.name}
                className="github-avatar"
                style={{ borderColor: 'var(--ink-primary)' }}
              />

              <h2
                className="github-profile-name"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                {profileData.name}
                <BadgeCheck size={17} style={{ color: 'var(--accent-terracotta)' }} />
              </h2>
              <p className="github-profile-bio" style={{ marginBottom: '0.75rem' }}>
                React Developer @ Dishashree Softtech Pvt Ltd | React.js, TypeScript, Next.js &amp;
                REST API Integration
              </p>
              <p
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '0.78rem',
                  color: 'var(--ink-secondary)',
                  fontFamily: 'var(--font-code)',
                  marginBottom: '1.35rem',
                }}
              >
                <MapPin size={13} style={{ color: 'var(--accent-terracotta)' }} />{' '}
                {profileData.location}
              </p>

              <div className="github-stats-row">
                <div className="github-stat-node">
                  <span className="github-stat-val">1+</span>
                  <span className="github-stat-lbl">Years Exp</span>
                </div>
                <div className="github-stat-node">
                  <span className="github-stat-val">200+</span>
                  <span className="github-stat-lbl">APIs</span>
                </div>
                <div className="github-stat-node">
                  <span className="github-stat-val">BCA</span>
                  <span className="github-stat-lbl">2025</span>
                </div>
              </div>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-btn"
                style={{ width: '100%' }}
              >
                View LinkedIn <ExternalLink size={14} />
              </a>
            </div>

            <div className="github-repos-section">
              <h3>Verified Engineering Highlights</h3>
              <div className="github-repos-grid">
                <div className="github-repo-card editorial-card">
                  <div>
                    <h4 style={{ color: 'var(--accent-terracotta)' }}>Dishashree Softtech ERP</h4>
                    <p>
                      Built Customer, Product SKU, Design Management CRUD modules, cross-department
                      Task Assignment, and Sales/Purchase workflows with 50+ RESTful APIs.
                    </p>
                  </div>
                  <div className="github-repo-meta" style={{ marginBottom: 0 }}>
                    <span>React.js • REST APIs • Dec 2025 – Present</span>
                  </div>
                </div>

                <div className="github-repo-card editorial-card">
                  <div>
                    <h4 style={{ color: 'var(--accent-terracotta)' }}>ERSWT Trust Application</h4>
                    <p>
                      Shipped full React + Zustand frontend with 20+ RESTful APIs, JWT auth, CMS
                      gallery, notice downloads, scholarship form, and result search at erswt.in.
                    </p>
                  </div>
                  <div className="github-repo-meta" style={{ marginBottom: 0 }}>
                    <span>Zustand • Axios • JWT Auth</span>
                  </div>
                </div>

                <div className="github-repo-card editorial-card">
                  <div>
                    <h4 style={{ color: 'var(--accent-terracotta)' }}>Euphoria GenX Internship</h4>
                    <p>
                      Converted Figma and PSD designs into responsive, cross-browser HTML5/CSS3
                      pages for a live matrimonial platform integrated with PHP backend.
                    </p>
                  </div>
                  <div className="github-repo-meta" style={{ marginBottom: 0 }}>
                    <span>Figma-to-HTML • Apr 2025 – Jul 2025</span>
                  </div>
                </div>
              </div>
            </div>
          </Motion.div>
        </>
      )}

      {searchPerformed && !userData && !loading && !error && (
        <div className="github-empty-box">
          <FolderGit2 size={42} />
          <h3>No Data Fetched</h3>
          <p>Enter a GitHub username above to inspect public repositories.</p>
        </div>
      )}
    </Motion.div>
  );
};

export default Github;
