interface StarburstLogoProps {
  className?: string;
}

export function StarburstLogo({ className = "w-12 h-8" }: StarburstLogoProps) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="4" y1="24" x2="76" y2="24" stroke="currentColor" strokeWidth="4.4" strokeLinecap="butt" />
      <line x1="40" y1="3" x2="40" y2="45" stroke="currentColor" strokeWidth="4.2" strokeLinecap="butt" />
      <line x1="25" y1="9" x2="55" y2="39" stroke="currentColor" strokeWidth="2.9" strokeLinecap="butt" />
      <line x1="55" y1="9" x2="25" y2="39" stroke="currentColor" strokeWidth="2.9" strokeLinecap="butt" />
      <line x1="33" y1="6" x2="47" y2="42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="butt" opacity="0.92" />
      <line x1="47" y1="6" x2="33" y2="42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="butt" opacity="0.92" />
    </svg>
  );
}

export function StarburstOutlineWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="130,8 148,92 212,40 166,112 252,130 166,148 212,220 148,168 130,252 112,168 48,220 94,148 8,130 94,112 48,40 112,92"
        stroke="#E80E14"
        strokeWidth="2.4"
        fill="none"
      />
    </svg>
  );
}
