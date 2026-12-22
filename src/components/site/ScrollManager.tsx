import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top on route change, or to the section named in the URL hash.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      // Scroll once the section exists, then again after images above it have had time to load.
      const frame = requestAnimationFrame(go);
      const later = window.setTimeout(go, 400);
      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(later);
      };
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}
