import { Link } from "react-router-dom";
import SiteFooter from "@/components/home/SiteFooter";
import SiteNav from "@/components/home/SiteNav";
import { btn, wrap } from "@/components/home/ui";
import { contact } from "@/data/content";

export default function ThankYou() {
  return (
    <div className="flex min-h-screen flex-col bg-nc-bg font-sans text-nc-ink antialiased">
      <SiteNav />
      <main className={`${wrap} flex flex-1 flex-col justify-center pb-24 pt-40`}>
        <p className="text-sm font-medium text-nc-accent">Got it</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">Thanks. We'll look at your channel and reply by email.</h1>
        <p className="mt-5 max-w-xl text-lg text-nc-muted">Want to talk sooner? Book a 30-minute call.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href={contact.calendly} target="_blank" rel="noopener noreferrer" className={btn.dark}>
            Book a call
          </a>
          <Link to="/" className={btn.line}>
            Back to the homepage
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
