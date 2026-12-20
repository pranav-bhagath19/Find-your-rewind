export function TornPaperDivider() {
  return (
    <div className="relative w-full overflow-hidden select-none my-2" aria-hidden="true">
      <svg
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-9 block"
      >
        <defs>
          <pattern id="paper-grain" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#CFC9B8" />
            <circle cx="4" cy="6" r="0.8" fill="#A59F8E" opacity="0.55" />
            <circle cx="16" cy="14" r="0.7" fill="#8C8675" opacity="0.45" />
            <circle cx="11" cy="21" r="0.6" fill="#E6E0CF" opacity="0.6" />
          </pattern>
        </defs>
        <path
          d="M0,18 L34,11 L68,20 L105,9 L142,22 L180,12 L218,21 L255,8 L292,19 L330,13 L368,23 L406,10 L444,21 L482,12 L520,24 L558,9 L596,19 L634,11 L672,22 L710,10 L748,20 L786,12 L824,23 L862,9 L900,19 L938,11 L976,22 L1014,13 L1052,20 L1090,10 L1128,21 L1166,12 L1200,18 L1200,36 L0,36 Z"
          fill="url(#paper-grain)"
        />
        <path
          d="M0,24 L34,17 L68,26 L105,15 L142,28 L180,18 L218,27 L255,14 L292,25 L330,19 L368,29 L406,16 L444,27 L482,18 L520,30 L558,15 L596,25 L634,17 L672,28 L710,16 L748,26 L786,18 L824,29 L862,15 L900,25 L938,17 L976,28 L1014,19 L1052,26 L1090,16 L1128,27 L1166,18 L1200,24 L1200,36 L0,36 Z"
          fill="var(--bg-ink)"
        />
      </svg>
    </div>
  );
}
