import {useState, useRef, useCallback, useEffect} from 'react';

interface ProductGalleryProps {
  images: string[];
  title: string;
  badge?: string;
}

const ZoomIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="11" y1="8" x2="11" y2="14" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
);

const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 6 15 12 9 18" />
  </svg>
);

export function ProductGallery({images, title, badge}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({x: 50, y: 50});
  const [isMobile, setIsMobile] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !mainRef.current) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({x, y});
  };

  const handleMainClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    // Don't toggle zoom if clicking on an arrow or dot
    const target = e.target as HTMLElement;
    if (target.closest('.gallery-arrow') || target.closest('.gallery-dot')) return;
    setZoomed((z) => !z);
  };

  const changeTo = useCallback((newIndex: number) => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveIndex(newIndex);
      setTimeout(() => setTransitioning(false), 50);
    }, 150);
  }, [transitioning]);

  const goNext = useCallback(() => {
    changeTo((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, changeTo]);

  const goPrev = useCallback(() => {
    changeTo((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, changeTo]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <div className="product-gallery">
      {/* Main Image */}
      <div
        className={`product-gallery-main${zoomed && !isMobile ? ' zoomed' : ''}${transitioning ? ' gallery-transitioning' : ''}`}
        ref={mainRef}
        onMouseMove={handleMouseMove}
        onClick={handleMainClick}
        onMouseLeave={() => setZoomed(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="img"
        aria-label={`${title} - Image ${activeIndex + 1} of ${images.length}`}
      >
        <img
          src={images[activeIndex]}
          alt={`${title} - Image ${activeIndex + 1}`}
          key={activeIndex}
          className="gallery-main-img"
          style={zoomed && !isMobile ? {transformOrigin: `${mousePos.x}% ${mousePos.y}%`} : undefined}
        />

        {/* Badge overlay */}
        {badge && (
          <div className="gallery-badge">
            {badge}
          </div>
        )}

        {/* Image counter badge */}
        <div className="gallery-counter">
          {activeIndex + 1} / {images.length}
        </div>

        {/* Zoom hint (desktop only) */}
        {!isMobile && (
          <div className="gallery-zoom-hint">
            <ZoomIcon />
          </div>
        )}

        {/* Navigation arrows — always visible on mobile */}
        {images.length > 1 && (
          <>
            <button className="gallery-arrow gallery-arrow-left" onClick={(e) => { e.stopPropagation(); goPrev(); }} aria-label="Previous image">
              <ChevronLeft />
            </button>
            <button className="gallery-arrow gallery-arrow-right" onClick={(e) => { e.stopPropagation(); goNext(); }} aria-label="Next image">
              <ChevronRight />
            </button>
          </>
        )}

        {/* Dot indicators (mobile) */}
        {images.length > 1 && isMobile && (
          <div className="gallery-dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`gallery-dot${activeIndex === i ? ' active' : ''}`}
                onClick={(e) => { e.stopPropagation(); changeTo(i); }}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="product-gallery-thumbs">
          {images.map((img, i) => (
            <button
              key={i}
              className={`product-gallery-thumb${activeIndex === i ? ' active' : ''}`}
              onClick={() => changeTo(i)}
              aria-label={`View image ${i + 1}`}
            >
              <img src={img} alt={`${title} thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
