import type {MetaFunction} from '@remix-run/react';
import {Link} from '@remix-run/react';

export const meta: MetaFunction = () => {
  return [
    {title: 'Our Story — PawSolve'},
    {name: 'description', content: 'Learn how PawSolve was born from a love of dogs and a passion for science-backed enrichment.'},
  ];
};

export default function OurStoryPage() {
  return (
    <div className="story-page">
      {/* Dark Hero Banner */}
      <div className="story-hero">
        <div className="container">
          <div className="section-label" style={{justifyContent: 'center'}}>Our Story</div>
          <h1 className="section-title">
            Born From Love,<br />Built With Science
          </h1>
          <p className="section-subtitle">
            How a bored beagle named Wuffles inspired a mission to make every dog&apos;s life richer, calmer, and more joyful.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Section 1 */}
        <div className="story-grid">
          <div className="story-image">
            <img src="/images/brand/wuffles.png" alt="Wuffles, the PawSolve mascot" />
          </div>
          <div className="story-content">
            <div className="story-eyebrow">Chapter One</div>
            <h3>It Started With a Bored Beagle</h3>
            <p>
              PawSolve began in 2022 when our founder watched their rescue beagle, Wuffles,
              pace the house endlessly during work-from-home days. Walks weren&apos;t enough.
              Standard toys lasted minutes.
            </p>
            <div className="story-highlight">
              &ldquo;Dogs need mental stimulation just as much as physical exercise — that&apos;s the insight that changed everything.&rdquo;
            </div>
            <p>
              The products on the market were either poorly made, overpriced, or not designed
              with real behavioral science in mind. We knew we could do better.
            </p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="story-grid reverse">
          <div className="story-image">
            <img src="/images/brand/doodle-dog.jpg" alt="Happy dog with enrichment toy" />
          </div>
          <div className="story-content">
            <div className="story-eyebrow">Chapter Two</div>
            <h3>Science Meets Heart</h3>
            <p>
              We partnered with veterinary behaviorists and canine cognition researchers to
              understand exactly what makes enrichment effective. The result? Products that
              activate your dog&apos;s seeking system — releasing dopamine and reducing cortisol.
            </p>
            <p>
              Every PawSolve product is designed around three principles: <strong>engage
              natural instincts</strong>, <strong>progressive difficulty</strong>, and{' '}
              <strong>lasting durability</strong>.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="story-values">
          <div className="story-value">
            <div className="story-value-icon">🧠</div>
            <h4>Science-Backed</h4>
            <p>Designed with veterinary behaviorists and backed by canine cognition research.</p>
          </div>
          <div className="story-value">
            <div className="story-value-icon">🌱</div>
            <h4>Eco-Conscious</h4>
            <p>Sustainable materials and eco-friendly packaging because we love the planet too.</p>
          </div>
          <div className="story-value">
            <div className="story-value-icon">❤️</div>
            <h4>Community-First</h4>
            <p>10,000+ happy pet parents. 1% of revenue donated to dog rescue organizations.</p>
          </div>
        </div>

        {/* CTA */}
        <div style={{textAlign: 'center', padding: 'var(--space-6) 0 0'}}>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Shop Our Collection
          </Link>
        </div>
      </div>
    </div>
  );
}
