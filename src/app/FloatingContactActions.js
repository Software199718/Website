"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./floating-contact-actions.module.css";

export default function FloatingContactActions() {
  const pathname = usePathname();
  const isLeadPage = pathname === "/" || pathname === "/googleleads" || pathname === "/tn";
  const [formVisibility, setFormVisibility] = useState(null);
  useEffect(() => {
    if (!isLeadPage) return;
    const form = document.getElementById(pathname === "/" ? "banner-form" : "lead-form");
    if (!form || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setFormVisibility({ pathname, visible: entry.isIntersecting });
    });
    observer.observe(form);
    return () => observer.disconnect();
  }, [isLeadPage, pathname]);
  const leadFormVisible = isLeadPage && (formVisibility?.pathname !== pathname || formVisibility.visible);

  if (!pathname || pathname === "/branch-locator" || pathname === "/admin" || pathname.startsWith("/admin/")) return null;

  return <div className={styles.actions} data-lead-form-visible={leadFormVisible || undefined} data-branch-detail={/^\/branches\/[^/]+\/[^/]+\/[^/]+$/.test(pathname) || undefined} role="group" aria-label="Contact Aryan Gold Buyers">
    <a href="tel:+919117125555" aria-label="Call Aryan Gold Buyers on +91 9117 125 555" title="Call +91 9117 125 555">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 3 3 5-2 2a15 15 0 0 0 6 6l2-2 5 3-1 4C10 22 2 14 3 4l4-1Z" /></svg>
      <span>+91 9117 125 555</span>
    </a>
    <a className={styles.whatsapp} href="https://api.whatsapp.com/send?phone=919117125555" target="_blank" rel="noopener noreferrer" aria-label="Chat with Aryan Gold Buyers on WhatsApp" title="Chat on WhatsApp">
      {/* Bootstrap Icons, MIT license: /licenses/bootstrap-icons.txt */}
      <i className={styles.whatsappIcon} aria-hidden="true" />
      <span>Check Your Gold Value</span>
    </a>
  </div>;
}
