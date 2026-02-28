import {useState} from 'react';
import {Link} from '@remix-run/react';
import type {Product} from '~/lib/constants';
import {formatPrice, getSavingsPercent, REVIEWS} from '~/lib/constants';

interface ProductFormProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
}

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const TruckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
);

const StarFilled = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const FireIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const CartPlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="12" y1="10" x2="12" y2="18" />
    <line x1="8" y1="14" x2="16" y2="14" />
  </svg>
);

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export function ProductForm({product, onAddToCart}: ProductFormProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [stockLeft] = useState(() => Math.floor(Math.random() * 8) + 5);
  const [viewers] = useState(() => Math.floor(Math.random() * 20) + 12);
  const savings = product.compareAtPrice
    ? getSavingsPercent(product.price, product.compareAtPrice)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  // Pick a relevant review snippet
  const miniReview = REVIEWS[0];

  return (
    <div className="product-details">
      {/* Badge + Social Proof Pill */}
      <div className="product-top-row">
        {product.badge && (
          <span className={`badge product-tag ${product.badge === 'NEW' ? 'badge-new' : 'badge-primary'}`}>
            {product.badge}
          </span>
        )}
        <span className="product-social-pill">
          <EyeIcon /> {viewers} people viewing this now
        </span>
      </div>

      {/* Title */}
      <h1 className="product-title">{product.name}</h1>

      {/* Tagline */}
      <p className="product-tagline">{product.tagline}</p>

      {/* Rating row — links to reviews */}
      <Link to="/pages/reviews" className="product-rating-row">
        <div className="product-rating-stars">
          {[...Array(5)].map((_, i) => <StarFilled key={i} />)}
        </div>
        <span className="product-rating-text">
          {product.rating} ({product.reviewCount.toLocaleString()} reviews)
        </span>
      </Link>

      {/* Price Block with prominent savings */}
      <div className="product-price-block">
        <div className="product-price-row">
          <span className="product-price-current">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <>
              <span className="product-price-compare">{formatPrice(product.compareAtPrice)}</span>
              <span className="product-price-save">Save {savings}% — You save {formatPrice(product.compareAtPrice - product.price)}</span>
            </>
          )}
        </div>
        {product.price >= 50 ? (
          <p className="product-shipping-note product-shipping-free">
            <TruckIcon /> <strong>FREE shipping</strong> on this order
          </p>
        ) : (
          <p className="product-shipping-note">
            <TruckIcon /> Add {formatPrice(50 - product.price)} more for free shipping
          </p>
        )}
      </div>

      {/* Hook / Urgency + Low Stock */}
      <div className="product-urgency">
        <div className="product-urgency-item">
          <FireIcon />
          <span>{product.hook}</span>
        </div>
        <div className="product-urgency-item product-urgency-stock">
          <span className="stock-dot" />
          <span>Only <strong>{stockLeft} left</strong> in stock — order soon</span>
        </div>
        <div className="product-urgency-item">
          <ClockIcon />
          <span>Order within 2 hrs for <strong>next-day dispatch</strong></span>
        </div>
      </div>

      {/* Product-specific benefits */}
      <div className="product-benefits">
        <div className="product-benefits-title">Why you&apos;ll love it:</div>
        {product.benefits.map((benefit, i) => (
          <div className="product-benefit" key={i}>
            <CheckIcon />
            <span>{benefit}</span>
          </div>
        ))}
      </div>

      {/* Quantity + Add to Cart */}
      <div className="product-purchase-section">
        <div className="product-qty-row">
          <div className="product-quantity">
            <label>Qty</label>
            <div className="qty-selector">
              <button
                className="qty-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                className="qty-btn"
                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            className={`product-add-to-cart${addedToCart ? ' added' : ''}`}
            onClick={handleAddToCart}
            disabled={addedToCart}
          >
            {addedToCart ? (
              <>
                <CheckIcon /> Added to Cart!
              </>
            ) : (
              <>
                <CartPlusIcon /> Add to Cart — {formatPrice(product.price * quantity)}
              </>
            )}
          </button>
        </div>

        {/* Express Checkout */}
        <button className="product-express" onClick={handleAddToCart}>
          <LockIcon /> Buy Now · Express Checkout
        </button>

        {/* Bought recently social proof */}
        <div className="product-bought-recently">
          🔥 <strong>1,247 sold</strong> in the last 30 days
        </div>
      </div>

      {/* Mini testimonial */}
      <div className="product-mini-testimonial">
        <div className="product-mini-testimonial-stars">
          {[...Array(5)].map((_, i) => <StarFilled key={i} />)}
        </div>
        <p>&ldquo;{miniReview.text}&rdquo;</p>
        <span className="product-mini-testimonial-author">— {miniReview.name}, Verified Buyer</span>
      </div>

      {/* Trust Signals */}
      <div className="product-trust-row">
        <div className="product-trust-item">
          <TruckIcon />
          <span>Free Shipping 50+</span>
        </div>
        <div className="product-trust-item">
          <RefreshIcon />
          <span>30-Day Returns</span>
        </div>
        <div className="product-trust-item">
          <ShieldIcon />
          <span>Secure Checkout</span>
        </div>
        <div className="product-trust-item">
          <HeartIcon />
          <span>Vet-Approved</span>
        </div>
      </div>

      {/* Satisfaction guarantee */}
      <div className="product-guarantee">
        <ShieldIcon />
        <div>
          <strong>100% Satisfaction Guarantee</strong>
          <p>If your pup isn&apos;t happy, we&apos;ll refund you — no questions asked.</p>
        </div>
      </div>

      {/* Payment methods */}
      <div className="product-payment-methods">
        <LockIcon /> Secure checkout · Visa · Mastercard · Amex · PayPal
      </div>
    </div>
  );
}
