export default function ContourLines({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`text-hsp-cream pointer-events-none absolute inset-x-0 w-full opacity-70 ${className}`}
      viewBox="0 0 600 170"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
    >
      <path d="M-5 10 C15 20 -8 55 16 44 C70 25 118 62 170 72 S243 78 250 98 S228 162 251 149 C282 117 294 78 338 81 S420 76 456 70 S510 74 539 34 S573 2 610 8" />
      <path d="M-5 98 Q15 102 32 106 C57 112 54 58 77 93 S161 83 186 175 M29 175 C81 121 161 88 159 175 M78 176 Q108 134 132 176" />
      <path d="M420 175 C453 134 502 186 501 124 S538 111 554 54 Q573 1 608 22 M488 176 C535 159 492 114 532 102 S553 16 605 34 M510 176 C537 153 521 120 548 106 S554 29 578 45 S555 99 609 96" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          transform={`translate(${i * 8} ${i * 7})`}
          d="M531 180 C564 148 541 115 580 109 Q597 106 612 110"
        />
      ))}
    </svg>
  );
}
