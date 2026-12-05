import { Link } from "react-router";
import { site } from "~/lib/site";

// The name, with the "о" of "Персон" left as an empty ring: a face that belongs to nobody in particular.
// Sized by font-size, so it scales with whatever text class it is given.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-display font-semibold tracking-[-0.03em] ${className}`} aria-label={site.name} role="img">
      <span aria-hidden>БезПерс</span>
      <span
        aria-hidden
        className="mx-[0.035em] inline-block size-[0.56em] translate-y-[0.02em] rounded-full border-[0.135em] border-primary"
      />
      <span aria-hidden>н</span>
    </span>
  );
}

// The ring alone, on a terracotta tile: the favicon and the avatar on social cards.
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="16" fill="var(--primary)" />
      <circle cx="32" cy="32" r="14" fill="none" stroke="var(--bg)" strokeWidth="7" />
    </svg>
  );
}

export function Logo({ className = "text-[26px]" }: { className?: string }) {
  return (
    <Link to="/" aria-label={`${site.name}, на головну`} className="inline-flex">
      <Wordmark className={className} />
    </Link>
  );
}
