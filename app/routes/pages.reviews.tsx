import type {MetaFunction} from '@remix-run/react';
import {Link} from '@remix-run/react';
import {REVIEWS} from '~/lib/constants';
import {EmailCapture} from '~/components/EmailCapture';

const StarFilled = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const meta: MetaFunction = () => {
  return [
    {title: 'Reviews — PawSolve'},
    {name: 'description', content: 'See what 2,800+ happy pet parents are saying about PawSolve enrichment toys.'},
  ];
};

const ratingBreakdown = [
  {stars: '5 stars', pct: 92, count: 2619},
  {stars: '4 stars', pct: 5, count: 142},
  {stars: '3 stars', pct: 2, count: 57},
  {stars: '2 stars', pct: 1, count: 20},
  {stars: '1 star', pct: 0, count: 9},
];

export default function ReviewsPage() {
  return (
    <>
      <section className="reviews-page">
        <div className="container">
          {/* Hero */}
          <div className="reviews-page-header">
            <div className="section-label" style={{justifyContent: 'center'}}>Customer Love</div>
            <h1 className="section-title">Real Stories, Real Results</h1>
            <p className="section-subtitle" style={{margin: '0 auto'}}>
              Hear from the pet parents and pups who&apos;ve experienced the PawSolve difference.
            </p>
          </div>

          {/* Summary with breakdown */}
          <div className="reviews-summary">
            <div className="reviews-summary-score">
              <div className="reviews-summary-number">4.9</div>
              <div className="reviews-summary-stars">
                {[...Array(5)].map((_, i) => <StarFilled key={i} />)}
              </div>
              <div className="reviews-summary-count">2,847 reviews</div>
            </div>
            <div className="reviews-breakdown">
              {ratingBreakdown.map((row) => (
                <div className="reviews-bar-row" key={row.stars}>
                  <span className="reviews-bar-label">{row.stars}</span>
                  <div className="reviews-bar-track">
                    <div className="reviews-bar-fill" style={{width: `${row.pct}%`}} />
                  </div>
                  <span className="reviews-bar-count">{row.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews grid */}
          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <div className="review-card" key={review.id}>
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => <StarFilled key={i} />)}
                </div>
                <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                <div className="review-author">
                  <div className="review-author-avatar">{review.initials}</div>
                  <div className="review-author-info">
                    <span className="review-author-name">{review.name}</span>
                    <span className="review-author-label">Verified Buyer · {review.productName}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{textAlign: 'center', padding: 'var(--space-10) 0 0'}}>
            <h2 className="section-title" style={{marginBottom: '0.5rem'}}>Ready to See the Difference?</h2>
            <p className="section-subtitle" style={{margin: '0 auto 1.5rem'}}>
              Join thousands of happy pet parents. 30-day happiness guarantee.
            </p>
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Best Sellers
            </Link>
          </div>
        </div>
      </section>

      <EmailCapture />
    </>
  );
}
