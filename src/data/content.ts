// Everything the homepage shows: clients, videos, numbers, quotes, FAQ and form options.
// Edit this file to change the site; no other code needs touching.
//
// Numbers: each count was read from YouTube on 21 or 22 Dec 2026 and is marked `// verify`.
// Re-check them before launch and every few months. Never type in a number you can't source.
// Thumbnails come from YouTube automatically (i.ytimg.com/vi/<id>/...), so only the id is needed.

export const AS_OF = "22 Dec 2026";

// ---------- Hero ----------

export const hero = {
  mission: "Make the best experts the most watched.",
  headline: "We grow YouTube channels for founders and experts.",
  sub: "Strategy, editing and packaging that turn your expertise into views and clients.",
};

// ---------- Clients ----------
// Logo strip. Add `logo: "/logos/<file>.png"` to show an image instead of the name.

export type Client = { name: string; logo?: string };

export const clients: Client[] = [
  { name: "Tharun Kumar" },
  { name: "1moRep" },
  { name: "Infinite Loops" },
  { name: "GrowthX" },
  // XMA: name only, no work shown (decided 21 Dec 2026).
  { name: "XMA" },
  // TODO: confirm Atlys was a Nucleus client and not employment (asked 21 Dec 2026).
  { name: "Atlys" },
  { name: "Breaking Money" },
];

// ---------- Channels ----------
// Subscriber counts feed the hero total.

export type Channel = { id: string; name: string; url: string; subscribers: number };

export const channels: Channel[] = [
  { id: "tharun", name: "Tharun Kumar", url: "https://www.youtube.com/@tharunkumar2.0", subscribers: 806_000 }, // verify
  { id: "1morep", name: "1moRep", url: "https://www.youtube.com/@1moRep", subscribers: 389_000 }, // verify
  { id: "infinite-loops", name: "Infinite Loops", url: "https://www.youtube.com/@infinitel88ps", subscribers: 13_300 }, // verify
  { id: "atlys", name: "Atlys", url: "https://www.youtube.com/@letsplayatlys", subscribers: 214_000 }, // verify
  { id: "breaking-money", name: "Breaking Money", url: "https://www.youtube.com/@itsbreakingmoney", subscribers: 8_680 }, // verify
  { id: "growthx", name: "GrowthX", url: "https://www.youtube.com/@GrowthX", subscribers: 701_000 }, // verify
];

// ---------- Long-form work ----------
// TODO: Anush to confirm Nucleus worked on the rest (picked by views on 21 Dec 2026).
// The Atlys video was removed on 22 Dec 2026; Atlys stays in the client names.

export type Video = {
  youtubeId: string;
  title: string;
  channel: string; // Channel id from the list above
  views: number;
};

export const longForm: Video[] = [
  // Tharun Kumar documentaries, picked by Anush on 22 Dec 2026.
  { youtubeId: "lWkJxNutQmQ", title: "What Happens If You Masturbate For 14 Years?", channel: "tharun", views: 774_677 }, // verify
  { youtubeId: "R8rRqHxmOgA", title: "I'm Losing My Hair At 24.", channel: "tharun", views: 599_173 }, // verify
  { youtubeId: "MEOyNBGgMyU", title: "I found out I have ADHD.", channel: "tharun", views: 481_451 }, // verify
  { youtubeId: "-DDrU-43nBs", title: "The Art of Making ₹1,00,000/Month", channel: "tharun", views: 385_858 }, // verify
  { youtubeId: "3izP_TK6CLc", title: "The Dark Side of MGR Chennai Central? (In Tamil)", channel: "breaking-money", views: 264_844 }, // verify
  { youtubeId: "lpjZGv5mXBI", title: "Repair & Clean Your Gut Naturally", channel: "1morep", views: 115_832 }, // verify
  { youtubeId: "Nhm2ZaML1Ho", title: "Samsung Is Coming For Apple!", channel: "growthx", views: 103_639 }, // verify
  { youtubeId: "zpdUVwR815s", title: "How To Boost Testosterone Naturally (in 4 steps)", channel: "1morep", views: 92_487 }, // verify
  { youtubeId: "IxRpXtWISzI", title: "Why Tamil Nadu Can't Build an Airport Forever (And How It Can)", channel: "breaking-money", views: 79_544 }, // verify
  { youtubeId: "XBN_Cuklr98", title: "Why Chennai Couldn't Become Bengaluru Forever?", channel: "breaking-money", views: 76_522 }, // verify
];

// ---------- Short-form work ----------
// YouTube Shorts use youtubeId. Instagram reels use url + image (a local cover in /public).

export type Short = {
  title: string;
  channel: string;
  views: number;
  youtubeId?: string;
  url?: string;
  image?: string;
  platform: "YouTube" | "Instagram";
};

export const shortForm: Short[] = [
  { youtubeId: "nFeTjz0TEtg", title: "How 2 Average Men Created a Grocery Empire?", channel: "growthx", views: 2_770_487, platform: "YouTube" }, // verify
  { youtubeId: "nAQunPzAmDk", title: "How I Created a ₹500 Crore Brand Called YogaBar?", channel: "growthx", views: 1_484_527, platform: "YouTube" }, // verify
  {
    url: "https://www.instagram.com/reel/Daz43ZNyg3A/",
    image: "/work/breaking-money/bitcoin-ep1.jpg",
    title: "Bitcoin series, episode 1",
    channel: "breaking-money",
    views: 1_100_000, // verify: from Instagram insights, 20 Nov 2026
    platform: "Instagram",
  },
  { youtubeId: "Rwqh3gk7Y1g", title: "Why 99% AI Startups Will Die?", channel: "growthx", views: 859_278, platform: "YouTube" }, // verify
  { youtubeId: "_FzuCJVqf-0", title: "How This Man Built a 600Cr Health D2C Giant?", channel: "growthx", views: 659_962, platform: "YouTube" }, // verify
  { youtubeId: "NyMtx5l0kWY", title: "Check This Before Touching Any Hotel Mini Bar!", channel: "breaking-money", views: 49_056, platform: "YouTube" }, // verify
];

