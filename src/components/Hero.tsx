import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Portrait from "./Portrait";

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

        <div className="hero-role pt-8 md:pt-10">
          <Reveal>
            <p className="hero-role-line display" style={{ fontSize: "clamp(2.1rem, 8.6vw, 7.4rem)" }}>
              <span className="hero-bracket">&lt;</span> Full Stack Developer{" "}
              <span className="hero-bracket">/&gt;</span>
            </p>
          </Reveal>
          <div className="hero-role-foot">
            <span className="label">@2026</span>
            <div className="hero-role-figure">
              <Portrait />
            </div>
          </div>
        </div>

        <div className="hero-greeting">
          <div className="hero-greeting-text">
            <Reveal>
              <h1 className="hero-hello" style={{ fontSize: "clamp(2.1rem, 5.4vw, 3.6rem)" }}>
                Hi, I&apos;m Yuvraj.
              </h1>
            </Reveal>
            <p className="text-[15px] md:text-base leading-relaxed max-w-lg mt-5" style={{ color: "var(--muted)" }}>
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
            <Portrait className="portrait-lg" />
            <dl className="mt-6">
              {meta.map((m) => (
                <div key={m.k} className="flex items-baseline justify-between gap-4 py-2 border-b" style={{ borderColor: "var(--line)" }}>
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
