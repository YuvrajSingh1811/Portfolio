import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { navLinks } from "../data/portfolioData";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: scrolled ? "var(--bg)" : "transparent",
          borderBottom: `1px solid ${scrolled ? "var(--line)" : "transparent"}`,
          transition: "background-color .3s ease, border-color .3s ease",
        }}
      >
        <div className="shell flex items-center justify-between h-[68px]">
          <a href="#top" className="flex items-baseline gap-3 group">
            <span className="mono text-[13px] font-medium tracking-[0.14em] uppercase">
              Yuvraj Singh
            </span>
            <span className="label hidden sm:inline">Full Stack Developer</span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="label link-line hover:opacity-100"
                style={{ color: "var(--fg)" }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a href="/Yuvraj_Resume.pdf" download className="btn">
              <Download size={12} /> Resume
            </a>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-[42px] h-[42px] flex items-center justify-center border cursor-pointer"
              style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>

          <div className="flex md:hidden items-center gap-1">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-10 h-10 flex items-center justify-center cursor-pointer"
              style={{ color: "var(--fg)" }}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="w-10 h-10 flex items-center justify-center cursor-pointer"
              style={{ color: "var(--fg)" }}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden flex flex-col justify-center px-6"
          style={{ backgroundColor: "var(--bg)" }}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="display flex items-baseline gap-4 py-2"
                style={{ fontSize: "clamp(2.4rem, 12vw, 3.6rem)" }}
              >
                <span className="label" style={{ letterSpacing: "0.1em" }}>
                  0{i + 1}
                </span>
                {l.label}
              </a>
            ))}
          </div>
          <div className="hairline my-6" />
          <a
            href="/Yuvraj_Resume.pdf"
            download
            onClick={() => setOpen(false)}
            className="btn btn-solid self-start"
          >
            <Download size={12} /> Resume
          </a>
        </div>
      )}
    </>
  );
}
