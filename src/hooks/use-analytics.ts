import { useEffect } from "react";
import { trackEvent, trackResumeDownload, trackScrollDepth, trackSocialClick, trackTimeOnPage } from "@/config/analytics";
import { contact } from "@/data/home";

export function useAnalytics() {
  useEffect(() => {
    // index.html owns initial GA configuration and the homepage page view.
    const started = Date.now();
    let next = 25;
    function scroll() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height <= 0) return;
      const percent = Math.floor((window.scrollY + 1) * 100 / height);
      while (next <= 100 && percent >= next) {
        trackScrollDepth(next);
        next += 25;
      }
    }
    function pageHide() {
      trackTimeOnPage(Math.round((Date.now() - started) / 1000));
    }
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      if (link.href === contact.booking) trackEvent("booking_click", "engagement");
      else if (link.hasAttribute("download")) trackResumeDownload();
      else if (link.hostname === "github.com") trackSocialClick("github");
      else if (link.hostname === "www.linkedin.com") trackSocialClick("linkedin");
      else if (link.protocol === "mailto:" || link.protocol === "tel:") trackEvent("contact_click", "engagement", link.protocol);
      else trackEvent("link_click", "engagement", link.getAttribute("aria-label") || link.textContent?.trim());
    }
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pagehide", pageHide);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pagehide", pageHide);
      document.removeEventListener("click", click);
    };
  }, []);
}
