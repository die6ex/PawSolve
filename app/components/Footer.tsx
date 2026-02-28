import {Link} from '@remix-run/react';

const PawIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
    <path d="M7.5 6.5C8.3 6.5 9 7.2 9 8s-.7 1.5-1.5 1.5S6 8.8 6 8s.7-1.5 1.5-1.5z" />
    <path d="M16.5 6.5c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5S15 8.8 15 8s.7-1.5 1.5-1.5z" />
    <path d="M5 11c.8 0 1.5.7 1.5 1.5S5.8 14 5 14s-1.5-.7-1.5-1.5S4.2 11 5 11z" />
    <path d="M19 11c.8 0 1.5.7 1.5 1.5S19.8 14 19 14s-1.5-.7-1.5-1.5S18.2 11 19 11z" />
    <path d="M12 14c-2 2-4 3.5-4 5 0 1.1 1.8 2 4 2s4-.9 4-2c0-1.5-2-3-4-5z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78c.31 0 .6.05.88.13V8.97a6.34 6.34 0 0 0-.88-.07A6.34 6.34 0 0 0 3.15 15.24a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.47a8.16 8.16 0 0 0 4.76 1.52V7.54a4.83 4.83 0 0 1-1-0.85z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <Link to="/" className="header-logo" style={{marginBottom: '1rem', display: 'inline-flex'}}>
              <div className="header-logo-icon">
                <PawIcon />
              </div>
              <span className="header-logo-text" style={{color: 'white'}}>
                Paw<span>Solve</span>
              </span>
            </Link>
            <p className="footer-brand-text">
              Science-backed enrichment toys that transform boredom into joy.
              Because every pup deserves a stimulated mind.
            </p>
            <div className="footer-social" style={{marginTop: '1.5rem'}}>
              <a href="https://instagram.com/pawsolve" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://facebook.com/pawsolve" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://tiktok.com/@pawsolve" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="footer-column-title">Shop</h4>
            <div className="footer-column-links">
              <Link to="/shop">All Products</Link>
              <Link to="/collections/snuffling-station">Snuffling Station</Link>
              <Link to="/collections/cognitive-canine">Cognitive Canine</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="footer-column-title">Company</h4>
            <div className="footer-column-links">
              <Link to="/pages/our-story">Our Story</Link>
              <Link to="/pages/reviews">Reviews</Link>
              <Link to="/pages/contact">Contact</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="footer-column-title">Support</h4>
            <div className="footer-column-links">
              <Link to="/policies/shipping-policy">Shipping</Link>
              <Link to="/policies/refund-policy">Returns</Link>
              <Link to="/policies/privacy-policy">Privacy</Link>
              <Link to="/policies/terms-of-service">Terms</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PawSolve. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
