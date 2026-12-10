/* Portrait slot. A drawn bust in the same line hand until a real photo is dropped in. */

export default function Portrait({ className = "" }: { className?: string }) {
  return (
    <div className={`portrait ${className}`}>
      <svg viewBox="0 0 200 236" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="0.5" y="0.5" width="199" height="235" />
        {/* hair mass */}
        <path d="M 62 96 C 54 52 74 30 100 30 C 126 30 146 52 138 96" />
        <path d="M 64 84 C 70 66 84 58 100 58 C 116 58 130 66 136 84" />
        {/* face contour */}
        <path d="M 74 84 C 74 112 84 128 100 128 C 116 128 126 112 126 84" />
        {/* ear */}
        <path d="M 74 92 c -6 -2 -7 10 0 12" />
        <path d="M 126 92 c 6 -2 7 10 0 12" />
        {/* neck */}
        <path d="M 90 128 v 14" />
        <path d="M 110 128 v 14" />
        {/* shoulders + collar */}
        <path d="M 100 142 c -30 2 -48 20 -54 44 l 0 50" />
        <path d="M 100 142 c 30 2 48 20 54 44 l 0 50" />
        <path d="M 88 143 l 12 18 l 12 -18" />
        {/* a single drawn line for the brow, no cartoon face */}
        <path d="M 84 92 l 10 1" />
        <path d="M 106 93 l 10 -1" />
      </svg>
    </div>
  );
}
