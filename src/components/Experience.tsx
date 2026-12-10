import { experience } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>05 — Experience</span>
          <span>Mohali, IN</span>
        </div>
        <div className="hairline" />

        <div className="pt-10 md:pt-14">
          {experience.map((exp, idx) => (
            <Reveal key={idx}>
              <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-16">
                <div>
                  <h2 className="display" style={{ fontSize: "clamp(2rem, 4.6vw, 3.2rem)", lineHeight: 0.95 }}>
                    {exp.company}
                  </h2>
                  <p className="mono text-[12px] tracking-[0.16em] uppercase mt-4">
                    {exp.role}
                  </p>
                  <p className="label mt-2">{exp.period}</p>
                </div>

                <ul className="border-t" style={{ borderColor: "var(--line)" }}>
                  {exp.responsibilities.map((r, i) => (
                    <li
                      key={i}
                      className="flex items-baseline gap-4 py-4 border-b"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <span className="label shrink-0" style={{ width: 26 }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14.5px] leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
