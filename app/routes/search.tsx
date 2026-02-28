import {useState} from 'react';
import type {MetaFunction} from '@remix-run/react';
import {PRODUCTS} from '~/lib/constants';
import {ProductCard} from '~/components/FeaturedProducts';

export const meta: MetaFunction = () => {
  return [{title: 'Search — PawSolve'}];
};

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = query.length > 1
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.tagline.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <div className="search-page">
      <div className="container">
        <h1 className="section-title" style={{textAlign: 'center'}}>Search Products</h1>

        <form className="search-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for snuffle mats, puzzle toys..."
            className="search-input"
            autoFocus
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {query.length > 1 && (
          <p className="shop-results-count">
            {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
          </p>
        )}

        <div className="products-grid" style={{gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))'}}>
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {query.length > 1 && results.length === 0 && (
          <div style={{textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-secondary)'}}>
            <p style={{fontSize: 'var(--text-lg)', marginBottom: '0.5rem'}}>No products found</p>
            <p>Try a different search term or browse our collections.</p>
          </div>
        )}
      </div>
    </div>
  );
}
