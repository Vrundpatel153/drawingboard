import React from 'react';

const INK = '#32157A';
const GREEN = '#CCDF28';
const LAVENDER = '#B091FD';
const CREAM = '#F4F2E9';
const WHITE = '#FFFFFF';
const LAVENDER_SOFT = '#E4DEFC';

export function LaptopCursorIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      {/* Rays top right */}
      <line x1="65" y1="12" x2="62" y2="4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="72" y1="14" x2="73" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="78" y1="18" x2="84" y2="11" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* Screen outer */}
      <rect x="14" y="20" width="68" height="44" rx="5" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      {/* Screen inner green */}
      <rect x="20" y="25" width="56" height="33" rx="2" fill={GREEN} stroke={INK} strokeWidth="2" />
      {/* Base */}
      <path d="M6 64H90C90 67.5 87 70 83 70H13C9 70 6 67.5 6 64Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Click rays & pointer inside screen */}
      <line x1="40" y1="35" x2="36" y2="31" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <line x1="47" y1="32" x2="47" y2="27" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <line x1="37" y1="43" x2="32" y2="44" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M44 37L58 43L51.5 45.8L48.5 52.5L44 37Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function BinocularsIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <line x1="36" y1="12" x2="33" y2="4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="43" y1="11" x2="44" y2="3" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="50" y1="14" x2="55" y2="7" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* Barrels */}
      <path d="M22 20H34L36 42H14L22 20Z" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M50 20H62L70 42H48L50 20Z" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="35" y="25" width="14" height="8" rx="2" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <circle cx="24" cy="49" r="14" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      <circle cx="24" cy="49" r="9" fill={CREAM} stroke={INK} strokeWidth="2" />
      <circle cx="60" cy="49" r="14" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      <circle cx="60" cy="49" r="9" fill={CREAM} stroke={INK} strokeWidth="2" />
    </svg>
  );
}

export function LayersStackIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <path d="M12 48L42 35L72 48L42 61L12 48Z" fill={WHITE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 37L42 24L72 37L42 50L12 37Z" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 25L42 12L72 25L42 38L12 25Z" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function LaptopBoxIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <line x1="65" y1="12" x2="62" y2="4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="72" y1="14" x2="73" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="78" y1="18" x2="84" y2="11" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="14" y="20" width="68" height="44" rx="5" fill={CREAM} stroke={INK} strokeWidth="2.4" />
      <rect x="20" y="25" width="56" height="33" rx="2" fill={LAVENDER_SOFT} stroke={INK} strokeWidth="2" />
      {/* Cube */}
      <path d="M48 31L59 37V49L48 55L37 49V37L48 31Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M37 37L48 43L59 37M48 43V55" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 64H90C90 67.5 87 70 83 70H13C9 70 6 67.5 6 64Z" fill={CREAM} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function RocketIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 88 76" fill="none" className={className} aria-hidden="true">
      {/* Exhaust lines */}
      <line x1="16" y1="62" x2="26" y2="52" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="23" y1="67" x2="31" y2="59" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="11" y1="53" x2="20" y2="44" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {/* Left/Bottom Fins */}
      <path d="M33 34L20 35L26 47" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M46 47L45 60L33 54" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Body */}
      <path d="M33 53C27 42 35 23 58 14C62 12.5 66 16 64.5 20.5C56 43 37 53 33 53Z" fill={WHITE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* Cone */}
      <path d="M47 21C51 17.5 55.5 15 59.5 13.5C63.5 12.5 66.5 15.5 65 19.5C63.5 23.5 61 28 57.5 32L47 21Z" fill={LAVENDER} stroke={INK} strokeWidth="2.2" />
      {/* Window */}
      <circle cx="48" cy="31" r="5" fill={GREEN} stroke={INK} strokeWidth="2.2" />
    </svg>
  );
}

