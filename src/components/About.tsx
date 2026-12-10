import { aboutFacts } from "../data/portfolioData";
import Reveal from "./Reveal";
import Portrait from "./Portrait";
import DeskScene from "./DeskScene";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>02 — About</span>
          <span>Mohali, IN</span>
        </div>
        <div className="hairline" />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 pt-12 md:pt-16">
          <div>
            <Reveal>
              <h2
                className="display"
                style={{ fontSize: "clamp(2.35rem, 4.8vw, 3.7rem)", lineHeight: 0.92 }}
              >
                Crafting interfaces
                <br />
                people love to use
              </h2>
            </Reveal>
          </div>

          <div className="max-w-xl">
            <div className="about-top">
              <Portrait className="portrait-sm" />
              <div className="about-scene" aria-hidden="true">
                <DeskScene />
              </div>
            </div>
            <Reveal delay={80}>
              <p className="text-[15px] md:text-base leading-relaxed mb-5">
                I&apos;m a Computer Science graduate currently working as a Full
                Stack Developer at Viithiisys Technologies. I build responsive web
                applications using React.js, Tailwind CSS, and modern frontend
                tools.
              </p>
              <p
                className="text-[15px] md:text-base leading-relaxed mb-10"
                style={{ color: "var(--muted)" }}
              >
                I enjoy creating clean user interfaces and integrating APIs to
                deliver real-world functionality. I&apos;m currently expanding my
                skills into backend development with Node.js and Express.js.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <dl className="border-t" style={{ borderColor: "var(--line)" }}>
                {aboutFacts.map((f) => (
                  <div
                    key={f.label}
                    className="grid grid-cols-[110px_1fr] sm:grid-cols-[150px_1fr] gap-4 py-3 border-b"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <dt className="label pt-[3px]">{f.label}</dt>
                    <dd className="text-[13.5px] leading-relaxed">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
