import {REVIEWS} from '~/lib/constants';

const StarFilled = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export function ReviewsSection() {
  return (
    <section className="reviews-section">
      <div className="container">
        <div className="reviews-header">
          <div className="section-label">Real Results</div>
          <h2 className="section-title">What Pet Parents Are Saying</h2>
          <p className="section-subtitle">
            Join thousands of happy dog parents who've transformed their pup's daily routine.
          </p>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <div className="review-card" key={review.id}>
              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <StarFilled key={i} />
                ))}
              </div>

              <p className="review-text">"{review.text}"</p>

              <div className="review-author">
                <div className="review-author-avatar">
                  {review.initials}
                </div>
                <div className="review-author-info">
                  <span className="review-author-name">{review.name}</span>
                  <span className="review-author-label">Verified Buyer · {review.productName}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
