import { Link } from "react-router-dom";
import SiteFooter from "@/components/home/SiteFooter";
import SiteNav from "@/components/home/SiteNav";
import { btn, wrap } from "@/components/home/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-nc-bg font-sans text-nc-ink antialiased">
      <SiteNav />
      <main className={`${wrap} flex flex-1 flex-col justify-center pb-24 pt-40`}>
        <p className="text-sm font-medium text-nc-accent">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">This page doesn't exist.</h1>
        <Link to="/" className={`${btn.dark} mt-9 self-start`}>
          Go to the homepage
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
