import { ArrowUpRight } from "lucide-react";
import { certifications } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28" style={{ backgroundColor: "var(--block)" }}>
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>06 — Certifications</span>
          <span>{String(certifications.length).padStart(2, "0")} credentials</span>
        </div>
        <div className="hairline" />

        <h2
          className="display pt-10 md:pt-14 pb-8"
          style={{ fontSize: "clamp(2.2rem, 5.4vw, 4rem)" }}
        >
          Credentials
        </h2>

        <div className="border-t" style={{ borderColor: "var(--line)" }}>
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <a
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[26px_1fr_auto] sm:grid-cols-[26px_1fr_1fr_auto] items-baseline gap-4 py-5 border-b"
                style={{ borderColor: "var(--line)" }}
              >
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[14.5px] group-hover:opacity-60 transition-opacity">
                  {c.title}
                </span>
                <span
                  className="hidden sm:block mono text-[11px] tracking-[0.14em] uppercase"
                  style={{ color: "var(--muted)" }}
                >
                  {c.issuer}
                </span>
                <span className="flex items-center gap-4 justify-self-end">
                  <span className="label">{c.date}</span>
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
