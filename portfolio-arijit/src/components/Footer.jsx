import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const Footer = () => {
  const [submitted, setSubmitted] = useState(false);
  const form = useRef();

  const sendMail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_hn3omro', 'template_spu3wek', form.current, 'W9VyatDd1DntXDNPv').then(
      (response) => {
        alert('Message sent!');
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        form.current.reset();
      },
      (error) => {
        alert('Something went wrong... try again later', error);
      },
    );
  };

  return (
    <footer className="footer-wrapper" id="contact">
      <div className="footer-top-row">
        <div className="footer-brand-box">
          <div>
            <div className="footer-logo">
              <span className="footer-logo-text">Developer Arijit<span className="logo-dot">.</span></span>
            </div>
            <p className="footer-brand-desc">
              Currently open to freelance partnerships and high-impact full-time roles. Let's build the next generation of the web.
            </p>
          </div>
          <div className="footer-socials">
            <a className="footer-social-link" href="https://github.com/FreelancerArijit" target="_blank" rel="noopener noreferrer">Github</a>
            <a className="footer-social-link" href="https://www.linkedin.com/in/arijit-chattopadhyay-52088b27b/?skipRedirect=true" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="footer-social-link" href="https://read.cv" target="_blank" rel="noopener noreferrer">Read.cv</a>
            <a className="footer-social-link" href="mailto: rijuchatterjee004@gmail.com">Email</a>
          </div>
        </div>

        <div className="footer-form-card glass-card">
          <h4>Drop your contact details</h4>
          {submitted ? (
            <div className="form-success-message">
              <p>📡 Signal transmitted successfully. Talk to you soon!</p>
            </div>
          ) : (
            <form ref={form} id="myForm" onSubmit={sendMail} className="footer-form">
              <input
                required
                type="text"
                name="name"
                id="name"
                placeholder="Enter full name"
                className="footer-input"
              />
              <input
                required
                type="email"
                name="mail"
                id="mail"
                placeholder="Enter your e-mail"
                className="footer-input"
              />
              <input
                required
                type="tel"
                name="telephone"
                id="telephone"
                placeholder="Enter your mobile number"
                className="footer-input"
              />
              <button type="submit" className="footer-submit-btn submit-button">
                Transmit Signal <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom-row">
        <p className="footer-copy">© {new Date().getFullYear()} Developer Arijit. Built with React & Precision.</p>
        <div className="footer-status">
          <div className="footer-status-dot"></div>
          <span className="footer-status-text">Operational Stability: 100%</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