export function PromiseBadgeIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 92 84" fill="none" className={className} aria-hidden="true">
      <line x1="57" y1="18" x2="64" y2="7" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="65" y1="24" x2="77" y2="14" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="71" y1="33" x2="84" y2="29" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="40" cy="48" r="30" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <text x="40" y="45" textAnchor="middle" fill={INK} fontFamily="Big Shoulders Display, sans-serif" fontSize="19" fontWeight="800">
        100%
      </text>
      <text x="40" y="59" textAnchor="middle" fill={INK} fontFamily="Big Shoulders Display, sans-serif" fontSize="13.5" fontWeight="800">
        PROMISE
      </text>
    </svg>
  );
}

export function HandshakeIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 130 92" fill="none" className={className} aria-hidden="true">
      <line x1="54" y1="18" x2="50" y2="7" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="65" y1="16" x2="65" y2="5" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="76" y1="18" x2="81" y2="7" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* Left sleeve green */}
      <path d="M12 42L28 32L39 58L21 69L12 42Z" fill={GREEN} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* Right sleeve green */}
      <path d="M118 42L102 32L91 58L109 69L118 42Z" fill={GREEN} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* Clasp */}
      <path d="M31 35L53 29L68 35L81 29L100 36L93 58L74 72C70 75 65 73 62 70L57 74C53 76 48 73 46 69L42 72C38 73 34 69 34 65L31 35Z" fill={CREAM} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 36L46 47C44 50 47 54 51 52L61 45L79 59" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="60" y1="53" x2="73" y2="63" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="53" y1="59" x2="65" y2="68" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="46" y1="64" x2="56" y2="72" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function SwatchesIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <line x1="52" y1="12" x2="52" y2="4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="61" y1="14" x2="67" y2="6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="67" y1="21" x2="75" y2="17" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <g transform="rotate(24 38 45)">
        <rect x="26" y="18" width="26" height="44" rx="8" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      </g>
      <g transform="rotate(-12 36 45)">
        <rect x="24" y="18" width="26" height="44" rx="8" fill={LAVENDER} stroke={INK} strokeWidth="2.2" />
      </g>
      <g transform="rotate(-48 34 44)">
        <rect x="22" y="16" width="26" height="44" rx="8" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <circle cx="35" cy="26" r="3" fill={WHITE} stroke={INK} strokeWidth="2" />
      </g>
    </svg>
  );
}

export function ShippingBoxIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <line x1="48" y1="11" x2="48" y2="4" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="57" y1="13" x2="63" y2="6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="65" y1="19" x2="72" y2="16" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M18 30L42 19L66 30V54L42 65L18 54V30Z" fill={CREAM} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M18 30L42 41L66 30M42 41V65" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      {/* Green tape ribbon */}
      <path d="M30 24.5L36 22L58 33.5V41L52 44V36.5L30 24.5Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function MagnifyingGlassIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 92 84" fill="none" className={className} aria-hidden="true">
      <line x1="59" y1="14" x2="62" y2="5" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="67" y1="18" x2="75" y2="10" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="72" y1="26" x2="82" y2="23" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M36 53L18 71C15.5 73.5 11.5 73.5 9.5 71C7.5 68.5 7.5 64.5 9.5 62.5L27 45" fill={LAVENDER} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="48" cy="36" r="21" fill={CREAM} stroke={INK} strokeWidth="2.8" />
      <circle cx="48" cy="36" r="15" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M41 28C43 26 46 25 49 25" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChessKnightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 86" fill="none" className={className} aria-hidden="true">
      <path d="M26 66C26 52 34 44 37 37C30 39 24 38 22 35C20 32 23 26 29 21L32 13L40 16C52 16 61 27 59 44C58 53 55 59 59 66H26Z" fill={WHITE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="21" y="66" width="42" height="10" rx="3" fill={LAVENDER} stroke={INK} strokeWidth="2.6" />
      <circle cx="33" cy="25" r="2" fill={INK} />
    </svg>
  );
}

export function PackagingTabletIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <line x1="48" y1="10" x2="48" y2="3" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="57" y1="12" x2="63" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="65" y1="18" x2="72" y2="15" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="18" y="20" width="46" height="44" rx="7" fill={LAVENDER} stroke={INK} strokeWidth="2.4" />
      <rect x="24" y="26" width="34" height="32" rx="3" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M30 48C33 40 42 48 47 41" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M46 31L66 19L71 25L51 39L43 41L46 31Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function StructureOpenBoxIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <line x1="52" y1="10" x2="52" y2="3" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="60" y1="12" x2="67" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="67" y1="18" x2="75" y2="15" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M22 33L42 23L62 33V56L42 66L22 56V33Z" fill={WHITE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M22 33L42 42L62 33L42 23L22 33Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M22 33L11 26L30 17L42 23" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M62 33L73 26L54 17L42 23" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M42 42V66" stroke={INK} strokeWidth="2.3" />
    </svg>
  );
}

