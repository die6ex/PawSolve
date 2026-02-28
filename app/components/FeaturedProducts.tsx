import {Link} from '@remix-run/react';
import {PRODUCTS, formatPrice} from '~/lib/constants';

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

interface ProductCardProps {
  product: (typeof PRODUCTS)[0];
}

export function ProductCard({product}: ProductCardProps) {
  return (
    <Link to={`/products/${product.handle}`} className="product-card">
      <div className="product-card-image">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-card-img-primary"
          loading="lazy"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className="product-card-img-hover"
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="product-card-badges">
          {product.badge && (
            <span className={`badge ${product.badge === 'NEW' ? 'badge-new' : 'badge-primary'}`}>
              {product.badge}
            </span>
          )}
        </div>

        {/* Quick View */}
        <div className="product-card-quick">Quick View</div>
      </div>

      <div className="product-card-info">
        <div className="product-card-rating">
          <span className="stars">
            {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
          </span>
          <span>{product.rating}</span>
        </div>

        <h3 className="product-card-name">{product.name}</h3>

        <div className="product-card-meta">
          <span className="product-card-price">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="product-card-compare">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export function FeaturedProducts() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <section className="featured-section">
      <div className="container">
        <div className="featured-header">
          <div>
            <div className="section-label">Best Sellers</div>
            <h2 className="section-title">Fan Favorites</h2>
            <p className="section-subtitle">
              The enrichment toys that dogs (and their humans) can't stop raving about.
            </p>
          </div>
          <Link to="/shop" className="featured-link">
            View All Products
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="products-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
