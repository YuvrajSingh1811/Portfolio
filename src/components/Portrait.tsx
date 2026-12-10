/* Portrait slot. Drawn placeholder in the same line hand until a real photo is dropped in. */

export default function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className={`portrait ${className}`}>
      <svg viewBox="0 0 200 236" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="1" width="198" height="234" />
        <circle cx="100" cy="88" r="34" />
        <path d="M 66 78 q 6 -30 34 -30 q 28 0 34 30" />
        <path d="M 68 74 q -4 -22 12 -30" />
        <path d="M 100 122 v 12" />
        <path d="M 100 134 q -44 4 -52 46 l 0 44" />
        <path d="M 100 134 q 44 4 52 46 l 0 44" />
        <path d="M 84 132 q 16 14 32 0" />
        <circle cx="88" cy="86" r="9" />
        <circle cx="112" cy="86" r="9" />
        <path d="M 97 86 h 6" />
        <path d="M 88 104 q 12 8 24 0" />
      </svg>
    </div>
  );
}
