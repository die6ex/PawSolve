import {useState} from 'react';
import type {MetaFunction} from '@remix-run/react';
import {FAQ_ITEMS} from '~/lib/constants';
import {Accordion} from '~/components/Accordion';

export const meta: MetaFunction = () => {
  return [
    {title: 'Contact & Support — PawSolve'},
    {name: 'description', content: "Get in touch with the PawSolve team. We're here to help you and your pup."},
  ];
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <div className="container">
        {/* Hero */}
        <div className="contact-hero">
          <div className="section-label" style={{justifyContent: 'center'}}>Support</div>
          <h1 className="section-title">How Can We Help?</h1>
          <p className="section-subtitle" style={{margin: '0 auto'}}>
            We typically respond within 24 hours.
          </p>
        </div>

        {/* Two-column: sidebar + form */}
        <div className="contact-layout">
          {/* Left sidebar: contact cards + FAQ */}
          <div className="contact-sidebar">
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-card-icon">📧</div>
                <div className="contact-card-content">
                  <h3>Email Us</h3>
                  <p>support@pawsolve.co — we reply within 24 hours.</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-card-icon">💬</div>
                <div className="contact-card-content">
                  <h3>Live Chat</h3>
                  <p>Mon–Fri, 9am – 5pm EST for real-time help.</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-card-icon">📦</div>
                <div className="contact-card-content">
                  <h3>Shipping & Returns</h3>
                  <p>Free shipping over $50. 30-day hassle-free returns.</p>
                </div>
              </div>
            </div>

            {/* FAQ inline */}
            <div>
              <h3 style={{fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem'}}>
                Common Questions
              </h3>
              <Accordion
                items={FAQ_ITEMS.slice(0, 4).map((item) => ({
                  title: item.question,
                  content: item.answer,
                }))}
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-section">
            <h2 style={{fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: '1.25rem'}}>
              Send a Message
            </h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div style={{textAlign: 'center', padding: 'var(--space-10) var(--space-4)'}}>
                  <div style={{fontSize: '3rem', marginBottom: 'var(--space-4)'}}>✅</div>
                  <h3 style={{fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)'}}>Message Sent!</h3>
                  <p style={{color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)'}}>
                    Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="contact-form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">Your Name</label>
                      <input type="text" id="contact-name" placeholder="Full name" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Email Address</label>
                      <input type="email" id="contact-email" placeholder="you@email.com" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <select id="contact-subject">
                      <option value="">Select a topic</option>
                      <option value="order">Order Inquiry</option>
                      <option value="product">Product Question</option>
                      <option value="shipping">Shipping &amp; Returns</option>
                      <option value="other">Something Else</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea id="contact-message" placeholder="Tell us how we can help..." required />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{width: '100%'}}>
                    Send Message
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
