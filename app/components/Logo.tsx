import { useId } from "react";

// AS Business Group mark.
// The A is a highland peak (Ethiopian origin, steady growth); the S is a trade
// route that winds out of it and ends in an arrow pointing to world markets.
const S_PATH = "M7 75 C38 75 62 70 62 59 C62 48 38 50 38 38 C38 26 58 20 81 18.2";

export function LogoMark({
  size = 40,
  tone = "light",
  className,
}: {
  size?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const peak = tone === "dark" ? "#ffffff" : "#134E3A";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <mask id={`cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="#fff" />
          <path d={S_PATH} stroke="#000" strokeWidth="19" strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d="M11 93 L46 9 L81 93"
        stroke={peak}
        strokeWidth="13"
        strokeLinejoin="round"
        mask={`url(#cut-${id})`}
      />
      <path d={S_PATH} stroke="#E3A21A" strokeWidth="10" strokeLinecap="round" />
      <path d="M79 6.5 L97 17 L80 29.5 Z" fill="#E3A21A" stroke="#E3A21A" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const text = tone === "dark" ? "text-white" : "text-ink";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={38} tone={tone} />
      <span className={`leading-none ${text}`}>
        <span className="block font-display text-[1.15rem] font-bold tracking-[-0.01em]">AS Business Group</span>
        <span className={`mt-1 block text-[0.7rem] tracking-[0.08em] ${tone === "dark" ? "text-white/60" : "text-muted"}`}>
          Trade · Industry · Travel
        </span>
      </span>
    </span>
  );
}
