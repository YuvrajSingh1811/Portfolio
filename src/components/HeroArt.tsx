export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 320 230"
      className="w-full h-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* browser window */}
      <rect x="12" y="14" width="252" height="164" rx="7" />
      <line x1="12" y1="38" x2="264" y2="38" />
      <circle cx="26" cy="26" r="3" />
      <circle cx="38" cy="26" r="3" />
      <circle cx="50" cy="26" r="3" />
      <line x1="140" y1="26" x2="240" y2="26" opacity="0.4" />

      {/* code lines */}
      <line x1="30" y1="58" x2="86" y2="58" opacity="0.75" />
      <line x1="46" y1="74" x2="128" y2="74" opacity="0.55" />
      <line x1="46" y1="90" x2="104" y2="90" opacity="0.55" />
      <line x1="62" y1="106" x2="150" y2="106" opacity="0.4" />
      <line x1="62" y1="122" x2="120" y2="122" opacity="0.4" />
      <line x1="46" y1="138" x2="96" y2="138" opacity="0.55" />
      <line x1="30" y1="154" x2="72" y2="154" opacity="0.75" />

      {/* cursor */}
      <rect x="152" y="100" width="7" height="12" opacity="0.9" />

      {/* small panel */}
      <rect x="196" y="58" width="50" height="46" rx="4" opacity="0.5" />
      <line x1="204" y1="72" x2="238" y2="72" opacity="0.5" />
      <line x1="204" y1="84" x2="226" y2="84" opacity="0.5" />

      {/* mug */}
      <path d="M232 150h40v26a8 8 0 0 1-8 8h-24a8 8 0 0 1-8-8z" />
      <path d="M272 158c9 0 9 16 0 16" />
      <path className="scene-steam" d="M242 142c-4-6 3-9 0-15" />
      <path className="scene-steam-2" d="M256 142c-4-6 3-9 0-15" />

      {/* laptop / base */}
      <line x1="2" y1="206" x2="286" y2="206" opacity="0.35" />
      <path d="M12 178h252" opacity="0" />
      <line x1="40" y1="206" x2="46" y2="178" opacity="0.35" />
      <line x1="248" y1="206" x2="242" y2="178" opacity="0.35" />

      {/* small marks */}
      <line x1="292" y1="30" x2="292" y2="60" opacity="0.5" />
      <line x1="278" y1="45" x2="306" y2="45" opacity="0.5" />
    </svg>
  );
}
