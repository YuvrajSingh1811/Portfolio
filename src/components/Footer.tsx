import { navLinks, socialLinks } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="pt-14 md:pt-20">
      <div className="shell">
        <p className="footer-quote">
          One last thing: the coffee is still warm.
        </p>
      </div>

      <div className="shell">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-10 pb-6">
          <h2 className="display" style={{ fontSize: "clamp(2.2rem, 6.4vw, 5rem)" }}>
            See you around.
          </h2>
          <p className="label pb-2">The desk — 2026</p>
        </div>
        <a
          href="mailto:yuvrajsingh18811@gmail.com"
          className="mono text-[12px] tracking-[0.12em] uppercase link-line"
        >
          yuvrajsingh18811@gmail.com
        </a>
      </div>

      <div className="shell">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr] gap-10 py-12">
          <div>
            <a href="#top" className="mono text-[13px] tracking-[0.14em] uppercase">
              Yuvraj Singh
            </a>
            <p className="text-[13.5px] leading-relaxed max-w-xs mt-4" style={{ color: "var(--muted)" }}>
              Full Stack Developer building modern, responsive web applications
              with clean UI and great user experiences.
            </p>
          </div>

          <div>
            <p className="label mb-4">Navigate</p>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[13.5px] link-line">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4">Elsewhere</p>
            <ul className="space-y-2">
              {socialLinks.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target={s.url.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="text-[13.5px] link-line"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 py-6">
          <p className="label">&copy; {new Date().getFullYear()} Yuvraj Singh</p>
          <p className="label">Drawn and built by Yuvraj Singh</p>
        </div>
      </div>
    </footer>
  );
}
