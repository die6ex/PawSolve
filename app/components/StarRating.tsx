const StarFilled = ({size = 14}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const StarEmpty = ({size = 14}: {size?: number}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export function StarRating({rating, size = 14}: {rating: number; size?: number}) {
  const full = Math.floor(rating);
  const empty = 5 - full;

  return (
    <span className="star-rating">
      {[...Array(full)].map((_, i) => (
        <span className="star-filled" key={`f-${i}`}><StarFilled size={size} /></span>
      ))}
      {[...Array(empty)].map((_, i) => (
        <span className="star-empty" key={`e-${i}`}><StarEmpty size={size} /></span>
      ))}
    </span>
  );
}
