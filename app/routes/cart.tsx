import type {MetaFunction} from '@remix-run/react';
import {Link} from '@remix-run/react';

export const meta: MetaFunction = () => {
  return [{title: 'Cart — PawSolve'}];
};

export default function CartPage() {
  return (
    <div className="cart-page">
      <div className="container" style={{textAlign: 'center', maxWidth: '480px'}}>
        <h1 className="section-title">Your Cart</h1>
        <p className="section-subtitle" style={{margin: '0 auto 2rem'}}>
          Use the cart icon in the header to manage your items.
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
