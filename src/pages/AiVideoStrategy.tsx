import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CtaLink } from "@/components/site/Buttons";
import { lightPage, PageHero } from "@/components/site/Section";
import usePageMeta from "@/hooks/use-page-meta";
import { CALENDLY_URL } from "@/lib/site";

// TEMPORARY HOLDING PAGE (27 Nov 2026). The AI video page is offline while it is revamped.
// The full page, its videos and images are saved in the git tag
// "backup/ai-video-page-2026-11-27" and in ../backups/ai-video-page-2026-11-27/.
// To bring it back exactly as it was, see RESTORE.md in that backup folder.

export default function AiVideoStrategy() {
  usePageMeta({
    title: "AI video | Nucleus",
    description: "We're refreshing our AI video showcase. New work coming soon.",
    path: "/services/ai-video-strategy",
  });

  return (
    <div className={lightPage}>
      <Navbar />
      <main>
        <PageHero eyebrow="AI video" title="This page is being revamped" description="We're refreshing our AI video showcase. New work coming soon.">
          <CtaLink href="/#work" variant="light">See our work</CtaLink>
          <CtaLink href={CALENDLY_URL} variant="ghostDark">Book a call</CtaLink>
        </PageHero>
      </main>
      <Footer />
    </div>
  );
}
