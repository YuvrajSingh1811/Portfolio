import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Headshot from "./Headshot";

const meta = [
  { k: "Currently at", v: "Viithiisys Technologies" },
  { k: "Based in", v: "Mohali, India" },
  { k: "Status", v: "Available for opportunities" },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-20 md:pt-24">
      <div className="shell">
        <div className="flex items-baseline justify-between label">
          <span>Portfolio / 2026</span>
          <span>Mohali, India</span>
        </div>
        <div className="hairline mt-3" />

        <div className="hero-name-block">
          <Reveal>
            <h1 className="hero-name display">
              <span className="hero-name-line">Yuvraj</span>
              <span className="hero-name-line hero-name-outline">Singh</span>
            </h1>
          </Reveal>
          <Headshot />
        </div>

        <div className="hero-sub">
          <p className="label">Full Stack Developer — React, Next.js, NestJS, MongoDB</p>
        </div>

        <div className="hero-greeting">
          <div className="hero-greeting-text">
            <p className="text-[15px] md:text-base leading-relaxed max-w-lg" style={{ color: "var(--muted)" }}>
              I build interfaces for healthcare consoles, property CRMs and lab
              dashboards. Mostly React and Next.js on top, NestJS and MongoDB
              underneath. I like quiet details and APIs that hold up under real use.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#projects" className="btn btn-solid">
                See the work <ArrowUpRight size={13} />
              </a>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </div>
          </div>
          <div className="hero-greeting-side">
            <dl>
              {meta.map((m) => (
                <div
                  key={m.k}
                  className="flex items-baseline justify-between gap-4 py-2 border-b"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="label">{m.k}</dt>
                  <dd className="mono text-[11px] text-right">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