export function ProdHandoffDocIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 84 74" fill="none" className={className} aria-hidden="true">
      <line x1="52" y1="10" x2="52" y2="3" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="60" y1="12" x2="67" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="67" y1="18" x2="75" y2="15" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M23 18H49L58 27V58H23V18Z" fill={LAVENDER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="30" y1="32" x2="48" y2="32" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="30" y1="40" x2="46" y2="40" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="30" y1="48" x2="41" y2="48" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="57" cy="53" r="11" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <path d="M52 53L55.5 56.5L62.5 49.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DielineBuildIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 118 76" fill="none" className={className} aria-hidden="true">
      <path d="M20 26L28 19H35V12H73V19H80L88 26H104V58H88L80 65H73V68H35V65H28L20 58H10V26H20Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="35" y="19" width="38" height="39" stroke={INK} strokeWidth="1.8" strokeDasharray="3 3" />
      <line x1="20" y1="26" x2="20" y2="58" stroke={INK} strokeWidth="1.8" strokeDasharray="3 3" />
      <line x1="73" y1="19" x2="73" y2="58" stroke={INK} strokeWidth="1.8" strokeDasharray="3 3" />
      <line x1="88" y1="26" x2="88" y2="58" stroke={INK} strokeWidth="1.8" strokeDasharray="3 3" />
    </svg>
  );
}

export function DielinePlaceIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 118 76" fill="none" className={className} aria-hidden="true">
      <path d="M20 26L28 19H35V12H73V19H80L88 26H104V58H88L80 65H73V68H35V65H28L20 58H10V26H20Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="20" y="23" width="14" height="36" fill={INK} />
      <rect x="34" y="15" width="38" height="44" fill={GREEN} />
      <rect x="82" y="23" width="22" height="36" fill={LAVENDER} />
      <text x="53" y="34" textAnchor="middle" fill={INK} fontSize="10" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
        FORM.
      </text>
      <path d="M51 54C56 44 66 43 72 47V59H51V54Z" fill={LAVENDER} />
      <line x1="87" y1="45" x2="87" y2="53" stroke={INK} strokeWidth="1.8" />
      <line x1="91" y1="45" x2="91" y2="53" stroke={INK} strokeWidth="1.8" />
      <line x1="95" y1="45" x2="95" y2="53" stroke={INK} strokeWidth="1.8" />
      <line x1="99" y1="45" x2="99" y2="53" stroke={INK} strokeWidth="1.8" />
    </svg>
  );
}

export function DielinePrintIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 124 84" fill="none" className={className} aria-hidden="true">
      <line x1="25" y1="30" x2="18" y2="17" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="34" y1="26" x2="31" y2="12" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="42" y1="28" x2="46" y2="15" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <path d="M12 66L50 38H116L88 69H12Z" fill={WHITE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M35 61L52 46L67 46L50 61H35Z" fill={INK} />
      <path d="M52 46H79L63 61H39L52 46Z" fill={GREEN} />
      <path d="M84 46H104L90 61H72L84 46Z" fill={LAVENDER} />
      {/* Stamp */}
      <rect x="74" y="10" width="18" height="16" rx="2" fill={LAVENDER} stroke={INK} strokeWidth="2.2" />
      <path d="M64 26H102L96 36H70L64 26Z" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function DielineFoldIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 116 84" fill="none" className={className} aria-hidden="true">
      <line x1="94" y1="25" x2="105" y2="16" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="97" y1="33" x2="111" y2="30" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="94" y1="41" x2="106" y2="45" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="44" cy="68" rx="30" ry="7" fill={LAVENDER} opacity="0.65" />
      <path d="M36 22L54 14L88 22V61L54 68L36 60V22Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M36 22L54 29V68L36 60V22Z" fill={INK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M54 29L88 22L70 15L36 22L54 29Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M66 64C69 50 78 46 88 50V61L66 64Z" fill={LAVENDER} />
      <text x="71" y="42" textAnchor="middle" fill={INK} fontSize="10" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
        FORM.
      </text>
    </svg>
  );
}

