import {useState, useEffect} from 'react';

const MESSAGES = [
  '🐾 Free Shipping on Orders $50+',
  '⭐ 4.9/5 Stars — 2,800+ Happy Pups',
  '🎁 15% Off Your First Order — Code: PAWLOVE',
  '🧠 Vet-Approved Enrichment Toys',
];

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const dismissed = localStorage.getItem('pawsolve-announcement-dismissed');
    if (dismissed === 'true') setVisible(false);
  }, []);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem('pawsolve-announcement-dismissed', 'true');
  };

  if (!visible) return null;

  return (
    <div className="announcement-bar">
      <div className="announcement-content">
        {[...MESSAGES, ...MESSAGES].map((msg, i) => (
          <span key={i}>{msg}</span>
        ))}
        {[...MESSAGES, ...MESSAGES].map((msg, i) => (
          <span key={`dup-${i}`}>{msg}</span>
        ))}
      </div>
      <button className="announcement-close" onClick={dismiss} aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
