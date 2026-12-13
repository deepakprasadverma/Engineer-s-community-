import React from "react";

interface BrandLogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
}

export function BrandLogo({
  size = 42,
  className = "",
  showWordmark = false,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="HelloEngineers Logo"
        className="shrink-0"
      >
        {/* Outer split circle arcs */}
        <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
        <path
          d="M12 20C16.5 11.8 25.5 7 35 8.2C44.5 9.4 52 16 54.8 25"
          stroke="#F97316"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M52 44C47.5 52.2 38.5 57 29 55.8C19.5 54.6 12 48 9.2 39"
          stroke="#0F172A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Code bracket accent */}
        <path
          d="M27.5 15.5L24 18.5L27.5 21.5M36.5 15.5L40 18.5L36.5 21.5M33.5 14.5L30.5 22.5"
          stroke="#F97316"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bold HE monogram */}
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#09090B"
          fontSize="18"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
          letterSpacing="-0.5"
        >
          HE
        </text>
        {/* Tiny HelloEngineers label inside emblem */}
        <text
          x="32"
          y="48.5"
          textAnchor="middle"
          fill="#F97316"
          fontSize="5.4"
          fontWeight="700"
          fontFamily="Arial, sans-serif"
        >
          HelloEngineers
        </text>
      </svg>
      {showWordmark && (
        <span className="font-display text-base font-extrabold tracking-tight text-foreground">
          Hello<span className="text-primary">Engineers</span>
        </span>
      )}
    </span>
  );
}