export function PkgDiscoverChartIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 92 84" fill="none" className={className} aria-hidden="true">
      <line x1="60" y1="15" x2="64" y2="6" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="69" y1="19" x2="77" y2="12" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="73" y1="28" x2="83" y2="26" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="34" width="32" height="36" rx="4" fill={LAVENDER} stroke={INK} strokeWidth="2.4" />
      <rect x="50" y="54" width="5" height="10" fill={CREAM} stroke={INK} strokeWidth="1.8" />
      <rect x="58" y="48" width="5" height="16" fill={CREAM} stroke={INK} strokeWidth="1.8" />
      <rect x="66" y="42" width="5" height="22" fill={CREAM} stroke={INK} strokeWidth="1.8" />
      <path d="M35 52L18 69C15.5 71.5 11.5 71.5 9.5 69C7.5 66.5 7.5 62.5 9.5 60.5L26 44" fill={LAVENDER} stroke={INK} strokeWidth="2.6" />
      <circle cx="46" cy="36" r="19" fill={CREAM} stroke={INK} strokeWidth="2.6" />
      <circle cx="46" cy="36" r="13" fill={WHITE} stroke={INK} strokeWidth="2" />
    </svg>
  );
}

export function PkgLaptopDesignIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 96 80" fill="none" className={className} aria-hidden="true">
      <line x1="65" y1="12" x2="62" y2="4" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="72" y1="14" x2="73" y2="5" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="78" y1="18" x2="84" y2="11" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <rect x="16" y="21" width="64" height="42" rx="5" fill={LAVENDER} stroke={INK} strokeWidth="2.4" />
      <rect x="22" y="26" width="52" height="31" rx="2" fill={WHITE} stroke={INK} strokeWidth="2" />
      <path d="M48 31L57 47L48 52L39 47L48 31Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 63H88C88 67 85 69 81 69H15C11 69 8 67 8 63Z" fill={LAVENDER} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

export function PkgAdaptBoxesIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 96 86" fill="none" className={className} aria-hidden="true">
      <path d="M22 30A26 26 0 0 1 68 25" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M62 24L69 26L67 18" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 58A26 26 0 0 1 26 63" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M32 64L25 62L27 70" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Main green box */}
      <path d="M24 34L44 25L64 34V58L44 67L24 58V34Z" fill={GREEN} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M24 34L44 43L64 34M44 43V67" stroke={INK} strokeWidth="2.3" />
      {/* Front small lavender box */}
      <path d="M48 48L62 42L76 48V64L62 70L48 64V48Z" fill={LAVENDER} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M48 48L62 54L76 48M62 54V70" stroke={INK} strokeWidth="2.2" />
    </svg>
  );
}

