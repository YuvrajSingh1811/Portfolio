/* A crowd of people queueing to look at one laptop. Drawn in a single line weight. */

type Fig = {
  x: number;
  y: number;
  s: number;
  hair: number;
  body: number;
  acc: number;
  tilt: number;
};

function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const figures: Fig[] = (() => {
  const r = mulberry(20261210);
  const out: Fig[] = [];
  const rows = [
    { count: 15, base: 372, min: 58, max: 74 },
    { count: 15, base: 396, min: 76, max: 96 },
    { count: 14, base: 424, min: 98, max: 128 },
  ];
  rows.forEach((row, ri) => {
    for (let i = 0; i < row.count; i++) {
      const step = 1560 / row.count;
      out.push({
        x: 40 + i * step + (r() - 0.5) * step * 0.7,
        y: row.base + (r() - 0.5) * 10,
        s: row.min + r() * (row.max - row.min),
        hair: Math.floor(r() * 4),
        body: Math.floor(r() * 3),
        acc: Math.floor(r() * 5),
        tilt: (r() - 0.5) * 6 * (ri === 2 ? 1 : 0.4),
      });
    }
  });
  return out;
})();

function Figure({ f }: { f: Fig }) {
  const { x, y, s, hair, body, acc, tilt } = f;
  const headR = s * 0.135;
  const headY = -s * 0.72;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s / 100})`}>
      {/* head */}
      <circle cx={0} cy={headY} r={headR} />
      {/* hair */}
      {hair === 0 && <path d={`M ${-headR} ${headY - headR * 0.25} Q 0 ${headY - headR * 2.1} ${headR} ${headY - headR * 0.25}`} />}
      {hair === 1 && (
        <path
          d={`M ${-headR * 1.02} ${headY - headR * 0.35} q ${headR * 0.3} ${-headR * 0.9} ${headR * 0.66} ${-headR * 0.55} q ${headR * 0.28} ${-headR * 0.6} ${headR * 0.7} ${-headR * 0.05} q ${headR * 0.3} ${-headR * 0.5} ${headR * 0.68} ${headR * 0.1}`}
        />
      )}
      {hair === 2 && <path d={`M ${-headR} ${headY - headR * 0.55} q ${headR} ${-headR * 0.75} ${headR * 2} 0`} />}
      {hair === 3 && <path d={`M ${-headR * 0.95} ${headY - headR * 0.7} L ${headR * 0.95} ${headY - headR * 0.85}`} />}
      {/* neck + shoulders */}
      <path d={`M ${-headR * 0.42} ${headY + headR * 0.92} L ${-headR * 0.42} ${headY + headR * 1.35}`} />
      <path d={`M ${headR * 0.42} ${headY + headR * 0.92} L ${headR * 0.42} ${headY + headR * 1.35}`} />
      {body === 0 && (
        <path d={`M ${-s * 0.27} 0 C ${-s * 0.27} ${-s * 0.4} ${-s * 0.11} ${-s * 0.5} 0 ${-s * 0.5} C ${s * 0.11} ${-s * 0.5} ${s * 0.27} ${-s * 0.4} ${s * 0.27} 0`} />
      )}
      {body === 1 && (
        <path d={`M ${-s * 0.3} 0 L ${-s * 0.26} ${-s * 0.42} Q 0 ${-s * 0.55} ${s * 0.26} ${-s * 0.42} L ${s * 0.3} 0`} />
      )}
      {body === 2 && (
        <path d={`M ${-s * 0.24} 0 C ${-s * 0.3} ${-s * 0.34} ${-s * 0.09} ${-s * 0.48} 0 ${-s * 0.48} C ${s * 0.09} ${-s * 0.48} ${s * 0.3} ${-s * 0.34} ${s * 0.24} 0`} />
      )}
      {/* collar line */}
      <path d={`M ${-headR * 0.9} ${-s * 0.44} Q 0 ${-s * 0.36} ${headR * 0.9} ${-s * 0.44}`} />
      {/* accessories */}
      {acc === 0 && (
        <g>
          <circle cx={-headR * 0.42} cy={headY + headR * 0.05} r={headR * 0.26} />
          <circle cx={headR * 0.42} cy={headY + headR * 0.05} r={headR * 0.26} />
          <path d={`M ${-headR * 0.16} ${headY + headR * 0.05} L ${headR * 0.16} ${headY + headR * 0.05}`} />
        </g>
      )}
      {acc === 1 && (
        <g>
          <path d={`M ${s * 0.24} ${-s * 0.3} L ${s * 0.34} ${-s * 0.06}`} />
          <rect x={s * 0.3} y={-s * 0.12} width={s * 0.11} height={s * 0.18} rx={2} />
        </g>
      )}
      {acc === 2 && (
        <g>
          <path d={`M ${-s * 0.24} ${-s * 0.28} L ${-s * 0.36} ${-s * 0.02}`} />
          <path d={`M ${-s * 0.36} ${-s * 0.02} l ${s * 0.1} 0`} />
        </g>
      )}
      {acc === 3 && (
        <path d={`M ${-headR * 1.05} ${headY - headR * 0.55} q ${headR * 1.05} ${-headR * 0.7} ${headR * 2.1} 0`} />
      )}
      {acc === 4 && <path d={`M ${-s * 0.08} ${-s * 0.36} l 0 ${s * 0.1}`} />}
    </g>
  );
}

const heads = (() => {
  const r = mulberry(77123);
  const out: { x: number; y: number; s: number; hair: number }[] = [];
  for (let i = 0; i < 34; i++) {
    const step = 1580 / 34;
    out.push({
      x: 20 + i * step + (r() - 0.5) * step * 0.8,
      y: 352 + (r() - 0.5) * 14,
      s: 50 + r() * 22,
      hair: Math.floor(r() * 4),
    });
  }
  return out;
})();

export default function CrowdScene({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 440"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {heads.map((h, i) => {
        const headR = h.s * 0.135;
        const headY = -h.s * 0.72;
        return (
          <g key={`h${i}`} transform={`translate(${h.x} ${h.y}) scale(${h.s / 100})`}>
            <circle cx={0} cy={headY} r={headR} />
            {h.hair === 0 && <path d={`M ${-headR} ${headY - headR * 0.3} Q 0 ${headY - headR * 2} ${headR} ${headY - headR * 0.3}`} />}
            {h.hair === 1 && <path d={`M ${-headR * 1.02} ${headY - headR * 0.35} q ${headR * 0.3} ${-headR * 0.9} ${headR * 0.66} ${-headR * 0.55} q ${headR * 0.28} ${-headR * 0.6} ${headR * 0.7} ${-headR * 0.05}`} />}
            {h.hair === 2 && <path d={`M ${-headR * 0.95} ${headY - headR * 0.7} L ${headR * 0.95} ${headY - headR * 0.85}`} />}
            <path d={`M ${-headR * 0.9} ${headY + headR * 1.4} Q 0 ${headY + headR * 1.15} ${headR * 0.9} ${headY + headR * 1.4}`} />
          </g>
        );
      })}
      {figures.map((f, i) => (
        <Figure key={i} f={f} />
      ))}
      {/* the laptop everyone is looking at */}
      <g transform="translate(1490 0)">
        <path d="M -70 396 L 70 396 L 70 404 L -70 404 Z" />
        <path d="M -34 396 L -30 350 L 34 350 L 38 396" />
        <path d="M -30 350 L 30 350 L 30 372 L -30 372 Z" />
        <path d="M -18 358 L 6 358" />
        <path d="M -18 364 L 14 364" />
      </g>
    </svg>
  );
}
