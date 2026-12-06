import { Link } from "react-router-dom";

export function LogoMark({
  size = 40,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="dmc-play"
          x1="28"
          y1="22"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0b9bc2" />
          <stop offset="1" stopColor="#ff5c5c" />
        </linearGradient>
        <linearGradient
          id="dmc-ring"
          x1="4"
          y1="4"
          x2="60"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0b9bc2" />
          <stop offset="1" stopColor="#ff5c5c" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="58" height="58" rx="17" fill="#071119" />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="17"
        stroke="url(#dmc-ring)"
        strokeWidth="2"
      />
      <path
        d="M25 19L13 32l12 13"
        stroke="#0b9bc2"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39 19l12 13-12 13"
        stroke="#ff5c5c"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M29 23.5L41.5 32 29 40.5V23.5Z" fill="url(#dmc-play)" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <LogoMark
        size={compact ? 34 : 40}
        className="transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105"
      />
      <div className="leading-none">
        <span className="block font-display text-lg font-bold tracking-tight text-white">
          DEV MEDIA
        </span>
        <span className="mt-1 block text-[10px] font-semibold tracking-[0.35em] text-rojo">
          CHILE
        </span>
      </div>
    </Link>
  );
}
