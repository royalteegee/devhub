import { useState } from "react";
import "./Contact.css";

const INITIAL = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | success

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address.";
    if (!form.message.trim()) e.message = "Message is required.";
    else if (form.message.trim().length < 10)
      e.message = "Message must be at least 10 characters.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) return setErrors(e2);
    setStatus("success");
    setForm(INITIAL);
    setErrors({});
  };

  return (
    <div className="page-wrap">
      <div className="container contact-wrap">
        {/* Left info */}
        <div className="contact-info fade-up">
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-sub">
            Questions about the curriculum? Want us to teach your team? Drop us
            a line — we read every message.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card__icon">📬</span>
              <div>
                <p className="contact-card__label">Email</p>
                <p className="contact-card__value">hello@devhub.dev</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card__icon">📍</span>
              <div>
                <p className="contact-card__label">Location</p>
                <p className="contact-card__value">Lagos, Nigeria</p>
              </div>
            </div>
            <div className="contact-card">
              <span className="contact-card__icon">⚡</span>
              <div>
                <p className="contact-card__label">Response Time</p>
                <p className="contact-card__value">Within 24 hours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="contact-form-wrap fade-up fade-up-2">
          {status === "success" ? (
            <div className="success-state">
              <div className="success-icon">✓</div>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
              <button
                className="btn btn-outline"
                onClick={() => setStatus("idle")}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <h2 className="form-title">Send a Message</h2>

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Chidi Nwosu"
                  value={form.name}
                  onChange={handleChange}
                  className={errors.name ? "input input--error" : "input"}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? "input input--error" : "input"}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What's on your mind?"
                  value={form.message}
                  onChange={handleChange}
                  className={errors.message ? "input input--error" : "input"}
                />
                {errors.message && (
                  <span className="field-error">{errors.message}</span>
                )}
                <span className="char-count">{form.message.length} chars</span>
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
