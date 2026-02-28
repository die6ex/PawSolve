import type {MetaFunction} from '@remix-run/react';
import {Link} from '@remix-run/react';

export const meta: MetaFunction = () => {
  return [{title: 'My Account — PawSolve'}];
};

export default function AccountPage() {
  return (
    <div className="account-page">
      <div className="container">
        <div className="account-card">
          <h1 className="section-title" style={{textAlign: 'center'}}>My Account</h1>
          <p className="section-subtitle" style={{textAlign: 'center'}}>
            Account features coming soon. In the meantime, keep exploring our products!
          </p>
          <div style={{textAlign: 'center', marginTop: '2rem'}}>
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
