import React from "react";

/**
 * Traditional Mango Leaf Toranam (Festoon) with Marigold Accents
 * Drawn as a crisp, scalable architectural SVG border.
 */
export function MangoLeafToranam({ className = "" }) {
  const leafPositions = [40, 100, 160, 220, 280, 340, 400, 460, 520, 580, 640, 700, 760, 820, 880, 940];

  return (
    <div className={`toranam-wrapper ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 980 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="toranam-svg"
        preserveAspectRatio="xMidYMin slice"
      >
        {/* Golden braided cord */}
        <path
          d="M0 10 Q 245 24 490 12 Q 735 24 980 10"
          stroke="#C9A45C"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          d="M0 13 Q 245 27 490 15 Q 735 27 980 13"
          stroke="#8F6B29"
          strokeWidth="1"
          strokeDasharray="4 3"
          fill="none"
        />

        {/* Mango leaves and subtle marigold buds */}
        {leafPositions.map((x, i) => {
          const arcOffset = Math.sin((x / 980) * Math.PI) * 7;
          const y = 12 + arcOffset * 0.45;
          const isFlower = i % 3 === 1;

          return (
            <g key={x} transform={`translate(${x}, ${y})`}>
              {/* Mango leaf pair */}
              <path
                d="M0 2 C -8 18 -6 40 0 54 C 6 40 8 18 0 2 Z"
                fill={i % 2 === 0 ? "#244F3B" : "#1D4231"}
                stroke="#C9A45C"
                strokeWidth="0.7"
              />
              <path
                d="M0 6 L 0 49"
                stroke="#85A78C"
                strokeWidth="0.6"
                opacity="0.6"
              />
              {isFlower && (
                <g transform="translate(0, 4)">
                  <circle cx="0" cy="0" r="6.5" fill="#D4842A" />
                  <circle cx="0" cy="0" r="3.6" fill="#EBB451" />
                  <circle cx="0" cy="0" r="1.4" fill="#FAF6EE" />
                </g>
              )}
              {!isFlower && (
                <circle cx="0" cy="3" r="2.2" fill="#E8DEC9" stroke="#B89047" strokeWidth="0.6" />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Traditional Brass Diya (Oil Lamp) with Subtle Animated Flame
 */
export function BrassDiya({ size = 56, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brass-diya ${className}`}
      aria-hidden="true"
    >
      {/* Ambient warm halo */}
      <circle cx="40" cy="24" r="18" fill="url(#diyaHalo)" className="diya-halo" />

      {/* Outer flame */}
      <path
        d="M40 8 C 46 18 47 26 40 33 C 33 26 34 18 40 8 Z"
        fill="url(#outerFlame)"
        className="diya-flame"
      />
      {/* Inner bright core */}
      <path
        d="M40 16 C 43 22 43 27 40 31 C 37 27 37 22 40 16 Z"
        fill="#FFF6D1"
        className="diya-flame-core"
      />

      {/* Brass lamp bowl */}
      <path
        d="M16 40 C 20 53 60 53 64 40 C 55 43 25 43 16 40 Z"
        fill="url(#brassGrad)"
        stroke="#8F6B29"
        strokeWidth="1.2"
      />
      <ellipse
        cx="40"
        cy="40"
        rx="24"
        ry="4.5"
        fill="#D9B66C"
        stroke="#8F6B29"
        strokeWidth="1"
      />
      {/* Oil surface */}
      <ellipse cx="40" cy="40" rx="18" ry="2.6" fill="#A8553A" opacity="0.7" />

      {/* Pedestal stem & base */}
      <path
        d="M36 50 L 44 50 L 46 61 L 34 61 Z"
        fill="url(#brassGrad)"
        stroke="#8F6B29"
        strokeWidth="1"
      />
      <path
        d="M25 65 C 25 61 55 61 55 65 L 58 69 L 22 69 Z"
        fill="url(#brassGrad)"
        stroke="#8F6B29"
        strokeWidth="1"
      />

      <defs>
        <radialGradient id="diyaHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(40 24) rotate(90) scale(18)">
          <stop stopColor="#FFD27D" stopOpacity="0.48" />
          <stop offset="1" stopColor="#FFD27D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="outerFlame" x1="40" y1="8" x2="40" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE99B" />
          <stop offset="0.55" stopColor="#F29E38" />
          <stop offset="1" stopColor="#C75427" />
        </linearGradient>
        <linearGradient id="brassGrad" x1="16" y1="40" x2="64" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E4C47C" />
          <stop offset="0.5" stopColor="#B89047" />
          <stop offset="1" stopColor="#7C5A21" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Rangoli / Kolam Inspired Architectural Divider
 */
export function RangoliDivider({ dark = false, className = "" }) {
  const stroke = dark ? "#C9A45C" : "#9E7834";
  const accent = dark ? "#E8DEC9" : "#A8553A";

  return (
    <div className={`rangoli-divider ${className}`} aria-hidden="true">
      <span className="rangoli-line" />
      <svg
        width="54"
        height="34"
        viewBox="0 0 54 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rangoli-emblem"
      >
        <path
          d="M27 3 L33 17 L27 31 L21 17 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M9 17 L27 11 L45 17 L27 23 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="27" cy="17" r="3.5" fill={accent} />
        <circle cx="6" cy="17" r="1.8" fill={stroke} />
        <circle cx="48" cy="17" r="1.8" fill={stroke} />
        <circle cx="27" cy="3" r="1.5" fill={stroke} />
        <circle cx="27" cy="31" r="1.5" fill={stroke} />
      </svg>
      <span className="rangoli-line" />
    </div>
  );
}

/**
 * Custom Traditional Ceremony Illustrations
 */
export function CeremonyIllustration({ type }) {
  if (type === "kalasham") {
    return (
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Architectural arch */}
        <path
          d="M12 56 V28 C12 16 21 8 32 8 C43 8 52 16 52 28 V56"
          stroke="#B89047"
          strokeWidth="1.3"
          opacity="0.55"
        />
        {/* Mango leaves fanning out */}
        <path d="M32 23 C22 18 18 13 21 9 C26 11 30 16 32 23 Z" fill="#1E4633" />
        <path d="M32 23 C42 18 46 13 43 9 C38 11 34 16 32 23 Z" fill="#1E4633" />
        <path d="M32 23 C26 15 26 9 29 7 C31 11 32 16 32 23 Z" fill="#295B43" />
        <path d="M32 23 C38 15 38 9 35 7 C33 11 32 16 32 23 Z" fill="#295B43" />
        {/* Sacred coconut */}
        <ellipse cx="32" cy="21" rx="7" ry="8" fill="#8D432C" stroke="#B89047" strokeWidth="1" />
        {/* Kalash pot */}
        <path
          d="M23 27 H41 L38 31 C45 34 46 47 38 52 H26 C18 47 19 34 26 31 L23 27 Z"
          fill="#C9A45C"
          stroke="#7A5A20"
          strokeWidth="1.2"
        />
        {/* Sacred kumkum & turmeric bands */}
        <path d="M23 39 H41" stroke="#A8553A" strokeWidth="2" />
        <circle cx="32" cy="44" r="2.2" fill="#FAF6EE" />
      </svg>
    );
  }

  if (type === "vratam") {
    return (
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Lotus halo */}
        <circle cx="32" cy="28" r="20" stroke="#B89047" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        {/* Lotus petals */}
        <path d="M32 14 C36 22 36 30 32 36 C28 30 28 22 32 14 Z" fill="#A8553A" opacity="0.88" />
        <path d="M22 20 C27 24 30 31 30 36 C24 34 20 27 22 20 Z" fill="#C9A45C" opacity="0.9" />
        <path d="M42 20 C37 24 34 31 34 36 C40 34 44 27 42 20 Z" fill="#C9A45C" opacity="0.9" />
        <path d="M16 28 C23 29 27 33 29 37 C22 38 17 34 16 28 Z" fill="#1E4633" opacity="0.85" />
        <path d="M48 28 C41 29 37 33 35 37 C42 38 47 34 48 28 Z" fill="#1E4633" opacity="0.85" />
        {/* Sacred Peetham (Altar) */}
        <rect x="16" y="40" width="32" height="5" rx="1.5" fill="#B89047" stroke="#7A5A20" strokeWidth="1" />
        <path d="M20 45 L18 54 H23 L25 45 M44 45 L46 54 H41 L39 45" stroke="#7A5A20" strokeWidth="1.3" />
        <rect x="22" y="45" width="20" height="4" fill="#8D432C" opacity="0.7" />
      </svg>
    );
  }

  // homam
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Sacred Homa Agni Flames */}
      <path
        d="M32 9 C38 18 40 26 32 34 C24 26 26 18 32 9 Z"
        fill="#D4842A"
      />
      <path
        d="M24 18 C27 23 27 29 24 34 C20 30 20 23 24 18 Z"
        fill="#C9A45C"
      />
      <path
        d="M40 18 C44 23 44 30 40 34 C37 29 37 23 40 18 Z"
        fill="#C9A45C"
      />
      <path
        d="M32 17 C35 22 35 28 32 33 C29 28 29 22 32 17 Z"
        fill="#FFF1BF"
      />

      {/* Stepped Homa Kundam (Fire Altar) */}
      <rect x="14" y="36" width="36" height="5" rx="1" fill="#A8553A" stroke="#7A5A20" strokeWidth="1" />
      <rect x="18" y="41" width="28" height="6" rx="1" fill="#C9A45C" stroke="#7A5A20" strokeWidth="1" />
      <rect x="23" y="47" width="18" height="7" rx="1" fill="#8D432C" stroke="#7A5A20" strokeWidth="1" />
      {/* Sacred Samidha wood sticks */}
      <line x1="22" y1="35" x2="42" y2="35" stroke="#5D3A1A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Traditional Banana Leaf & Hospitality Motif for Lunch Section
 */
