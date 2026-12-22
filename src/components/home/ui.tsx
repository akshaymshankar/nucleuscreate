import { useEffect, useRef, type ReactNode } from "react";

// Shared layout pieces for the Nucleus pages. Colours and fonts come from src/theme.css.

export const wrap = "mx-auto w-full max-w-[var(--nc-max)] px-5 sm:px-8";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nc-accent";
export const btn = {
  dark: `${btnBase} bg-nc-ink text-white hover:bg-neutral-700`,
  light: `${btnBase} bg-white text-nc-ink hover:bg-neutral-200`,
  line: `${btnBase} border border-nc-line text-nc-ink hover:border-nc-ink`,
};

// Fades a block in once as it scrolls into view. Reduced-motion users see it straight away (theme.css).
export function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // @ts-expect-error: ref type differs per tag, all are HTMLElements
    <Tag ref={ref} className={`nc-reveal ${className}`}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-medium text-nc-accent">{children}</p>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-nc-ink sm:text-5xl ${className}`}>{children}</h2>;
}
