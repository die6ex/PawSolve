import {useState} from 'react';

export function EmailCapture() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="email-section">
      <div className="container">
        <div className="email-inner">
          <div className="section-label">Join the Pack</div>
          <h2 className="section-title">{submitted ? 'You\u2019re In! 🎉' : 'Get 15% Off Your First Order'}</h2>
          <p className="section-subtitle">
            {submitted
              ? 'Check your inbox for your 15% discount code. Welcome to the PawSolve family!'
              : 'Join 12,000+ pet parents who get exclusive deals, training tips, and first access to new products.'
            }
          </p>

          {!submitted && (
            <form className="email-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="email-input"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Get 15% Off
              </button>
            </form>
          )}

          <p className="email-note">
            No spam, ever. Unsubscribe anytime. We love dogs, not junk mail. 🐾
          </p>
        </div>
      </div>
    </section>
  );
}
