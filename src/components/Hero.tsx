import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroArt from "./HeroArt";
import Reveal from "./Reveal";

const meta = [
  { k: "Currently at", v: "Viithiisys Technologies" },
  { k: "Based in", v: "Mohali, India" },
  { k: "Status", v: "Available for opportunities" },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-24 md:pt-28">
      <div className="shell">
        <div className="flex items-baseline justify-between label">
          <span>Portfolio / 2026</span>
          <span>Full Stack Developer</span>
        </div>
        <div className="hairline mt-3" />

        <div className="pt-10 md:pt-14">
          <Reveal>
            <p className="label mb-4 md:mb-6">Hi, I&apos;m</p>
          </Reveal>

          <h1 className="display" style={{ fontSize: "clamp(3.8rem, 19vw, 17rem)" }}>
            <Reveal>
              <span className="block">Yuvraj</span>
            </Reveal>
            <Reveal delay={90}>
              <span className="block outline-text">Singh</span>
            </Reveal>
          </h1>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-start pt-8 md:pt-10">
          <div>
            <div className="hairline mb-6" />
            <p className="mono text-[13px] tracking-[0.16em] uppercase mb-5">
              Full Stack Developer
            </p>
            <p
              className="text-[15px] md:text-base leading-relaxed max-w-md mb-8"
              style={{ color: "var(--muted)" }}
            >
              Building responsive, modern web applications with React.js, Next.js
              and NestJS. I like clean interfaces, quiet details, and APIs that
              hold up under real use.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-solid">
                See the work <ArrowUpRight size={13} />
              </a>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </div>
          </div>

          <div>
            <div style={{ color: "var(--fg)", opacity: 0.9 }}>
              <HeroArt />
            </div>
            <div className="hairline mt-6 mb-4" />
            <dl className="space-y-2">
              {meta.map((m) => (
                <div key={m.k} className="flex items-baseline justify-between gap-4">
                  <dt className="label">{m.k}</dt>
                  <dd className="mono text-[11.5px] text-right">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-12 pb-10 md:pt-16" style={{ color: "var(--muted)" }}>
          <ArrowDown size={13} />
          <span className="label">Scroll</span>
        </div>
      </div>
    </section>
  );
}
