"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";
import styles from "./site-navigation.module.css";
import { SERVICE_PAGES } from "@/lib/service-pages.mjs";

export default function SiteHeader({ progressRef }) {
  const menuButton = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const pathname = usePathname();
  const innerPage = pathname !== "/";
  const home = innerPage ? "/" : "";
  function closeMenu() {
    setMenuOpen(false);
    setOpenSubmenu(null);
  }

  function handleEscape(event) {
    if (event.key !== "Escape") return;
    if (menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    } else {
      setOpenSubmenu(null);
      event.target.closest(`.${styles.dropdown}`)?.querySelector("button")?.focus();
    }
  }

  return (
    <header className="site-header" id="home" onKeyDown={handleEscape}>
      {!innerPage && <div className="reading-progress" ref={progressRef} aria-hidden="true" />}
      <div className="container nav-wrap">
        <Brand href="/" className="brand" />
        <button ref={menuButton} type="button" className="menu-toggle" onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)} aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? "Close menu" : "Open menu"}>
          <span /><span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? " open" : ""}`} onClick={(event) => { if (event.target.closest("a")) closeMenu(); }} id="main-nav" aria-label="Primary navigation">
          {[
            ["/about-us", "About Us"],
            ["/gold-rate", "Gold Rate"],
            ["/services", "Services"],
            ["/branches", "Branches"],
            ["/branch-locator", "Branch Locator"],
            ["/blogs", "Blog"],
            ["/contact-us", "Contact Us"],
          ].map(([href, label]) => (
            ["/gold-rate", "/services"].includes(href) ? <div key={href} className={styles.dropdown} onPointerEnter={(event) => { if (event.pointerType === "mouse" && !menuOpen) setOpenSubmenu(href); }} onPointerLeave={(event) => { if (event.pointerType === "mouse" && !menuOpen && !event.currentTarget.contains(document.activeElement)) setOpenSubmenu(null); }} onBlur={(event) => { if (!menuOpen && !event.currentTarget.contains(event.relatedTarget)) setOpenSubmenu(null); }}>
              <div className={styles.parentLink}>
                <Link prefetch={false} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
                <button type="button" aria-label={`${label} submenu`} aria-expanded={openSubmenu === href} aria-controls={`${href.slice(1)}-submenu`} onClick={() => setOpenSubmenu((open) => open === href ? null : href)}><span aria-hidden="true">⌄</span></button>
              </div>
              <div id={`${href.slice(1)}-submenu`} className={styles.submenu} hidden={openSubmenu !== href}>
                {(href === "/services" ? Object.entries(SERVICE_PAGES).map(([slug, service]) => [`/services/${slug}`, service.title]) : [["/gold-rate-calculation", "Gold Rate Calculation"]]).map(([url, title]) => <Link prefetch={false} key={url} href={url} aria-current={pathname === url ? "page" : undefined}>{title}</Link>)}
              </div>
            </div> : <Link prefetch={false} key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
          <a className={`btn btn-gold ${styles.mobileCta}`} href={`${home}#booking`}>
            Get Free Gold Valuation <span aria-hidden="true">→</span>
          </a>
        </nav>
        <a className="btn btn-gold nav-cta" href={`${home}#booking`}>
          Get Free Gold Valuation <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}
