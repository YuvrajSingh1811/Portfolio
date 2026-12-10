import { useState } from "react";
import { skills } from "../data/portfolioData";

const categories = Object.keys(skills) as (keyof typeof skills)[];

export default function Skills() {
  const [active, setActive] = useState<keyof typeof skills>("Frontend");

  return (
    <section id="skills" className="py-20 md:py-28" style={{ backgroundColor: "var(--block)" }}>
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>04 — Stack</span>
          <span>{categories.length} categories</span>
        </div>
        <div className="hairline" />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 pt-10 md:pt-14">
          <div>
            <h2 className="display" style={{ fontSize: "clamp(2.2rem, 5.4vw, 4rem)", lineHeight: 0.96 }}>
              Technologies
              <br />
              <span className="outline-text">I work with</span>
            </h2>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((c) => {
                const on = c === active;
                return (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className="mono text-[10.5px] tracking-[0.18em] uppercase px-4 py-2.5 border cursor-pointer transition-colors duration-300"
                    style={{
                      borderColor: on ? "var(--fg)" : "var(--line)",
                      background: on ? "var(--fg)" : "transparent",
                      color: on ? "var(--bg)" : "var(--muted)",
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div className="border-t" style={{ borderColor: "var(--line)" }}>
              {skills[active].map((s, i) => (
                <div
                  key={`${active}-${s.name}`}
                  className="flex items-baseline gap-5 py-4 border-b"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="label" style={{ width: 26 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px]">{s.name}</span>
                  <span
                    className="flex-1 h-px mb-1"
                    style={{ background: "var(--line)" }}
                  />
                  <span className="label">{active}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
