import { Link } from "react-router-dom";
import { contact, hero } from "@/data/content";
import { wrap } from "./ui";

const link = "text-[15px] text-nc-muted transition-colors hover:text-nc-ink";

export default function SiteFooter() {
  const socials = [
    { label: "YouTube", href: contact.youtube },
    { label: "Instagram", href: contact.instagram },
    { label: "LinkedIn", href: contact.linkedin },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-nc-line bg-white">
      <div className={`${wrap} flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between`}>
        <div className="max-w-sm">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo-mark.png" alt="" width={24} height={24} loading="lazy" className="h-6 w-6 invert" />
            <span className="font-semibold tracking-tight text-nc-ink">Nucleus</span>
          </Link>
          <p className="mt-4 text-[15px] leading-relaxed text-nc-muted">{hero.mission}</p>
          <a href={`mailto:${contact.email}`} className={`${link} mt-2 inline-block text-nc-ink underline decoration-nc-line underline-offset-4`}>
            {contact.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
              {s.label}
            </a>
          ))}
          <a href={contact.calendly} target="_blank" rel="noopener noreferrer" className={link}>
            Book a call
          </a>
          <Link to="/privacy-policy" className={link}>
            Privacy
          </Link>
        </div>
      </div>
      <div className={`${wrap} border-t border-nc-line py-6 text-sm text-nc-muted`}>© {new Date().getFullYear()} Nucleus Productions</div>
    </footer>
  );
}
