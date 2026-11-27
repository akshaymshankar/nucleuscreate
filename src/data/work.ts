// Work samples shown on the homepage, /podcasts and /agencies.
//
// Each video is either a YouTube embed (youtubeId), a local MP4 (src + poster)
// or a placeholder tile (placeholder: true) that renders a "coming soon" card.
// Search for "TODO(work)" to find every slot that still needs a real link.

export type WorkVideo = {
  id: string;
  show: string;
  format: string;
  work: string;
  youtubeId?: string;
  src?: string;
  poster?: string;
  vertical?: boolean;
  placeholder?: boolean;
};

export type WorkTab = {
  id: string;
  label: string;
  videos: WorkVideo[];
  // Optional link under the grid, used on the homepage to point at the full service page.
  more?: { label: string; to: string };
};

export const podcastTeasers: WorkVideo[] = [
  {
    id: "kp-mullenweg-teaser",
    show: "Kleiner Perkins",
    format: "Podcast teaser",
    work: "Teaser edit for the episode with Matt Mullenweg",
    youtubeId: "-H-Y7i9EtbQ",
  },
  {
    id: "infinite-loops-teaser",
    show: "Infinite Loops",
    format: "Podcast teaser",
    work: "Teaser edit for the Jim and Emma episode",
    youtubeId: "kRmeoZhi8sw",
  },
  {
    id: "intrinsic-value-teaser",
    show: "The Intrinsic Value Podcast",
    format: "Podcast teaser",
    work: "Teaser edit for the podcast",
    youtubeId: "t8vLk50R4kw",
  },
  {
    id: "tip-ludmer-teaser",
    show: "TIP",
    format: "Podcast teaser",
    work: "Teaser edit for the Matt Ludmer episode",
    youtubeId: "Af0xmpUVLGM",
  },
];

// TODO(work): add the show name for each Short once confirmed. The playlist titles only say "Short #1" to "#3".
export const shorts: WorkVideo[] = [
  {
    id: "short-1",
    show: "Podcast Short",
    format: "Short, 9:16",
    work: "Vertical cut from a full episode",
    youtubeId: "kwQuXjeiOlY",
    vertical: true,
  },
  {
    id: "short-2",
    show: "Podcast Short",
    format: "Short, 9:16",
    work: "Vertical cut from a full episode",
    youtubeId: "A6Lz6CsSQ14",
    vertical: true,
  },
  {
    id: "short-3",
    show: "Podcast Short",
    format: "Short, 9:16",
    work: "Vertical cut from a full episode",
    youtubeId: "vmbrKkfUHQo",
    vertical: true,
  },
];

export const fullEpisodes: WorkVideo[] = [
  {
    id: "infinite-loops-greenberg",
    show: "Infinite Loops",
    format: "Full episode",
    work: "Full episode edit, Spencer Greenberg interview",
    youtubeId: "nJBxhS4GqFU",
  },
  // TODO(work): add the Kleiner Perkins full episode link (the one the teaser above was cut from).
  {
    id: "episode-placeholder-1",
    show: "Kleiner Perkins",
    format: "Full episode",
    work: "Link coming soon",
    placeholder: true,
  },
  // TODO(work): add one more full episode link.
  {
    id: "episode-placeholder-2",
    show: "Full episode",
    format: "Full episode",
    work: "Link coming soon",
    placeholder: true,
  },
];

// Motion graphics samples. Compressed 720p copies of the files in the "Motion graphics" Drive folder,
// stored in public/work/motion.
export const motionGraphics: WorkVideo[] = [
  {
    id: "nucleus-explainer",
    show: "Nucleus",
    format: "Brand explainer",
    work: "Our own studio explainer, built in motion",
    src: "/work/motion/nucleus-explainer.mp4",
    poster: "/work/motion/nucleus-explainer.jpg",
    vertical: true,
  },
  {
    id: "atlys-not-a-coin",
    show: "Atlys",
    format: "Launch promo",
    work: "Collage animation for the One Way Out visa sale",
    src: "/work/motion/atlys-not-a-coin.mp4",
    poster: "/work/motion/atlys-not-a-coin.jpg",
    vertical: true,
  },
  {
    id: "zuperior-trading",
    show: "Zuperior",
    format: "App promo",
    work: "Neon interface animation for a trading app",
    src: "/work/motion/zuperior-trading.mp4",
    poster: "/work/motion/zuperior-trading.jpg",
    vertical: true,
  },
  {
    id: "onemagnify",
    show: "OneMagnify",
    format: "Brand explainer",
    work: "Data and analytics story with client case studies",
    src: "/work/motion/onemagnify.mp4",
    poster: "/work/motion/onemagnify.jpg",
    vertical: true,
  },
  {
    id: "indus-app",
    show: "Indus",
    format: "App ad",
    work: "Investing app launch with animated product screens",
    src: "/work/motion/indus-app.mp4",
    poster: "/work/motion/indus-app.jpg",
    vertical: true,
  },
  {
    id: "strike-rrg",
    show: "Strike",
    format: "Explainer",
    work: "Relative Rotation Graphs, with animated charts",
    src: "/work/motion/strike-rrg.mp4",
    poster: "/work/motion/strike-rrg.jpg",
    vertical: true,
  },
];

// AI video samples were removed on 27 Nov 2026 while the AI video page is revamped.
// They are saved in the git tag backup/ai-video-page-2026-11-27 (see RESTORE.md in the backup folder).

// Homepage: a few picks per service, each tab linking to that service's page for the rest.
export const homeWorkTabs: WorkTab[] = [
  {
    id: "podcasts",
    label: "Podcast editing",
    videos: [podcastTeasers[0], podcastTeasers[1], fullEpisodes[0]],
    more: { label: "See all podcast work", to: "/podcasts" },
  },
  {
    id: "motion",
    label: "Motion graphics",
    videos: motionGraphics.slice(0, 3),
    more: { label: "See all motion graphics", to: "/motion-graphics" },
  },
  {
    id: "clipping",
    label: "Clipping",
    videos: shorts,
    more: { label: "See all clipping", to: "/clipping" },
  },
];

export const motionWorkTabs: WorkTab[] = [{ id: "motion", label: "Motion graphics", videos: motionGraphics }];

export const podcastWorkTabs: WorkTab[] = [
  { id: "teasers", label: "Teasers", videos: podcastTeasers },
  { id: "shorts", label: "Shorts", videos: shorts },
  { id: "episodes", label: "Full episodes", videos: fullEpisodes },
];

// TODO(work): add paid social hook, cutdown and variation samples for the agencies page.
export const agencyWorkTabs: WorkTab[] = [
  { id: "teasers", label: "Teasers", videos: podcastTeasers },
  { id: "shorts", label: "Short-form cutdowns", videos: shorts },
  {
    id: "hooks",
    label: "Hooks and variations",
    videos: [
      { id: "hook-placeholder-1", show: "Paid social", format: "Hook variations", work: "Sample coming soon", placeholder: true },
      { id: "hook-placeholder-2", show: "Paid social", format: "Cutdown", work: "Sample coming soon", placeholder: true },
      { id: "hook-placeholder-3", show: "Paid social", format: "UGC edit", work: "Sample coming soon", placeholder: true },
    ],
  },
];

// TODO(work): add more clips (Reels, TikToks, LinkedIn) as they go live.
export const clippingWorkTabs: WorkTab[] = [
  { id: "shorts", label: "Shorts", videos: shorts },
  { id: "teasers", label: "Teasers", videos: podcastTeasers },
];
