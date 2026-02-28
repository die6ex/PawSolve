import {useState} from 'react';
import type {MetaFunction} from '@remix-run/react';
import {PRODUCTS} from '~/lib/constants';
import {ProductCard} from '~/components/FeaturedProducts';
import {EmailCapture} from '~/components/EmailCapture';

export const meta: MetaFunction = () => {
  return [
    {title: 'Shop All — PawSolve'},
    {name: 'description', content: 'Browse our complete collection of vet-approved snuffle mats and puzzle toys.'},
  ];
};

export default function ShopPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'snuffling-station' | 'cognitive-canine'>('all');

  const filtered =
    activeTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.collection === activeTab);

  return (
    <>
      <section className="shop-page">
        <div className="container">
          <div className="shop-header">
            <div className="section-label">Our Products</div>
            <h1 className="section-title">Shop All Enrichment Toys</h1>
            <p className="section-subtitle" style={{margin: '0 auto'}}>
              Every toy is vet-approved, science-backed, and designed for maximum enrichment.
            </p>
          </div>

          <div className="shop-tabs">
            <button
              className={`shop-tab${activeTab === 'all' ? ' active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Products
            </button>
            <button
              className={`shop-tab${activeTab === 'snuffling-station' ? ' active' : ''}`}
              onClick={() => setActiveTab('snuffling-station')}
            >
              Snuffling Station
            </button>
            <button
              className={`shop-tab${activeTab === 'cognitive-canine' ? ' active' : ''}`}
              onClick={() => setActiveTab('cognitive-canine')}
            >
              Cognitive Canine
            </button>
          </div>

          <p className="shop-results-count">{filtered.length} products</p>

          <div className="products-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <EmailCapture />
    </>
  );
}
