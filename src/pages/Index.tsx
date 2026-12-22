import { ArrowUpRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import LeadForm from "@/components/home/LeadForm";
import SiteFooter from "@/components/home/SiteFooter";
import HeroBackdrop from "@/components/home/HeroBackdrop";
import SiteNav from "@/components/home/SiteNav";
import { btn, Eyebrow, H2, Reveal, wrap } from "@/components/home/ui";
import {
  breakingMoney,
  channels,
  clients,
  contact,
  faqs,
  hero,
  infiniteLoops,
  longForm,
  process,
  shortForm,
  testimonial,
  type Short,
  type Video,
} from "@/data/content";
import usePageMeta from "@/hooks/use-page-meta";
import { compact, floorPlus } from "@/lib/format";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/site";

const channelOf = (id: string) => channels.find((c) => c.id === id);
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

// Hero numbers, worked out from content.ts so they always match what the page shows.
const totalViews = [...longForm, ...shortForm].reduce((sum, v) => sum + v.views, 0);
const totalSubs = channels.reduce((sum, c) => sum + c.subscribers, 0);
const numbers = [
  { value: floorPlus(totalViews), label: "views on the videos on this page" },
  { value: floorPlus(totalSubs), label: "subscribers across the channels we've worked with" },
  { value: String(channels.length), label: "channels" },
];

export default function Index() {
  usePageMeta({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" });

  return (
    <div className="min-h-screen bg-nc-bg font-sans text-nc-ink antialiased">
      <SiteNav overDark />
      <main>
        <Hero />
        <Work />
        <CaseStudy />
        <Testimonial />
        <Process />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------- 2 + 3. Hero, with the numbers and the client names ---------- */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--nc-hero)] text-white">
      <HeroBackdrop />
      <div className={`${wrap} relative flex min-h-[100svh] flex-col pb-10 pt-32 sm:pt-36`}>
        <Reveal className="mx-auto flex max-w-3xl flex-1 flex-col items-center text-center">
          <p className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-sm text-[#86efac]">{hero.mission}</p>
          <h1 className="mt-7 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-7xl lg:text-[5.1rem]">{hero.headline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl">{hero.sub}</p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={contact.calendly} target="_blank" rel="noopener noreferrer" className={btn.light}>
              Book a call
            </a>
            <a href="#work" className={`${btn.light} !bg-white/10 !text-white ring-1 ring-white/20 hover:!bg-white/15`}>
              See the work
            </a>
          </div>
        </Reveal>

        <dl className="mx-auto mt-20 grid w-full max-w-4xl grid-cols-3 sm:divide-x sm:divide-dashed sm:divide-white/15">
          {numbers.map((n) => (
            <div key={n.label} className="px-2 text-center sm:px-6">
              <dd className="text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">{n.value}</dd>
              <dt className="mx-auto mt-2 max-w-[13rem] text-xs leading-snug text-white/55 sm:text-sm">{n.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-16 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/45">Channels and brands we've worked with</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
            {clients.map((c) => (
              <li key={c.name} className="text-lg font-semibold tracking-tight text-white/60 sm:text-xl">
                {c.logo ? <img src={c.logo} alt={c.name} loading="lazy" className="h-7 w-auto opacity-70 brightness-0 invert" /> : c.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 + 5. Work: long form and short form, side by side ---------- */

function Work() {
  return (
    <section id="work" className={`${wrap} scroll-mt-20 py-20 sm:py-28`}>
      <Reveal className="max-w-2xl">
        <Eyebrow>Work</Eyebrow>
        <H2 className="mt-3">Videos people chose to watch.</H2>
        <p className="mt-4 text-lg leading-relaxed text-nc-muted">Long videos that build trust, and short ones that bring people to them.</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-8">
          <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.12em] text-nc-muted">Long form</h3>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2">
            {longForm.map((v, i) => (
              // With an odd number of videos, the first one spans both columns so the grid stays even.
              <Reveal as="li" key={v.youtubeId} className={i === 0 && longForm.length % 2 ? "sm:col-span-2" : ""}>
                <LongCard video={v} large={i === 0 && longForm.length % 2 === 1} />
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-4">
          <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.12em] text-nc-muted">Short form</h3>
          {/* Phones: a sideways scrolling row. Large screens: a column beside the long-form grid. */}
          <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-x-4 lg:gap-y-7 lg:overflow-visible lg:px-0">
            {shortForm.map((s) => (
              <li key={s.youtubeId ?? s.url} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
                <ShortCard short={s} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <InfiniteLoops />
    </section>
  );
}

function LongCard({ video, large = false }: { video: Video; large?: boolean }) {
  const ch = channelOf(video.channel);
  return (
    <a href={yt(video.youtubeId)} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative aspect-video overflow-hidden rounded-[var(--nc-radius)] bg-nc-soft">
        <img
          src={thumb(video.youtubeId)}
          alt=""
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <PlayBadge />
      </div>
      <p className={`mt-3 line-clamp-2 font-medium leading-snug ${large ? "text-xl sm:text-2xl" : "text-[17px]"}`}>{video.title}</p>
      <p className="mt-1 text-[15px] text-nc-muted">
        <span className="font-semibold text-nc-ink">{compact(video.views)} views</span> · {ch?.name}
      </p>
    </a>
  );
}

function ShortCard({ short }: { short: Short }) {
  const ch = channelOf(short.channel);
  const href = short.youtubeId ? `https://www.youtube.com/shorts/${short.youtubeId}` : short.url!;
  const src = short.image ?? `https://i.ytimg.com/vi/${short.youtubeId}/oardefault.jpg`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[var(--nc-radius)] bg-nc-soft">
        <img
          src={src}
          alt=""
          width={540}
          height={960}
          loading="lazy"
          decoding="async"
          // A few Shorts have no vertical thumbnail; fall back to the standard one, cropped.
          onError={(e) => {
            const img = e.currentTarget;
            if (short.youtubeId && !img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${short.youtubeId}/hqdefault.jpg`;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-white">
          <p className="text-lg font-semibold leading-none">{compact(short.views)}</p>
          <p className="mt-1 text-xs text-white/75">views on {short.platform}</p>
        </div>
      </div>
      <p className="mt-2.5 line-clamp-2 text-sm font-medium leading-snug">{short.title}</p>
      <p className="mt-0.5 text-sm text-nc-muted">{ch?.name}</p>
    </a>
  );
}

function PlayBadge() {
  return (
    <span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-nc-ink opacity-0 transition-opacity group-hover:opacity-100">
      <Play className="ml-0.5 h-4 w-4 fill-current" />
    </span>
  );
}

function InfiniteLoops() {
  const ch = channelOf(infiniteLoops.channel)!;
  return (
    <Reveal className="mt-20 rounded-[calc(var(--nc-radius)*1.5)] bg-nc-soft p-6 sm:p-10">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-nc-muted">Weekly interview show</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">{ch.name}</h3>
          <p className="mt-1 text-[15px] font-semibold">{compact(ch.subscribers)} subscribers</p>
          <p className="mt-4 leading-relaxed text-nc-muted">{infiniteLoops.line}</p>
          <a href={ch.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-[15px] font-medium underline decoration-nc-line underline-offset-4 hover:decoration-nc-ink">
            Visit the channel <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="lg:col-span-7">
          <ul className="grid grid-cols-3 gap-3">
            {infiniteLoops.episodes.map((e) => (
              <li key={e.youtubeId}>
                <a href={yt(e.youtubeId)} target="_blank" rel="noopener noreferrer" className="group block" title={e.title}>
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-white">
                    <img src={thumb(e.youtubeId)} alt={e.title} width={640} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {infiniteLoops.comments.map((c) => (
              <figure key={c.text} className="rounded-xl bg-white p-5">
                <blockquote className="text-[15px] leading-relaxed">“{c.text}”</blockquote>
                <figcaption className="mt-3 text-sm text-nc-muted">
                  YouTube comment on{" "}
                  <a href={yt(c.youtubeId)} target="_blank" rel="noopener noreferrer" className="underline decoration-nc-line underline-offset-4 hover:text-nc-ink">
                    {c.on}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- 6. Case study ---------- */

function CaseStudy() {
  const bm = breakingMoney;
  return (
    <section aria-label="Case study" className={`${wrap} pb-20 sm:pb-28`}>
      <Reveal>
        <Link to={bm.link} className="group grid items-center gap-10 overflow-hidden rounded-[calc(var(--nc-radius)*1.5)] border border-nc-line p-6 transition-colors hover:border-nc-ink sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <p className="text-sm font-medium text-nc-accent">Case study · Breaking Money · {bm.label}</p>
            <h3 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.6rem]">{bm.headline}</h3>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-nc-muted">{bm.text}</p>
            {bm.stats.length > 0 && (
              <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
                {bm.stats.map((s) => (
                  <div key={s.label}>
                    <dd className="text-4xl font-semibold tracking-[-0.03em]">{s.value}</dd>
                    <dt className="mt-1 text-sm text-nc-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
            )}
            <ul className="mt-8 flex flex-wrap gap-2">
              {bm.facts.map((f) => (
                <li key={f} className="rounded-full bg-nc-accent-soft px-3 py-1.5 text-sm font-medium text-nc-accent">
                  {f}
                </li>
              ))}
            </ul>
            <span className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium">
              Read the case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
          <ul className="grid grid-cols-3 gap-3 self-center">
            {bm.pieces.map((p) => (
              <li key={p.image}>
                <img
                  src={p.image}
                  alt={p.title}
                  width={720}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-xl object-cover ring-1 ring-black/5"
                />
                <p className="mt-2.5 text-[15px] font-semibold leading-none">{p.views}</p>
                <p className="mt-1 text-xs text-nc-muted">{p.title}</p>
              </li>
            ))}
          </ul>
        </Link>
      </Reveal>
    </section>
  );
}

/* ---------- 7. Testimonial ---------- */
// Hidden on the live site until the video file is added in content.ts.

function Testimonial() {
  const t = testimonial;
  if (!t.videoUrl && !import.meta.env.DEV) return null;
  return (
    <section aria-label="Testimonial" className="border-t border-nc-line bg-nc-soft">
      <div className={`${wrap} py-20 sm:py-28`}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>In their words</Eyebrow>
          <div className="mt-8 overflow-hidden rounded-[calc(var(--nc-radius)*1.5)] bg-white">
            {t.videoUrl ? (
              <video src={t.videoUrl} poster={t.poster || undefined} controls preload="none" playsInline className="aspect-video w-full bg-black" />
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-2 border-2 border-dashed border-nc-line text-nc-muted">
                <Play className="h-8 w-8" />
                <p className="text-sm">Video coming soon (only visible in local previews)</p>
              </div>
            )}
          </div>
          <p className="mt-5 font-semibold">{t.name}</p>
          <p className="text-[15px] text-nc-muted">{t.role}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 8. Process ---------- */

function Process() {
  return (
    <section id="process" className={`${wrap} scroll-mt-20 py-20 sm:py-28`}>
      <Reveal className="max-w-2xl">
        <Eyebrow>Process</Eyebrow>
        <H2 className="mt-3">How it works</H2>
      </Reveal>
      <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--nc-radius)] border border-nc-line bg-nc-line sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((s, i) => (
          <Reveal as="li" key={s.title} className="bg-white p-6 sm:p-8">
            <p className="text-sm font-medium text-nc-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-nc-muted">{s.text}</p>
          </Reveal>
        ))}
      </ol>
      <p className="mt-8 text-lg font-medium">{process.note}</p>
    </section>
  );
}

/* ---------- 9. FAQ ---------- */

function Faq() {
  return (
    <section id="faq" className="border-t border-nc-line">
      <div className={`${wrap} grid gap-10 py-20 sm:py-28 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-4">
          <H2>Questions</H2>
        </Reveal>
        <div className="lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-nc-line py-5 first:pt-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-2xl font-light text-nc-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-nc-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. Final CTA ---------- */

function FinalCta() {
  const calendly = `${contact.calendly}?embed_type=Inline&embed_domain=nucleuscreate.in&hide_gdpr_banner=1&background_color=ffffff&primary_color=15803d`;
  return (
    <section id="book" className="scroll-mt-16 bg-nc-dark text-white">
      <div className={`${wrap} py-20 sm:py-28`}>
        <Reveal className="max-w-2xl">
          <h2 className="text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">Let's grow your channel.</h2>
          <p className="mt-4 text-lg text-white/65">Pick a time for a 30-minute call. Pricing depends on volume, and we'll share it on the call.</p>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden rounded-[var(--nc-radius)] bg-white">
            <iframe src={calendly} title="Book a call with Nucleus" loading="lazy" className="h-[700px] w-full" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Prefer to write? Tell us about your channel.</h3>
            <p className="mb-8 mt-2 text-white/60">We'll reply by email.</p>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
