type Props = {
  rating: number;
  showNumber?: boolean;
};

export default function StarRating({ rating, showNumber = true }: Props) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.3;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <span className="inline-flex items-center gap-1" aria-label={`評価: ${rating}点（5点満点）`}>
      <span className="flex gap-0.5 text-gold">
        {Array.from({ length: full }, (_, i) => (
          <svg key={`f${i}`} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
            <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.5.91-5.33L2.27 6.62l5.34-.78z" />
          </svg>
        ))}
        {hasHalf && (
          <svg className="h-4 w-4" viewBox="0 0 20 20">
            <defs>
              <linearGradient id={`half-${rating}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#half-${rating})`}
              d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.5.91-5.33L2.27 6.62l5.34-.78z"
            />
          </svg>
        )}
        {Array.from({ length: empty }, (_, i) => (
          <svg key={`e${i}`} className="h-4 w-4 fill-gray-200" viewBox="0 0 20 20">
            <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.33L10 13.27l-4.77 2.5.91-5.33L2.27 6.62l5.34-.78z" />
          </svg>
        ))}
      </span>
      {showNumber && (
        <span className="ml-1 font-accent text-base font-semibold text-charcoal">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}
