const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const LeafIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 8c.7-1 1.5-2.5 2-4-.5.5-2.5 1-4 1-1 0-2.5-.5-3-1-.5.5-1 2-1 3 0 2 1.5 3 3 3s2.5-1 3-2z" />
    <path d="M6 16c-1.5 0-3-.5-4-1.5 1 .5 2.5.5 3.5 0 1-.5 2-2 2-3.5 0-1-.5-2-1-2.5 1-.5 2.5-.5 3.5 0 1.5.5 2.5 2 2.5 3.5 0 2.5-2.5 4-6.5 4z" />
    <path d="M12 22V8" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
);

const items = [
  {icon: ShieldIcon, text: 'Vet-Approved & Safe'},
  {icon: TruckIcon, text: 'Free Shipping $50+'},
  {icon: LeafIcon, text: 'Eco-Friendly Materials'},
  {icon: HeartIcon, text: 'Made With Love'},
  {icon: StarIcon, text: '4.9★ Average Rating'},
  {icon: RefreshIcon, text: '30-Day Returns'},
];

export function TrustBar() {
  const doubled = [...items, ...items];

  return (
    <div className="trust-bar">
      <div className="trust-bar-inner">
        {doubled.map((item, i) => (
          <div className="trust-item" key={i}>
            <div className="trust-item-icon">
              <item.icon />
            </div>
            <span className="trust-item-text">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
