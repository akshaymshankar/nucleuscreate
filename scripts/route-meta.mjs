// Runs after `vite build`. Writes dist/<route>/index.html for each service page with that page's
// title, description and preview image in the raw HTML, so LinkedIn, WhatsApp and iMessage
// (which don't run JavaScript) show the right link preview.
// Keep these in step with the usePageMeta() call on each page.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://nucleuscreate.in";

// The old service pages redirect to the homepage (vercel.json), so only the case study needs its own.
const routes = {
  "/case-studies/breaking-money": {
    title: "Breaking Money case study: 0 to 100K followers in under 6 months | Nucleus",
    description: "13.7M Instagram views in the last 90 days, on daily short-form video shot and edited by the Nucleus team.",
    image: "/og/breaking-money.jpg",
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const template = readFileSync(join(dist, "index.html"), "utf8");

for (const [path, m] of Object.entries(routes)) {
  const t = esc(m.title);
  const d = esc(m.description);
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE}${path}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE}${path}`);
  if (m.image) {
    html = html
      .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE}${m.image}`)
      .replace(/(<meta name="twitter:image" content=")[^"]*/, `$1${SITE}${m.image}`);
  }
  const out = join(dist, path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`route-meta: ${path}`);
}
