import {Link} from '@remix-run/react';

export function BrandPhilosophy() {
  return (
    <section className="brand-section">
      <div className="container">
        <div className="brand-grid">
          <div className="brand-content">
            <div className="section-label">Our Mission</div>
            <h2 className="section-title">
              Every Pup Deserves a Stimulated Mind
            </h2>
            <p className="section-subtitle">
              At PawSolve, we believe boredom isn't just uncomfortable — it's harmful.
              That's why every product we create is backed by veterinary science and
              designed to unlock your dog's natural intelligence.
            </p>

            <div className="brand-stats">
              <div>
                <div className="brand-stat-number">10K+</div>
                <div className="brand-stat-label">Happy Pups</div>
              </div>
              <div>
                <div className="brand-stat-number">4.9</div>
                <div className="brand-stat-label">Avg Rating</div>
              </div>
              <div>
                <div className="brand-stat-number">98%</div>
                <div className="brand-stat-label">Recommend</div>
              </div>
            </div>

            <div style={{marginTop: '2.5rem'}}>
              <Link to="/pages/our-story" className="btn btn-secondary" style={{borderColor: 'rgba(255,255,255,0.3)', color: 'white'}}>
                Read Our Story
              </Link>
            </div>
          </div>

          <div className="brand-image">
            <img
              src="/images/brand/wuffles.png"
              alt="Happy dog enjoying PawSolve enrichment toy"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