// ---------- Infinite Loops ----------
// A weekly long-form interview show. Shown by subscribers, thumbnails and real viewer comments,
// not views (decided 12 Nov 2026). Comments are copied word for word from YouTube.

export const infiniteLoops = {
  channel: "infinite-loops",
  line: "A weekly long-form interview show with guests like Derek Sivers, Spencer Greenberg and Tren Griffin. We edit the full episodes, plus the thumbnails, titles and Shorts.",
  episodes: [
    { youtubeId: "nJBxhS4GqFU", title: "106 Self-Help Books Distilled Into 12 Strategies | Spencer Greenberg" },
    { youtubeId: "Pb8EL4W56BA", title: "How To Live Many Lives In One Lifetime | Derek Sivers" },
    { youtubeId: "2dQ8tZhHOwg", title: "Inside Book Publishing: AI, Marketing & What Makes A Bestseller | Tren Griffin" },
  ],
  // TODO: add a third comment once one appears on an episode we edited.
  comments: [
    {
      text: "Wow! Tren is always interesting. I follow Tren on Twitter and is often amazed with his ability to hold in his head so much information and being able to provide a detailed opinion, text, reference, or link to a document on many business and tech topics.",
      on: "the Tren Griffin episode",
      youtubeId: "2dQ8tZhHOwg",
    },
    {
      text: "I'm pleased to see Brian getting the attention he deserves and whose news we need to get out.",
      on: "the Brian Chau episode",
      youtubeId: "yW5_of3o3bM",
    },
  ],
};

// ---------- Case study: Breaking Money ----------

export const breakingMoney = {
  label: "Our own channel",
  headline: "80K to 110K followers in 25 days. No paid ads.",
  text: "Breaking Money is a money explainer channel in Tamil, launched on 19 May 2026. Our team shoots and edits every video.",
  link: "/case-studies/breaking-money",
  stats: [
    { value: "116K", label: "Instagram followers, Dec 2026" }, // from Anush, 22 Dec 2026
    { value: "8.68K", label: "YouTube subscribers, Dec 2026" }, // verify: YouTube showed 8.68K on 21 Dec, not 10K
    // TODO: monthly views. The brief said "about 10M a month", but the November numbers add up to
    // about 5M (13.7M Instagram views in 90 days plus about 671K a month on YouTube). Add a
    // sourced figure here, e.g. { value: "10M", label: "views a month" }, once confirmed.
  ],
  facts: ["Launched 19 May 2026", "Fully organic, no paid ads", "Shot and edited by the Nucleus team"],
  // Top pieces, shown as three tiles. Views from Instagram insights, 20 Nov 2026 (last 180 days).
  pieces: [
    { image: "/work/breaking-money/irctc-tatkal.jpg", title: "IRCTC Tatkal post", views: "9M views" }, // verify
    { image: "/work/breaking-money/bitcoin-ep1.jpg", title: "Bitcoin series, ep 1", views: "1.1M views" }, // verify
    { image: "/work/breaking-money/tneb-bill.jpg", title: "TNEB bill explainer", views: "990K views" }, // verify
  ],
};

// ---------- Testimonial ----------
// Leave videoUrl empty until the file arrives. While it's empty, the section shows a
// placeholder in local previews only and is hidden on the live site.
// When it arrives: put the file in /public/testimonials/ and set videoUrl, e.g. "/testimonials/meghna.mp4".

export const testimonial = {
  name: "Meghna",
  role: "Co-founder, XMA",
  videoUrl: "",
  poster: "",
};

// ---------- Process ----------

export const process = {
  steps: [
    { title: "Call", text: "We learn your goals and your channel." },
    { title: "Strategy in 1 week", text: "Your audience, your topics and a packaging plan." },
    { title: "Production", text: "Editing, titles and thumbnails. Shoot support if you need it." },
    { title: "Monthly reports", text: "What worked and what's next." },
  ],
  note: "3-month minimum, because channels compound.",
};

// ---------- FAQ ----------

export const faqs = [
  { q: "Who is this for?", a: "Founders and experts who want to grow on YouTube. We also work with brands." },
  {
    q: "Why a 3-month minimum?",
    a: "One video rarely tells you much. Three months gives us time to publish, learn and improve.",
  },
  { q: "Do you shoot?", a: "We can help with the shoot if you need it. If you already film, send us the footage." },
  {
    q: "How does reporting work?",
    a: "You get a report every month: what worked, what didn't and what we'll make next.",
  },
  { q: "How does pricing work?", a: "It depends on volume. We'll share it on the call." },
];

// ---------- Contact form ----------

export const form = {
  subscribers: ["Not started yet", "Under 1K", "1K to 10K", "10K to 100K", "100K to 1M", "1M+"],
  budgets: ["₹1L to ₹3L a month", "₹3L to ₹5L a month", "₹5L to ₹10L a month", "₹10L+ a month", "Not sure yet"],
  heardFrom: ["LinkedIn", "Instagram", "YouTube", "A friend or referral", "Google", "Other"],
};

// ---------- Contact and links ----------

export const contact = {
  email: "nucleuscreates@gmail.com",
  calendly: "https://calendly.com/nucleuscreates/30min",
  instagram: "https://www.instagram.com/nucleuscreate/",
  linkedin: "https://www.linkedin.com/in/anush-karthikeyan-40762a21a/",
  // No Nucleus YouTube channel yet. Paste a link here to show it in the footer.
  youtube: "",
};
