import React, { useState } from "react";


/* ── Icons ─────────────────────────────────── */
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
  </svg>
);

/* ── Component ─────────────────────────────── */
const Contact = () => {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", subject: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", phone: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-section">
      {/* Header */}
      <div className="contact-header">
        <span className="contact-label">Contact</span>
        <h2 className="contact-heading">
          Contact With <em>Me</em>
        </h2>
      </div>

      <div className="contact-layout">
        {/* ── Left Info Card ── */}
        <div className="contact-left">
          {/* Image placeholder — replace src with your actual image */}
          <div className="contact-image-placeholder">
            <img
              className="contact-left-image"
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80"
              alt="Contact"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          <div className="contact-left-body">
            <p className="contact-person-name">Vedika Thapar</p>
            <p className="contact-person-role">Web Developer & Designer</p>

            <ul className="contact-info-list">
              <li className="contact-info-item">
                <div className="contact-info-icon"><PhoneIcon /></div>
                <div>
                  <span className="contact-info-sublabel">Phone</span>
                  <span className="contact-info-text">+91 98765 43210</span>
                </div>
              </li>
              <li className="contact-info-item">
                <div className="contact-info-icon"><EmailIcon /></div>
                <div>
                  <span className="contact-info-sublabel">Email</span>
                  <span className="contact-info-text">vedika@example.com</span>
                </div>
              </li>
              <li className="contact-info-item">
                <div className="contact-info-icon"><LocationIcon /></div>
                <div>
                  <span className="contact-info-sublabel">Location</span>
                  <span className="contact-info-text">New Delhi, India</span>
                </div>
              </li>
            </ul>

            <div className="contact-socials">
              <a href="#" className="contact-social-btn" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href="#" className="contact-social-btn" aria-label="GitHub"><GitHubIcon /></a>
              <a href="#" className="contact-social-btn" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" className="contact-social-btn" aria-label="Twitter"><TwitterIcon /></a>
            </div>
          </div>
        </div>

        {/* ── Right Form Card ── */}
        <div className="contact-right">
          <form onSubmit={handleSubmit}>
            {/* Name + Phone */}
            <div className="contact-form-row">
              <div className="contact-form-group">
                <label className="contact-form-label">Your Name</label>
                <input
                  className="contact-form-input"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Vedika Thapar"
                  required
                />
              </div>
              <div className="contact-form-group">
                <label className="contact-form-label">Phone Number</label>
                <input
                  className="contact-form-input"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            {/* Email */}
            <div className="contact-form-group">
              <label className="contact-form-label">Email</label>
              <input
                className="contact-form-input"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                required
              />
            </div>

            {/* Subject */}
            <div className="contact-form-group">
              <label className="contact-form-label">Subject</label>
              <input
                className="contact-form-input"
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project Enquiry"
              />
            </div>

            {/* Message */}
            <div className="contact-form-group">
              <label className="contact-form-label">Your Message</label>
              <textarea
                className="contact-form-textarea"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
              />
            </div>

            {/* Submit */}
            <button className="contact-submit-btn" type="submit">
              {submitted ? "Message Sent!" : (<><SendIcon /> Send Message</>)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;