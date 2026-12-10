import { stackTicker } from "../data/portfolioData";

export default function Ticker() {
  const row = [...stackTicker, ...stackTicker];
  return (
    <div
      className="marquee-mask py-4 select-none"
      style={{
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
        backgroundColor: "var(--bg)",
      }}
      aria-hidden="true"
    >
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0">
            {row.map((item, i) => (
              <span
                key={`${dup}-${i}`}
                className="mono text-[11px] tracking-[0.22em] uppercase flex items-center whitespace-nowrap"
                style={{ color: "var(--muted)" }}
              >
                {item}
                <span
                  className="mx-6 inline-block"
                  style={{
                    width: 4,
                    height: 4,
                    background: "var(--muted)",
                    transform: "rotate(45deg)",
                  }}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
