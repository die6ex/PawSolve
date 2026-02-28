import {Link, useParams, useOutletContext} from '@remix-run/react';
import type {MetaFunction} from '@remix-run/react';
import {getProductByHandle, PRODUCTS, REVIEWS, formatPrice} from '~/lib/constants';
import type {Product} from '~/lib/constants';
import {ProductGallery} from '~/components/ProductGallery';
import {ProductForm} from '~/components/ProductForm';
import {Accordion} from '~/components/Accordion';
import {ProductCard} from '~/components/FeaturedProducts';

/* ── SVG Icons ── */
const TruckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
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

const BrainIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A5.5 5.5 0 0 0 4 7.5c0 1.5.6 2.8 1.5 3.8A5.5 5.5 0 0 0 4 15c0 3 2.5 5.5 5.5 5.5.9 0 1.7-.2 2.5-.6.8.4 1.6.6 2.5.6 3 0 5.5-2.5 5.5-5.5 0-1.5-.5-2.9-1.5-3.8A5.5 5.5 0 0 0 20 7.5 5.5 5.5 0 0 0 14.5 2c-.9 0-1.7.2-2.5.6A5.5 5.5 0 0 0 9.5 2z" />
    <path d="M12 2v20" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
);

const StarFilledIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18M3 12h18M5.636 5.636l12.728 12.728M18.364 5.636 5.636 18.364" />
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const meta: MetaFunction = ({params}) => {
  const product = getProductByHandle(params.handle || '');
  return [
    {title: product ? `${product.name} — PawSolve` : 'Product — PawSolve'},
    {
      name: 'description',
      content: product?.description || 'Premium dog enrichment toy from PawSolve.',
    },
  ];
};

