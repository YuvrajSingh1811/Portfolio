import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="shell">
        <div className="flex items-baseline justify-between label mb-3">
          <span>07 — Contact</span>
          <span>Open to work</span>
        </div>
        <div className="hairline" />

        <Reveal>
          <h2
            className="display pt-10 md:pt-14"
            style={{ fontSize: "clamp(3rem, 11vw, 9rem)" }}
          >
            Let&apos;s talk.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 pt-10 md:pt-14">
          <div>
            <a
              href="mailto:yuvrajsingh18811@gmail.com"
              className="mono text-[13px] sm:text-[15px] tracking-[0.08em] link-line inline-block mb-10"
            >
              yuvrajsingh18811@gmail.com
            </a>

            <p className="text-[15px] leading-relaxed max-w-md mb-10" style={{ color: "var(--muted)" }}>
              Feel free to reach out if you want to collaborate, have a question,
              or just want to connect. I&apos;m always open to new opportunities.
            </p>

            <div className="border-t" style={{ borderColor: "var(--line)" }}>
              <div className="flex items-baseline justify-between py-3 border-b" style={{ borderColor: "var(--line)" }}>
                <span className="label">Location</span>
                <span className="mono text-[11.5px]">Chandigarh, Punjab, India</span>
              </div>
              {[
                { l: "GitHub", h: "https://github.com/YuvrajSingh1811" },
                { l: "LinkedIn", h: "https://www.linkedin.com/in/yuvraj-singh-62a6b1286/" },
              ].map((s) => (
                <a
                  key={s.l}
                  href={s.h}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-baseline justify-between py-3 border-b group"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span className="label">{s.l}</span>
                  <span className="mono text-[11.5px] inline-flex items-center gap-1.5 group-hover:opacity-60 transition-opacity">
                    Open <ArrowUpRight size={12} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="label block mb-2" htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="field"
              />
            </div>
            <div>
              <label className="label block mb-2" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="field"
              />
            </div>
            <div>
              <label className="label block mb-2" htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                className="field resize-none"
              />
            </div>

            {status === "success" && (
              <p className="mono text-[11px] tracking-[0.14em] uppercase">Message sent. I&apos;ll reply soon.</p>
            )}
            {status === "error" && (
              <p className="mono text-[11px] tracking-[0.14em] uppercase">Something went wrong. Try again.</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="btn btn-solid w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Sending..." : "Send message"}
              <ArrowUpRight size={13} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
