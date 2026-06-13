import React, { useEffect, useRef, useState } from 'react';
import './Contact.css';

const ContactUs = () => {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus]     = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.animate-in');
    els?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.12}s`;
      el.classList.add('triggered');
    });
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Server error: ${response.status}`);
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section className="contact-section" ref={sectionRef}>

      {/* Background layers */}
      <div className="ct-bg-grid" />
      <div className="ct-glow-1" />
      <div className="ct-glow-2" />

      {/* Floating particles */}
      <div className="ct-particles">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="ct-particle"
            style={{
              width:             `${2 + (i % 4)}px`,
              height:            `${2 + (i % 4)}px`,
              left:              `${(i * 5.5) % 100}%`,
              bottom:            `-${(i * 7) % 30}px`,
              animationDuration: `${6 + (i % 8)}s`,
              animationDelay:    `${(i * 0.6) % 6}s`,
            }}
          />
        ))}
      </div>

      <div className="contact-content">

        {/* Info Side */}
        <div className="contact-info">
          <div className="ct-badge animate-in">Get In Touch</div>

          <h2 className="animate-in">Contact <span>Us</span></h2>

          <div className="ct-divider animate-in" />

          <p className="animate-in">
            Have any questions or want to join our Silambam training?
            Reach out — we're happy to help you start your journey with
            DKS Sports Silambam Academy.
          </p>

          <ul className="animate-in">
            <li>
              <span className="ct-icon">📍</span>
              <span><strong>Address:</strong> Thiruthangal, Sivakasi - 626130</span>
            </li>
            <li>
              <span className="ct-icon">📞</span>
              <span><strong>Phone:</strong> +91 73731 44713</span>
            </li>
            <li>
              <span className="ct-icon">📧</span>
              <span><strong>Email:</strong> info@dkssports.com</span>
            </li>
          </ul>

          <div className="social-icons animate-in">
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" aria-label="YouTube">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>

        {/* Form Side */}
        <div className="contact-form animate-in slide-right">
          <h3>Send Us a Message</h3>

          {/* Success banner */}
          {status === 'success' && (
            <div className="ct-alert ct-alert--success">
              ✅ Message sent successfully! We'll get back to you soon.
            </div>
          )}

          {/* Error banner */}
          {status === 'error' && (
            <div className="ct-alert ct-alert--error">
              ❌ {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="ct-input-wrap">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="ct-input-wrap">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="ct-input-wrap">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="ct-submit-btn"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;
