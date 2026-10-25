import React from "react";

interface HouseLogoProps {
  className?: string;
  size?: number;
}

export function HouseLogo({ className = "h-8 w-8", size }: HouseLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
    >
      {/* Chimney on Right */}
      <rect x="68" y="14" width="12" height="26" rx="1.5" fill="#C8502E" />
      <rect x="66" y="11" width="16" height="4.5" rx="1.5" fill="#D95D39" />
      {/* Smoke puffs */}
      <circle cx="74" cy="7" r="2.5" fill="#94A3B8" opacity="0.6" />
      <circle cx="77.5" cy="3.5" r="2" fill="#CBD5E1" opacity="0.4" />

      {/* Main House Cream Walls */}
      <rect
        x="18"
        y="42"
        width="64"
        height="44"
        rx="2"
        fill="#F9ECCC"
        stroke="#E3D4AF"
        strokeWidth="1.2"
      />

      {/* Brick Accents */}
      <line x1="22" y1="48" x2="28" y2="48" stroke="#E5D6B1" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="25" y1="52" x2="31" y2="52" stroke="#E5D6B1" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="69" y1="48" x2="75" y2="48" stroke="#E5D6B1" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="72" y1="74" x2="78" y2="74" stroke="#E5D6B1" strokeWidth="1.2" strokeLinecap="round" />

      {/* Terracotta Scalloped Roof */}
      <path
        d="M 50 14 L 92 44 L 8 44 Z"
        fill="#D95D39"
        stroke="#B84322"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Scallop Tier 1 */}
      <path
        d="M 12 43 C 14 46, 18 46, 20 43 C 22 46, 26 46, 28 43 C 30 46, 34 46, 36 43 C 38 46, 42 46, 44 43 C 46 46, 50 46, 52 43 C 54 46, 58 46, 60 43 C 62 46, 66 46, 68 43 C 70 46, 74 46, 76 43 C 78 46, 82 46, 84 43 C 86 46, 90 46, 92 43"
        fill="#C8502E"
        stroke="#B84322"
        strokeWidth="1"
      />
      {/* Scallop Tier 2 */}
      <path
        d="M 20 34 C 22 36.5, 26 36.5, 28 34 C 30 36.5, 34 36.5, 36 34 C 38 36.5, 42 36.5, 44 34 C 46 36.5, 50 36.5, 52 34 C 54 36.5, 58 36.5, 60 34 C 62 36.5, 66 36.5, 68 34 C 70 36.5, 74 36.5, 76 34 C 78 36.5, 82 36.5, 84 34"
        fill="none"
        stroke="#ED7854"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Scallop Tier 3 */}
      <path
        d="M 30 25 C 32 27, 36 27, 38 25 C 40 27, 44 27, 46 25 C 48 27, 52 27, 54 25 C 56 27, 60 27, 62 25 C 64 27, 68 27, 70 25"
        fill="none"
        stroke="#F18968"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Ridge Cap */}
      <polygon points="50,11 53,15 47,15" fill="#B84322" />

      {/* Attic Round Window */}
      <circle cx="50" cy="30" r="5" fill="#F9ECCC" stroke="#B84322" strokeWidth="1.2" />
      <circle cx="50" cy="30" r="3.6" fill="#4A8BDF" />
      <line x1="46.4" y1="30" x2="53.6" y2="30" stroke="#FFFFFF" strokeWidth="0.8" />
      <line x1="50" y1="26.4" x2="50" y2="33.6" stroke="#FFFFFF" strokeWidth="0.8" />

      {/* Terracotta Steps */}
      <rect x="34" y="89" width="32" height="4" rx="1.5" fill="#C8502E" />
      <rect x="38" y="86" width="24" height="3.5" rx="1.2" fill="#D95D39" />

      {/* Blue Arched Front Door */}
      <path
        d="M 42 62 A 8 8 0 0 1 58 62 L 58 86 L 42 86 Z"
        fill="#4A8BDF"
        stroke="#366DB5"
        strokeWidth="1.2"
      />
      <path
        d="M 43.5 63 A 6.5 6.5 0 0 1 56.5 63 L 56.5 85 L 43.5 85 Z"
        fill="#3D7BCB"
      />
      {/* 4-Pane Window on Door */}
      <path
        d="M 45 62 A 5 5 0 0 1 55 62 L 55 70 L 45 70 Z"
        fill="#E6F2FF"
        stroke="#2D60A1"
        strokeWidth="0.8"
      />
      <line x1="45" y1="65" x2="55" y2="65" stroke="#2D60A1" strokeWidth="0.8" />
      <line x1="50" y1="57" x2="50" y2="70" stroke="#2D60A1" strokeWidth="0.8" />
      <circle cx="45" cy="76" r="1.2" fill="#F59E0B" />

      {/* Left Window (4-Pane) */}
      <rect x="23" y="55" width="13" height="15" rx="1.5" fill="#FFFFFF" stroke="#366DB5" strokeWidth="1.2" />
      <rect x="24.5" y="56.5" width="10" height="12" fill="#E6F2FF" />
      <line x1="24.5" y1="62.5" x2="34.5" y2="62.5" stroke="#366DB5" strokeWidth="0.9" />
      <line x1="29.5" y1="56.5" x2="29.5" y2="68.5" stroke="#366DB5" strokeWidth="0.9" />
      <rect x="21.5" y="70" width="16" height="2.5" rx="1" fill="#D95D39" />

      {/* Right Window (4-Pane) */}
      <rect x="64" y="55" width="13" height="15" rx="1.5" fill="#FFFFFF" stroke="#366DB5" strokeWidth="1.2" />
      <rect x="65.5" y="56.5" width="10" height="12" fill="#E6F2FF" />
      <line x1="65.5" y1="62.5" x2="75.5" y2="62.5" stroke="#366DB5" strokeWidth="0.9" />
      <line x1="70.5" y1="56.5" x2="70.5" y2="68.5" stroke="#366DB5" strokeWidth="0.9" />
      <rect x="62.5" y="70" width="16" height="2.5" rx="1" fill="#D95D39" />
    </svg>
  );
}
