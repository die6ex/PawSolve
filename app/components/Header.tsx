import {useState, useEffect} from 'react';
import {Link, useLocation} from '@remix-run/react';
import {NAV_LINKS} from '~/lib/constants';

interface HeaderProps {
  cartCount?: number;
  onCartOpen?: () => void;
}

/* ── SVG Icon Components ── */
const PawIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
    <path d="M7.5 6.5C8.3 6.5 9 7.2 9 8s-.7 1.5-1.5 1.5S6 8.8 6 8s.7-1.5 1.5-1.5z" />
    <path d="M16.5 6.5c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5S15 8.8 15 8s.7-1.5 1.5-1.5z" />
    <path d="M5 11c.8 0 1.5.7 1.5 1.5S5.8 14 5 14s-1.5-.7-1.5-1.5S4.2 11 5 11z" />
    <path d="M19 11c.8 0 1.5.7 1.5 1.5S19.8 14 19 14s-1.5-.7-1.5-1.5S18.2 11 19 11z" />
    <path d="M12 14c-2 2-4 3.5-4 5 0 1.1 1.8 2 4 2s4-.9 4-2c0-1.5-2-3-4-5z" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="16" y2="12" />
    <line x1="4" y1="17" x2="12" y2="17" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const mobileNavIcons: Record<string, string> = {
  '/shop': '🛍️',
  '/collections/snuffling-station': '👃',
  '/collections/cognitive-canine': '🧩',
  '/pages/our-story': '📖',
  '/pages/reviews': '⭐',
  '/pages/contact': '💬',
};

export function Header({cartCount = 0, onCartOpen}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="header-inner">
          {/* Left: Menu (mobile) + Logo */}
          <div className="header-left">
            <button
              className="header-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>

            <Link to="/" className="header-logo" aria-label="PawSolve Home">
              <div className="header-logo-icon">
                <PawIcon />
              </div>
              <span className="header-logo-text">
                Paw<span>Solve</span>
              </span>
            </Link>
          </div>

          {/* Center: Navigation */}
          <nav className="header-nav" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`header-nav-link${isActive(link.href) ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="header-actions">
            <Link to="/search" className="header-action-btn" aria-label="Search products">
              <SearchIcon />
            </Link>
            <Link to="/account" className="header-action-btn header-action-user" aria-label="My account">
              <UserIcon />
            </Link>
            <button
              className="header-action-btn header-cart-btn"
              onClick={onCartOpen}
              aria-label={`Cart${cartCount > 0 ? ` (${cartCount} items)` : ''}`}
            >
              <CartIcon />
              {cartCount > 0 && (
                <span className="header-cart-count">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-nav-overlay${mobileMenuOpen ? ' open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Panel */}
      <nav className={`mobile-nav${mobileMenuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        <div className="mobile-nav-header">
          <Link to="/" className="header-logo" onClick={() => setMobileMenuOpen(false)}>
            <div className="header-logo-icon">
              <PawIcon />
            </div>
            <span className="header-logo-text">
              Paw<span>Solve</span>
            </span>
          </Link>
          <button
            className="mobile-nav-close"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mobile-nav-links">
          <div className="mobile-nav-section-label">Shop</div>
          {NAV_LINKS.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`mobile-nav-link${isActive(link.href) ? ' active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="mobile-nav-link-icon">{mobileNavIcons[link.href] || '🐾'}</span>
              <span className="mobile-nav-link-text">{link.label}</span>
              <ChevronRightIcon />
            </Link>
          ))}

          <div className="mobile-nav-divider" />
          <div className="mobile-nav-section-label">About</div>
          {NAV_LINKS.slice(3).map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`mobile-nav-link${isActive(link.href) ? ' active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="mobile-nav-link-icon">{mobileNavIcons[link.href] || '🐾'}</span>
              <span className="mobile-nav-link-text">{link.label}</span>
              <ChevronRightIcon />
            </Link>
          ))}
        </div>

        <div className="mobile-nav-footer">
          <Link
            to="/search"
            className="mobile-nav-footer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <SearchIcon />
            Search Products
          </Link>
          <Link
            to="/account"
            className="mobile-nav-footer-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            <UserIcon />
            My Account
          </Link>
          <button
            className="btn btn-primary mobile-nav-cart-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onCartOpen?.();
            }}
          >
            <CartIcon />
            View Cart {cartCount > 0 && `(${cartCount})`}
          </button>
        </div>
      </nav>
    </>
  );
}
