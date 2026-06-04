import type { ReactNode } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// Interlocking rings — two people overlapping. Coral + teal.
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle
        cx="12.5"
        cy="16"
        r="7"
        fill="none"
        stroke="#f4566b"
        strokeWidth="2.4"
      />
      <circle
        cx="19.5"
        cy="16"
        r="7"
        fill="none"
        stroke="#11a89b"
        strokeWidth="2.4"
      />
    </svg>
  );
}

export const SearchIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" />
  </svg>
);

export const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronRight = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const Close = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Menu = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Heart = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M12 20s-7-4.3-9.3-9C1.3 8.3 2.6 5 6 5c2 0 3.2 1.2 4 2.5C10.8 6.2 12 5 14 5c3.4 0 4.7 3.3 3.3 6-2.3 4.7-9.3 9-9.3 9z" />
  </svg>
);

export const Rings = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <circle cx="9.5" cy="12" r="6" />
    <circle cx="14.5" cy="12" r="6" />
  </svg>
);

// Difference glyphs keyed by emoji field
const DIFF_ICONS: Record<string, ReactNode> = {
  clock: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  coffee: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...base}>
      <path d="M5 9h11v5a4 4 0 01-4 4H9a4 4 0 01-4-4V9z" />
      <path d="M16 10h2.5a2.5 2.5 0 010 5H16" />
      <path d="M8 3c-.5 1 .5 1.6 0 2.6M11.5 3c-.5 1 .5 1.6 0 2.6" />
    </svg>
  ),
  thermo: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...base}>
      <path d="M10 13.5V6a2 2 0 014 0v7.5a4 4 0 11-4 0z" />
      <path d="M12 9v5.5" />
    </svg>
  ),
  spice: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...base}>
      <path d="M8 14a4 4 0 008 0c0-3-2-5-2-8 0 0-2 1-2 3-1-1-1-3-1-3-2 2-1 5-1 8z" />
    </svg>
  ),
  stress: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...base}>
      <path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z" />
    </svg>
  ),
  plate: (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...base}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  ),
};

export function DiffIcon({ emoji, size }: { emoji?: string; size?: number }) {
  const node = DIFF_ICONS[emoji ?? ""] ?? DIFF_ICONS.clock;
  if (!size) return <>{node}</>;
  return (
    <span
      style={{
        display: "grid",
        placeItems: "center",
        width: size,
        height: size,
      }}
    >
      {node}
    </span>
  );
}
