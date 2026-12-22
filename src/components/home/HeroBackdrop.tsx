import WaveBackground from "@/components/site/WaveBackground";

// Dark hero background: a slow Nucleus-green glow, the wave lines from the previous homepage,
// film grain, and (on wide screens) thumbnails of our real work drifting at the edges.
// Everything here is decoration, so it's hidden from screen readers. Motion stops for reduced-motion users.

type Floater = { id: string; vertical?: boolean; style: React.CSSProperties; delay: string };

const floaters: Floater[] = [
  { id: "R8rRqHxmOgA", style: { left: "2.5%", top: "17%", width: 230, rotate: "-4deg" }, delay: "0s" },
  { id: "nFeTjz0TEtg", vertical: true, style: { left: "13%", top: "39%", width: 116, rotate: "3deg" }, delay: "-3s" },
  { id: "3izP_TK6CLc", style: { left: "3.5%", top: "63%", width: 196, rotate: "2deg" }, delay: "-6s" },
  { id: "nAQunPzAmDk", vertical: true, style: { right: "12.5%", top: "15%", width: 110, rotate: "-3deg" }, delay: "-2s" },
  { id: "lWkJxNutQmQ", style: { right: "2.5%", top: "36%", width: 226, rotate: "4deg" }, delay: "-5s" },
  { id: "Rwqh3gk7Y1g", vertical: true, style: { right: "9%", top: "61%", width: 118, rotate: "-2deg" }, delay: "-8s" },
];

const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")";

export default function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="nc-glow nc-glow-a" />
      <div className="nc-glow nc-glow-b" />
      <WaveBackground className="opacity-70" />
      {floaters.map((f) => (
        <img
          key={f.id}
          src={`https://i.ytimg.com/vi/${f.id}/${f.vertical ? "oardefault" : "mqdefault"}.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
          className={`nc-float absolute hidden rounded-xl object-cover opacity-50 shadow-2xl ring-1 ring-white/10 xl:block ${f.vertical ? "aspect-[9/16]" : "aspect-video"}`}
          style={{ ...f.style, animationDelay: f.delay }}
        />
      ))}
      {/* Grain, a vignette, and a fade into the page below */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: grain }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,transparent_35%,rgba(6,8,6,0.85)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#060806]" />
    </div>
  );
}
