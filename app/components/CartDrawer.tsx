import {Link} from '@remix-run/react';
import type {Product} from '~/lib/constants';
import {formatPrice} from '~/lib/constants';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const BagIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export function CartDrawer({open, onClose, items, onUpdateQuantity, onRemove}: CartDrawerProps) {
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <div className={`cart-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer${open ? ' open' : ''}`}>
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">
            Your Cart
            <span className="cart-drawer-count">({totalItems})</span>
          </h2>
          <button className="cart-drawer-close" onClick={onClose} aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer-empty">
            <BagIcon />
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any enrichment toys yet.</p>
            <Link to="/shop" className="btn btn-primary" onClick={onClose}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {items.map((item) => (
                <div className="cart-item" key={item.product.id}>
                  <div className="cart-item-image">
                    <img src={item.product.images[0]} alt={item.product.name} />
                  </div>
                  <div className="cart-item-details">
                    <span className="cart-item-name">{item.product.name}</span>
                    <span className="cart-item-price">{formatPrice(item.product.price)}</span>
                    <div className="cart-item-quantity">
                      <button
                        className="cart-qty-btn"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="cart-item-qty-value">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        className="cart-item-remove"
                        onClick={() => onRemove(item.product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <div className="cart-subtotal">
                <span className="cart-subtotal-label">Subtotal</span>
                <span className="cart-subtotal-value">{formatPrice(subtotal)}</span>
              </div>
              <button className="cart-checkout-btn" onClick={() => alert('Checkout coming soon! This is a demo store.')}>
                Checkout
              </button>
              <p className="cart-shipping-note">Free shipping on orders over $50</p>
            </div>
          </>
        )}
      </div>
    </>
  );
}
