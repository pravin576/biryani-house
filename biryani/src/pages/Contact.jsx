import { useState } from 'react'
import { RESTAURANT_INFO } from '../data/menu'
import './page.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Contact submit', form)
    setSent(true)
    setForm({ name: '', email: '', subject: 'general', message: '' })
  }

  return (
    <div className="page contact">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Questions, catering inquiries, or feedback — we'd love to hear from you.</p>
      </div>

      <div className="contact-layout">
        <aside className="contact-info">
          <div className="info-card">
            <span className="info-icon">📍</span>
            <h3>Visit Us</h3>
            <p>{RESTAURANT_INFO.address}</p>
          </div>

          <div className="info-card">
            <span className="info-icon">📞</span>
            <h3>Call Us</h3>
            <a href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}>{RESTAURANT_INFO.phone}</a>
            <p className="muted">Available during opening hours</p>
          </div>

          <div className="info-card">
            <span className="info-icon">✉️</span>
            <h3>Email</h3>
            <a href={`mailto:${RESTAURANT_INFO.email}`}>{RESTAURANT_INFO.email}</a>
          </div>

          <div className="info-card">
            <span className="info-icon">🕐</span>
            <h3>Hours</h3>
            {RESTAURANT_INFO.hours.map((h) => (
              <p key={h.days}>
                <strong>{h.days}:</strong> {h.time}
              </p>
            ))}
          </div>

          <div className="info-card map-placeholder">
            <span className="info-icon">🗺️</span>
            <h3>Find Us</h3>
            <p>Downtown Food District — free parking available behind the restaurant.</p>
          </div>
        </aside>

        <section className="contact-form-section">
          {sent ? (
            <div className="form-success">
              <span className="success-icon">✓</span>
              <h2>Message Sent!</h2>
              <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
              <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <>
              <h2>Send a Message</h2>
              <form onSubmit={handleSubmit} className="form">
                <div className="form-row">
                  <label>
                    Name *
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
                  </label>
                  <label>
                    Email *
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" />
                  </label>
                </div>

                <label>
                  Subject
                  <select name="subject" value={form.subject} onChange={handleChange}>
                    <option value="general">General Inquiry</option>
                    <option value="catering">Catering & Events</option>
                    <option value="feedback">Feedback</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </label>

                <label>
                  Message *
                  <textarea name="message" value={form.message} onChange={handleChange} rows={5} required placeholder="How can we help?" />
                </label>

                <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
