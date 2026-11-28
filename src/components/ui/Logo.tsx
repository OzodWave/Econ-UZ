import Link from "next/link";

/** Wordmark: serif "Econ" + mono "uz" tag. No icon box, no gradient. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-baseline gap-1.5 ${className}`} aria-label="EconUz — bosh sahifa">
      <span className="font-display text-[26px] leading-none text-ink">Econ</span>
      <span className="font-mono text-[11px] font-medium uppercase tracking-wider leading-none px-1.5 py-1 rounded-[5px] bg-ink text-paper group-hover:bg-brand transition-colors">
        uz
      </span>
    </Link>
  );
}
