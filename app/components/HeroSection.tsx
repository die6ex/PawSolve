import {Link} from '@remix-run/react';

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const TruckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-grid">
        {/* Left — Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Vet-Approved Enrichment Toys
          </div>

          <h1 className="hero-title">
            Turn Boredom Into{' '}
            <span className="hero-title-highlight">Tail-Wagging</span>{' '}
            Joy
          </h1>

          <p className="hero-description">
            Science-backed enrichment toys that reduce anxiety, eliminate
            destructive behavior, and keep your pup mentally stimulated for
            hours. Trusted by 10,000+ happy dog parents.
          </p>

          <div className="hero-cta-group">
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Best Sellers
              <ArrowRightIcon />
            </Link>
            <Link to="/pages/our-story" className="btn btn-secondary btn-lg">
              Our Story
            </Link>
          </div>

          {/* Social Proof */}
          <div className="hero-social-proof">
            <div className="hero-avatars">
              <div className="hero-avatar" style={{background: '#FFE4C4', zIndex: 4}}>🐕</div>
              <div className="hero-avatar" style={{background: '#E8F5E9', zIndex: 3}}>🐩</div>
              <div className="hero-avatar" style={{background: '#E3F2FD', zIndex: 2}}>🦮</div>
              <div className="hero-avatar" style={{background: '#FFF3E0', zIndex: 1}}>🐶</div>
            </div>
            <div>
              <div className="hero-proof-stars">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <div className="hero-proof-text">
                <strong>4.9/5</strong> from 2,400+ reviews
              </div>
            </div>
          </div>
        </div>

        {/* Right — Visual */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              src="/images/brand/hero-puppy.jpg"
              alt="Happy golden retriever puppy playing with a PawSolve enrichment toy"
              loading="eager"
            />
            <div className="hero-image-overlay" />
          </div>

          {/* Floating Cards */}
          <div className="hero-floating-card top-right">
            <div className="hero-floating-icon green">
              <ShieldIcon />
            </div>
            <div className="hero-floating-text">
              Vet Approved
              <small>Safe & Non-Toxic</small>
            </div>
          </div>

          <div className="hero-floating-card bottom-left">
            <div className="hero-floating-icon orange">
              <TruckIcon />
            </div>
            <div className="hero-floating-text">
              Free Shipping
              <small>Orders over $50</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
