import Reveal from "./Reveal";

export default function Statement() {
  return (
    <section
      className="py-16 md:py-24"
      style={{ backgroundColor: "var(--block)" }}
    >
      <div className="shell">
        <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-10 lg:gap-16 items-end">
          <div>
            <p className="label mb-6">01 — What I do</p>
            <h2
              className="display"
              style={{ fontSize: "clamp(2.8rem, 9.6vw, 8rem)", lineHeight: 0.94 }}
            >
              <Reveal>
                <span className="block">Full Stack</span>
              </Reveal>
              <Reveal delay={90}>
                <span className="block outline-text">Engineer</span>
              </Reveal>
            </h2>
          </div>

          <div>
            <p className="text-[15px] leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
              Screens up front. APIs underneath. I build both sides of the
              product, then stay until the details feel right.
            </p>
            <div className="hairline mb-4" />
            <dl className="space-y-2">
              <div className="flex items-baseline justify-between">
                <dt className="label">Experience</dt>
                <dd className="mono text-[12px]">1+ years</dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="label">Projects built</dt>
                <dd className="mono text-[12px]">10+</dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="label">Mode</dt>
                <dd className="mono text-[12px]">Full-time</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
