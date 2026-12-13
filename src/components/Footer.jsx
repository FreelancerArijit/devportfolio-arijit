import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const EMAILJS_CIPHER_KEY = 'devarijit2026';

const ENCRYPTED_EMAILJS_CONFIG = {
  service_id: 'FwAEFxsKDzYcXANdWxYK',
  template_id: 'EAAbER4IHgwrQUBHBRMAHQ==',
  user_id: 'M1wgGBMdLg1Fdl5GbiArJhc=',
};

const decryptBase64Token = (encoded) => {
  const binary = atob(encoded);
  return Array.from(binary, (char, idx) =>
    String.fromCharCode(char.charCodeAt(0) ^ EMAILJS_CIPHER_KEY.charCodeAt(idx % EMAILJS_CIPHER_KEY.length))
  ).join('');
};

const FIELD_LIMITS = {
  name: { min: 2, max: 60 },
  mail: { max: 100 },
  telephone: { minDigits: 10, max: 12 },
};

const validateField = (field, rawValue) => {
  const value = rawValue.trim();

  if (field === 'name') {
    if (!value) return 'Full name is required.';
    if (value.length < FIELD_LIMITS.name.min) {
      return `Full name must be at least ${FIELD_LIMITS.name.min} characters.`;
    }
    if (value.length > FIELD_LIMITS.name.max) {
      return `Full name cannot exceed ${FIELD_LIMITS.name.max} characters.`;
    }
    if (!/^[A-Za-z\s.'-]+$/.test(value)) {
      return 'Full name must contain letters only.';
    }
    return '';
  }

  if (field === 'mail') {
    if (!value) return 'Email address is required.';
    if (value.length > FIELD_LIMITS.mail.max) {
      return `Email cannot exceed ${FIELD_LIMITS.mail.max} characters.`;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return 'Please enter a valid email address.';
    }
    return '';
  }

  if (field === 'telephone') {
    if (!value) return 'Mobile number is required.';
    if (value.length > FIELD_LIMITS.telephone.max) {
      return `Mobile number cannot exceed ${FIELD_LIMITS.telephone.max} characters.`;
    }
    if (!/^\+?\d+$/.test(value)) {
      return 'Mobile number must contain digits only (optional leading +).';
    }
    const digitCount = value.replace(/\D/g, '').length;
    if (digitCount < FIELD_LIMITS.telephone.minDigits || digitCount > FIELD_LIMITS.telephone.max) {
      return `Enter a valid mobile number (${FIELD_LIMITS.telephone.minDigits}–${FIELD_LIMITS.telephone.max} digits).`;
    }
    return '';
  }

  return '';
};

const Footer = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [formValues, setFormValues] = useState({ name: '', mail: '', telephone: '' });
  const [errors, setErrors] = useState({ name: '', mail: '', telephone: '' });
  const [touched, setTouched] = useState({ name: false, mail: false, telephone: false });
  const form = useRef();

  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    // Enforce type & max-length constraints cleanly at input time
    if (name === 'name') {
      value = value.replace(/[^A-Za-z\s.'-]/g, '').slice(0, FIELD_LIMITS.name.max);
    } else if (name === 'mail') {
      value = value.replace(/\s/g, '').slice(0, FIELD_LIMITS.mail.max);
    } else if (name === 'telephone') {
      const hasLeadingPlus = value.startsWith('+');
      const digitsOnly = value.replace(/\D/g, '');
      value = (hasLeadingPlus ? '+' : '') + digitsOnly;
      value = value.slice(0, FIELD_LIMITS.telephone.max);
    }

    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const sendMail = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', formValues.name),
      mail: validateField('mail', formValues.mail),
      telephone: validateField('telephone', formValues.telephone),
    };

    setTouched({ name: true, mail: true, telephone: true });
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.mail || nextErrors.telephone) {
      return;
    }

    setStatus('sending');

    const serviceId = decryptBase64Token(ENCRYPTED_EMAILJS_CONFIG.service_id);
    const templateId = decryptBase64Token(ENCRYPTED_EMAILJS_CONFIG.template_id);
    const userId = decryptBase64Token(ENCRYPTED_EMAILJS_CONFIG.user_id);

    emailjs
      .sendForm(serviceId, templateId, form.current, { publicKey: userId })
      .then(
        () => {
          setStatus('sent');
          setFormValues({ name: '', mail: '', telephone: '' });
          setErrors({ name: '', mail: '', telephone: '' });
          setTouched({ name: false, mail: false, telephone: false });
          form.current?.reset();
          setTimeout(() => setStatus('idle'), 5000);
        },
        () => {
          setStatus('error');
        }
      );
  };

  return (
    <footer className="footer-wrapper" id="contact">
      <div className="footer-top-row">
        <div className="footer-brand-box">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.85rem' }}>
              <img
                src="/logo.svg"
                alt={profileData.brand}
                className="navbar-logo"
                style={{ width: '32px', height: '32px' }}
              />
              <span className="footer-logo-text" style={{ marginBottom: 0 }}>
                {profileData.brand}
                <span className="logo-dot">.</span>
              </span>
            </div>
            <p className="footer-brand-desc">
              {profileData.role} based in {profileData.location}. Open to full-time frontend roles,
              remote teams, and high-impact freelance builds.
            </p>
            <div className="footer-contact-chips">
              <a className="footer-contact-chip" href={`mailto:${profileData.email}`}>
                <Mail size={14} /> {profileData.email}
              </a>
              <a className="footer-contact-chip" href={`tel:${profileData.phone}`}>
                <Phone size={14} /> {profileData.phone}
              </a>
              <span className="footer-contact-chip">
                <MapPin size={14} /> {profileData.location} ({profileData.availability})
              </span>
            </div>
          </div>

          <div className="footer-socials">
            <a
              className="footer-social-link"
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ExternalLink size={12} />
            </a>
            <a
              className="footer-social-link"
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ExternalLink size={12} />
            </a>
            <a
              className="footer-social-link"
              href={profileData.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio <ExternalLink size={12} />
            </a>
            <a className="footer-social-link" href={`mailto:${profileData.email}`}>
              Email
            </a>
          </div>
        </div>

        <div className="footer-form-card editorial-card">
          <h4>Drop your contact details</h4>
          <p className="footer-form-sub">
            Have an engineering role or React/Next.js project in mind? Send a quick note below.
          </p>

          {status === 'sent' ? (
            <div className="form-success-message">
              <CheckCircle2 size={18} />
              <span>Signal transmitted successfully. I will get back to you shortly.</span>
            </div>
          ) : (
            <form ref={form} id="myForm" onSubmit={sendMail} noValidate className="footer-form">
              <div className="footer-field-group">
                <div className="footer-field-meta">
                  <label htmlFor="name" className="footer-field-label">
                    Full Name *
                  </label>
                  <span className="footer-char-count">
                    {formValues.name.length}/{FIELD_LIMITS.name.max}
                  </span>
                </div>
                <input
                  required
                  type="text"
                  name="name"
                  id="name"
                  minLength={FIELD_LIMITS.name.min}
                  maxLength={FIELD_LIMITS.name.max}
                  value={formValues.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter full name"
                  className={`footer-input ${errors.name ? 'invalid' : ''}`}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error-text">{errors.name}</span>}
              </div>

              <div className="footer-field-group">
                <div className="footer-field-meta">
                  <label htmlFor="mail" className="footer-field-label">
                    Email Address *
                  </label>
                  <span className="footer-char-count">
                    {formValues.mail.length}/{FIELD_LIMITS.mail.max}
                  </span>
                </div>
                <input
                  required
                  type="email"
                  name="mail"
                  id="mail"
                  maxLength={FIELD_LIMITS.mail.max}
                  value={formValues.mail}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter your e-mail"
                  className={`footer-input ${errors.mail ? 'invalid' : ''}`}
                  aria-invalid={Boolean(errors.mail)}
                />
                {errors.mail && <span className="field-error-text">{errors.mail}</span>}
              </div>

              <div className="footer-field-group">
                <div className="footer-field-meta">
                  <label htmlFor="telephone" className="footer-field-label">
                    Mobile Number *
                  </label>
                  <span className="footer-char-count">
                    {formValues.telephone.length}/{FIELD_LIMITS.telephone.max}
                  </span>
                </div>
                <input
                  required
                  type="tel"
                  inputMode="tel"
                  name="telephone"
                  id="telephone"
                  minLength={FIELD_LIMITS.telephone.minDigits}
                  maxLength={FIELD_LIMITS.telephone.max}
                  value={formValues.telephone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. +917865095895"
                  className={`footer-input ${errors.telephone ? 'invalid' : ''}`}
                  aria-invalid={Boolean(errors.telephone)}
                />
                {errors.telephone && <span className="field-error-text">{errors.telephone}</span>}
              </div>

              {status === 'error' && (
                <p className="form-error-message">
                  Unable to send right now. Please email {profileData.email} directly.
                </p>
              )}
              <button
                type="submit"
                className="footer-submit-btn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Transmitting...' : 'Transmit Signal'} <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom-row">
        <p className="footer-copy">
          © {new Date().getFullYear()} {profileData.name}. Engineered with React, GSAP &amp; Framer
          Motion.
        </p>
        <div className="footer-status">
          <div className="footer-status-dot" />
          <span className="footer-status-text">{profileData.availability}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