export default function ProductPage() {
  const {handle} = useParams();
  const context = useOutletContext<{addToCart: (product: Product, quantity?: number) => void}>();
  const product = getProductByHandle(handle || '');

  if (!product) {
    return (
      <div className="error-page">
        <div className="error-code">404</div>
        <h2>Product Not Found</h2>
        <p>Sorry, we couldn&apos;t find that product.</p>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const recommendations = PRODUCTS.filter(
    (p) => p.id !== product.id && p.collection === product.collection,
  ).slice(0, 4);

  const allRecommendations = recommendations.length < 3
    ? [...recommendations, ...PRODUCTS.filter((p) => p.id !== product.id && !recommendations.some((r) => r.id === p.id)).slice(0, 4 - recommendations.length)]
    : recommendations;

  const accordionItems = [
    { title: 'Full Description', content: product.description },
    { title: 'The Science Behind It', content: product.scienceNote },
    {
      title: 'Shipping & Returns',
      content: 'Free shipping on orders over $50. Standard delivery in 3-5 business days. 30-day money-back guarantee — if your pup isn\'t happy, neither are we.',
    },
    {
      title: 'Care Instructions',
      content: product.collection === 'snuffling-station'
        ? 'Machine washable on gentle cycle with cold water. Place in a mesh laundry bag. Air dry for best results. Shake out treats before washing.'
        : 'Wipe clean with a damp cloth. BPA-free and food-safe materials. Inspect regularly for wear and tear. Not a chew toy — supervise play.',
    },
  ];

  const sciencePoints = [
    {icon: BrainIcon, title: 'Cognitive Stimulation', desc: 'Activates the seeking system — your dog\'s natural brain reward circuit for happier, calmer behavior.'},
    {icon: SparkleIcon, title: 'Stress Reduction', desc: 'Clinically shown to lower cortisol levels by up to 40% through structured enrichment play sessions.'},
    {icon: HeartIcon, title: 'Behavioral Health', desc: 'Reduces destructive chewing, excessive barking, and separation anxiety symptoms within the first week.'},
  ];

  const trustFeatures = [
    {icon: TruckIcon, title: 'Free Shipping', desc: 'On all orders over $50'},
    {icon: RefreshIcon, title: '30-Day Returns', desc: 'No questions asked'},
    {icon: ShieldIcon, title: 'Vet-Approved', desc: 'Science-backed design'},
    {icon: HeartIcon, title: 'Made With Love', desc: 'Premium materials only'},
  ];

  return (
    <>
      <section className="product-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="product-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="separator">/</span>
            <Link to="/shop">Shop</Link>
            <span className="separator">/</span>
            <Link to={`/collections/${product.collection}`}>
              {product.collection === 'snuffling-station' ? 'Snuffling Station' : 'Cognitive Canine'}
            </Link>
            <span className="separator">/</span>
            <span className="current">{product.name}</span>
          </nav>

          {/* Product Layout */}
          <div className="product-layout">
            <ProductGallery images={product.images} title={product.name} badge={product.badge} />
            <ProductForm product={product} onAddToCart={context.addToCart} />
          </div>
        </div>
      </section>

      {/* Product Description + Accordion */}
      <section className="product-info-section">
        <div className="container-narrow">
          <div className="product-info-header">
            <h2 className="section-title" style={{textAlign: 'center'}}>Everything You Need to Know</h2>
            <p className="section-subtitle" style={{textAlign: 'center', margin: '0 auto'}}>
              {product.tagline}
            </p>
          </div>
          <Accordion items={accordionItems} />
        </div>
      </section>

      {/* Science Callout */}
      <section className="science-section">
        <div className="container">
          <div className="science-header">
            <div className="section-label" style={{justifyContent: 'center'}}>Backed by Research</div>
            <h2 className="section-title" style={{textAlign: 'center'}}>The Science of Enrichment</h2>
          </div>
          <div className="science-callout">
            {sciencePoints.map((point, i) => (
              <div className="science-callout-item" key={i}>
                <div className="science-callout-icon">
                  <point.icon />
                </div>
                <h4 className="science-callout-title">{point.title}</h4>
                <p className="science-callout-desc">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews inline */}
      <section className="product-reviews-section">
        <div className="container">
          <div style={{textAlign: 'center', marginBottom: '3rem'}}>
            <div className="section-label" style={{justifyContent: 'center'}}>Customer Love</div>
            <h2 className="section-title">What Pet Parents Say</h2>
            <div className="product-reviews-summary">
              <div className="product-reviews-stars">
                {[...Array(5)].map((_, i) => <StarFilledIcon key={i} />)}
              </div>
              <span>4.9 out of 5 — based on {product.reviewCount.toLocaleString()} reviews</span>
            </div>
          </div>
          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <div className="review-card" key={review.id}>
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => <StarFilledIcon key={i} />)}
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
          <div style={{textAlign: 'center', marginTop: '2rem'}}>
            <Link to="/pages/reviews" className="btn btn-secondary">
              Read All Reviews <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      {allRecommendations.length > 0 && (
        <section className="recommendations-section">
          <div className="container">
            <div style={{textAlign: 'center', marginBottom: '3rem'}}>
              <div className="section-label" style={{justifyContent: 'center'}}>You May Also Like</div>
              <h2 className="section-title">Complete the Collection</h2>
            </div>
            <div className="products-grid" style={{gridTemplateColumns: `repeat(${Math.min(allRecommendations.length, 4)}, 1fr)`}}>
              {allRecommendations.map((rec) => (
                <ProductCard key={rec.id} product={rec} />
              ))}
            </div>
            <div style={{textAlign: 'center', marginTop: '2rem'}}>
              <Link to="/shop" className="btn btn-secondary">
                View All Products <ArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Trust Columns */}
      <div className="container">
        <div className="trust-columns">
          {trustFeatures.map((item, i) => (
            <div className="trust-column" key={i}>
              <div className="trust-column-icon">
                <item.icon />
              </div>
              <h4 className="trust-column-title">{item.title}</h4>
              <p className="trust-column-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <section className="product-bottom-cta">
        <div className="container" style={{textAlign: 'center'}}>
          <h2 className="section-title">Ready to Transform Your Pup&apos;s Day?</h2>
          <p className="section-subtitle" style={{margin: '0 auto var(--space-8)'}}>
            Join 10,000+ happy pet parents who&apos;ve discovered the power of enrichment.
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Shop All Products <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
