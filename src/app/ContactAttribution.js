"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getContactAttribution } from "@/lib/contact-attribution.mjs";
import { contactLinkEvent, trackWebsiteEvent } from "@/lib/website-analytics.mjs";

export default function ContactAttribution() {
  const pathname = usePathname();
  useEffect(() => {
    getContactAttribution();
  }, [pathname]);
  useEffect(() => {
    function trackLinkClick(event) {
      if (event.type === "auxclick" && event.button !== 1) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link) return;
      const name = contactLinkEvent(new URL(link.href, window.location.href));
      if (name) trackWebsiteEvent(name);
    }

    document.addEventListener("click", trackLinkClick, true);
    document.addEventListener("auxclick", trackLinkClick, true);
    return () => {
      document.removeEventListener("click", trackLinkClick, true);
      document.removeEventListener("auxclick", trackLinkClick, true);
    };
  }, []);
  return null;
}
