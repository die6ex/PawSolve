import {Link} from '@remix-run/react';

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A5.5 5.5 0 0 0 4 7.5c0 1.5.6 2.8 1.5 3.8A5.5 5.5 0 0 0 4 15c0 3 2.5 5.5 5.5 5.5.9 0 1.7-.2 2.5-.6.8.4 1.6.6 2.5.6 3 0 5.5-2.5 5.5-5.5 0-1.5-.5-2.9-1.5-3.8A5.5 5.5 0 0 0 20 7.5 5.5 5.5 0 0 0 14.5 2c-.9 0-1.7.2-2.5.6A5.5 5.5 0 0 0 9.5 2z" />
    <path d="M12 2v20" />
  </svg>
);

const SmileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const NoseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export function ProblemSection() {
  const problems = [
    {
      icon: BrainIcon,
      title: 'Mental Stimulation',
      desc: '15 minutes of sniffing provides the equivalent mental workout of a 1-hour walk.',
    },
    {
      icon: SmileIcon,
      title: 'Anxiety & Stress Relief',
      desc: 'Enrichment play reduces cortisol levels by up to 40%, creating a calmer, happier pup.',
    },
    {
      icon: NoseIcon,
      title: 'Natural Instinct',
      desc: 'Dogs have 300 million scent receptors. Our toys engage their most powerful sense.',
    },
  ];

  return (
    <section className="problem-section">
      <div className="container">
        <div className="problem-grid">
          <div className="problem-image">
            <img
              src="/images/brand/doodle-dog.jpg"
              alt="Doodle dog needing mental stimulation"
              loading="lazy"
            />
          </div>

          <div className="problem-content">
            <div className="section-label">The Problem</div>
            <h2 className="section-title">Your Dog's Brain Needs More Than Walks</h2>
            <p className="section-subtitle">
              Dogs were bred for complex tasks — yet most spend 90% of their day
              without mental stimulation. The result? Anxiety, destructive chewing,
              and an unhappy pup.
            </p>

            <div className="problem-list">
              {problems.map((item, i) => (
                <div className="problem-item" key={i}>
                  <div className="problem-item-icon">
                    <item.icon />
                  </div>
                  <div className="problem-item-text">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{marginTop: 'var(--space-8)'}}>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
