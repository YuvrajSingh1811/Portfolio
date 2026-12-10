export default function DeskScene() {
  return (
    <svg
      viewBox="0 0 1200 460"
      className="w-full h-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* faint wordmark */}
      <text
        x="600"
        y="312"
        textAnchor="middle"
        fontFamily="Anton, Impact, sans-serif"
        fontSize="238"
        letterSpacing="8"
        fill="currentColor"
        stroke="none"
        opacity="0.05"
      >
        YUVRAJ
      </text>

      {/* floating marks */}
      <g opacity="0.28" strokeWidth="1.2">
        <path d="M112 92v20M102 102h20" />
        <path d="M1086 126v20M1076 136h20" />
        <path d="M330 66v14M323 73h14" />
      </g>

      {/* floor */}
      <line x1="70" y1="430" x2="1130" y2="430" opacity="0.28" />

      {/* desk */}
      <g>
        <line x1="140" y1="316" x2="1060" y2="316" />
        <line x1="140" y1="326" x2="1060" y2="326" />
        <line x1="140" y1="316" x2="140" y2="326" />
        <line x1="1060" y1="316" x2="1060" y2="326" />
        <line x1="176" y1="326" x2="176" y2="430" />
        <line x1="1024" y1="326" x2="1024" y2="430" />
      </g>

      {/* monitor */}
      <g>
        <rect x="470" y="120" width="262" height="124" rx="6" />
        <rect x="484" y="134" width="234" height="96" rx="3" opacity="0.28" />
        <g opacity="0.42" strokeWidth="1.2">
          <line x1="498" y1="152" x2="562" y2="152" />
          <line x1="514" y1="166" x2="604" y2="166" />
          <line x1="514" y1="180" x2="568" y2="180" />
          <line x1="530" y1="194" x2="622" y2="194" />
          <line x1="530" y1="208" x2="582" y2="208" />
          <line x1="514" y1="222" x2="546" y2="222" />
        </g>
        <rect x="632" y="190" width="6" height="11" opacity="0.8" />
        <line x1="588" y1="244" x2="588" y2="310" />
        <line x1="612" y1="244" x2="612" y2="310" />
        <rect x="566" y="310" width="68" height="6" rx="2" />
      </g>

      {/* laptop, seen from behind */}
      <g>
        <path d="M208 316V248l114-10v78" />
        <path d="M196 316h138l10 8H186z" />
      </g>

      {/* notebook */}
      <g opacity="0.6">
        <rect x="382" y="296" width="66" height="20" rx="2" />
        <line x1="388" y1="306" x2="442" y2="306" />
      </g>

      {/* mug */}
      <g>
        <path d="M760 274h44v26a9 9 0 0 1-9 9h-26a9 9 0 0 1-9-9z" />
        <path d="M804 282c12 0 12 18 0 18" />
        <path className="scene-steam" d="M774 264c-4-7 3-11 0-18" strokeWidth="1.2" />
        <path className="scene-steam-2" d="M790 264c-4-7 3-11 0-18" strokeWidth="1.2" />
      </g>

      {/* plant */}
      <g>
        <path d="M934 316l8-42h46l8 42z" />
        <line x1="944" y1="288" x2="986" y2="288" opacity="0.4" />
        <line x1="964" y1="274" x2="964" y2="238" />
        <path d="M964 252c-19-4-27-22-19-36 12 6 20 22 19 36z" />
        <path d="M964 244c19-4 27-22 19-36-12 6-20 22-19 36z" />
        <path d="M964 238c-7-18-1-34 7-38 6 10 2 28-7 38z" />
      </g>

      {/* cable */}
      <path d="M636 316c10 18 30 24 66 18" opacity="0.25" strokeWidth="1.2" />

      {/* person, seen from behind */}
      <g>
        <circle cx="600" cy="266" r="27" fill="var(--bg)" />
        <path d="M583 254c7-11 27-11 34 0" opacity="0.65" strokeWidth="1.2" />
        <rect x="540" y="296" width="120" height="88" rx="20" fill="var(--bg)" />
        <line x1="554" y1="342" x2="646" y2="342" opacity="0.3" strokeWidth="1.2" />
        <line x1="592" y1="384" x2="590" y2="406" />
        <line x1="608" y1="384" x2="610" y2="406" />
        <line x1="600" y1="406" x2="560" y2="422" />
        <line x1="600" y1="406" x2="640" y2="422" />
        <line x1="600" y1="406" x2="600" y2="422" />
        <circle cx="560" cy="426" r="4" fill="var(--bg)" />
        <circle cx="640" cy="426" r="4" fill="var(--bg)" />
        <circle cx="600" cy="426" r="4" fill="var(--bg)" />
      </g>
    </svg>
  );
}
