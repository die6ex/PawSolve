import {Link} from '@remix-run/react';

const ArrowUpRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export function CollectionsGrid() {
  return (
    <section className="collections-section">
      <div className="container">
        <div className="collections-header">
          <div className="section-label">Our Collections</div>
          <h2 className="section-title">Two Paths to a Happier Pup</h2>
          <p className="section-subtitle">
            Whether your dog craves sensory adventures or cognitive challenges,
            we've got the perfect enrichment solution.
          </p>
        </div>

        <div className="collections-grid">
          <Link to="/collections/snuffling-station" className="collection-card">
            <img
              src="/images/lifestyle/dog-playing.jpg"
              alt="Dog playing with snuffle mat"
              loading="lazy"
            />
            <div className="collection-card-overlay">
              <h3 className="collection-card-title">The Snuffling Station</h3>
              <span className="collection-card-count">Snuffle Mats & Sensory Toys</span>
            </div>
            <div className="collection-card-arrow">
              <ArrowUpRight />
            </div>
          </Link>

          <Link to="/collections/cognitive-canine" className="collection-card">
            <img
              src="/images/lifestyle/dog-home.jpg"
              alt="Dog with puzzle toy"
              loading="lazy"
            />
            <div className="collection-card-overlay">
              <h3 className="collection-card-title">Cognitive Canine</h3>
              <span className="collection-card-count">Puzzle Toys & Brain Games</span>
            </div>
            <div className="collection-card-arrow">
              <ArrowUpRight />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
