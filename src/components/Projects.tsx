import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>03 — Selected work</span>
          <span>{String(projects.length).padStart(2, "0")} projects</span>
        </div>
        <div className="hairline" />

        <h2
          className="display pt-10 md:pt-14 pb-8 md:pb-12"
          style={{ fontSize: "clamp(2.4rem, 7vw, 5.5rem)" }}
        >
          Things I&apos;ve built
        </h2>

        <div className="grid md:grid-cols-2 gap-x-6 gap-y-10">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 90} className="h-full">
              <article className="folder h-full">
                <div className="folder-tab">{String(i + 1).padStart(2, "0")}</div>
                <div className="folder-body flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3
                      className="display"
                      style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.1rem)", lineHeight: 0.95 }}
                    >
                      {p.title}
                    </h3>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono folder-muted shrink-0 inline-flex items-center gap-1.5 text-[10.5px] tracking-[0.18em] uppercase pt-1"
                        style={{ color: "var(--muted)" }}
                      >
                        Live site <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>

                  <p
                    className="folder-muted text-[13.5px] leading-relaxed mb-6 flex-1"
                    style={{ color: "var(--muted)" }}
                  >
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="mono text-[10.5px] tracking-[0.14em] uppercase folder-muted"
                        style={{ color: "var(--muted)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
