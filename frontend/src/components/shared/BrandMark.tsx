import { cn } from "../../lib/cn";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { mark: "size-6", word: "text-[15px]" },
  md: { mark: "size-7", word: "text-base" },
  lg: { mark: "size-8", word: "text-lg" },
};

/**
 * The Kadence mark: a K whose upper arm is three rising beats, the last one warm.
 * Fixed brand colours (jade tile, orange beat) so it reads the same in both themes.
 * Keep in sync with public/favicon.svg.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("shrink-0", className)} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0D8273" />
      <g transform="translate(-0.8 0.6)">
        <rect x="8.5" y="7" width="4.6" height="18" rx="2.3" fill="#fff" />
        <path d="M16.1 17.2 L22.4 23" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="16.8" cy="12.6" r="1.45" fill="#fff" />
        <circle cx="19.8" cy="9.95" r="1.8" fill="#fff" />
        <circle cx="22.9" cy="7.2" r="2.15" fill="#FFA45C" />
      </g>
    </svg>
  );
}

/** Mark plus wordmark. */
export function BrandMark({ size = "md" }: BrandMarkProps) {
  const s = sizes[size];
  return (
    <div className="flex items-center gap-2">
      <LogoMark className={s.mark} />
      <span className={`font-semibold tracking-tight text-text ${s.word}`}>Kadence</span>
    </div>
  );
}
