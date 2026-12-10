import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";
import FolderCard from "./FolderCard";

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>03 — Selected work</span>
          <span>{String(projects.length).padStart(2, "0")} projects</span>
        </div>
        <div className="hairline" />

        <div className="flex flex-wrap items-end justify-between gap-4 pt-8 md:pt-12 pb-6 md:pb-8">
          <h2 className="display" style={{ fontSize: "clamp(2rem, 5.4vw, 3.6rem)" }}>
            Featured Projects
          </h2>
          <a
            href="https://github.com/YuvrajSingh1811"
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-[11px] tracking-[0.18em] uppercase link-line inline-flex items-center gap-1.5"
          >
            More on GitHub <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="folder-row">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 70}>
              <FolderCard index={String(i + 1).padStart(2, "0")} title={p.title} tech={p.tech} demo={p.demo}>
                {p.description}
              </FolderCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