export function PkgChecklistIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 92 84" fill="none" className={className} aria-hidden="true">
      <line x1="60" y1="15" x2="64" y2="6" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="69" y1="19" x2="77" y2="12" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="73" y1="28" x2="83" y2="26" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <rect x="20" y="18" width="44" height="54" rx="5" fill={LAVENDER} stroke={INK} strokeWidth="2.4" />
      <rect x="33" y="12" width="18" height="10" rx="3" fill={CREAM} stroke={INK} strokeWidth="2.2" />
      <rect x="26" y="25" width="32" height="41" rx="2" fill={WHITE} stroke={INK} strokeWidth="2" />
      {[32, 43, 54].map((y) => (
        <g key={y}>
          <rect x="30" y={y} width="7" height="7" rx="1.5" fill={GREEN} stroke={INK} strokeWidth="1.6" />
          <path d={`M31.5 ${y + 3.5}L33 5L35.5 ${y + 1.5}`} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="41" y1={y + 3.5} x2="53" y2={y + 3.5} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="62" cy="63" r="12" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <path d="M56.5 63L60 66.5L67.5 59" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CoreEngagementBoxIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 96 84" fill="none" className={className} aria-hidden="true">
      <line x1="62" y1="16" x2="66" y2="6" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="70" y1="21" x2="80" y2="12" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="75" y1="30" x2="86" y2="27" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="42" cy="67" rx="28" ry="8" fill={LAVENDER} opacity="0.6" />
      <path d="M22 38L44 28L66 38V61L44 71L22 61V38Z" fill={GREEN} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M22 38L44 48V71L22 61V38Z" fill={WHITE} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M44 48L66 38V61L44 71V48Z" fill={GREEN} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M22 38L12 31L33 21L44 28" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M66 38L76 31L55 21L44 28" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export function AdditionalServicesBoxesIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 96 86" fill="none" className={className} aria-hidden="true">
      <line x1="62" y1="16" x2="66" y2="6" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="70" y1="21" x2="80" y2="12" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <line x1="75" y1="30" x2="86" y2="27" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="44" cy="70" rx="28" ry="8" fill={LAVENDER} opacity="0.55" />
      {/* Bottom purple box */}
      <path d="M18 47L42 36L66 47V64L42 75L18 64V47Z" fill={LAVENDER} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M18 47L42 58L66 47M42 58V75" stroke={INK} strokeWidth="2.3" />
      {/* Top tilted green box */}
      <path d="M26 24L44 17L62 24V40L44 47L26 40V24Z" fill={GREEN} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M26 24L44 31L62 24M44 31V47" stroke={INK} strokeWidth="2.3" />
    </svg>
  );
}

export function CoreIdentityIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 112 92" fill="none" className={className} aria-hidden="true">
      <line x1="76" y1="18" x2="81" y2="8" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="84" y1="23" x2="94" y2="15" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="89" y1="32" x2="100" y2="30" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="52" cy="54" rx="40" ry="26" fill={GREEN} opacity="0.7" />
      {/* Left Aa card */}
      <g transform="rotate(-12 36 52)">
        <rect x="16" y="30" width="44" height="36" rx="4" fill={WHITE} stroke={INK} strokeWidth="2.2" />
        <text x="38" y="49" textAnchor="middle" fill={INK} fontSize="14" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">
          Aa
        </text>
        <circle cx="26" cy="59" r="3" fill={INK} />
        <circle cx="34" cy="59" r="3" fill={GREEN} stroke={INK} strokeWidth="1.2" />
        <circle cx="42" cy="59" r="3" fill={LAVENDER} stroke={INK} strokeWidth="1.2" />
      </g>
      {/* Right Pen vector card */}
      <g transform="rotate(14 70 50)">
        <rect x="48" y="32" width="44" height="34" rx="4" fill={LAVENDER} stroke={INK} strokeWidth="2.2" />
        <path d="M58 58L67 42L79 44L73 59L58 58Z" fill={CREAM} stroke={INK} strokeWidth="2" />
        <circle cx="58" cy="58" r="2.5" fill={GREEN} stroke={INK} strokeWidth="1.5" />
        <circle cx="67" cy="42" r="2.5" fill={GREEN} stroke={INK} strokeWidth="1.5" />
        <circle cx="79" cy="44" r="2.5" fill={GREEN} stroke={INK} strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function AdditionalAppsIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 112 92" fill="none" className={className} aria-hidden="true">
      <line x1="76" y1="18" x2="81" y2="8" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="84" y1="23" x2="94" y2="15" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="89" y1="32" x2="100" y2="30" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="52" cy="55" rx="40" ry="26" fill={LAVENDER} opacity="0.55" />
      {/* Bag behind */}
      <path d="M35 28H61L64 56H32L35 28Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M41 28V22C41 18 55 18 55 22V28" stroke={INK} strokeWidth="2.2" />
      {/* Laptop front right */}
      <rect x="48" y="42" width="44" height="30" rx="3" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <path d="M67 51L76 56L71 58L69 64L67 51Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Box front left */}
      <path d="M16 48L31 41L46 48V64L31 71L16 64V48Z" fill={CREAM} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M16 48L31 55L46 48M31 55V71" stroke={INK} strokeWidth="2.2" />
    </svg>
  );
}
