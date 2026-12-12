/** Green square with a white W, next to the two-line name. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" className={onDark ? "fill-green" : "fill-green-ink"} />
        <path
          d="M9 12.5l4.6 15L20 17l6.4 10.5L31 12.5"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={onDark ? "stroke-navy" : "stroke-white"}
        />
      </svg>
      <span className={`leading-tight ${onDark ? "text-white" : "text-navy"}`}>
        <span className="block text-lg font-bold tracking-tight">WPS Services</span>
        <span className={`block text-xs font-semibold ${onDark ? "text-on-navy" : "text-muted"}`}>for UAE Companies</span>
        <span className="sr-only"> – back to top</span>
      </span>
    </a>
  );
}
