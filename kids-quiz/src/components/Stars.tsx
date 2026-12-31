export function Stars({ earned, className = '' }: { earned: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${earned} of 3 stars`}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className="size-[1em]" aria-hidden="true">
          <path
            d="M12 2.2l3 6.2 6.8.9-5 4.7 1.3 6.8L12 17.5l-6.1 3.3 1.3-6.8-5-4.7 6.8-.9z"
            strokeWidth="1.6"
            strokeLinejoin="round"
            className={n <= earned ? 'fill-sun stroke-sun-deep' : 'fill-white stroke-ink/30'}
          />
        </svg>
      ))}
    </span>
  )
}
