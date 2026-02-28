import {Link, useParams} from '@remix-run/react';
import type {MetaFunction} from '@remix-run/react';
import {COLLECTIONS, getProductsByCollection} from '~/lib/constants';
import {ProductCard} from '~/components/FeaturedProducts';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const meta: MetaFunction = ({params}) => {
  const handle = params.handle as string;
  const collection = COLLECTIONS[handle as keyof typeof COLLECTIONS];
  return [
    {title: collection ? `${collection.title} — PawSolve` : 'Collection — PawSolve'},
    {name: 'description', content: collection?.description || 'Explore our collection of dog enrichment toys.'},
  ];
};

export default function CollectionPage() {
  const {handle} = useParams();
  const collectionKey = handle as 'snuffling-station' | 'cognitive-canine';
  const collection = COLLECTIONS[collectionKey];

  if (!collection) {
    return (
      <div className="error-page">
        <div className="error-code">404</div>
        <h2>Collection Not Found</h2>
        <p>Sorry, we couldn't find that collection.</p>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const products = getProductsByCollection(collectionKey);

  return (
    <section className="collection-page">
      <div className="container">
        {/* Hero */}
        <div className="collection-hero">
          <div className="section-label">
            {collectionKey === 'snuffling-station' ? 'Snuffle Mats' : 'Puzzle Toys'}
          </div>
          <h1 className="section-title">{collection.title}</h1>
          <p className="section-subtitle" style={{margin: '0 auto'}}>
            {collection.description}
          </p>
          <div className="collection-features">
            {collection.features.slice(0, 3).map((feature, i) => (
              <div className="collection-feature" key={i}>
                <CheckIcon />
                <span>{feature.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <p className="shop-results-count">{products.length} products</p>
        <div className="products-grid" style={{gridTemplateColumns: `repeat(${Math.min(products.length, 4)}, 1fr)`}}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div style={{textAlign: 'center', padding: '4rem 0'}}>
          <h2 className="section-title">Ready to Transform Your Dog's Day?</h2>
          <p className="section-subtitle" style={{margin: '0 auto 2rem'}}>
            Join 2,800+ happy pet parents. Free shipping over $50.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <Link to="/shop" className="btn btn-primary btn-lg">Shop All Products</Link>
            <Link to="/pages/our-story" className="btn btn-secondary btn-lg">Our Story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