export function HospitalityLeafMotif() {
  return (
    <svg
      width="84"
      height="44"
      viewBox="0 0 84 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Stylized traditional banana leaf */}
      <path
        d="M8 24 C20 10 62 10 76 22 C62 34 22 36 8 24 Z"
        fill="#1E4633"
        stroke="#C9A45C"
        strokeWidth="1.2"
      />
      <path d="M12 24 H73" stroke="#C9A45C" strokeWidth="1" opacity="0.8" />
      <path d="M26 16 L24 24 M38 14 L36 24 M50 15 L48 24 M62 17 L60 23" stroke="#85A78C" strokeWidth="0.7" opacity="0.65" />
      <path d="M26 32 L24 24 M38 33 L36 24 M50 32 L48 24 M62 29 L60 23" stroke="#85A78C" strokeWidth="0.7" opacity="0.65" />
      {/* Small golden bowls */}
      <circle cx="42" cy="8" r="2.2" fill="#C9A45C" />
      <circle cx="34" cy="9" r="1.4" fill="#A8553A" />
      <circle cx="50" cy="9" r="1.4" fill="#A8553A" />
    </svg>
  );
}

/**
 * Sacred Hindu Om Emblem in an Antique Gold Seal
 */
export function OmEmblem({ size = 34, dark = false, className = "" }) {
  const stroke = dark ? "#D1AD64" : "#9E7834";
  const ring = dark ? "rgba(209, 173, 100, 0.45)" : "rgba(184, 144, 71, 0.45)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sacred-emblem ${className}`}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke={ring} strokeWidth="1.2" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke={ring}
        strokeWidth="0.8"
        strokeDasharray="2 3"
      />
      {/* Calligraphic Om */}
      <path
        d="M21 24 C24 19 32 20 32 25 C32 29 26 30 23 30 C31 30 36 35 34 42 C31 48 20 47 17 40"
        stroke={stroke}
        strokeWidth="2.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 33 C38 30 44 26 47 32 C50 38 45 46 38 44"
        stroke={stroke}
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      {/* Chandrabindu crescent & bindu */}
      <path
        d="M29 18 Q36 22 43 17"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="36" cy="13.5" r="2.1" fill={stroke} />
    </svg>
  );
}

/**
 * Traditional Hindu Auspicious Swastik Emblem with Four Sacred Bindus
 */
export function SwastikEmblem({ size = 34, dark = false, className = "" }) {
  const stroke = dark ? "#D1AD64" : "#9E7834";
  const accent = dark ? "#E8DEC9" : "#A8553A";
  const ring = dark ? "rgba(209, 173, 100, 0.45)" : "rgba(184, 144, 71, 0.45)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sacred-emblem ${className}`}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke={ring} strokeWidth="1.2" />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke={ring}
        strokeWidth="0.8"
        strokeDasharray="2 3"
      />
      {/* Traditional clockwise Hindu Swastik */}
      <path
        d="M32 17 V47 M17 32 H47"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M32 17 C37 17 41 16.5 45 14.5"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M47 32 C47 37 47.5 41 49.5 45"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M32 47 C27 47 23 47.5 19 49.5"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M17 32 C17 27 16.5 23 14.5 19"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Four auspicious bindu dots */}
      <circle cx="24" cy="24" r="2" fill={accent} />
      <circle cx="40" cy="24" r="2" fill={accent} />
      <circle cx="24" cy="40" r="2" fill={accent} />
      <circle cx="40" cy="40" r="2" fill={accent} />
    </svg>
  );
}
