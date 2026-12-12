import { site } from "@/lib/site";

/** Green square with a white S, next to the company name and what it offers. */
export function Logo({ onDark = false, href = "#top" }: { onDark?: boolean; href?: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" className={onDark ? "fill-green" : "fill-green-ink"} />
        <path
          d="M27 14C25.5 11.6 23 10.5 20 10.5c-4 0-7 2-7 5 0 6.5 14.5 3 14.5 9.5 0 3-3 5-7.5 5-3.5 0-6-1.2-7.5-3.8"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={onDark ? "stroke-navy" : "stroke-white"}
        />
      </svg>
      <span className={`leading-tight ${onDark ? "text-white" : "text-navy"}`}>
        <span className="block text-lg font-bold tracking-tight">{site.name}</span>
        <span className={`block text-xs font-semibold ${onDark ? "text-on-navy" : "text-muted"}`}>WPS Services for UAE Companies</span>
        <span className="sr-only">{href === "#top" ? " – back to top" : " – home"}</span>
      </span>
    </a>
  );
}
