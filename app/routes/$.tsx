import {type MetaFunction} from '@shopify/remix-oxygen';
import {Link} from '@remix-run/react';

export const meta: MetaFunction = () => {
  return [
    {title: 'Page Not Found | PawSolve'},
  ];
};

export default function CatchAll() {
  return (
    <div className="error-page">
      <h1>Page Not Found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">
        Return Home
      </Link>
    </div>
  );
}
