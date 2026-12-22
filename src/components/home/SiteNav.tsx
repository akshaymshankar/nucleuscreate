import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { contact } from "@/data/content";
import { wrap } from "./ui";

// Fixed header. On pages that open with a dark hero (`overDark`) it starts transparent with a white
// logo, then turns white with a black logo once you scroll, as on the previous site.
// The logo file is a white mark, so it's inverted to black on light backgrounds.
export default function SiteNav({ overDark = false }: { overDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const dark = overDark && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        dark ? "bg-transparent text-white" : "bg-white text-nc-ink shadow-[0_1px_0_var(--nc-line)]"
      }`}
    >
      <nav className={`${wrap} flex h-16 items-center justify-between gap-4`} aria-label="Main">
        <Link to="/" className="flex items-center gap-2" aria-label="Nucleus home">
          <img src="/logo-mark.png" alt="" width={28} height={28} className={`h-7 w-7 transition ${dark ? "" : "invert"}`} />
          <span className="text-lg font-semibold tracking-tight">Nucleus</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {[
            { label: "Work", to: "/#work" },
            { label: "Process", to: "/#process" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className={`hidden rounded-full px-3 py-2 text-[15px] transition-opacity hover:opacity-100 sm:block ${dark ? "opacity-80" : "opacity-70"}`}>
              {l.label}
            </Link>
          ))}
          <a
            href={contact.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-1 inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              dark ? "bg-white text-nc-ink hover:bg-neutral-200" : "bg-nc-ink text-white hover:bg-neutral-700"
            }`}
          >
            Book a call
          </a>
        </div>
      </nav>
    </header>
  );
}
